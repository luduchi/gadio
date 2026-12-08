// "Máy chủ trung gian" của Gadio: chạy định kỳ trên GitHub Actions,
// lấy danh sách tập của các show VOH / VOV / podcast rồi ghi ra data/ep/<mã show>.json
// để bản iPhone đọc (trình duyệt không tự gọi được trang của đài).
// Chạy tay: node tools/cap-nhat.mjs [voh|vov|rss] [giới hạn số show]
import fs from 'node:fs';
import path from 'node:path';

const goc = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const thuMuc = path.join(goc, 'data/ep');
const thuMucDo = path.join(goc, 'data/debug');
fs.mkdirSync(thuMuc, { recursive: true });
fs.mkdirSync(thuMucDo, { recursive: true });
const SHOW = JSON.parse(fs.readFileSync(path.join(goc, 'data/show.json'), 'utf8'));
const chiLoai = process.argv[2] || '';
const gioiHan = +process.argv[3] || 0;
const UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
const GIU_TOI_DA = 120;

const HET_GIO = Date.now() + (+process.env.GADIO_PHUT || 38) * 60000; // dừng nhận show mới để kịp lưu
const nghi = ms => new Promise(r => setTimeout(r, ms));
async function lay(url, kieu = 'text', lan = 3) {
  for (let i = 0; i < lan; i++) {
    try {
      const ac = new AbortController();
      const h = setTimeout(() => ac.abort(), 25000);
      const r = await fetch(url, { headers: { 'User-Agent': UA, 'Accept-Language': 'vi-VN,vi;q=0.9' }, signal: ac.signal });
      clearTimeout(h);
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return kieu === 'json' ? await r.json() : await r.text();
    } catch (e) {
      if (i === lan - 1) throw e;
      await nghi(1500 * (i + 1));
    }
  }
}
async function chayGioiHan(ds, n, fn) {
  let i = 0;
  await Promise.all(Array.from({ length: n }, async () => { while (i < ds.length && Date.now() < HET_GIO) { const x = ds[i++]; try { await fn(x); } catch (e) { console.log('  lỗi', x.ten || x, e.message); } } }));
}
const docCu = s => { try { return JSON.parse(fs.readFileSync(path.join(thuMuc, s + '.json'), 'utf8')); } catch (e) { return null; } };
function ghi(s, ds, tong) {
  const seen = new Set();
  ds = ds.filter(x => x.a && !seen.has(x.u) && seen.add(x.u)).sort((a, b) => (b.ts || 0) - (a.ts || 0)).slice(0, GIU_TOI_DA);
  fs.writeFileSync(path.join(thuMuc, s + '.json'), JSON.stringify({ cap: Date.now(), tong: Math.max(tong || 0, ds.length), ds }));
  return ds.length;
}
const THU = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
function ngayChu(ts) {
  if (!ts) return '';
  const d = new Date(ts + 7 * 3600e3); // giờ Việt Nam
  return THU[d.getUTCDay()] + ' ' + d.getUTCDate() + '/' + (d.getUTCMonth() + 1) + '/' + d.getUTCFullYear();
}
const thoiLuong = s => !s ? '' : s >= 3600 ? Math.floor(s / 3600) + ' giờ' + (Math.round(s / 60) % 60 ? ' ' + Math.round(s / 60) % 60 + ' phút' : '') : Math.max(1, Math.round(s / 60)) + ' phút';
const giaiMa = s => String(s || '').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/\s+/g, ' ').trim();

/* ---------- VOH ---------- */
const VOH_API = 'https://api5.voh.com.vn/api/Radios/';
function vohTap(x) {
  const m = /-([A-Za-z0-9=]+)\.html$/.exec(x.slug || '');
  const ts = Date.parse((x.broadcastTime || x.publishedDate || '') + '+07:00') || 0;
  return { u: 'voh' + (x.idNew || x.id), q: m ? m[1] : '', t: giaiMa(x.title), ts, mo: ngayChu(ts) + (x.duration ? ' · ' + thoiLuong(x.duration) : ''), a: x.audioUrl || '' };
}
async function capVoh(sh) {
  const cu = docCu(sh.s);
  const daCo = new Map((cu ? cu.ds : []).map(x => [x.u, x]));
  const trangDau = await lay(VOH_API + 'GetProgramDetail?categoryUniqId=' + encodeURIComponent(sh.id) + '&page=1', 'json');
  const rl = (trangDau.data || {}).radioList || {};
  let ds = (rl.data || []).map(vohTap);
  const soTrang = Math.min(rl.totalPages || 1, cu ? 1 : 2); // lần đầu lấy 2 trang, sau đó chỉ trang mới nhất
  for (let p = 2; p <= soTrang; p++) {
    const j = await lay(VOH_API + 'GetProgramDetail?categoryUniqId=' + encodeURIComponent(sh.id) + '&page=' + p, 'json');
    ds = ds.concat((((j.data || {}).radioList || {}).data || []).map(vohTap));
  }
  for (const x of ds) {
    const c = daCo.get(x.u);
    if (c && c.a) { x.a = c.a; continue; }
    if (!x.q) continue;
    try {
      const j = await lay(VOH_API + 'GetRadioDetail?uniqId=' + encodeURIComponent(x.q), 'json');
      x.a = ((j.data || {}).radioDetail || {}).audioUrl || '';
    } catch (e) { console.log('  không lấy được tệp tiếng', x.t, e.message); }
  }
  const tatCa = ds.concat([...daCo.values()].filter(x => !ds.some(y => y.u === x.u)));
  return ghi(sh.s, tatCa, rl.totalCount);
}

/* ---------- Podcast RSS ---------- */
async function capRss(sh) {
  const xml = await lay(sh.id);
  const ds = [];
  for (const m of xml.matchAll(/<item[\s>][\s\S]*?<\/item>/g)) {
    const it = m[0];
    const enc = /<enclosure[^>]*url=["']([^"']+)["']/i.exec(it);
    if (!enc) continue;
    const t = giaiMa((/<title[^>]*>([\s\S]*?)<\/title>/i.exec(it) || [])[1]);
    const ts = Date.parse(giaiMa((/<pubDate>([\s\S]*?)<\/pubDate>/i.exec(it) || [])[1])) || 0;
    const du = giaiMa((/<itunes:duration>([\s\S]*?)<\/itunes:duration>/i.exec(it) || [])[1]);
    const giay = du ? du.split(':').map(Number).reduce((a, b) => a * 60 + b, 0) : 0;
    const a = enc[1].replace(/&amp;/g, '&');
    ds.push({ u: 'r' + a.slice(-60), a, t, ts, mo: ngayChu(ts) + (giay ? ' · ' + thoiLuong(giay) : '') });
  }
  return ghi(sh.s, ds, ds.length);
}

/* ---------- VOV (vovlive.vn) ---------- */
const VOV = 'https://vovlive.vn';
const TAI_RE = /https?:\/\/[^"'\s<>()\\]+?\.(?:mp3|m4a|aac|mp4)(?:\?[^"'\s<>()\\]*)?/gi;
let daGhiDo = 0;
function ghiDo(ten, chu) { if (process.env.GADIO_DO && daGhiDo++ < 12) fs.writeFileSync(path.join(thuMucDo, ten), String(chu).slice(0, 400000)); }
function tapTuTrang(html) {
  // tìm các tập dạng /ten-tap-f12345.html cùng tiêu đề gần đó
  const ds = new Map();
  for (const m of html.matchAll(/href=["'](?:https?:\/\/vovlive\.vn)?(\/[^"'#?]+-f(\d+)\.html)["'][^>]*>([\s\S]{0,400}?)<\/a>/gi)) {
    const t = giaiMa(m[3]);
    const id = m[2];
    if (!ds.has(id) || (t && !ds.get(id).t)) ds.set(id, { id, duong: m[1], t });
  }
  for (const m of html.matchAll(/(?:https?:\/\/vovlive\.vn)?(\/[a-z0-9-]+-f(\d+)\.html)/gi)) {
    if (!ds.has(m[2])) ds.set(m[2], { id: m[2], duong: m[1], t: '' });
  }
  return [...ds.values()];
}
function ngayTuTep(a) { const m = /\/(20\d\d)\/(\d\d)\/(\d\d)\//.exec(a || ''); return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) : 0; }
async function capVov(sh) {
  const cu = docCu(sh.s);
  const daCo = new Map((cu ? cu.ds : []).map(x => [x.u, x]));
  const html = await lay(VOV + sh.id);
  ghiDo('vov-' + sh.s + '.html', html);
  const tap = tapTuTrang(html).slice(0, 40);
  const ds = [];
  for (const x of tap) {
    const u = 'vov' + x.id;
    const c = daCo.get(u);
    if (c && c.a) { const n = ngayTuTep(c.a); if (n) { c.ts = n; c.mo = ngayChu(n); } ds.push(c); continue; }
    let trang = '';
    try { trang = await lay(VOV + x.duong); } catch (e) { continue; }
    ghiDo('vov-tap-' + x.id + '.html', trang);
    const a = (trang.match(TAI_RE) || []).find(y => !/quangcao|ads\./i.test(y)) || '';
    const t = x.t || giaiMa((/<title>([\s\S]*?)<\/title>/i.exec(trang) || [])[1]).replace(/\s*[-|].*VOV.*$/i, '');
    const nd = /(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(trang);
    const ts = ngayTuTep(a) || (nd ? Date.UTC(+nd[3], +nd[2] - 1, +nd[1]) : 0);
    ds.push({ u, a, t, ts, mo: ts ? ngayChu(ts) : '' });
  }
  return ghi(sh.s, ds.concat([...daCo.values()].filter(x => !ds.some(y => y.u === x.u))), tap.length);
}
// VOV+ (VovPlus.java): vov-api.vov.vn/api/podcast?chanel=<kênh>&page=<n>&limit=20, gom theo chuyên mục
const VP_TRANG = 15;
const vpCache = {};
function vpKhoa(x, kenh) {
  if (kenh === 'vovvn') {
    let k = '';
    (x.category_sub || []).forEach(o => { if (typeof o === 'string' && o.toUpperCase() !== 'PODCAST') k = o.trim(); });
    return k;
  }
  const sm = x.sm_url || '', p = sm.indexOf('/podcast/');
  if (p < 0) return '';
  const sau = sm.slice(p + 9), g = sau.indexOf('/');
  return g > 0 ? sau.slice(0, g) : '';
}
async function vpKenh(kenh) {
  if (vpCache[kenh]) return vpCache[kenh];
  const ds = [];
  for (let p = 1; p <= VP_TRANG; p++) {
    let j;
    try { j = await lay('https://vov-api.vov.vn/api/podcast?chanel=' + kenh + '&page=' + p + '&limit=20', 'json'); }
    catch (e) { console.log('  VOV+ ' + kenh + ' trang ' + p + ' hỏng: ' + e.message); break; }
    const data = j.data || [];
    for (const x of data) {
      const url = x.audio_url || '', sm = x.sm_url || '';
      if (!/\.mp3$/i.test(url) || sm.indexOf('/video/') >= 0) continue;
      const t = giaiMa(x.tm_X3b_vi_title || '');
      if (!t) continue;
      const ts = Date.parse(x.ds_published_date || '') || 0;
      const giay = Math.round((x.duration || 0) / 1000);
      ds.push({ u: 'podvp' + kenh + (x.its_nid || 0), a: url, t, ts, mo: ngayChu(ts) + (giay ? ' · ' + thoiLuong(giay) : ''), khoa: vpKhoa(x, kenh) });
    }
    const tong = ((j.pagination || {}).totalPages) || 1;
    if (p >= tong || !data.length) break;
  }
  return (vpCache[kenh] = ds);
}
async function capVovPlus(sh) {
  const g = sh.trang.slice('vovplus:'.length), i = g.indexOf(':');
  const kenh = i < 0 ? g : g.slice(0, i), khoa = i < 0 ? '' : g.slice(i + 1);
  const tat = await vpKenh(kenh);
  const ds = tat.filter(x => !khoa || x.khoa === khoa).slice(0, 40).map(({ khoa, ...x }) => x);
  return ghi(sh.s, ds, ds.length);
}

/* ---------- Chạy ---------- */
const bd = Date.now();
const nhom = { voh: [], vov: [], rss: [], vovplus: [] };
SHOW.forEach(x => { if (!chiLoai || x.nguon === chiLoai) nhom[x.nguon].push(x); });
const tom = {};
for (const [loai, fn, song] of [['rss', capRss, 4], ['vovplus', capVovPlus, 1], ['vov', capVov, 3], ['voh', capVoh, 8]]) {
  let ds = nhom[loai];
  if (gioiHan) ds = ds.slice(0, gioiHan);
  ds = ds.slice().sort((a, b) => (docCu(a.s) ? 1 : 0) - (docCu(b.s) ? 1 : 0));
  let ok = 0, tap = 0;
  console.log('== ' + loai + ': ' + ds.length + ' show');
  await chayGioiHan(ds, song, async sh => { const n = await fn(sh); if (n) ok++; tap += n; console.log('  ' + sh.ten + ': ' + n + ' tập'); });
  tom[loai] = { show: ds.length, coTap: ok, tap };
}
fs.writeFileSync(path.join(goc, 'data/cap-nhat.json'), JSON.stringify({ luc: Date.now(), giay: Math.round((Date.now() - bd) / 1000), tom }, null, 1));
console.log(JSON.stringify(tom));
