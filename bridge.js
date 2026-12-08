'use strict';
/* Gadio cho iPhone — lớp App viết lại bằng JavaScript thay cho phần Java của bản Android.
   Giao diện (app.js) gọi window.App.xxx() đồng bộ và nhận chuỗi JSON / chuỗi thông báo,
   giống hệt cầu nối @JavascriptInterface trong MainActivity.java.
   Tệp này được ghép từ src/*.js bằng tools/ghep.sh — sửa trong src/, đừng sửa bridge.js. */
(function () {
  const PHIEN_BAN = '2.0 (iPhone)';
  const DS = window.GADIO_DS || { show: [], cau: [] };
  const JS = o => JSON.stringify(o);
  const now = () => Date.now();
  const doi = loai => { try { window.RB && RB.doi && RB.doi(loai); } catch (x) { log('doi ' + x); } };
  const bao = s => { try { window.RB && RB.bao && s && RB.bao(s); } catch (x) { } };
  const NHAT = [];
  function log(s) {
    const d = new Date();
    NHAT.push(hai(d.getDate()) + '/' + hai(d.getMonth() + 1) + ' ' + hai(d.getHours()) + ':' + hai(d.getMinutes()) + ':' + hai(d.getSeconds()) + '  ' + s);
    if (NHAT.length > 400) NHAT.shift();
  }
  window.addEventListener('error', ev => log('Lỗi: ' + ev.message + ' @' + (ev.lineno || '')));
  window.addEventListener('unhandledrejection', ev => log('Lỗi hứa: ' + (ev.reason && ev.reason.message || ev.reason)));
  function hai(n) { return (n < 10 ? '0' : '') + n; }
  const ngayKhoa = d => d.getFullYear() + '-' + hai(d.getMonth() + 1) + '-' + hai(d.getDate());
  const THU_TEN = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  const gioChu = d => hai(d.getHours()) + ':' + hai(d.getMinutes());
  // PhatNhac.gio
  function gio(ms) {
    const s = Math.max(0, Math.floor(ms / 1000));
    const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, g = s % 60;
    const mm = (m < 10 && h > 0 ? '0' : '') + m, gg = (g < 10 ? '0' : '') + g;
    return h > 0 ? h + ':' + mm + ':' + gg : mm + ':' + gg;
  }
  // Kho.ngayGio: dd/MM HH:mm
  function ngayGio(ms) {
    if (!ms || ms <= 0) return '';
    const d = new Date(ms);
    return hai(d.getDate()) + '/' + hai(d.getMonth() + 1) + ' ' + hai(d.getHours()) + ':' + hai(d.getMinutes());
  }
  // ngày đầy đủ dd/MM/yyyy HH:mm (GhiChu.ngay)
  function ngayDu(ms) {
    const d = new Date(ms);
    return hai(d.getDate()) + '/' + hai(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + hai(d.getHours()) + ':' + hai(d.getMinutes());
  }
  function tgian(ms) {
    const p = Math.floor(ms / 60000);
    if (p < 1) return 'dưới một phút';
    if (p < 60) return p + ' phút';
    const g = Math.floor(p / 60), le = p % 60;
    return le ? g + ' giờ ' + le + ' phút' : g + ' giờ';
  }
  function soChu(n) { return String(Math.abs(n | 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  // MainActivity.co — dung lượng
  function co(b) {
    if (b >= 1073741824) return (b / 1073741824).toFixed(1).replace('.', ',') + ' GB';
    if (b >= 1048576 && b < 10485760) return (b / 1048576).toFixed(1).replace('.', ',') + ' MB';
    if (b >= 1048576) return Math.floor(b / 1048576) + ' MB';
    return Math.max(0, Math.floor(b / 1024)) + ' KB';
  }
  // DsShow.boDau
  const boDau = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[đĐ]/g, 'd').toLowerCase();
  // AnhSang.chuan: chữ thường, chỉ giữ chữ và số
  const chuan = s => String(s || '').normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const ngau = (a, b) => a + Math.random() * (b - a);
  const ngauNguyen = n => Math.floor(Math.random() * n);

  /* ---------- Lưu trữ ---------- */
  const KHO = 'gadio2';
  let S = {};
  try { S = JSON.parse(localStorage.getItem(KHO) || 'null') || null; } catch (x) { S = null; }
  let CU = null; // dữ liệu bản iPhone 1.0, chuyển sang một lần
  if (!S) {
    S = {};
    try { CU = JSON.parse(localStorage.getItem('gadio1') || 'null'); } catch (x) { CU = null; }
  }
  const md = (k, v) => { if (S[k] === undefined) S[k] = v; return S[k]; };
  md('yt', {});            // YeuThich: khoá → lúc gắn sao
  md('daiChinh', null);    // DaiChinh: thứ tự các đài ở màn đầu
  md('daiThem', []);       // DaiChinh.TU_THEM
  md('theGioi', []);       // TheGioi.daThem: [{k, ten, mo, url[], huy, mau}]
  md('ghiChu', []); md('daChuyen', []); md('boSung', []);
  md('vt', {});            // Kho.viTri: uniq → [ms, hết?]
  md('tron', { bat: false, loai: 2, radio: 80, on: 40, anhSang: 80, nhip: 10 });
  md('as', null);          // cài đặt ánh sáng
  md('asSo', null);        // sổ ánh sáng
  md('thu', { ms: 0, loai: 13, giong: 90, nen: 35, xong: false });
  md('tk', { ngay: {}, gio: Array(24).fill(0), ten: {}, tt: 0, nl: 0, soBuoi: 0, soTap: 0, daiNhat: null, batDau: 0 });
  md('giong', { ten: '', toc: 90, cao: 100 });
  md('tai', []);
  md('canAm', false);
  md('cuoi', null);
  md('video', { luot: 0, am: 40 });
  md('note', { mo: 'gan', ganNhat: 0, ds: [] });
  md('canRao', { ds: [], ngay: [], daXoa: { chu: 0, ms: 0, xong: 0, kyLuc: 0 }, mucTieuCuoi: 500 });
  md('dvCu', []);
  let henLuu = 0;
  function luu() { clearTimeout(henLuu); henLuu = setTimeout(luuNgay, 300); }
  function luuNgay() {
    clearTimeout(henLuu);
    try { localStorage.setItem(KHO, JSON.stringify(S)); } catch (x) { log('Không lưu được: ' + x); bao('Bộ nhớ trình duyệt đầy — chưa lưu được'); }
  }
  window.addEventListener('pagehide', luuNgay);
  document.addEventListener('visibilitychange', () => { if (document.hidden) luuNgay(); });

  /* IndexedDB cho tệp tiếng / ảnh (bản ghi, chuông riêng, ảnh note, tập đã tải) */
  let dbP = null;
  function db() {
    if (!dbP) dbP = new Promise((ok, loi) => {
      const r = indexedDB.open('gadio', 1);
      r.onupgradeneeded = () => { r.result.createObjectStore('tep'); };
      r.onsuccess = () => ok(r.result);
      r.onerror = () => loi(r.error);
    });
    return dbP;
  }
  async function tepGhi(k, blob) { const d = await db(); return new Promise((ok, loi) => { const t = d.transaction('tep', 'readwrite'); t.objectStore('tep').put(blob, k); t.oncomplete = ok; t.onerror = () => loi(t.error); }); }
  async function tepDoc(k) { const d = await db(); return new Promise((ok, loi) => { const r = d.transaction('tep').objectStore('tep').get(k); r.onsuccess = () => ok(r.result); r.onerror = () => loi(r.error); }); }
  async function tepXoa(k) { const d = await db(); return new Promise(ok => { const t = d.transaction('tep', 'readwrite'); t.objectStore('tep').delete(k); t.oncomplete = ok; t.onerror = ok; }); }
  const URL_TEP = {};
  async function urlTep(k) {
    if (URL_TEP[k]) return URL_TEP[k];
    const b = await tepDoc(k);
    if (!b) return '';
    return (URL_TEP[k] = URL.createObjectURL(b));
  }
  function quenUrl(k) { if (URL_TEP[k]) { URL.revokeObjectURL(URL_TEP[k]); delete URL_TEP[k]; } }
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });

  function chiaSe(tieuDe, chu) {
    if (navigator.share) { navigator.share({ title: tieuDe, text: chu }).catch(() => { }); return; }
    if (navigator.clipboard) navigator.clipboard.writeText(chu).then(() => bao('Đã chép vào bộ nhớ tạm — dán vào tin nhắn để gửi')).catch(() => bao('Không chép được'));
  }
  // chọn tệp từ máy (thay cho ACTION_GET_CONTENT)
  function chonTep(nhan) {
    return new Promise(ok => {
      const i = document.createElement('input');
      i.type = 'file'; i.accept = nhan; i.style.display = 'none';
      document.body.appendChild(i);
      let xong = false;
      i.onchange = () => { xong = true; const f = i.files && i.files[0]; i.remove(); ok(f || null); };
      window.addEventListener('focus', () => setTimeout(() => { if (!xong) { i.remove(); ok(null); } }, 1500), { once: true });
      i.click();
    });
  }

  /* ---------- Đài, kênh, show (ChuongTrinh, Kenh, KenhChon, DsShow, DaiChinh, YeuThich, TheGioi) ---------- */
  const VOH = 0, VOV = 1, DAI_TG = 8;
  const TEN_DAI = ['VOH', 'VOV', 'Capital', 'Heart', 'Classic FM', 'France Musique', 'WQXR', 'Swiss Classic'];
  const MO_TA_DAI = ['Đài Tiếng nói Nhân dân TP.HCM', 'Đài Tiếng nói Việt Nam', 'Hit Music · London', 'Feel Good · London',
    'Giao hưởng · London', 'Giao hưởng · Paris', 'Giao hưởng · New York', 'Giao hưởng · Zürich'];
  const HUY_DAI = ['VOH', 'VOV', 'CAP', 'HRT', 'CFM', 'FMU', 'WQXR', 'RSC'];
  const THU_TU_DAI = [0, 1, 4, 5, 6, 7, 2, 3];
  const MAU_DAI = ['#E0705C', '#B9524A', '#4F86C6', '#E07A9E', '#6A5ACD', '#3E7C8C', '#8E6BB0', '#C0392B'];
  const mauDai = d => d >= 0 && d < MAU_DAI.length ? MAU_DAI[d] : d === 9 ? '#7FA88A' : '#9C7A54';
  const MAU_TG = ['#C0392B', '#4F86C6', '#3E7C8C', '#8E6BB0', '#B5651D', '#6A8D3A', '#D35F8D', '#5A6E8C', '#9C7A54', '#2E8B7A'];
  function mauTG(id) { let h = 0; for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0; return MAU_TG[(h & 0x7fffffff) % MAU_TG.length]; }

  const VOHJ = 'https://1011337676.vnns.net/-eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.';
  const vohU = (b, p) => [VOHJ + b + '/htvc/' + p + '.adm.tms/playlist.m3u8'];
  const mp3MR = (dai, ma, ten, moTa) => ({ dai, id: ma, ten, moTa, urls: ['https://media-ssl.musicradio.com/' + ma] });
  const rf = (ma, ten, moTa) => ({ dai: 5, id: ma, ten, moTa, urls: ['https://icecast.radiofrance.fr/' + ma + '-midfi.mp3'] });
  const KENH = [
    { dai: 0, id: 'fm999mhz', ten: 'FM 99.9', moTa: 'VOH FM 99.9 MHz', urls: vohU('eyJ1cmkiOiIvaHR2Yy9WT0gtRk05OS45LmFkbS50bXMvIiwiZXhwIjoxOTI0OTI1MjI4fQ.zVLoKcCW3tFLySpEQHcYh11PHIxk2ZE1pj5P-GFIm1I-', 'VOH-FM99.9') },
    { dai: 0, id: 'fm956mhz', ten: 'FM 95.6', moTa: 'VOH FM 95.6 MHz', urls: vohU('eyJ1cmkiOiIvaHR2Yy9WT0gtRk05NS42LmFkbS50bXMvIiwiZXhwIjoxOTI0OTI1MjI4fQ.isr2nlUkXOPGSxT-KT8FcZQFCcXn58RZrCyqoB3zDGg-', 'VOH-FM95.6') },
    { dai: 0, id: 'fm877mhz', ten: 'FM 87.7', moTa: 'VOH FM 87.7 MHz', urls: vohU('eyJ1cmkiOiIvaHR2Yy9WT0gtRk04Ny43LmFkbS50bXMvIiwiZXhwIjoxOTI0OTI1MjI4fQ.uqGbd46T32wvTu5qrL2cOng9Vsf7ZHbSTE10PHpP2bE-', 'VOH-FM87.7') },
    { dai: 0, id: 'am610khz', ten: 'AM 610', moTa: 'VOH AM 610 KHz', urls: vohU('eyJ1cmkiOiIvaHR2Yy9WT0gtQU02MTAuYWRtLnRtcy8iLCJleHAiOjE5MjQ5MjUyMjh9.dAa1es3LlAVnvQ-oLGNBqfEI0yz7fPrjEML_rJAklMQ-', 'VOH-AM610') },
    { dai: 0, id: 'fm925mhz', ten: 'FM 92-92.5', moTa: 'VOH-M FM 92 - 92.5 MHz', urls: vohU('eyJ1cmkiOiIvaHR2Yy9WT0gtRk05Mi41LmFkbS50bXMvIiwiZXhwIjoxOTI0OTI1MjI4fQ.u5XcdU9KljAz3HgehDbCBbNEvSzWNAQTEKkU-DwH2K8-', 'VOH-FM92.5') },
    { dai: 1, id: 'vov1', ten: 'VOV1', moTa: 'VOV1 · Thời sự', urls: ['https://audio-lss.vov.vn/live/vov1.m3u8', 'https://stream.vovlive.vn/vovlive/vov1vov5Vietnamese.sdp_aac/playlist.m3u8'] },
    { dai: 1, id: 'vov2', ten: 'VOV2', moTa: 'VOV2 · Văn hoá – Xã hội', urls: ['https://audio-lss.vov.vn/live/vov2.m3u8', 'https://stream.vovlive.vn/vovlive/vov2.sdp_aac/playlist.m3u8'] },
    { dai: 1, id: 'vov3', ten: 'VOV3', moTa: 'VOV3 · Âm nhạc', urls: ['https://audio-lss.vov.vn/live/vov3.m3u8', 'https://stream.vovlive.vn/vovlive/vov3.sdp_aac/playlist.m3u8'] },
    { dai: 1, id: 'vov4', ten: 'VOV4', moTa: 'VOV4 · Dân tộc', urls: ['https://audio-lss.vov.vn/live/vov4.m3u8'] },
    { dai: 1, id: 'vov5', ten: 'VOV5', moTa: 'VOV5 · Đối ngoại', urls: ['https://audio-lss.vov.vn/live/vov5.m3u8'] },
    { dai: 1, id: 'vov247', ten: 'VOV24/7', moTa: 'VOV24/7 · English', urls: ['https://audio-lss.vov.vn/live/vov24_7.m3u8', 'https://stream.vovlive.vn/vovlive/vov247vov5English.sdp_aac/playlist.m3u8'] },
    { dai: 1, id: 'gthn', ten: 'VOV GT Hà Nội', moTa: 'VOV Giao thông Hà Nội', urls: ['https://play.vovgiaothong.vn/live/gthn/playlist.m3u8', 'https://audio-lss.vov.vn/live/giao_thong_ha_noi.m3u8'] },
    { dai: 1, id: 'gthcm', ten: 'VOV GT TP.HCM', moTa: 'VOV Giao thông TP.HCM', urls: ['https://play.vovgiaothong.vn/live/gthcm/playlist.m3u8', 'https://stream.vovlive.vn/vovlive/vovGTHCM.sdp_aac/playlist.m3u8'] },
    { dai: 1, id: 'mekong', ten: 'VOV Mekong', moTa: 'VOV Mekong FM', urls: ['https://play.vovgiaothong.vn/live/mekong/playlist.m3u8'] },
    mp3MR(2, 'CapitalMP3', 'Capital UK', 'Capital · No.1 Hit Music'),
    mp3MR(2, 'CapitalXTRANationalMP3', 'Capital XTRA', 'Capital XTRA · Hip-hop, R&B'),
    mp3MR(2, 'CapitalDanceMP3', 'Capital Dance', 'Capital Dance'),
    mp3MR(2, 'CapitalChillMP3', 'Capital Chill', 'Capital Chill'),
    mp3MR(3, 'HeartUKMP3', 'Heart UK', 'Heart · Feel Good'),
    mp3MR(3, 'HeartLondonMP3', 'Heart London', 'Heart London'),
    mp3MR(3, 'Heart70sMP3', 'Heart 70s', 'Heart 70s'),
    mp3MR(3, 'Heart80sMP3', 'Heart 80s', 'Heart 80s'),
    mp3MR(3, 'Heart90sMP3', 'Heart 90s', 'Heart 90s'),
    mp3MR(3, 'Heart00sMP3', 'Heart 00s', 'Heart 00s'),
    mp3MR(3, 'HeartDanceMP3', 'Heart Dance', 'Heart Dance'),
    mp3MR(3, 'HeartXmasMP3', 'Heart Xmas', 'Heart Christmas'),
    mp3MR(4, 'ClassicFMMP3', 'Classic FM', "Classic FM · The World's Greatest Music"),
    mp3MR(4, 'ClassicFMCalmMP3', 'Classic FM Calm', 'Classic FM Calm · nhẹ, thư giãn'),
    mp3MR(4, 'ClassicFMMoviesMP3', 'Classic FM Movies', 'Classic FM Movies · nhạc phim'),
    rf('francemusique', 'France Musique', 'France Musique · Radio France'),
    rf('francemusiqueclassiqueplus', 'Classique Plus', 'France Musique · Classique Plus'),
    rf('francemusiquebaroque', 'Baroque', 'France Musique · Baroque'),
    rf('francemusiqueopera', 'Opéra', 'France Musique · Opéra'),
    rf('francemusiqueconcertsradiofrance', 'Concerts', 'France Musique · Concerts Radio France'),
    { dai: 6, id: 'wqxr', ten: 'WQXR', moTa: 'WQXR 105.9 · New York', urls: ['https://stream.wqxr.org/wqxr'] },
    { dai: 6, id: 'operavore', ten: 'Operavore', moTa: 'WQXR Operavore · opera', urls: ['https://stream.wqxr.org/operavore'] },
    { dai: 7, id: 'rsc', ten: 'Swiss Classic', moTa: 'Radio Swiss Classic', urls: ['https://stream.srg-ssr.ch/srgssr/rsc_de/mp3/128', 'https://stream.srg-ssr.ch/m/rsc_de/mp3_128'] }
  ];
  const KENH_CHON = [
    { dai: DAI_TG, id: '96225a38-0601-11e8-ae97-52543be04c81', ten: "1.FM - Otto's Baroque Music Radio", moTa: 'Nhạc thính phòng cả ngày, bà bầu và trẻ em nghe càng tốt kkkk',
      urls: ['https://strm112.1.fm/baroque_mobile_mp3', 'http://strm112.1.fm/baroque_mobile_mp3'], nuoc: 'CH' },
    { dai: DAI_TG, id: '01042cd5-5fa0-4667-a023-283cb8aafc92', ten: 'Top Hits', moTa: 'Nhạc Mỹ mới, ngon hơn Spotify vì có biên tập viên chọn dùm kkkk',
      urls: ['https://api.onlyhit.us/tophits', 'https://cdn.onlyhitsradio.net/tophits'], nuoc: 'US' },
    { dai: DAI_TG, id: 'ae209b3a-d20a-48f2-b303-22d68e385bf4', ten: 'Absolut Relax', moTa: 'Kênh tui thích nhất, vì nhạc vibe tích cực được lựa chọn qua đôi tai của biên tập viên âm nhạc',
      urls: ['https://absolut-relax.live-sm.absolutradio.de/absolut-relax/stream/aacp?maxvbr=3', 'https://absolut-relax.live-sm.absolutradio.de/absolut-relax', 'https://edge19.live-sm.absolutradio.de/absolut-relax/stream/aacp'], nuoc: 'DE' },
    { dai: DAI_TG, id: 'd1a54d2e-623e-4970-ab11-35f7b56c5ec3', ten: 'Classic Vinyl HD', moTa: 'Chỗ phát nhạc xưa Mỹ, tui ghiền lắm kkk',
      urls: ['https://icecast.walmradio.com:8443/classic'], nuoc: 'US' }
  ];
  const laTG = k => k && k.dai === DAI_TG;
  const huyK = k => k.dai >= 0 && k.dai < HUY_DAI.length ? HUY_DAI[k.dai] : (k.nuoc || 'WEB');
  function huyKenh(k) {
    if (k.dai === VOH) return k.ten.substring(k.ten.indexOf(' ') + 1);
    if (k.dai === VOV) return k.ten.startsWith('VOV GT') ? 'GT' : k.ten.length <= 6 ? k.ten : 'VOV';
    return huyK(k);
  }
  const kenhCua = d => KENH.filter(k => k.dai === d);
  const KCACHE = {}; // kênh thế giới gặp khi tìm
  function kenhTheoId(id) {
    if (!id) return null;
    return KENH.find(k => k.id === id) || KENH_CHON.find(k => k.id === id) || S.theGioi.find(k => k.id === id) || KCACHE[id] || null;
  }
  const kenhChonCo = id => KENH_CHON.some(k => k.id === id);
  const gonTen = s => boDau(s).replace(/[^a-z0-9]/g, '');
  const kenhChonTrung = k => !!k && (kenhChonCo(k.id) || KENH_CHON.some(c => gonTen(c.ten) === gonTen(k.ten)));

  /* Show (ChuongTrinh) */
  const SHOW = DS.show.map(x => {
    const dai = x.d != null ? x.d : x.nguon === 'voh' ? 0 : x.nguon === 'vov' ? 1 : x.dai;
    return { dai, id: x.s, kenh: x.nhom, ten: x.ten, trang: x.trang || x.id || '', guid: x.guid || '', nguon: x.nguon };
  });
  const SHOW_MAP = {};
  SHOW.forEach(s => { SHOW_MAP[s.id] = s; });
  const showCua = d => SHOW.filter(s => s.dai === d);
  const kenhDu = c => c.dai === VOH ? 'VOH ' + c.kenh : TEN_DAI[c.dai] + ' · ' + c.kenh;
  const huyShow = c => c.dai === VOH ? (c.kenh.startsWith('AM') ? 'AM' : 'FM') : c.dai === VOV ? 'VOV' : 'POD';
  function laBxh(ten) {
    const t = ' ' + boDau(ten) + ' ';
    if (t.indexOf('xep hang') >= 0 || t.indexOf('lan song xanh') >= 0 || t.indexOf('billboard') >= 0) return true;
    return t.split(/[^a-z0-9]+/).some(w => w === 'top' || w === 'hit' || w === 'hits' || w === 'chart' || w === 'charts');
  }
  const NGUON_DAI = d => d === VOH ? 'bản sẵn trong app · tập mới cập nhật mỗi 6 giờ' : d === VOV ? 'bản sẵn trong app (VOV+ và vovlive.vn) · tập mới cập nhật mỗi 6 giờ' : 'podcast chọn sẵn trong app';

  /* Yêu thích (YeuThich) — khoá: k<id kênh> | s<id show> */
  const ytCo = kh => S.yt[kh] != null;
  const ytLuc = kh => S.yt[kh] || 0;
  function ytDao(kh) { if (ytCo(kh)) { delete S.yt[kh]; luu(); return false; } S.yt[kh] = now(); luu(); return true; }

  /* Thứ tự các đài ở màn đầu (DaiChinh) — ▶ Radio trên iPhone mở YouTube ngoài */
  const KHOA_YT = 'yt';
  const khoaDai = d => 'd' + d;
  function hopLeKhoa(k) {
    if (k === KHOA_YT) return true;
    if (!k || k.length < 2) return false;
    if (k[0] === 'k') return true;
    if (k[0] !== 'd') return false;
    const d = +k.slice(1);
    return d >= 0 && d < TEN_DAI.length;
  }
  function daiMacDinh() {
    const v = [];
    let i = 0;
    for (; i < THU_TU_DAI.length; i++) { v.push(khoaDai(THU_TU_DAI[i])); if (THU_TU_DAI[i] === VOV) { i++; break; } }
    v.push(KHOA_YT);
    KENH_CHON.forEach(k => v.push('k' + k.id));
    KENH.filter(k => ytCo('k' + k.id) && v.indexOf('k' + k.id) < 0).sort((a, b) => ytLuc('k' + a.id) - ytLuc('k' + b.id)).forEach(k => v.push('k' + k.id));
    for (; i < THU_TU_DAI.length; i++) v.push(khoaDai(THU_TU_DAI[i]));
    return v;
  }
  function daiChinh() {
    if (!S.daiChinh) { S.daiChinh = daiMacDinh(); luu(); }
    const v = S.daiChinh.filter((k, i, a) => hopLeKhoa(k) && a.indexOf(k) === i);
    for (let i = 0; i < THU_TU_DAI.length; i++) {
      const k = khoaDai(THU_TU_DAI[i]);
      if (v.indexOf(k) >= 0) continue;
      let sau = -1;
      for (let j = i - 1; j >= 0 && sau < 0; j--) sau = v.indexOf(khoaDai(THU_TU_DAI[j]));
      v.splice(sau + 1, 0, k);
    }
    if (v.indexOf(KHOA_YT) < 0) v.splice(v.indexOf(khoaDai(VOV)) + 1, 0, KHOA_YT);
    S.daiChinh = v;
    return v;
  }
  const daiCo = kh => daiChinh().indexOf(kh) >= 0;
  function choChenDai() {
    const v = daiChinh();
    for (let i = v.length - 1; i >= 0; i--) if (v[i][0] === 'k' || v[i] === KHOA_YT) return i + 1;
    const i = v.indexOf(khoaDai(VOV));
    return i >= 0 ? i + 1 : v.length;
  }
  function daiDao(k) {
    const kh = 'k' + k.id, v = daiChinh();
    const i = v.indexOf(kh);
    let moi;
    if (i >= 0) {
      v.splice(i, 1); moi = false;
      const j = S.daiThem.indexOf(kh);
      if (j >= 0) { S.daiThem.splice(j, 1); if (tgCo(k.id)) tgBo(k.id); }
      if (ytCo(kh)) delete S.yt[kh];
    } else {
      v.splice(choChenDai(), 0, kh); moi = true;
      if (laTG(k) && !kenhChonCo(k.id) && !tgCo(k.id)) { tgThem(k); if (tgCo(k.id) && S.daiThem.indexOf(kh) < 0) S.daiThem.push(kh); }
      if (!ytCo(kh)) S.yt[kh] = now();
    }
    luu();
    log(moi ? 'Gắn sao một kênh (vào nhóm Các đài)' : 'Bỏ sao một kênh (rời nhóm Các đài)');
    return moi;
  }
  function daiBoKenh(id) {
    const kh = 'k' + id, v = daiChinh(), i = v.indexOf(kh);
    if (i < 0) return;
    v.splice(i, 1);
    const j = S.daiThem.indexOf(kh); if (j >= 0) S.daiThem.splice(j, 1);
    if (ytCo(kh)) delete S.yt[kh];
    luu();
  }
  function daiDatThuTu(moi) {
    const cu = daiChinh();
    const v = [];
    moi.forEach(k => { if (k && cu.indexOf(k) >= 0 && v.indexOf(k) < 0) v.push(k); });
    if (!v.length) return false;
    cu.forEach((k, i) => {
      if (v.indexOf(k) >= 0) return;
      let sau = -1;
      for (let j = i - 1; j >= 0 && sau < 0; j--) sau = v.indexOf(cu[j]);
      v.splice(sau + 1, 0, k);
    });
    S.daiChinh = v; luu();
    return true;
  }

  /* Đài thế giới đã thêm (TheGioi) */
  const TOI_DA_THEM = 60;
  const tgCo = id => S.theGioi.some(k => k.id === id);
  function tgThem(k) {
    if (tgCo(k.id)) return 'Đã có "' + k.ten + '" ở màn đầu rồi';
    if (S.theGioi.length >= TOI_DA_THEM) return 'Đã đủ ' + TOI_DA_THEM + ' đài — bỏ bớt rồi thêm';
    S.theGioi.push({ dai: DAI_TG, id: k.id, ten: k.ten, moTa: k.moTa, urls: k.urls.slice(), nuoc: k.nuoc || '' });
    luu();
    return 'Đã thêm "' + k.ten + '" vào màn đầu';
  }
  function tgBo(id) {
    const i = S.theGioi.findIndex(k => k.id === id);
    if (i < 0) return 'Không thấy đài';
    const k = S.theGioi.splice(i, 1)[0];
    luu();
    return 'Đã bỏ "' + k.ten + '" khỏi màn đầu';
  }
  function tgLenDau(id) { const i = S.theGioi.findIndex(k => k.id === id); if (i > 0) { S.theGioi.unshift(S.theGioi.splice(i, 1)[0]); luu(); } }
  const tgViTri = id => S.theGioi.findIndex(k => k.id === id);
  function kimKenh(k) {
    if (laTG(k)) { const i = tgViTri(k.id), n = S.theGioi.length; return i >= 0 ? (i + 1) / (n + 1) : 0.5; }
    if (k.dai === VOH) {
      const f = parseInt(k.id.replace(/\D/g, ''), 10) / 10;
      return f >= 88 && f <= 108 ? (f - 88) / 20 : 0.5;
    }
    const ds = kenhCua(k.dai), i = ds.indexOf(k);
    return i >= 0 ? (i + 1) / (ds.length + 1) : 0.5;
  }

  /* Chuyển dữ liệu từ bản iPhone 1.0 (chạy trước khi có mã nguồn mới) */
  function chuyenTuBanCu() {
    if (!CU) return;
    try {
      const doiK = { voh999: 'fm999mhz', voh956: 'fm956mhz', voh877: 'fm877mhz', voh925: 'fm925mhz', voh610: 'am610khz', vovgthcm: 'gthcm', vovgthn: 'gthn', vovmekong: 'mekong', swissclassic: 'rsc' };
      (CU.yt || []).forEach(kh => {
        if (kh[0] === 's') S.yt[kh] = now();
        else if (kh[0] === 'k') { const id = doiK[kh.slice(1)] || kh.slice(1); if (kenhTheoId(id)) S.yt['k' + id] = now(); }
      });
      (CU.theGioi || []).forEach(w => { if (w && w.k && w.url) S.theGioi.push({ dai: DAI_TG, id: w.k.replace(/^w/, ''), ten: w.ten, moTa: w.mo || '', urls: [w.url], nuoc: '' }); });
      (CU.ghiChu || []).forEach(g => {
        const id = +String(g.id).replace(/\D/g, '') || now();
        S.ghiChu.push({ id, chu: g.chu || '', trucTiep: !!g.k, kenhId: doiK[g.k] || g.k || '', tenKenh: g.nguon || '', dangPhat: '', dai: g.k ? -1 : (g.s ? (SHOW_MAP[g.s] || {}).dai : -1),
          uniq: g.u || '', showId: g.s || 0, tenShow: '', tieuDe: g.ep ? g.ep.t : '', url: g.ep ? g.ep.a || '' : '', viTri: g.u ? (g.ms || 0) : -1, nguonCu: g.nguon || '' });
      });
      if (CU.tk) S.tk = Object.assign(S.tk, CU.tk, { batDau: 0 });
      if (CU.tron) S.tron = Object.assign(S.tron, CU.tron);
      if (CU.thu) S.thu = Object.assign(S.thu, CU.thu);
      if (CU.giong) S.giong = Object.assign(S.giong, CU.giong);
      if (CU.vt) Object.keys(CU.vt).forEach(u => { S.vt[u] = [CU.vt[u], CU.daNghe && CU.daNghe[u] ? 1 : 0]; });
      S.chuyenCu = CU.as || null; // ánh sáng chuyển ở phần ánh sáng
      log('Đã chuyển dữ liệu từ bản iPhone 1.0');
    } catch (x) { log('Chuyển dữ liệu bản cũ hỏng: ' + x.message); }
    luu();
  }
  chuyenTuBanCu();

  /* ---------- Âm thanh: phần tử phát ---------- */
  function lamAudio() {
    const a = document.createElement('audio');
    a.setAttribute('playsinline', '');
    a.setAttribute('webkit-playsinline', '');
    a.preload = 'auto';
    document.body.appendChild(a);
    return a;
  }
  const au = lamAudio();     // radio / tập nghe lại
  const auAs = lamAudio();   // câu ánh sáng, chuông, nghe lại bản ghi
  const auThu = lamAudio();  // Một Lá Thư
  const auNote = lamAudio(); // ghi âm trong note
  const IM = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
  let moKhoa = false;
  function moKhoaAm() {
    if (moKhoa) return;
    moKhoa = true;
    [auAs, auThu, auNote].forEach(a => { if (!a.getAttribute('src')) { a.src = IM; a.play().then(() => a.pause()).catch(() => { }); } });
    amCtx();
  }
  document.addEventListener('pointerdown', moKhoaAm, { capture: true });
  document.addEventListener('touchend', () => { const c = ctxA; if (c && c.state !== 'running') c.resume().catch(() => { }); }, { capture: true, passive: true });
  let ctxA = null;
  function amCtx() {
    if (!ctxA) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      ctxA = new C();
    }
    if (ctxA.state !== 'running') ctxA.resume().catch(() => { });
    return ctxA;
  }

  /* ---------- Trình phát chính (PhatNhac) ---------- */
  const RANH = 0, DANG_NAP = 1, DANG_PHAT = 2, TAM_DUNG = 3, HET = 4, LOI = 5;
  const P = { cur: null, tt: RANH, loi: '', batDau: 0, daNghe: 0, urlIdx: 0, cho: false, ghiChu: '' };
  // P.cur: { k: kênh } hoặc { c: show, t: tập } hoặc { y: bài ▶ Radio }
  const coTap = () => !!P.cur;
  const laTrucTiep = () => !!(P.cur && P.cur.k);
  const dangChay = () => P.tt === DANG_PHAT || P.tt === DANG_NAP;
  const radioChay = () => P.cur && dangChay();
  function viTriMs() {
    if (!P.cur) return 0;
    if (P.cur.k) return P.tt === DANG_PHAT ? P.daNghe + (now() - P.batDau) : P.daNghe;
    if (P.cur.y) return ytViTri();
    return Math.round((au.currentTime || 0) * 1000);
  }
  const tongMs = () => P.cur && P.cur.y ? ytTong() : P.cur && P.cur.t && isFinite(au.duration) ? Math.round(au.duration * 1000) : 0;
  const dangKeu = () => !!P.cur && (P.cur.y ? YTP.tt === 1 : !au.paused);
  function apAmLuong() {
    let v = (S.tron.radio == null ? 80 : S.tron.radio) / 100;
    if (AS.doc && A_().ha) v *= Math.max(0, A_().mucHa) / 100;
    if (henG.mo != null) v *= henG.mo;
    au.volume = Math.max(0, Math.min(1, v));
    // iPhone bỏ qua volume của <audio>: chỉ tắt tiếng được khi cần hạ hẳn
    au.muted = isIOS && ((AS.doc && A_().ha && A_().mucHa < 35) || (henG.mo != null && henG.mo < 0.3));
    if (P.cur && P.cur.y) ytAm(Math.max(0, Math.min(1, v)), au.muted);
  }
  function datNguon(url) { au.src = url; au.load(); }
  function choiAu() {
    apAmLuong();
    const p = au.play();
    if (p && p.catch) p.catch(e => { log('Phát: ' + e.name + ' ' + e.message); if (e.name === 'NotAllowedError') { P.tt = TAM_DUNG; doi('phat'); } });
  }
  function batDauPhat(cur) {
    dongBuoi();
    dungThuNeuCan();
    if (NOTE_NGHE.ma) thoiNgheNote();
    if (P.cur && P.cur.y && !cur.y) ytDung(true);
    if (cur.y && P.cur && !P.cur.y) { au.pause(); au.removeAttribute('src'); au.load(); }
    P.cur = cur; P.tt = DANG_NAP; P.loi = ''; P.batDau = now(); P.daNghe = 0; P.urlIdx = 0; P.cho = false;
  }
  function moKenh(k) {
    batDauPhat({ k });
    datNguon(k.urls[0]);
    choiAu();
    S.cuoi = { k: k.id };
    if (laTG(k) && !kenhTheoId(k.id)) KCACHE[k.id] = k;
    capPhien(); luu(); doi('phat');
    batNoiNeuCan();
    log('Mở kênh ' + (laTG(k) ? k.ten : k.moTa));
  }
  async function moTap(c, t, tuMs) {
    batDauPhat({ c, t });
    S.cuoi = { s: c.id, t: { u: t.u, t: t.t, mo: t.mo, a: t.a, q: t.q, ngay: t.ngay, giay: t.giay } };
    capPhien(); doi('phat');
    let url = '';
    const tai = S.tai.find(x => x.u === t.u && x.tt === XONG);
    if (tai) url = await urlTep('tai:' + t.u).catch(() => '');
    if (!url) url = t.a || await layAudioVoh(t);
    if (!P.cur || P.cur.t !== t) return;
    if (!url) { P.tt = LOI; P.loi = 'Tập này chưa có tệp tiếng — thử lại sau'; doi('phat'); return; }
    t.a = t.a || url;
    datNguon(url);
    const v = S.vt[t.u];
    const vt = tuMs != null ? tuMs : v && !v[1] ? v[0] : 0;
    if (vt > 3000) au.addEventListener('loadedmetadata', function tua() { try { au.currentTime = vt / 1000; } catch (x) { } au.removeEventListener('loadedmetadata', tua); });
    choiAu();
    luu();
    batNoiNeuCan();
    log('Mở tập "' + t.t + '" của ' + c.ten);
  }
  async function layAudioVoh(t) {
    if (!t.q) return '';
    try {
      const r = await fetch('https://api5.voh.com.vn/api/Radios/GetRadioDetail?uniqId=' + encodeURIComponent(t.q));
      const j = await r.json();
      return ((j.data || {}).radioDetail || {}).audioUrl || '';
    } catch (x) { log('Lấy tệp tiếng VOH: ' + x.message); return ''; }
  }
  function tamDung() {
    if (!P.cur) return;
    if (P.cur.k) P.daNghe = viTriMs();
    if (P.cur.y) ytDung(); else au.pause();
    P.tt = TAM_DUNG;
    dongBuoi(); dungNoiNeuCan();
    doi('phat');
  }
  function tiepTuc() {
    if (!P.cur) return;
    if (P.cur.y) {
      if (P.tt === HET) ytTua(0);
      if (P.tt === LOI) { phatYt(P.cur.y, 0); return; }
      P.tt = DANG_NAP; P.batDau = now(); ytChoi();
      capPhien(); batNoiNeuCan(); doi('phat');
      return;
    }
    if (P.cur.k) { P.tt = DANG_NAP; datNguon(P.cur.k.urls[P.urlIdx] || P.cur.k.urls[0]); }
    else if (P.tt === HET) { try { au.currentTime = 0; } catch (x) { } }
    P.batDau = now();
    choiAu();
    if (P.tt !== DANG_PHAT) P.tt = DANG_NAP;
    capPhien(); batNoiNeuCan(); doi('phat');
  }
  function batTat() {
    if (!P.cur) {
      const c = S.cuoi;
      if (c && c.k && kenhTheoId(c.k)) moKenh(kenhTheoId(c.k));
      else if (c && c.s && c.t) { const sh = SHOW_MAP[c.s]; if (sh) moTap(sh, ganTap(sh, c.t)); }
      else if (c && c.y && c.y.id) phatMucYt(c.y);
      return;
    }
    if (dangChay()) tamDung(); else tiepTuc();
  }
  function dungHan() {
    if (P.cur && P.cur.t) luuViTri();
    if (P.cur && P.cur.y) ytDung(true);
    au.pause(); au.removeAttribute('src'); au.load();
    dongBuoi();
    P.cur = null; P.tt = RANH;
    tatNoi(); huyHen();
    luu(); doi('phat');
  }
  function luuViTri(het) {
    if (!P.cur || !P.cur.t) return;
    const ms = het ? 0 : Math.round((au.currentTime || 0) * 1000);
    S.vt[P.cur.t.u] = [ms, het ? 1 : 0];
    luu();
  }
  const auLa = () => !(P.cur && P.cur.y);
  au.addEventListener('playing', () => { if (!auLa()) return; if (P.cur && P.cur.k && P.tt !== DANG_PHAT) P.batDau = now(); P.tt = DANG_PHAT; P.cho = false; doi('phat'); });
  au.addEventListener('waiting', () => { if (!auLa()) return; if (P.tt === DANG_PHAT) { P.cho = true; doi('phat'); } });
  au.addEventListener('pause', () => { if (!auLa()) return; if (P.tt === DANG_PHAT && !au.ended && !AS.tamRadio && !henG.dangTat) { if (P.cur && P.cur.k) P.daNghe = viTriMs(); P.tt = TAM_DUNG; dongBuoi(); doi('phat'); } });
  au.addEventListener('ended', () => {
    if (!P.cur || !auLa()) return;
    P.tt = HET;
    if (P.cur.t) { luuViTri(true); S.tk.soTap++; luu(); }
    dongBuoi(); dungNoiNeuCan(); doi('phat');
  });
  au.addEventListener('error', () => {
    if (!P.cur || !auLa() || !au.getAttribute('src')) return;
    const e = au.error;
    log('Lỗi phát (' + (e ? e.code : '?') + '): ' + au.currentSrc.slice(0, 120));
    if (P.cur.k && P.urlIdx + 1 < P.cur.k.urls.length) { P.urlIdx++; datNguon(P.cur.k.urls[P.urlIdx]); choiAu(); return; }
    P.tt = LOI;
    P.loi = P.cur.k ? 'Kênh đang không phát được — thử lại sau, hoặc chọn kênh khác' : 'Tập này không phát được — thử lại sau';
    dongBuoi(); doi('phat');
  });
  au.addEventListener('timeupdate', () => {
    if (P.cur && P.cur.t && au.currentTime > 2) {
      const ms = Math.round(au.currentTime * 1000), v = S.vt[P.cur.t.u];
      if (!v || Math.abs(v[0] - ms) > 5000) { S.vt[P.cur.t.u] = [ms, 0]; luu(); }
    }
  });
  if ('mediaSession' in navigator) {
    const ms = navigator.mediaSession;
    try {
      ms.setActionHandler('play', () => { if (!dangChay()) batTat(); });
      ms.setActionHandler('pause', () => { if (dangChay()) batTat(); });
      ms.setActionHandler('seekbackward', () => tua(-30000));
      ms.setActionHandler('seekforward', () => tua(30000));
      ms.setActionHandler('stop', () => dungHan());
      ms.setActionHandler('nexttrack', () => { if (P.cur && P.cur.y) ytChuyen(true); });
      ms.setActionHandler('previoustrack', () => { if (P.cur && P.cur.y) ytChuyen(false); });
    } catch (x) { }
  }
  function capPhien(tieuDe, nguoi) {
    if (!('mediaSession' in navigator)) return;
    try {
      const c = P.cur;
      navigator.mediaSession.metadata = new MediaMetadata({
        title: tieuDe || (c ? (c.k ? (laTG(c.k) ? c.k.ten : c.k.moTa) : c.y ? c.y.t || '▶ Radio' : c.t.t) : 'Gadio'),
        artist: nguoi || (c ? (c.k ? 'Trực tiếp · Gadio' : c.y ? c.y.k || '▶ Radio' : c.c.ten) : 'Gadio'),
        album: 'Gadio',
        artwork: [{ src: 'icon-512.png', sizes: '512x512', type: 'image/png' }]
      });
    } catch (x) { }
  }
  function tua(ms) { if (P.cur && P.cur.y) { ytTua(ytViTri() + ms); doi('phat'); return; } if (!P.cur || !P.cur.t) return; try { au.currentTime = Math.max(0, au.currentTime + ms / 1000); } catch (x) { } doi('phat'); }
  function tuaToi(ms) { if (P.cur && P.cur.y) { ytTua(ms); return; } if (!P.cur || !P.cur.t) return; try { au.currentTime = Math.max(0, ms / 1000); } catch (x) { } }
  function trangThaiNgan() {
    switch (P.tt) {
      case DANG_NAP: return 'Đang nạp…';
      case DANG_PHAT: return laTrucTiep() ? 'Đang phát trực tiếp' : 'Đang phát ' + gio(viTriMs());
      case TAM_DUNG: return laTrucTiep() ? 'Tạm dừng' : 'Tạm dừng ở ' + gio(viTriMs());
      case HET: return laTrucTiep() ? 'Kênh ngưng phát' : 'Đã nghe hết';
      case LOI: return 'Lỗi — mở để xem';
      default: return '';
    }
  }

  /* ---------- Hẹn giờ tắt (HenTat) ---------- */
  const henG = { het: 0, mo: null, dangTat: false };
  const NHO_DAN_MS = 10000;
  function datHenMs(ms) { henG.het = now() + Math.max(0, ms); henG.mo = null; apAmLuong(); log('Hẹn giờ tắt: tắt lúc ' + gioChu(new Date(henG.het))); }
  function huyHen() { const co = henG.het > 0; henG.het = 0; henG.mo = null; apAmLuong(); capAmNoi(); if (co) log('Bỏ hẹn giờ tắt'); }
  const henCo = () => henG.het > 0;
  function henConLai() { return henG.het ? Math.max(0, henG.het - now()) : -1; }
  function demNguoc(ms) {
    const s = Math.floor((Math.max(0, ms) + 999) / 1000), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, g = s % 60;
    return h > 0 ? h + ':' + hai(m) + ':' + hai(g) : m + ':' + hai(g);
  }
  function henTrangThai() {
    const con = henConLai();
    if (con < 0) return '';
    if (con < NHO_DAN_MS) return 'Hẹn giờ tắt: tới giờ, tiếng đang nhỏ dần…';
    return 'Hẹn giờ tắt lúc ' + gioChu(new Date(henG.het)) + ' · còn ' + demNguoc(con);
  }
  function kiemHen() {
    if (!henG.het) return;
    const con = henG.het - now();
    if (con <= 0) {
      henG.dangTat = true;
      if (P.cur && dangChay()) tamDung();
      if (THU.chay) thuTamDung();
      if (AS.doc) dungCau();
      tatNoi();
      henG.dangTat = false;
      huyHen();
      log('Hẹn giờ tắt: đã tắt');
      bao('Đã tắt theo hẹn giờ — ngủ ngon nha');
      doi('phat');
    } else if (con <= NHO_DAN_MS) { henG.mo = con / NHO_DAN_MS; apAmLuong(); capAmNoi(); }
  }

  /* ---------- Sổ nghe (SoNghe) — đếm giây nghe ---------- */
  let buoi = null;
  function demGiay() {
    if (!P.cur || P.tt !== DANG_PHAT || P.cho || !dangKeu()) return;
    const d = new Date(), k = ngayKhoa(d), tk = S.tk;
    if (!tk.batDau) tk.batDau = now();
    tk.ngay[k] = (tk.ngay[k] || 0) + 1000;
    tk.gio[d.getHours()] = (tk.gio[d.getHours()] || 0) + 1000;
    const ten = P.cur.k ? (laTG(P.cur.k) ? P.cur.k.ten : P.cur.k.moTa) : P.cur.y ? '▶ Radio' : P.cur.c.ten;
    tk.ten[ten] = (tk.ten[ten] || 0) + 1000;
    if (P.cur.k) tk.tt += 1000; else tk.nl += 1000;
    if (!buoi) { buoi = { ms: 0, ten, bd: now() }; tk.soBuoi++; }
    buoi.ms += 1000;
    if (!tk.daiNhat || buoi.ms > tk.daiNhat.ms) tk.daiNhat = { ms: buoi.ms, ten, bd: buoi.bd };
    if (buoi.ms % 15000 === 0) luu();
  }
  function dongBuoi() { if (buoi) { buoi = null; luu(); } }

  /* ---------- ▶ Radio (YouTube) — Yt, YtApi, SoYt, CauYt ----------
     Bản Android gọi thẳng máy chủ YouTube. Trang web trên iPhone không gọi thẳng được (YouTube chặn trang lạ),
     nên: TÌM / DANH SÁCH / KÊNH lấy qua các máy chủ Piped công khai (tự đổi máy khi một máy hỏng),
     còn TIẾNG phát bằng trình phát YouTube chính thức nhúng ngay trong Gadio. */
  const VIDEO = 0, DS_YT = 1, KENH_YT = 2;
  const TIEN_TO_YT = 'yt:';
  const MAY_PIPED = [
    'https://api.piped.private.coffee', 'https://pipedapi.ducks.party', 'https://pipedapi.kavin.rocks', 'https://pipedapi-libre.kavin.rocks',
    'https://pipedapi.leptons.xyz', 'https://pipedapi.nosebs.ru', 'https://pipedapi.adminforge.de', 'https://api.piped.yt',
    'https://pipedapi.drgns.space', 'https://pipedapi.owo.si', 'https://piped-api.codespace.cz', 'https://pipedapi.reallyaweso.me',
    'https://pipedapi.darkness.services', 'https://pipedapi.orangenet.cc', 'https://piped-api.privacy.com.de'
  ];
  md('ytSo', { gan: [], luu: [], tim: [], hang: [], vi: -1, nl: '', nm: '', nt: '', tiep: null, tu: true });
  md('ytMay', '');
  const SOY = S.ytSo;
  if (S.ytTim) { S.ytTim.forEach(q => { if (SOY.tim.indexOf(q) < 0) SOY.tim.push(q); }); SOY.tim.length = Math.min(SOY.tim.length, 8); delete S.ytTim; }

  const laMaYt = s => typeof s === 'string' && /^[A-Za-z0-9_-]{11}$/.test(s);
  const anhVideo = id => laMaYt(id) ? 'https://i.ytimg.com/vi/' + id + '/mqdefault.jpg' : '';
  const gioYt = giay => { const h = Math.floor(giay / 3600), m = Math.floor(giay / 60) % 60, s = giay % 60; const ms = (h > 0 && m < 10 ? '0' : '') + m + ':' + hai(s); return h > 0 ? h + ':' + ms : ms; };
  const laMix = id => !!id && id.indexOf('RD') === 0;
  const LOC = '\u001f';
  const chuTim = ma => { const j = ma.indexOf(LOC); return j < 0 ? ma : ma.slice(0, j); };
  const locTim = ma => { const j = ma.indexOf(LOC); if (j < 0) return 0; const k = parseInt(ma.slice(j + 1), 10); return k > 0 && k < 4 ? k : 0; };

  /* Ảnh: Piped trả ảnh qua máy của họ — đổi về ảnh gốc của YouTube cho chắc */
  function anhGoc(u) {
    if (!u) return '';
    try {
      const x = new URL(u);
      const h = x.searchParams.get('host');
      if (h) { x.searchParams.delete('host'); u = 'https://' + h + x.pathname + (x.search || ''); }
    } catch (e) { return ''; }
    return /^https:\/\/([\w-]+\.)*(ytimg\.com|ggpht\.com|googleusercontent\.com)\//.test(u) ? u : '';
  }
  const thamSo = (u, ten) => { const m = String(u || '').match(new RegExp('[?&]' + ten + '=([^&#]+)')); try { return m ? decodeURIComponent(m[1]) : ''; } catch (e) { return ''; } };
  const soGon = n => n >= 1e9 ? (n / 1e9).toFixed(1).replace('.0', '').replace('.', ',') + ' tỷ' : n >= 1e6 ? (n / 1e6).toFixed(1).replace('.0', '').replace('.', ',') + ' Tr'
    : n >= 1e3 ? Math.round(n / 1e3) + ' N' : String(n);
  function dichNgay(s) {
    if (!s) return '';
    const DV = { second: 'giây', minute: 'phút', hour: 'giờ', day: 'ngày', week: 'tuần', month: 'tháng', year: 'năm' };
    const m = String(s).match(/(\d+)\s+(second|minute|hour|day|week|month|year)s?\s+ago/i);
    if (!m) return '';
    return (/stream/i.test(s) ? 'phát trực tiếp ' : '') + m[1] + ' ' + DV[m[2].toLowerCase()] + ' trước';
  }

  /* Một mục: { l: loại, id, t: tiêu đề, k: kênh, ki: mã kênh, g: giây, phu, a: ảnh, live } — như Yt.Muc */
  function mucTuPiped(x) {
    if (!x || !x.url) return null;
    if (x.type === 'stream') {
      const id = thamSo(x.url, 'v');
      if (!laMaYt(id) || x.isShort) return null;
      const m = { l: VIDEO, id, t: x.title || '', k: x.uploaderName || '', ki: (x.uploaderUrl || '').replace(/^\/channel\//, ''), g: x.duration > 0 ? x.duration : 0, a: anhVideo(id) };
      const b = [];
      if (x.views > 0) b.push(soGon(x.views) + ' lượt xem');
      const n = dichNgay(x.uploadedDate);
      if (n) b.push(n);
      m.phu = b.join(' · ');
      if (x.duration === -1) m.live = true;
      return m;
    }
    if (x.type === 'playlist') {
      const id = thamSo(x.url, 'list');
      if (!id) return null;
      return { l: DS_YT, id, t: x.name || '', k: x.uploaderName || '', ki: (x.uploaderUrl || '').replace(/^\/channel\//, ''), g: 0,
        phu: x.videos > 0 ? x.videos + ' bài' : '', a: anhGoc(x.thumbnail) };
    }
    if (x.type === 'channel') {
      const id = (x.url || '').replace(/^\/channel\//, '');
      if (!/^UC/.test(id)) return null;
      const b = [];
      if (x.subscribers > 0) b.push(soGon(x.subscribers) + ' người theo dõi');
      if (x.videos > 0) b.push(x.videos + ' video');
      return { l: KENH_YT, id, t: x.name || '', k: '', ki: '', g: 0, phu: b.join(' · '), a: anhGoc(x.thumbnail) };
    }
    return null;
  }
  const chepMuc = m => Object.assign({}, m);

  /* ---------- Gọi Piped: thử máy quen trước, hỏng thì hỏi cùng lúc các máy còn lại ---------- */
  async function thuMay(may, duong, kiem, ms) {
    const c = new AbortController(), h = setTimeout(() => c.abort(), ms);
    try {
      const r = await fetch(may + duong, { signal: c.signal });
      const j = await r.json();
      if (!r.ok || !j || j.error) throw new Error('máy ' + may.replace(/^https:\/\//, '') + ' trả lỗi');
      if (kiem && !kiem(j)) throw new Error('trống');
      return [may, j];
    } finally { clearTimeout(h); }
  }
  async function goiPiped(duong, kiem, mayUuTien) {
    const dau = [...new Set([mayUuTien, S.ytMay].filter(Boolean))];
    for (const m of dau) {
      try { const kq = await thuMay(m, duong, kiem, 9000); S.ytMay = kq[0]; return kq; } catch (e) { }
    }
    if (!navigator.onLine) throw new Error('mạng');
    const con = MAY_PIPED.filter(m => dau.indexOf(m) < 0);
    for (let i = 0; i < con.length; i += 5) {
      try {
        const kq = await Promise.any(con.slice(i, i + 5).map(m => thuMay(m, duong, kiem, 12000)));
        S.ytMay = kq[0]; luu();
        log('▶ Radio: dùng máy ' + kq[0]);
        return kq;
      } catch (e) { }
    }
    throw new Error('máy chủ');
  }

  /* ---------- Trang kết quả (CauYt.hoi / trang) ---------- */
  const TRANG = {};
  const TAB_KENH = {};
  const khoaTrang = (loai, ma) => loai + '\t' + ma;
  const coMuc = j => ((j.relatedStreams || j.items || j.content || []).length > 0);
  function lienKet(j) { return (j.items || j.relatedStreams || j.content || []).map(mucTuPiped).filter(Boolean); }
  async function layTrang(loai, ma, tiep, may) {
    const t = { muc: [], tiep: null, tieuDe: '', kenhId: '', may: '' };
    let kq;
    if (loai === 'tim') {
      const q = encodeURIComponent(chuTim(ma)), loc = locTim(ma), f = loc ? 'videos' : 'all';
      kq = await goiPiped(tiep ? '/nextpage/search?nextpage=' + encodeURIComponent(tiep) + '&q=' + q + '&filter=' + f : '/search?q=' + q + '&filter=' + f, null, may);
      t.muc = lienKet(kq[1]);
      if (loc) t.muc = t.muc.filter(m => m.l !== VIDEO || (loc === 1 ? m.g > 0 && m.g < 240 : loc === 2 ? m.g >= 240 && m.g <= 1200 : m.g > 1200));
    } else if (loai === 'kenh') {
      kq = await goiPiped(tiep ? '/nextpage/channel/' + ma + '?nextpage=' + encodeURIComponent(tiep) : '/channel/' + ma, coMuc, may);
      t.muc = lienKet(kq[1]);
      if (kq[1].name) t.tieuDe = kq[1].name;
      if (kq[1].tabs) TAB_KENH[ma] = { tabs: kq[1].tabs, ten: kq[1].name || '' };
      t.muc.forEach(m => { if (!m.k && kq[1].name) m.k = kq[1].name; if (!m.ki) m.ki = ma; });
    } else if (loai === 'dskenh') {
      let tk = TAB_KENH[ma];
      if (!tk) { const c = await goiPiped('/channel/' + ma, j => !!j.name); tk = TAB_KENH[ma] = { tabs: c[1].tabs || [], ten: c[1].name || '' }; may = may || c[0]; }
      t.tieuDe = tk.ten;
      const tab = (tk.tabs || []).find(x => x.name === 'playlists');
      if (tab) {
        kq = await goiPiped('/channels/tabs?data=' + encodeURIComponent(tab.data) + (tiep ? '&nextpage=' + encodeURIComponent(tiep) : ''), null, may);
        t.muc = lienKet(kq[1]).filter(m => m.l === DS_YT);
        t.muc.forEach(m => { if (!m.k) m.k = tk.ten; });
      } else kq = [may || S.ytMay, {}];
    } else if (loai === 'ds') {
      kq = await goiPiped(tiep ? '/nextpage/playlists/' + ma + '?nextpage=' + encodeURIComponent(tiep) : '/playlists/' + ma, coMuc, may);
      t.muc = lienKet(kq[1]).filter(m => m.l === VIDEO);
      if (kq[1].name) t.tieuDe = kq[1].name.replace(/^Mix\s*[–-]\s*/, 'Tự động: ');
    } else if (loai === 'kenhurl') {
      const id = await maKenh(ma);
      const k = await layTrang('kenh', id, tiep, may);
      k.kenhId = id;
      return k;
    }
    t.tiep = (kq[1] && kq[1].nextpage) || null;
    t.may = kq[0];
    return t;
  }
  async function maKenh(url) {
    const p = String(url).replace(/^https?:\/\/(www\.|m\.)?youtube\.com\//i, '').split(/[?#]/)[0].replace(/\/$/, '');
    const ten = decodeURIComponent(p.replace(/^(@|c\/|user\/)/, '').split('/')[0] || '');
    if (/^(c|user)\//.test(p)) {
      try { const c = await goiPiped('/' + p.split('/').slice(0, 2).join('/'), j => !!j.id); return c[1].id; } catch (e) { }
    }
    const kq = await goiPiped('/search?q=' + encodeURIComponent(ten) + '&filter=channels', j => (j.items || []).length > 0);
    const ds = lienKet(kq[1]).filter(m => m.l === KENH_YT);
    const g = chuan(ten);
    const dung = ds.find(m => chuan(m.t) === g) || ds[0];
    if (!dung) throw new Error('không thấy kênh');
    return dung.id;
  }
  function loiDe(e) {
    const l = e && e.message || '';
    if (!navigator.onLine || l === 'mạng') return 'Máy đang không có mạng — có mạng rồi bấm thử lại.';
    if (l === 'máy chủ' || l === 'trống') return 'Các máy chủ tìm bài đang bận hoặc không trả lời — chờ chút rồi bấm thử lại.';
    return 'Chưa tìm được (' + l + ') — bấm thử lại.';
  }
  function ytHoi(loai, ma, them) {
    if (!loai || !ma) return;
    const k = khoaTrang(loai, ma);
    let kq = TRANG[k];
    if (!kq) kq = TRANG[k] = { ds: [], tiep: null, tieuDe: '', kenhId: '', dang: false, loi: '', lan: 0, may: '' };
    else if (kq.dang || (!them && kq.ds.length && !kq.loi) || (them && kq.tiep == null)) return;
    kq.dang = true; kq.loi = '';
    if (loai === 'tim' && !them) daTim(chuTim(ma));
    const lan = ++kq.lan;
    doi('yt');
    (async () => {
      let t = null, loi = null;
      try { t = await layTrang(loai, ma, them ? kq.tiep : null, kq.may); }
      catch (e) { loi = e; log('▶ Radio: hỏi ' + loai + ' hỏng: ' + (e && e.message)); }
      if (lan !== kq.lan) return;
      kq.dang = false;
      if (!t) kq.loi = loiDe(loi);
      else {
        if (!them) kq.ds = [];
        const co = {};
        kq.ds.forEach(m => { co[m.l + m.id] = 1; });
        let moi = 0;
        t.muc.forEach(m => {
          if (co[m.l + m.id]) return;
          if (m.l === KENH_YT && (m.id === ma || m.id === t.kenhId)) return;
          co[m.l + m.id] = 1; kq.ds.push(m); moi++;
        });
        kq.tiep = t.tiep; kq.may = t.may || kq.may;
        if (t.tieuDe) kq.tieuDe = t.tieuDe;
        if (t.kenhId) kq.kenhId = t.kenhId;
        if (them && moi === 0) kq.tiep = null;
        if (loai === 'tim' && !them) uuTienMix(kq.ds);
      }
      doi('yt');
    })();
  }
  function uuTienMix(ds) {
    const mix = [];
    for (let j = 0; j < ds.length && mix.length < 2; j++) if (ds[j].l === DS_YT && laMix(ds[j].id)) { mix.push(ds[j]); ds.splice(j--, 1); }
    if (!mix.length) {
      const v = ds.find(m => m.l === VIDEO);
      if (v) mix.push({ l: DS_YT, id: 'RD' + v.id, t: v.t, k: '', ki: '', g: 0, a: v.a || anhVideo(v.id), phu: 'theo bài này' });
    }
    ds.unshift(...mix);
  }

  /* ---------- Sổ ▶ Radio (SoYt) ---------- */
  const viTriTrong = (v, l, id) => v.findIndex(m => m.l === l && m.id === id);
  function daNgheYt(m) { const i = viTriTrong(SOY.gan, m.l, m.id); if (i >= 0) SOY.gan.splice(i, 1); SOY.gan.unshift(chepMuc(m)); if (SOY.gan.length > 300) SOY.gan.length = 300; luu(); }
  function timBaiYt(id) {
    for (const v of [SOY.hang, SOY.gan, SOY.luu]) { const i = viTriTrong(v, VIDEO, id); if (i >= 0) return v[i]; }
    for (const k in TRANG) { const m = TRANG[k].ds.find(x => x.l === VIDEO && x.id === id); if (m) return m; }
    return null;
  }
  const daLuuYt = (l, id) => viTriTrong(SOY.luu, l, id) >= 0;
  function daoLuuYt(m) { const i = viTriTrong(SOY.luu, m.l, m.id); if (i >= 0) { SOY.luu.splice(i, 1); luu(); return false; } SOY.luu.unshift(chepMuc(m)); luu(); return true; }
  function daTim(q) {
    q = q.trim();
    if (!q || hieuLink(q)) return;
    const i = SOY.tim.indexOf(q); if (i >= 0) SOY.tim.splice(i, 1);
    SOY.tim.unshift(q); if (SOY.tim.length > 8) SOY.tim.length = 8; luu();
  }
  function datHang(ds, i, loai, ma, ten, tiep) {
    let chon = null;
    SOY.hang = []; SOY.vi = -1;
    ds.forEach((m, j) => {
      if (m.l !== VIDEO || SOY.hang.length >= 500 || viTriTrong(SOY.hang, VIDEO, m.id) >= 0) return;
      if (j === i) { SOY.vi = SOY.hang.length; chon = m; }
      SOY.hang.push(chepMuc(m));
    });
    SOY.nl = loai || ''; SOY.nm = ma || ''; SOY.nt = ten || ''; SOY.tiep = tiep || null;
    luu();
    return chon;
  }
  function noiThem(ds, tiep, ma) {
    if (ma != null && ma !== SOY.nm) return -1;
    let n = 0;
    ds.forEach(m => { if (m.l === VIDEO && SOY.hang.length < 500 && viTriTrong(SOY.hang, VIDEO, m.id) < 0) { SOY.hang.push(chepMuc(m)); n++; } });
    SOY.tiep = tiep || null; luu();
    return n;
  }
  function chenSau(m) {
    const j = viTriTrong(SOY.hang, VIDEO, m.id);
    if (j >= 0 && j === SOY.vi) return 1;
    const x = j >= 0 ? SOY.hang[j] : chepMuc(m);
    if (j >= 0) { SOY.hang.splice(j, 1); if (j < SOY.vi) SOY.vi--; }
    SOY.hang.splice(Math.min(Math.max(0, SOY.vi + 1), SOY.hang.length), 0, x);
    if (SOY.hang.length > 500) SOY.hang.length = 500;
    luu();
    return j >= 0 ? 2 : 0;
  }
  const baiKe = () => SOY.vi >= 0 && SOY.vi + 1 < SOY.hang.length ? SOY.hang[SOY.vi + 1] : null;
  const baiTruoc = () => SOY.vi > 0 && SOY.vi - 1 < SOY.hang.length ? SOY.hang[SOY.vi - 1] : null;
  function denBai(id) { const i = viTriTrong(SOY.hang, VIDEO, id); if (i >= 0 && i !== SOY.vi) { SOY.vi = i; luu(); } }

  function hieuLink(s) {
    if (s == null) return null;
    s = String(s).trim();
    if (s.length === 11 && laMaYt(s) && s.indexOf('-') < 0 && !/^[a-z]+$/.test(s)) return ['v', s];
    let u = s;
    const p = u.indexOf('://'); if (p >= 0) u = u.slice(p + 3);
    let th = u.toLowerCase();
    if (th.indexOf('www.') === 0) { u = u.slice(4); th = th.slice(4); }
    if (th.indexOf('m.') === 0 || th.indexOf('music.') === 0) { u = u.slice(u.indexOf('.') + 1); th = th.slice(th.indexOf('.') + 1); }
    if (!/^(youtube\.com|youtu\.be|youtube-nocookie\.com)\//.test(th)) return null;
    const cat = x => x.split(/[?&#/ ]/)[0];
    const v = thamSo(u, 'v'), ds = thamSo(u, 'list');
    if (th.indexOf('youtu.be/') === 0) { const id = cat(u.slice(9)); if (laMaYt(id)) return ['v', id]; }
    for (const tt of ['shorts/', 'live/', 'embed/', 'v/']) {
      const k = u.indexOf('/' + tt);
      if (k >= 0) { const id = cat(u.slice(k + 1 + tt.length)); if (laMaYt(id)) return ['v', id]; }
    }
    if (laMaYt(v)) return ['v', v];
    if (ds && ds.length > 2) return ['ds', ds];
    const k = u.indexOf('/channel/');
    if (k >= 0) { const id = cat(u.slice(k + 9)); if (id.indexOf('UC') === 0) return ['kenh', id]; }
    if (u.indexOf('/@') >= 0 || u.indexOf('/c/') >= 0 || u.indexOf('/user/') >= 0) return ['kenhurl', 'https://www.youtube.com/' + u.slice(u.indexOf('/') + 1)];
    return null;
  }

  /* ---------- JSON cho giao diện (CauYt.dongMuc …) ---------- */
  function dongMucYt(m) {
    const x = { loai: m.l, id: m.id, t1: m.t || '' };
    const b = [];
    if (m.l === VIDEO) { if (m.k) b.push(m.k); if (m.phu) b.push(m.phu); }
    else if (m.l === DS_YT) { b.push(laMix(m.id) ? 'Danh sách phát tự động' : 'Danh sách phát'); if (m.k) b.push(m.k); if (m.phu) b.push(m.phu); }
    else { b.push('Kênh'); if (m.phu) b.push(m.phu); }
    x.t2 = b.join(' · ');
    if (daLuuYt(m.l, m.id)) x.luu = true;
    if (m.ki) x.kenhId = m.ki;
    if (m.k) x.kenh = m.k;
    const anh = m.a || (m.l === VIDEO ? anhVideo(m.id) : '');
    if (anh) x.anh = anh;
    if (m.l === VIDEO) {
      if (m.live) x.phai = 'LIVE';
      else if (m.g > 0) x.phai = gioYt(m.g);
      if (P.cur && P.cur.y && P.cur.y.id === m.id) x.dang = true;
      const v = S.vt[TIEN_TO_YT + m.id];
      if (v && !v[1] && v[0] > 30000) x.do = gio(v[0]);
    }
    return x;
  }
  function trangYtJson(loai, ma) {
    const k = TRANG[khoaTrang(loai, ma)];
    const o = { ds: k ? k.ds.map(dongMucYt) : [], coTrang: !!k };
    if (k) { o.dang = k.dang; o.loi = k.loi; o.coThem = k.tiep != null; o.tieuDe = k.tieuDe; if (k.kenhId) o.kenhId = k.kenhId; }
    const lu = loai === 'kenh' || loai === 'kenhurl' ? KENH_YT : loai === 'ds' ? DS_YT : -1;
    if (lu >= 0) o.luu = daLuuYt(lu, k && k.kenhId ? k.kenhId : ma);
    return o;
  }
  const chinhYtJson = () => ({ tim: SOY.tim.slice(), luu: SOY.luu.map(dongMucYt), ganDay: SOY.gan.slice(0, 60).map(dongMucYt), soGanDay: SOY.gan.length,
    tuPhat: SOY.tu, soHang: SOY.hang.length, viTri: SOY.vi, nguonTen: SOY.nt });
  const hangYtJson = () => ({ ds: SOY.hang.map(dongMucYt), viTri: SOY.vi, nguonTen: SOY.nt, tuPhat: SOY.tu, coThem: SOY.tiep != null });

  /* ---------- Phát (CauYt.phat… + PhatNhac.phatYt) ---------- */
  function phatTrangYt(loai, ma, i) {
    const k = TRANG[khoaTrang(loai, ma)];
    if (!k || i < 0 || i >= k.ds.length) return false;
    const ds = k.ds.slice();
    let tiep = k.tiep;
    const ten = k.tieuDe || (loai === 'tim' ? 'Tìm: ' + chuTim(ma) : '');
    if (loai === 'kenhurl' && k.kenhId) { loai = 'kenh'; ma = k.kenhId; }
    if (loai === 'tim') { const v = ds[i]; if (v.l !== VIDEO) return false; phatTuDongYt(v); return true; }
    if (loai === 'dskenh') tiep = null;
    const m = datHang(ds, i, loai, ma, ten, tiep);
    if (!m) return false;
    phatMucYt(m);
    return true;
  }
  function phatTuDongYt(v) {
    if (typeof v === 'string') v = timBaiYt(v) || { l: VIDEO, id: v, t: '', k: '', ki: '', g: 0, a: anhVideo(v) };
    const ma = 'RD' + v.id;
    const m = datHang([v], 0, 'ds', ma, v.t ? 'Tự động theo: ' + v.t : 'Danh sách phát tự động', null);
    if (!m) return;
    phatMucYt(m);
    goiPiped('/playlists/' + ma, coMuc).then(kq => {
      const ds = lienKet(kq[1]).filter(x => x.l === VIDEO);
      if (noiThem(ds, kq[1].nextpage || null, ma) > 0) doi('phat');
    }).catch(e => log('▶ Radio: hỏi danh sách tự động hỏng: ' + (e && e.message)));
  }
  function phatMotYt(id) {
    const m = timBaiYt(id) || { l: VIDEO, id, t: '', k: '', ki: '', g: 0, a: anhVideo(id) };
    datHang([m], 0, '', '', '', null);
    phatMucYt(m);
  }
  function phatTiepYt(id, tieuDe) {
    const m = timBaiYt(id) || { l: VIDEO, id, t: tieuDe || '', k: '', ki: '', g: 0, a: anhVideo(id) };
    if (!(P.cur && P.cur.y)) { phatTuDongYt(m); return 'Phát luôn bài này'; }
    const r = chenSau(m);
    if (r === 1) return 'Bài này đang phát rồi';
    if (P.tt === HET || P.tt === LOI || P.tt === RANH) { phatMucYt(m); return 'Phát luôn bài này'; }
    return SOY.tu ? 'Hết bài đang nghe là tới bài này' : 'Đã xếp ngay sau bài đang nghe — "Tự phát bài kế" đang tắt, bấm Bài kế để nghe';
  }
  function phatMucYt(m) {
    if (P.cur && P.cur.y && P.cur.y.id === m.id && P.tt !== LOI) { if (!dangChay()) tiepTuc(); return; }
    const v = S.vt[TIEN_TO_YT + m.id];
    let tu = v && !v[1] && v[0] > 30000 ? v[0] - 5000 : 0;
    if (m.g > 0 && tu > m.g * 1000 - 5000) tu = 0;
    phatYt(m, tu);
  }
  function phatYt(m, tuMs) {
    batDauPhat({ y: chepMuc(m) });
    denBai(m.id); daNgheYt(m);
    S.cuoi = { y: chepMuc(m) };
    capPhien(); luu(); doi('phat');
    ytNap(m.id, Math.floor((tuMs || 0) / 1000));
    batNoiNeuCan();
    log('▶ Radio: mở ' + (m.t || m.id));
  }
  function ytChuyen(ke) {
    const m = ke ? baiKe() : baiTruoc();
    if (!m) return false;
    phatYt(m, 0);
    return true;
  }
  function hetBaiYt() {
    if (!SOY.tu) return false;
    const ke = baiKe();
    if (ke) { phatYt(ke, 0); return true; }
    if (SOY.tiep == null || !SOY.nl) return false;
    const tiep = SOY.tiep, loai = SOY.nl, ma = SOY.nm;
    P.tt = DANG_NAP; doi('phat');
    layTrang(loai, ma, tiep).then(t => {
      let moi = null;
      if (noiThem(t.muc, t.tiep, ma) > 0) moi = baiKe();
      if (moi && P.cur && P.cur.y) phatYt(moi, 0);
      else if (P.cur && P.cur.y) { P.tt = HET; doi('phat'); }
    }).catch(() => { if (P.cur && P.cur.y) { P.tt = HET; doi('phat'); } });
    return true;
  }

  /* ---------- Trình phát YouTube nhúng ---------- */
  const YTP = { p: null, san: false, cho: null, tt: -1, taDung: false, cam: null, am: -1, canCham: false, henCham: 0, loi: 0 };
  let napApiH = null;
  function napApi() {
    if (window.YT && window.YT.Player) return Promise.resolve();
    if (!napApiH) napApiH = new Promise((ok, hong) => {
      const cu = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { try { cu && cu(); } catch (e) { } ok(); };
      const s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api';
      s.onerror = () => { napApiH = null; s.remove(); hong(new Error('Không tải được trình phát YouTube')); };
      document.head.appendChild(s);
    });
    return napApiH;
  }
  function khungYt() {
    let k = document.getElementById('ytKhung');
    if (!k) {
      k = document.createElement('div');
      k.id = 'ytKhung'; k.className = 'yt-cat';
      k.innerHTML = '<div id="ytMayPhat"></div>';
      document.body.appendChild(k);
      const st = document.createElement('style');
      st.textContent = '#ytKhung{position:absolute;z-index:6;overflow:hidden;background:#2B2118;border-radius:16px}'
        + '#ytKhung iframe{position:absolute;inset:0;width:100%;height:100%;border:0}'
        + '#ytKhung.yt-cat{position:fixed;left:0;bottom:0;width:2px;height:2px;opacity:.01;pointer-events:none;border-radius:0}';
      document.head.appendChild(st);
    }
    return k;
  }
  function datKhungYt() {
    const k = document.getElementById('ytKhung');
    if (!k) return;
    const o = document.querySelector('.mat-do.mat-yt');
    const coPhat = !!(P.cur && P.cur.y);
    if (o && coPhat && o.offsetParent) {
      const r = o.getBoundingClientRect();
      const st = 'left:' + (r.left + window.scrollX + 1.5) + 'px;top:' + (r.top + window.scrollY + 1.5) + 'px;width:' + (r.width - 3) + 'px;height:' + (r.height - 3) + 'px';
      if (k.classList.contains('yt-cat')) k.classList.remove('yt-cat');
      if (k.getAttribute('style') !== st) k.setAttribute('style', st);
    } else if (!k.classList.contains('yt-cat')) { k.classList.add('yt-cat'); k.removeAttribute('style'); }
  }
  setInterval(datKhungYt, 300);
  window.addEventListener('resize', datKhungYt);

  async function ytNap(id, giay) {
    YTP.cho = { id, giay }; YTP.canCham = false; YTP.loi = 0;
    clearTimeout(YTP.henCham);
    try { await napApi(); }
    catch (e) { if (P.cur && P.cur.y && P.cur.y.id === id) { P.tt = LOI; P.loi = e.message + ' — kiểm tra mạng rồi bấm Phát'; doi('phat'); } return; }
    if (!YTP.cho || YTP.cho.id !== id) return;
    if (!YTP.p) {
      khungYt();
      YTP.cho = null;
      YTP.p = new YT.Player('ytMayPhat', {
        width: '100%', height: '100%', videoId: id,
        playerVars: { playsinline: 1, autoplay: 1, rel: 0, modestbranding: 1, start: giay | 0, origin: location.origin, iv_load_policy: 3 },
        events: { onReady: ytSan, onStateChange: ytDoi, onError: ytLoi }
      });
    } else if (YTP.san) {
      YTP.cho = null;
      YTP.p.loadVideoById({ videoId: id, startSeconds: giay | 0 });
    }
    datKhungYt();
    YTP.henCham = setTimeout(() => {
      if (P.cur && P.cur.y && P.cur.y.id === id && P.tt === DANG_NAP && (YTP.tt === -1 || YTP.tt === 5)) { YTP.canCham = true; doi('phat'); }
    }, 6000);
  }
  function ytSan() {
    YTP.san = true; YTP.am = -1; YTP.cam = null;
    apAmLuong();
    if (YTP.cho) { const c = YTP.cho; YTP.cho = null; YTP.p.loadVideoById({ videoId: c.id, startSeconds: c.giay | 0 }); }
    else if (P.cur && P.cur.y && P.tt === DANG_NAP) { try { YTP.p.playVideo(); } catch (e) { } }
  }
  function ytDoi(ev) {
    const s = ev.data;
    YTP.tt = s;
    const y = P.cur && P.cur.y;
    if (s === 1) {
      if (!y) { try { YTP.p.pauseVideo(); } catch (e) { } return; }
      YTP.canCham = false; clearTimeout(YTP.henCham);
      if (P.tt !== DANG_PHAT) P.batDau = now();
      P.tt = DANG_PHAT; P.cho = false;
      try {
        const d = YTP.p.getVideoData() || {};
        let doi_ = false;
        if (!y.t && d.title) { y.t = d.title; doi_ = true; }
        if (!y.k && d.author) { y.k = d.author; doi_ = true; }
        const g = Math.round(YTP.p.getDuration() || 0);
        if (g > 0 && !y.g) { y.g = g; doi_ = true; }
        if (doi_) { capMucHang(y); daNgheYt(y); capPhien(); }
      } catch (e) { }
      apAmLuong(); batNoiNeuCan();
      doi('phat');
    } else if (s === 2) {
      if (y && P.tt === DANG_PHAT && !YTP.taDung && !AS.tamRadio && !henG.dangTat) { P.tt = TAM_DUNG; dongBuoi(); dungNoiNeuCan(); doi('phat'); }
      YTP.taDung = false;
    } else if (s === 3) {
      if (y && P.tt === DANG_PHAT) { P.cho = true; doi('phat'); }
    } else if (s === 0) {
      if (!y) return;
      S.vt[TIEN_TO_YT + y.id] = [0, 1]; S.tk.soTap++; luu();
      dongBuoi();
      if (hetBaiYt()) return;
      P.tt = HET; dungNoiNeuCan(); doi('phat');
    }
  }
  function ytLoi(ev) {
    const y = P.cur && P.cur.y;
    if (!y) return;
    const c = ev.data;
    YTP.loi = c;
    const chu = c === 101 || c === 150 || c === 152 ? 'Chủ video không cho phát bài này ngoài YouTube'
      : c === 100 ? 'Video đã bị xoá hoặc để riêng tư' : c === 2 ? 'Mã video không đúng' : 'Trình phát YouTube báo lỗi (' + c + ')';
    log('▶ Radio: ' + chu + ' — ' + y.id);
    dongBuoi();
    if (SOY.tu && baiKe()) { bao(chu + ' — qua bài kế'); setTimeout(() => { if (P.cur && P.cur.y && P.cur.y.id === y.id) ytChuyen(true); }, 1200); return; }
    P.tt = LOI; P.loi = chu + '. Chọn bài khác, hoặc mở bài này trên YouTube.';
    doi('phat');
  }
  function capMucHang(y) {
    [SOY.hang, SOY.gan, SOY.luu].forEach(v => { const i = viTriTrong(v, VIDEO, y.id); if (i >= 0) { const m = v[i]; if (!m.t) m.t = y.t; if (!m.k) m.k = y.k; if (!m.g) m.g = y.g; } });
    luu();
  }
  function ytAm(v, cam) {
    if (!YTP.p || !YTP.san) return;
    try {
      const m = Math.round(v * 100);
      if (m !== YTP.am) { YTP.p.setVolume(m); YTP.am = m; }
      if (cam !== YTP.cam) { if (cam) YTP.p.mute(); else YTP.p.unMute(); YTP.cam = cam; }
    } catch (e) { }
  }
  const ytViTri = () => { try { return YTP.p && YTP.san ? Math.round((YTP.p.getCurrentTime() || 0) * 1000) : 0; } catch (e) { return 0; } };
  const ytTong = () => { try { const d = YTP.p && YTP.san ? YTP.p.getDuration() : 0; return d > 0 ? Math.round(d * 1000) : P.cur && P.cur.y && P.cur.y.g ? P.cur.y.g * 1000 : 0; } catch (e) { return 0; } };
  function ytDung(cho) { if (!YTP.p || !YTP.san) return; YTP.taDung = true; try { if (cho) YTP.p.stopVideo(); else YTP.p.pauseVideo(); } catch (e) { } }
  function ytChoi() {
    if (!YTP.p || !YTP.san) { const y = P.cur && P.cur.y; if (y) ytNap(y.id, Math.floor(ytViTri() / 1000)); return; }
    try { YTP.p.playVideo(); } catch (e) { }
  }
  function ytTua(ms) { if (!YTP.p || !YTP.san) return; try { YTP.p.seekTo(Math.max(0, ms / 1000), true); } catch (e) { } }
  setInterval(() => {
    const y = P.cur && P.cur.y;
    if (!y || YTP.tt !== 1 || y.live) return;
    const ms = ytViTri(), v = S.vt[TIEN_TO_YT + y.id];
    if (ms > 2000 && (!v || Math.abs(v[0] - ms) > 5000)) { S.vt[TIEN_TO_YT + y.id] = [ms, 0]; luu(); }
  }, 2000);

  /* ---------- Danh sách tập của show (DsTap) ---------- */
  // tập: { u, t, mo, a (tệp tiếng), q (mã VOH), ngay 'yyyy-mm-dd…', giay }
  const EP = {};
  const thoiLuong = s => s >= 3600 ? Math.floor(s / 3600) + ' giờ' + (Math.round(s / 60) % 60 ? ' ' + Math.round(s / 60) % 60 + ' phút' : '') : Math.max(1, Math.round(s / 60)) + ' phút';
  const ngayHien = n => n && n.length >= 10 ? n.substr(8, 2) + '/' + n.substr(5, 2) + '/' + n.substr(0, 4) : '';
  function isoVn(ts) { const d = new Date(ts + 7 * 3600e3); return d.toISOString().slice(0, 19); }
  function dsTap(s) { return EP[s] || (EP[s] = { ds: [], trang: 0, tongTrang: 1, tong: 0, dangTai: false, tt: 'Đang mở…', luc: 0 }); }
  function ganTap(sh, t) {
    const d = dsTap(sh.id);
    let x = d.ds.find(y => y.u === t.u);
    if (!x) { x = Object.assign({}, t); d.ds.push(x); }
    return x;
  }
  function tapTuTep(x) {
    const ngay = x.ts ? isoVn(x.ts) : x.ngay || '';
    let giay = x.giay || 0;
    if (!giay && x.mo) { const m = /(\d+) giờ(?: (\d+) phút)?|(\d+) phút/.exec(x.mo); if (m) giay = m[3] ? +m[3] * 60 : (+m[1] * 3600 + (+m[2] || 0) * 60); }
    return { u: x.u, t: x.t, a: x.a || '', q: x.q || '', ngay, giay };
  }
  function vohSangTap(x) {
    const m = /-([A-Za-z0-9=]+)\.html$/.exec(x.slug || '');
    const ts = Date.parse((x.broadcastTime || x.publishedDate || '') + '+07:00') || 0;
    return { u: 'voh' + (x.idNew || x.id), q: m ? m[1] : '', t: x.title, a: x.audioUrl || '', ngay: ts ? isoVn(ts) : '', giay: x.duration || 0 };
  }
  async function taiTap(sh, them) {
    const c = dsTap(sh.id);
    if (c.dangTai) return;
    c.dangTai = true;
    if (!c.ds.length) c.tt = 'Đang hỏi đài danh sách tập…';
    doi('tap');
    try {
      if (sh.nguon === 'voh') await taiVoh(sh, c, them);
      else if (sh.nguon === 'rss') await taiRss(sh, c);
      else await taiTep(sh, c);
    } catch (x) {
      log('Tải tập ' + sh.ten + ' hỏng: ' + x.message);
      c.tt = c.ds.length ? 'Chưa làm mới được — đang xem bản cũ' : 'Chưa lấy được danh sách tập — kiểm tra mạng rồi bấm làm mới';
    }
    c.dangTai = false; c.luc = now();
    doi('tap');
  }
  async function taiTep(sh, c) {
    const r = await fetch('data/ep/' + sh.id + '.json', { cache: 'no-cache' });
    if (!r.ok) { c.tt = 'Danh sách tập của show này đang được cập nhật — quay lại sau ít phút'; return; }
    const j = await r.json();
    c.ds = (j.ds || []).map(tapTuTep); c.trang = 1; c.tongTrang = 1; c.tong = c.ds.length;
    c.tt = c.ds.length ? c.ds.length + ' tập · cập nhật ' + ngayGio(j.cap) : 'Show này chưa có tập nào';
  }
  let vohTrucTiep = null; // null: chưa thử; true: gọi thẳng được; false: dùng bản cập nhật
  async function taiVoh(sh, c, them) {
    if (vohTrucTiep !== false) {
      try {
        const trang = them ? c.trang + 1 : 1;
        const r = await fetch('https://api5.voh.com.vn/api/Radios/GetProgramDetail?categoryUniqId=' + encodeURIComponent(sh.id) + '&page=' + trang);
        const j = await r.json();
        const rl = (j.data || {}).radioList || {};
        const moi = (rl.data || []).map(vohSangTap);
        vohTrucTiep = true;
        if (them) { const co = new Set(c.ds.map(x => x.u)); moi.forEach(x => { if (!co.has(x.u)) c.ds.push(x); }); }
        else c.ds = moi;
        c.trang = rl.currentPage || trang; c.tongTrang = rl.totalPages || 1; c.tong = rl.totalCount || c.ds.length;
        c.tt = c.ds.length + '/' + c.tong + ' tập · lấy thẳng từ VOH lúc ' + gioChu(new Date());
        return;
      } catch (x) { log('VOH không cho gọi thẳng (' + x.message + ') → dùng bản cập nhật'); vohTrucTiep = false; }
    }
    if (!them) await taiTep(sh, c);
  }
  async function taiRss(sh, c) {
    let xml = '';
    try { const r = await fetch(sh.trang); if (r.ok) xml = await r.text(); } catch (x) { log('Podcast không cho gọi thẳng: ' + x.message); }
    if (!xml) { await taiTep(sh, c); return; }
    const d = new DOMParser().parseFromString(xml, 'text/xml');
    const ds = [];
    d.querySelectorAll('item').forEach(it => {
      const enc = it.querySelector('enclosure');
      if (!enc) return;
      const t = ((it.querySelector('title') || {}).textContent || '').trim();
      const ts = Date.parse((it.querySelector('pubDate') || {}).textContent || '') || 0;
      let giay = 0;
      const du = it.getElementsByTagName('itunes:duration')[0];
      if (du) giay = du.textContent.split(':').map(Number).reduce((a, b) => a * 60 + b, 0) || 0;
      const a = enc.getAttribute('url') || '';
      if (t && a) ds.push({ u: 'r' + a.slice(-60), a, t, ngay: ts ? isoVn(ts) : '', giay });
    });
    c.ds = ds.slice(0, 200); c.trang = 1; c.tongTrang = 1; c.tong = c.ds.length;
    c.tt = c.ds.length + ' tập · lấy thẳng từ podcast lúc ' + gioChu(new Date());
  }

  /* ---------- Tải tập về máy (TaiVe) ---------- */
  const CHO = 0, DANG = 1, XONG = 2, DUNG = 3, LOI_TAI = 4;
  const DANG_TAI = {};
  function taiThem(c, t) {
    let m = S.tai.find(x => x.u === t.u);
    if (m && m.tt === XONG) return 'Tập này đã tải về máy rồi';
    if (m && (m.tt === DANG || m.tt === CHO)) return 'Đang tải tập này';
    if (!m) { m = { u: t.u, s: c.id, dai: c.dai, t: t.t, tenShow: c.ten, a: t.a || '', q: t.q || '', ngay: t.ngay || '', giay: t.giay || 0, tt: CHO, loi: '', daTai: 0, co: 0, tong: 0 }; S.tai.push(m); }
    m.tt = CHO; m.loi = '';
    luu(); chayTai(m);
    return 'Đang tải "' + t.t + '" về máy — giữ app mở tới khi xong';
  }
  const phanTram = m => m.tong > 0 ? Math.min(100, Math.floor(m.daTai * 100 / m.tong)) : -1;
  async function chayTai(m) {
    if (DANG_TAI[m.u]) return;
    const ac = new AbortController();
    DANG_TAI[m.u] = ac;
    m.tt = DANG; m.loi = ''; doi('tai');
    try {
      const url = m.a || await layAudioVoh(m);
      if (!url) throw new Error('không có tệp tiếng');
      m.a = url;
      const r = await fetch(url, { signal: ac.signal });
      if (!r.ok) throw new Error('đài trả ' + r.status);
      m.tong = +r.headers.get('content-length') || 0;
      const rd = r.body.getReader(); const phan = []; let lan = 0;
      m.daTai = 0;
      for (; ;) {
        const { done, value } = await rd.read();
        if (done) break;
        phan.push(value); m.daTai += value.length;
        if (++lan % 40 === 0) { doi('tai'); doi('phat'); }
      }
      await tepGhi('tai:' + m.u, new Blob(phan, { type: r.headers.get('content-type') || 'audio/mpeg' }));
      m.tt = XONG; m.co = m.daTai;
      log('Tải xong "' + m.t + '" (' + co(m.co) + ')');
    } catch (e) {
      m.tt = e.name === 'AbortError' ? DUNG : LOI_TAI;
      m.loi = e.name === 'AbortError' ? '' : (/Failed to fetch|Load failed|NetworkError|TypeError/i.test(e.message + e.name) ? 'đài không cho tải bằng trình duyệt — vẫn nghe trực tuyến được' : e.message);
      log('Tải "' + m.t + '" hỏng: ' + e.message);
    }
    delete DANG_TAI[m.u];
    luu(); doi('tai'); doi('phat');
  }
  function taiXoa(u) {
    const ac = DANG_TAI[u]; if (ac) ac.abort();
    S.tai = S.tai.filter(x => x.u !== u);
    quenUrl('tai:' + u); tepXoa('tai:' + u);
    luu(); doi('tai');
  }
  const taiTheoUniq = u => S.tai.find(x => x.u === u);
  const chuTai = m => !m ? '' : m.tt === XONG ? 'xong' : m.tt === DANG ? (phanTram(m) >= 0 ? phanTram(m) + '%' : 'đang tải') : 'chờ';
  /* ---------- Tiếng ồn (WebAudio, tạo ngay trong máy) ---------- */
  const TEN_ON = ['Trắng', 'Hồng', 'Nâu', 'Xanh dương', 'Tím', 'Sóng biển', 'Mưa', 'Binaural', 'Isochronic',
    'Mưa lâm râm', 'Mưa mái tôn', 'Mưa rào', 'Mưa có sấm xa', 'Suối chảy', 'Gió', 'Lửa trại', 'Đêm dế', 'Chim rừng',
    'Pad ấm', '432 Hz', 'Hang drum', 'Kalimba', 'Lo-fi mưa', 'Biển đêm'];
  const NOI = { g: null, nut: [], hen: 0, loai: -1, muc: null, thuDen: 0, nhip: 10 };
  const BUF = {};
  function bufNoi(mau) {
    const c = amCtx();
    if (BUF[mau]) return BUF[mau];
    const n = c.sampleRate * 6, b = c.createBuffer(2, n, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = b.getChannelData(ch);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, last = 0, lw = 0;
      for (let i = 0; i < n; i++) {
        const w = Math.random() * 2 - 1;
        let v;
        if (mau === 'trang') v = w * 0.5;
        else if (mau === 'hong') {
          b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759; b2 = 0.969 * b2 + w * 0.153852;
          b3 = 0.8665 * b3 + w * 0.3104856; b4 = 0.55 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.016898;
          v = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11; b6 = w * 0.115926;
        } else if (mau === 'nau') { last = (last + 0.02 * w) / 1.02; v = last * 3.5; }
        else if (mau === 'xanh') { v = (w - lw) * 0.35; lw = w; }
        else { const dd = w - lw; v = (dd - last) * 0.2; last = dd; lw = w; }
        d[i] = v;
      }
      // làm mượt chỗ nối vòng lặp
      const f = Math.floor(c.sampleRate * 0.05);
      for (let i = 0; i < f; i++) { const t = i / f; d[n - f + i] = d[n - f + i] * (1 - t) + d[i] * t; }
    }
    BUF[mau] = b;
    return b;
  }
  function nguonLap(mau, dich) {
    const c = amCtx(), s = c.createBufferSource();
    s.buffer = bufNoi(mau); s.loop = true;
    s.loopStart = Math.random() * 2;
    s.connect(dich); s.start(0, Math.random() * 5);
    NOI.nut.push(s);
    return s;
  }
  function locBo(loai, tan, q, dich) {
    const c = amCtx(), f = c.createBiquadFilter();
    f.type = loai; f.frequency.value = tan; if (q != null) f.Q.value = q;
    f.connect(dich); NOI.nut.push(f);
    return f;
  }
  function khuech(v, dich) { const g = amCtx().createGain(); g.gain.value = v; g.connect(dich); NOI.nut.push(g); return g; }
  function oscBo(kieu, tan, dich, t0, t1) {
    const c = amCtx(), o = c.createOscillator();
    o.type = kieu; o.frequency.value = tan; o.connect(dich);
    o.start(t0 || 0); if (t1) o.stop(t1);
    if (!t1) NOI.nut.push(o);
    return o;
  }
  // nốt gõ có đuôi ngân (hang, kalimba, chuông nhỏ)
  function not(tan, t, dai, muc, dich, kieu) {
    const c = amCtx(), g = c.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(muc, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dai);
    g.connect(dich);
    const o = c.createOscillator(); o.type = kieu || 'sine'; o.frequency.value = tan; o.connect(g); o.start(t); o.stop(t + dai + 0.05);
    if (kieu !== 'triangle') { const o2 = c.createOscillator(), g2 = c.createGain(); g2.gain.value = 0.25; o2.frequency.value = tan * 2.01; o2.connect(g2); g2.connect(g); o2.start(t); o2.stop(t + dai * 0.6); }
  }
  function cum(mau, t, dai, muc, tan, q, dich) { // một tiếng ngắn: giọt mưa, củi nổ, bọt nước
    const c = amCtx(), s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = bufNoi(mau); f.type = 'bandpass'; f.frequency.value = tan; f.Q.value = q;
    g.gain.setValueAtTime(muc, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dai);
    s.connect(f); f.connect(g); g.connect(dich); s.start(t, Math.random() * 5, dai + 0.05);
  }
  function chimHot(t, dich) {
    const c = amCtx(), g = c.createGain(), o = c.createOscillator();
    const f0 = ngau(2200, 4200), n = Math.floor(ngau(2, 6));
    g.gain.value = 0; g.connect(dich); o.connect(g);
    let tt = t;
    for (let i = 0; i < n; i++) {
      const d = ngau(0.05, 0.16);
      o.frequency.setValueAtTime(f0 * ngau(0.85, 1.1), tt);
      o.frequency.linearRampToValueAtTime(f0 * ngau(1.1, 1.5), tt + d);
      g.gain.setValueAtTime(0, tt); g.gain.linearRampToValueAtTime(ngau(0.04, 0.09), tt + 0.01); g.gain.linearRampToValueAtTime(0, tt + d);
      tt += d + ngau(0.02, 0.08);
    }
    o.start(t); o.stop(tt + 0.1);
  }
  function deKeu(t, tan, dich) {
    const c = amCtx(), g = c.createGain(), o = c.createOscillator();
    o.frequency.value = tan; g.gain.value = 0; o.connect(g); g.connect(dich);
    let tt = t;
    for (let i = 0; i < 3; i++) { g.gain.setValueAtTime(0, tt); g.gain.linearRampToValueAtTime(0.025, tt + 0.008); g.gain.linearRampToValueAtTime(0, tt + 0.03); tt += 0.045; }
    o.start(t); o.stop(tt + 0.05);
  }
  const PAD = [[146.8, 220, 277.2, 329.6], [130.8, 196, 261.6, 329.6], [110, 164.8, 220, 261.6], [123.5, 185, 246.9, 293.7]];
  const HANG = [293.7, 349.2, 392, 440, 523.3, 587.3, 698.5];
  const KALI = [523.3, 587.3, 659.3, 784, 880, 1046.5, 1174.7];
  function batDauLop(loai, ra) {
    const c = amCtx(), t0 = c.currentTime;
    const ev = []; // việc lặp: [hàm, khoảng giây min, max, lần kế]
    const lap = (fn, a, b) => ev.push({ fn, a, b, ke: t0 + ngau(0, b) });
    const mua = (muc, thua) => {
      const m = khuech(muc, ra);
      nguonLap('hong', locBo('highpass', 500, 0.5, locBo('lowpass', 7000, 0.5, m)));
      lap(t => cum('trang', t, ngau(0.02, 0.05), ngau(0.05, 0.25), ngau(1500, 5000), 3, ra), thua * 0.02, thua * 0.12);
    };
    const bien = muc => {
      const g = khuech(0, ra);
      nguonLap('nau', locBo('lowpass', 900, 0.4, g));
      nguonLap('hong', locBo('highpass', 1500, 0.3, khuech(0.25, g)));
      lap(t => { const d = ngau(7, 12); g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value || 0.15 * muc, t); g.gain.linearRampToValueAtTime(muc * ngau(0.8, 1.2), t + d * 0.45); g.gain.linearRampToValueAtTime(muc * 0.15, t + d); }, 7, 12);
    };
    const de = muc => { const g = khuech(muc, ra); [4200, 4600, 3900, 5100].forEach((f, i) => lap(t => deKeu(t, f, g), 0.6 + i * 0.2, 1.4 + i * 0.3)); };
    const pad = (muc, doi) => {
      const g = khuech(muc, locBo('lowpass', 1400, 0.5, ra));
      const os = [0, 1, 2, 3].map(i => { const o = oscBo(i % 2 ? 'triangle' : 'sine', PAD[0][i], khuech(0.18, g)); return o; });
      let i = 0;
      lap(t => { i = (i + 1) % PAD.length; os.forEach((o, k) => o.frequency.linearRampToValueAtTime(PAD[i][k] * (doi || 1), t + 3)); }, 9, 11);
    };
    switch (loai) {
      case 0: nguonLap('trang', khuech(0.5, ra)); break;
      case 1: nguonLap('hong', khuech(0.9, ra)); break;
      case 2: nguonLap('nau', khuech(0.9, ra)); break;
      case 3: nguonLap('xanh', khuech(0.9, ra)); break;
      case 4: nguonLap('tim', khuech(1.2, ra)); break;
      case 5: bien(0.9); break;
      case 6: mua(0.7, 1); break;
      case 7: {
        const m = c.createChannelMerger(2); m.connect(khuech(0.35, ra)); NOI.nut.push(m);
        [200, 200 + NOI.nhip].forEach((f, i) => { const o = c.createOscillator(); o.frequency.value = f; o.connect(m, 0, i); o.start(); NOI.nut.push(o); });
        break;
      }
      case 8: {
        const g = khuech(0, ra); oscBo('sine', 250, g);
        const lfo = oscBo('square', NOI.nhip, khuech(0.15, g.gain)); g.gain.value = 0.15; void lfo;
        break;
      }
      case 9: mua(0.35, 3); break;
      case 10: { mua(0.3, 1); const m = khuech(0.6, ra); lap(t => cum('trang', t, ngau(0.04, 0.09), ngau(0.2, 0.6), ngau(2200, 3800), 8, m), 0.01, 0.08); break; }
      case 11: { const g = khuech(0.6, ra); nguonLap('trang', locBo('lowpass', 3500, 0.5, g)); mua(0.4, 0.5); lap(t => { g.gain.linearRampToValueAtTime(ngau(0.4, 0.9), t + 4); }, 5, 9); break; }
      case 12: {
        mua(0.55, 1);
        const g = khuech(1, ra);
        lap(t => { const s = c.createBufferSource(), f = c.createBiquadFilter(), gg = c.createGain(); s.buffer = bufNoi('nau'); f.type = 'lowpass'; f.frequency.value = 160; gg.gain.setValueAtTime(0.0001, t); gg.gain.exponentialRampToValueAtTime(ngau(0.8, 1.6), t + ngau(0.3, 1)); gg.gain.exponentialRampToValueAtTime(0.0001, t + ngau(4, 7)); s.connect(f); f.connect(gg); gg.connect(g); s.start(t, Math.random() * 4, 7.5); }, 30, 75);
        break;
      }
      case 13: {
        const g = khuech(0.5, ra);
        [600, 1100, 1900].forEach(f => { const b = locBo('bandpass', f, 1.2, g); nguonLap('trang', b); lap(t => b.frequency.linearRampToValueAtTime(f * ngau(0.7, 1.3), t + 0.8), 0.6, 1.2); });
        lap(t => { const o = c.createOscillator(), gg = c.createGain(), f = ngau(400, 1000); o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 1.8, t + 0.04); gg.gain.setValueAtTime(0.05, t); gg.gain.exponentialRampToValueAtTime(0.0001, t + 0.06); o.connect(gg); gg.connect(ra); o.start(t); o.stop(t + 0.08); }, 0.05, 0.35);
        break;
      }
      case 14: {
        const g = khuech(0.6, ra), b = locBo('bandpass', 500, 0.8, g);
        nguonLap('hong', b);
        lap(t => { const d = ngau(3, 7); g.gain.linearRampToValueAtTime(ngau(0.2, 1), t + d); b.frequency.linearRampToValueAtTime(ngau(300, 1200), t + d); }, 3, 7);
        break;
      }
      case 15: {
        nguonLap('nau', locBo('lowpass', 350, 0.5, khuech(0.8, ra)));
        lap(t => cum('trang', t, ngau(0.005, 0.02), ngau(0.2, 0.7), ngau(2000, 6000), 1, ra), 0.04, 0.5);
        lap(t => { for (let i = 0; i < 4; i++) cum('trang', t + i * ngau(0.01, 0.05), 0.015, ngau(0.4, 0.9), ngau(1500, 4000), 1, ra); }, 3, 9);
        break;
      }
      case 16: nguonLap('nau', locBo('lowpass', 500, 0.5, khuech(0.12, ra))); de(1); break;
      case 17: { nguonLap('hong', locBo('lowpass', 1200, 0.5, khuech(0.08, ra))); const g = khuech(1, ra); lap(t => chimHot(t, g), 0.8, 4); break; }
      case 18: pad(0.9); break;
      case 19: {
        const g = khuech(0.6, ra);
        [216, 272.1, 324, 432].forEach((f, i) => { const gg = khuech(0.12, g); oscBo('sine', f, gg); lap(t => gg.gain.linearRampToValueAtTime(ngau(0.04, 0.16), t + 6), 6 + i, 10 + i); });
        break;
      }
      case 20: { const d = c.createDelay(1); d.delayTime.value = 0.42; const fb = khuech(0.35, d); d.connect(fb); d.connect(khuech(0.5, ra)); NOI.nut.push(d); const g = khuech(1, ra); g.connect(d); lap(t => not(HANG[Math.floor(Math.random() * HANG.length)], t, ngau(2.5, 4), 0.25, g), 1.5, 3.2); break; }
      case 21: {
        const d = c.createDelay(1); d.delayTime.value = 0.33; const fb = khuech(0.4, d); d.connect(fb); d.connect(khuech(0.45, ra)); NOI.nut.push(d);
        const g = khuech(1, ra); g.connect(d);
        lap(t => { const n = Math.floor(ngau(3, 7)); let tt = t; for (let i = 0; i < n; i++) { not(KALI[Math.floor(Math.random() * KALI.length)], tt, 1.2, 0.18, g, 'triangle'); tt += ngau(0.18, 0.4); } }, 4, 8);
        break;
      }
      case 22: {
        pad(0.45, 0.5); mua(0.18, 3);
        lap(t => cum('trang', t, 0.004, ngau(0.05, 0.2), ngau(3000, 7000), 1, ra), 0.05, 0.6);
        const g = khuech(1, ra); lap(t => not(HANG[Math.floor(Math.random() * 5)] / 2, t, 2.2, 0.12, g, 'triangle'), 1.2, 2.6);
        break;
      }
      case 23: bien(0.7); de(0.5); [216, 324, 432].forEach(f => oscBo('sine', f, khuech(0.025, ra))); break;
      default: nguonLap('nau', khuech(0.9, ra));
    }
    NOI.ev = ev;
    clearInterval(NOI.hen);
    const nhip = () => {
      const t = c.currentTime;
      ev.forEach(x => { while (x.ke < t + 1.5) { try { x.fn(Math.max(x.ke, t + 0.02)); } catch (e) { log('noi ' + e.message); } x.ke += ngau(x.a, x.b); } });
    };
    nhip();
    NOI.hen = setInterval(nhip, 400);
  }
  function mucNoi() { return Math.pow((NOI.muc == null ? S.tron.on : NOI.muc) / 100, 1.6) * 0.9; }
  function phatNoi(loai, muc) {
    const c = amCtx();
    if (!c) return false;
    tatNoi();
    NOI.loai = loai; NOI.muc = muc == null ? null : muc;
    NOI.nhip = S.tron.nhip || 10;
    NOI.g = c.createGain();
    NOI.g.gain.value = 0.0001;
    NOI.g.connect(c.destination);
    batDauLop(loai, NOI.g);
    NOI.g.gain.setTargetAtTime(mucNoi() * (henG.mo == null ? 1 : henG.mo), c.currentTime, 0.4);
    return true;
  }
  function tatNoi() {
    clearInterval(NOI.hen); clearTimeout(NOI.thuDen);
    NOI.nut.forEach(n => { try { if (n.stop) n.stop(); } catch (x) { } try { n.disconnect(); } catch (x) { } });
    NOI.nut = [];
    if (NOI.g) { try { NOI.g.disconnect(); } catch (x) { } }
    NOI.g = null; NOI.loai = -1;
  }
  const dangNoi = () => !!NOI.g;
  let thuOnMo = false;
  function batNoiNeuCan() { if (S.tron.bat && !THU.mo && (!dangNoi() || NOI.loai !== S.tron.loai)) phatNoi(S.tron.loai); }
  function dungNoiNeuCan() { if (!thuOnMo && !THU.mo) tatNoi(); }

  function capAmNoi() {
    if (!NOI.g || !ctxA) return;
    let v = mucNoi();
    if (henG.mo != null) v *= henG.mo;
    if (AS.doc && A_().ha) v *= Math.max(0, A_().mucHa) / 100;
    NOI.g.gain.setTargetAtTime(v, ctxA.currentTime, 0.25);
  }
  const tenOn = (l, nhip) => (l === 7 || l === 8) ? TEN_ON[l] + ' · ' + tenNhip(nhip) : TEN_ON[l];
  const NHIP = [2, 6, 10, 16, 40], TEN_NHIP = ['Delta', 'Theta', 'Alpha', 'Beta', 'Gamma'];
  const chuanNhip = n => NHIP.indexOf(+n) >= 0 ? +n : 10;
  const tenNhip = n => { const i = NHIP.indexOf(+n); return i >= 0 ? TEN_NHIP[i] + ' ' + n + ' Hz' : n + ' Hz'; };

  /* ---------- Ánh sáng (AnhSang) ---------- */
  const TAM = 0, TRI = 1, CAO = 1000000;
  const TEN_AS = ['Ánh sáng Tâm', 'Ánh sáng Trí'], TEN_CAO = 'Ánh sáng cao nhất';
  const MO_TA_CAO = 'Lời nhắc quan trọng nhất lúc này — phát dày hơn';
  const MO_TA_AS = ['Tâm linh, hạnh phúc, thức tỉnh', 'Kiến thức tâm lý, kinh tế…'];
  const UU_TIEN_TOI_DA = 100, DAI_TOI_DA = 3900, TOI_DA_CHU_DE = 40, TEN_CHU_DE_TOI_DA = 40;
  const LOI_TRONG = -1, LOI_TRUNG = -2, LOI_NHIEU = -3, LOI_KHONG_THAY = -5;
  const CHUONG_TRUOC_MS = 2000, HA_TRUOC_MS = 1000, GIU_SAU_MS = 2000, NGHE_DU_MS = 3000;
  const TIENG = [['chuong', 'Chuông tỉnh thức'], ['giot', 'Giọt nước'], ['giotsuong', 'Giọt sương'], ['chim', 'Chim hót'],
    ['chimsom', 'Chim sớm'], ['kalimba', 'Kalimba'], ['kalimbasang', 'Kalimba sáng'], ['dango', 'Đàn gỗ'],
    ['danhac', 'Đàn hạc'], ['piano', 'Piano nhẹ'], ['hopnhac', 'Hộp nhạc'], ['chuonggio', 'Chuông gió'],
    ['sao', 'Sáo trúc'], ['song', 'Sóng biển êm'], ['binhminh', 'Bình minh'], ['baotin', 'Báo tin'],
    ['tich', 'Tích nhẹ'], ['chuongbat', 'Chuông bát']];
  const MA_RIENG = 'rieng';
  if (!S.as) S.as = { bat: true, tam: true, tri: true, cao: true, phut: 5, giay: 0, xao: true, ha: true, mucHa: 50, chuong: true, tieng: 'chuong', uuTien: 30 };
  if (!S.asSo) S.asSo = { them: [], doiLoai: {}, bo: {}, tat: {}, daPhat: {}, luot: {}, chuDe: [], viTri: {}, loaiVua: TRI, noCao: 0.5, caoVua: '' };
  const A_ = () => S.as;
  const SO = () => S.asSo;
  (function chuyenAsCu() {
    const c = S.chuyenCu;
    if (!c) return;
    delete S.chuyenCu;
    try {
      ['bat', 'tam', 'tri', 'xao', 'chuong', 'ha', 'mucHa', 'tieng'].forEach(k => { if (c[k] != null) S.as[k] = c[k]; });
      if (c.giay) datKhoang(c.giay);
      (c.chuDe || []).forEach(d => SO().chuDe.push({ id: d.id, ten: d.ten, bat: d.bat !== false }));
      (c.cauTu || []).forEach(x => SO().them.push({ id: x.id, loai: x.l || 0, chu: x.chu, ms: x.ms || 0, luc: now(), giong: x.ghi ? 'Ghi âm' : 'Giọng đọc của iPhone', tep: x.ghi ? 'idb' : '' }));
      Object.keys(c.chuyen || {}).forEach(k => { SO().doiLoai[k] = c.chuyen[k]; });
      (c.xoaGoc || []).forEach(k => { SO().bo[k] = 1; });
      Object.keys(c.tat || {}).forEach(k => { SO().tat[k] = 1; });
    } catch (x) { log('Chuyển ánh sáng bản cũ hỏng: ' + x.message); }
    luu();
  })();

  const GOC = DS.cau.map(x => ({ id: x.id, ms: x.ms, chu: x.chu, tep: 'a:' + x.id, giong: 'A New Earth', goc: true, loai: TAM }));
  const ghiAm = c => !c.goc && c.id[0] === 'g';
  const chuDeTim = id => SO().chuDe.find(d => d.id === id);
  const dsChuDe = () => [TAM, TRI, CAO].concat(SO().chuDe.map(d => d.id));
  const coChuDe = id => id === TAM || id === TRI || id === CAO || !!chuDeTim(id);
  const coSan = id => id === TAM || id === TRI || id === CAO;
  function tenCD(id) { if (id === TRI) return TEN_AS[TRI]; if (id === CAO) return TEN_CAO; const d = id >= 2 ? chuDeTim(id) : null; return d ? d.ten : TEN_AS[TAM]; }
  function batChuDe(id) { const a = A_(); if (id === TAM) return a.tam; if (id === TRI) return a.tri; if (id === CAO) return a.cao; const d = chuDeTim(id); return !!(d && d.bat); }
  function datBatChuDe(id, b) {
    const a = A_();
    if (id === TAM) a.tam = b; else if (id === TRI) a.tri = b; else if (id === CAO) a.cao = b;
    else { const d = chuDeTim(id); if (!d) return false; d.bat = b; }
    luu(); return true;
  }
  const chuanTenCD = s => { let t = String(s || '').normalize('NFC').replace(/[\s \u0000-\u001f]+/g, ' ').trim(); if (t.length > TEN_CHU_DE_TOI_DA) t = t.slice(0, TEN_CHU_DE_TOI_DA).trim(); return t; };
  function tenDaCo(ten, tru) {
    const k = chuan(ten);
    if (tru !== TAM && chuan(TEN_AS[TAM]) === k) return true;
    if (tru !== TRI && chuan(TEN_AS[TRI]) === k) return true;
    if (tru !== CAO && chuan(TEN_CAO) === k) return true;
    return SO().chuDe.some(d => d.id !== tru && chuan(d.ten) === k);
  }
  function themChuDe(tenGo) {
    const t = chuanTenCD(tenGo);
    if (!chuan(t)) return LOI_TRONG;
    if (tenDaCo(t, -1)) return LOI_TRUNG;
    if (SO().chuDe.length >= TOI_DA_CHU_DE) return LOI_NHIEU;
    let id = 2;
    SO().chuDe.forEach(d => { id = Math.max(id, d.id + 1); });
    SO().them.forEach(c => { if (c.loai !== CAO) id = Math.max(id, c.loai + 1); });
    Object.keys(SO().doiLoai).forEach(k => { const l = SO().doiLoai[k]; if (l !== CAO) id = Math.max(id, l + 1); });
    if (id === CAO) id++;
    SO().chuDe.push({ id, ten: t, bat: true });
    luu();
    return id;
  }
  function doiTenChuDe(id, tenGo) {
    const d = chuDeTim(id);
    if (!d) return LOI_KHONG_THAY;
    const t = chuanTenCD(tenGo);
    if (!chuan(t)) return LOI_TRONG;
    if (tenDaCo(t, id)) return LOI_TRUNG;
    d.ten = t; luu();
    return 0;
  }
  const soCauTuThem = id => SO().them.filter(c => c.loai === id).length;
  function xoaChuDe(id, xoaCau) {
    const d = chuDeTim(id);
    if (!d) return -1;
    let n = 0;
    const so = SO();
    for (let i = so.them.length - 1; i >= 0; i--) {
      const c = so.them[i];
      if (c.loai !== id) continue;
      n++;
      if (xoaCau) { so.them.splice(i, 1); delete so.daPhat[c.id]; delete so.tat[c.id]; xoaTepCau(c); }
      else c.loai = TAM;
    }
    Object.keys(so.doiLoai).forEach(k => {
      if (so.doiLoai[k] !== id) return;
      n++;
      if (xoaCau) { delete so.doiLoai[k]; so.bo[k] = 1; delete so.daPhat[k]; }
      else delete so.doiLoai[k];
    });
    so.chuDe = so.chuDe.filter(x => x.id !== id);
    delete so.viTri[id];
    luu();
    return n;
  }
  function loaiCua(c) { if (!c.goc) return c.loai; const l = SO().doiLoai[c.id]; return l != null && coChuDe(l) ? l : c.loai; }
  const banSao = (c, loai) => c.loai === loai ? c : Object.assign({}, c, { loai });
  function cua(loai) {
    const so = SO(), v = [];
    GOC.forEach(c => { if (!so.bo[c.id] && loaiCua(c) === loai) v.push(banSao(c, loai)); });
    so.them.forEach(c => { if (c.loai === loai) v.push(c); });
    return v;
  }
  const cuaPhat = loai => cua(loai).filter(c => !SO().tat[c.id]);
  const tatCau = id => !!SO().tat[id];
  function datTatCau(id, t) { if (!theoIdCau(id)) return false; if (t) { SO().tat[id] = 1; delete SO().daPhat[id]; } else delete SO().tat[id]; luu(); return true; }
  const soTat = loai => cua(loai).filter(c => SO().tat[c.id]).length;
  const soCau = loai => cua(loai).length;
  function theoIdCau(id) {
    const so = SO();
    const t = so.them.find(c => c.id === id);
    if (t) return t;
    const g = GOC.find(c => c.id === id);
    return g && !so.bo[id] ? banSao(g, loaiCua(g)) : null;
  }
  const soCauDung = () => dsChuDe().reduce((n, l) => n + (batChuDe(l) ? cuaPhat(l).length : 0), 0);
  function xoaCauAS(id) {
    const so = SO();
    const i = so.them.findIndex(c => c.id === id);
    if (i >= 0) { const c = so.them.splice(i, 1)[0]; delete so.daPhat[id]; delete so.tat[id]; xoaTepCau(c); luu(); return c.tep || ''; }
    if (GOC.some(c => c.id === id)) { so.bo[id] = 1; delete so.daPhat[id]; luu(); return ''; }
    return null;
  }
  function xoaTepCau(c) { if (c && c.tep === 'idb') { quenUrl('cau:' + c.id); tepXoa('cau:' + c.id); } }
  function doiLoaiCau(id, moi) {
    if (moi == null) { const c = theoIdCau(id); if (!c) return false; moi = c.loai === TAM ? TRI : TAM; }
    if (!coChuDe(moi)) return false;
    const so = SO();
    const t = so.them.find(c => c.id === id);
    if (t) { t.loai = moi; luu(); return true; }
    const g = GOC.find(c => c.id === id);
    if (!g) return false;
    if (moi === g.loai) delete so.doiLoai[id]; else so.doiLoai[id] = moi;
    luu(); return true;
  }
  function themCau(c) { c.goc = false; if (!coChuDe(c.loai)) c.loai = TAM; SO().them.push(c); luu(); }
  function layLaiGoc() { const n = Object.keys(SO().bo).length; SO().bo = {}; luu(); return n; }
  const soGocDaXoa = () => Object.keys(SO().bo).length;
  function tachCau(s) {
    const v = [];
    s = String(s || '').replace(/\r\n?/g, '\n').replace(/[\u2028\u2029]/g, '\n');
    let cau = [];
    s.split('\n').forEach(l => {
      const d = l.replace(/ /g, ' ').trim();
      if (!d) { if (cau.length) v.push(cau.join('\n')); cau = []; } else cau.push(d);
    });
    if (cau.length) v.push(cau.join('\n'));
    return v;
  }
  function trungCau(chu) {
    const k = chuan(chu);
    if (!k) return null;
    const so = SO();
    const t = so.them.find(c => !ghiAm(c) && chuan(c.chu) === k);
    if (t) return t.id;
    const g = GOC.find(c => !so.bo[c.id] && chuan(c.chu) === k);
    return g ? g.id : null;
  }
  function soatAS(s) {
    const r = { moi: [], trung: 0, daiQua: 0 }, thay = {};
    tachCau(s).forEach(c => {
      const k = chuan(c);
      if (!k) return;
      if (c.length > DAI_TOI_DA) { r.daiQua++; return; }
      if (thay[k] || trungCau(c)) { r.trung++; return; }
      thay[k] = 1; r.moi.push(c);
    });
    return r;
  }
  // nhịp đọc
  const chuanPhut = p => p < 1 ? 1 : p > 240 ? 240 : p;
  const chuanGiay = g => g <= 0 ? 0 : g < 10 ? 10 : g > 14400 ? 14400 : g;
  const khoangMs = () => A_().giay > 0 ? A_().giay * 1000 : A_().phut * 60000;
  function datKhoang(tong) {
    const g = chuanGiay(tong <= 0 ? 10 : tong);
    if (g % 60 === 0) { A_().phut = chuanPhut(g / 60); A_().giay = 0; }
    else { A_().giay = g; A_().phut = chuanPhut(Math.round(g / 60)); }
    luu();
  }
  function chuKhoang() { const s = Math.floor(khoangMs() / 1000), m = Math.floor(s / 60), x = s % 60; return m === 0 ? x + ' giây' : x === 0 ? m + ' phút' : m + ' phút ' + x + ' giây'; }
  const chuanTieng = ma => (ma === MA_RIENG && S.chuongRieng) || TIENG.some(t => t[0] === ma) ? ma : 'chuong';
  function tenTieng(ma) { ma = chuanTieng(ma); if (ma === MA_RIENG) return 'Chuông riêng'; const t = TIENG.find(x => x[0] === ma); return t ? t[1] : TIENG[0][1]; }
  async function urlTieng(ma) {
    ma = chuanTieng(ma);
    if (ma === MA_RIENG) return await urlTep('chuong-rieng').catch(() => '') || 'assets/anhsang/chuong.wav';
    return ma === 'chuong' ? 'assets/anhsang/chuong.wav' : 'assets/tiengbao/' + ma + '.wav';
  }

  // bốc câu (AnhSang.boc) — xáo trộn công bằng + ánh sáng cao nhất phát dày hơn
  let dem = 0;
  const soLan = id => { const v = SO().daPhat[id]; return v == null ? 0 : v; };
  const luotCau = id => SO().luot[id] || 0;
  function demNghe(id) { SO().daPhat[id] = soLan(id) + 1; SO().daPhat._vua = id; SO().luot[id] = luotCau(id) + 1; }
  const chuaNghe = v => v.filter(c => SO().daPhat[c.id] == null);
  function itLuotNhat(v) { let m = Infinity; v.forEach(c => { m = Math.min(m, luotCau(c.id)); }); const r = v.filter(c => luotCau(c.id) === m); return r.length ? r : v; }
  const daNgheTrongPhien = loai => cuaPhat(loai).filter(c => SO().daPhat[c.id] != null).length;
  function bocCongBang(chua, ds, cd, p) {
    const con = {}; chua.forEach(c => { con[c.id] = c; });
    let chon = null, tot = Infinity;
    cd.forEach((l, i) => {
      if (l === CAO && p > 0) return;
      const v = ds[i];
      if (!v.length) return;
      const c = v.filter(x => { if (con[x.id]) { delete con[x.id]; return true; } return false; });
      if (!c.length) return;
      const k = (v.length - c.length + Math.random()) / v.length;
      if (k < tot) { tot = k; chon = c; }
    });
    if (!chon) chon = chua;
    chon = itLuotNhat(chon);
    return chon[ngauNguyen(chon.length)];
  }
  const luot30 = () => 30 * 60000 / Math.max(1000, khoangMs());
  function phanCao() { const u = A_().uuTien; if (u <= 0) return 0; const p = u / 100; return Math.min(1, Math.max(p, Math.min(0.5, 1 / luot30()))); }
  const coCao = () => A_().cao && cuaPhat(CAO).length > 0;
  function viTriCD(id) { const v = SO().viTri[id]; return v ? v : [0, '']; }
  function keTheoThuTu(ds, loai) {
    const [vt, vua] = viTriCD(loai);
    const i = ds.findIndex(c => c.id === vua);
    if (i >= 0) return (i + 1) % ds.length;
    return vt >= ds.length || vt < 0 ? 0 : vt;
  }
  function bocCao(caoDs) {
    if (!A_().xao) return caoDs[keTheoThuTu(caoDs, CAO)];
    let chua = chuaNghe(caoDs);
    if (!chua.length) { caoDs.forEach(c => delete SO().daPhat[c.id]); chua = chuaNghe(caoDs); }
    if (chua.length > 1) chua = chua.filter(c => c.id !== SO().caoVua);
    chua = itLuotNhat(chua);
    return chua[ngauNguyen(chua.length)];
  }
  function bocCau() {
    const cd = dsChuDe(), p = phanCao(), ds = [], thuong = [], caoDs = [];
    cd.forEach((l, i) => { ds[i] = batChuDe(l) ? cuaPhat(l) : []; (l === CAO && p > 0 ? caoDs : thuong).push(...ds[i]); });
    if (!thuong.length && !caoDs.length) return null;
    if (caoDs.length && (!thuong.length || SO().noCao + p >= 1 - 1e-9)) return bocCao(caoDs);
    if (A_().xao) {
      const vua = SO().daPhat._vua;
      let chua = chuaNghe(thuong);
      if (!chua.length) { thuong.forEach(c => delete SO().daPhat[c.id]); chua = chuaNghe(thuong); }
      if (vua && chua.length > 1) chua = chua.filter(c => c.id !== vua);
      return bocCongBang(chua, ds, cd, p);
    }
    let k = cd.indexOf(SO().loaiVua);
    for (let b = 1; b <= cd.length; b++) {
      const l = (k + b) % cd.length;
      if (cd[l] === CAO && p > 0) continue;
      if (ds[l].length) return ds[l][keTheoThuTu(ds[l], cd[l])];
    }
    return null;
  }
  function demLuotCao(c) {
    if (c.loai === CAO) SO().caoVua = c.id;
    const p = phanCao();
    if (p <= 0 || !coCao()) return;
    let n = SO().noCao + p;
    if (c.loai === CAO) n -= 1;
    SO().noCao = Math.max(0, Math.min(1, n));
  }
  function daPhat(c) {
    dem = 0;
    if (!c) return;
    demNghe(c.id); demLuotCao(c);
    if (!A_().xao) {
      const ds = cuaPhat(c.loai);
      let vt = ds.findIndex(x => x.id === c.id) + 1;
      if (vt >= ds.length) vt = 0;
      SO().viTri[c.loai] = [vt, c.id];
      if (c.loai !== CAO || phanCao() <= 0) SO().loaiVua = c.loai;
    }
    luu();
  }
  function daNgheCau(c) { if (!c) return; demNghe(c.id); demLuotCao(c); luu(); }
  function conTrongPhien() {
    const rieng = phanCao() > 0;
    return dsChuDe().reduce((n, l) => (!batChuDe(l) || (l === CAO && rieng)) ? n : n + cuaPhat(l).filter(c => SO().daPhat[c.id] == null).length, 0);
  }
  function demAS(ms) { if (!A_().bat || ms <= 0) return false; const moc = khoangMs(); if (dem < moc) dem += ms; return dem >= moc && soCauDung() > 0; }
  function hoanAS() { dem = Math.max(0, Math.min(dem, khoangMs() - 15000)); }
  const conLaiMs = () => Math.max(0, khoangMs() - dem);

  /* ---------- Máy đọc ánh sáng (MayAnhSang) ---------- */
  const AS = { doc: null, thu: false, lai: false, vua: null, luot: 0, hen: 0, tamRadio: false, dungPhat: null };
  const auChuong = lamAudio();
  const cho = (ms, luot) => new Promise(ok => { AS.hen = setTimeout(ok, ms); });
  function phatTep(a, url, amLuong) {
    return new Promise(ok => {
      let xong = false, nghe = 0;
      const het = (tuNhien) => { if (xong) return; xong = true; a.removeEventListener('ended', ketThuc); a.removeEventListener('error', loi); ok({ xong: !!tuNhien, ms: nghe }); };
      const ketThuc = () => { nghe = (a.currentTime || 0) * 1000; het(true); };
      const loi = () => { log('Không phát được tệp: ' + url.slice(0, 80)); het(false); };
      a.addEventListener('ended', ketThuc); a.addEventListener('error', loi);
      a.src = url;
      a.volume = Math.max(0, Math.min(1, amLuong));
      const p = a.play();
      if (p && p.catch) p.catch(e => { log('Không phát được: ' + e.message); het(false); });
      AS.dungPhat = () => { nghe = (a.currentTime || 0) * 1000; a.pause(); het(false); };
    });
  }
  const amAS = () => Math.max(0, Math.min(1, (S.tron.anhSang == null ? 80 : S.tron.anhSang) / 100)) * (henG.mo == null ? 1 : henG.mo);
  function docAS(c, thu, lai) {
    if (THU.mo) return;
    if (lai && AS.doc && !AS.thu) AS.nhuong = true;
    dungLoaAS();
    const luot = ++AS.luot;
    AS.doc = c; AS.thu = thu; AS.lai = lai; AS.vua = c;
    thoiNoiTts();
    doi('anhsang'); doi('phat');
    docLuong(c, thu, luot);
  }
  async function docLuong(c, thu, luot) {
    const a = A_();
    const conLuot = () => AS.luot === luot;
    let ketQua = { xong: false, ms: 0 };
    try {
      if (a.ha && !thu) { apAmLuong(); capAmNoi(); await cho(HA_TRUOC_MS); if (!conLuot()) return; }
      else if (a.ha) { apAmLuong(); capAmNoi(); }
      if (a.chuong) {
        phatTep(auChuong, await urlTieng(a.tieng), amAS() * 0.9);
        await cho(CHUONG_TRUOC_MS); if (!conLuot()) return;
      }
      ketQua = await docCauRieng(c);
      if (!conLuot()) return;
      await cho(GIU_SAU_MS);
    } finally {
      if (conLuot()) ketThucDoc(c, thu, ketQua);
    }
  }
  async function docCauRieng(c) {
    if (c.goc && c.tep === 'goi') { const u = await urlTep('goi:' + c.id).catch(() => ''); return u ? phatTep(auAs, u, amAS()) : { xong: false, ms: 0 }; }
    if (c.goc) return phatTep(auAs, 'assets/anhsang/' + c.id + '.m4a', amAS());
    if (c.tep === 'idb' || ghiAm(c)) {
      const url = await urlTep('cau:' + c.id).catch(() => '');
      if (url) return phatTep(auAs, url, amAS());
      return { xong: false, ms: 0 };
    }
    return noiTts(c.chu, c.tts || {});
  }
  function ketThucDoc(c, thu, kq) {
    const xong = kq && kq.xong;
    if (!thu) {
      if (xong || AS.nhuong) daPhat(c);
      else if (kq && c.ms && kq.ms >= Math.min(NGHE_DU_MS, c.ms / 2)) { daNgheCau(c); hoanAS(); }
      else hoanAS();
    }
    AS.nhuong = false;
    AS.doc = null; AS.dungPhat = null;
    apAmLuong(); capAmNoi();
    doi('anhsang'); doi('phat');
  }
  function dungLoaAS() {
    clearTimeout(AS.hen);
    if (AS.dungPhat) AS.dungPhat();
    auChuong.pause();
    if (window.speechSynthesis) speechSynthesis.cancel();
  }
  function dungCau() {
    const tuDong = AS.doc && !AS.thu;
    AS.luot++;
    dungLoaAS();
    AS.doc = null; AS.dungPhat = null;
    if (tuDong) dem = 0;
    apAmLuong(); capAmNoi();
    doi('anhsang'); doi('phat');
  }
  function ngheLaiCau() {
    const c = AS.vua;
    if (!c) return 'Chưa có câu ánh sáng nào vừa đọc';
    const moi = theoIdCau(c.id);
    if (!moi) return 'Câu vừa rồi đã bị xoá';
    if (THU.mo) return 'Đang mở thư — đóng thư rồi nghe lại';
    docAS(moi, true, true);
    return '';
  }
  async function ngheTieng() {
    if (AS.doc) return 'đang đọc câu — nghe thử sau';
    phatTep(auChuong, await urlTieng(A_().tieng), amAS() * 0.9);
    return '';
  }
  function nhipAS(d) {
    if (!(P.cur && P.tt === DANG_PHAT && !P.cho && dangKeu())) return;
    if (!AS.doc && demAS(d)) { const c = bocCau(); if (c) docAS(c, false, false); }
  }

  /* ---------- Máy đọc chữ (GiongTts) — dùng giọng có sẵn của iPhone ---------- */
  let GIONGS = [];
  function napGiong() { if (window.speechSynthesis) GIONGS = speechSynthesis.getVoices() || []; }
  napGiong();
  if (window.speechSynthesis) speechSynthesis.onvoiceschanged = () => { napGiong(); doi('giong'); };
  function giongTheoTen(ten) {
    const viet = GIONGS.filter(v => /^vi/i.test(v.lang));
    return (ten && GIONGS.find(v => v.name === ten)) || viet[0] || null;
  }
  let TTS_HEN = 0;
  function noiTts(chu, o) {
    return new Promise(ok => {
      if (!window.speechSynthesis) { ok({ xong: false, ms: 0 }); return; }
      const u = new SpeechSynthesisUtterance(chu);
      u.lang = 'vi-VN';
      const v = giongTheoTen(o.giong != null ? o.giong : S.giong.ten);
      if (v) u.voice = v;
      u.rate = Math.max(0.3, Math.min(2, (o.toc || S.giong.toc || 90) / 100));
      u.pitch = Math.max(0.5, Math.min(2, (o.cao || S.giong.cao || 100) / 100));
      u.volume = amAS();
      const bd = now();
      let xong = false;
      const het = tn => { if (xong) return; xong = true; clearTimeout(TTS_HEN); ok({ xong: tn, ms: now() - bd }); };
      u.onend = () => het(true); u.onerror = () => het(false);
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
      AS.dungPhat = () => { speechSynthesis.cancel(); het(false); };
      clearTimeout(TTS_HEN);
      TTS_HEN = setTimeout(() => het(true), 15000 + chu.length * 180);
    });
  }
  function thoiNoiTts() { if (window.speechSynthesis && !AS.doc) speechSynthesis.cancel(); }
  const VIEC = { dang: false, xong: 0, tong: 0, hong: 0, loai: 0, bao: '' };
  const maMoi = (luc, i) => 't' + luc.toString(36) + (i < 10 ? '0' : '') + i;
  const maGhi = luc => 'g' + luc.toString(36);
  // lưu câu bằng máy đọc: trên iPhone câu được lưu dạng chữ, đọc bằng giọng đã chọn lúc phát
  function luuTts(loai, chu, giong, toc, cao, nghe) {
    const s = soatAS(chu);
    if (!s.moi.length) return s.trung ? 'Các câu này đã có trong ánh sáng rồi' : s.daiQua ? 'Câu dài quá ' + DAI_TOI_DA + ' ký tự — chia nhỏ ra' : 'Chưa có câu nào để lưu';
    const luc = now();
    const tenG = giong != null ? giong : S.giong.ten;
    const v = giongTheoTen(tenG);
    s.moi.forEach((c, i) => {
      const cau = { id: maMoi(luc, i), loai, chu: c, ms: Math.round(c.length * 70), luc, giong: v ? v.name : 'Giọng đọc của iPhone', tep: '',
        tts: { giong: tenG || '', toc: toc || S.giong.toc, cao: cao || S.giong.cao } };
      themCau(cau);
      if (nghe && nghe.cau) nghe.cau(cau);
    });
    VIEC.dang = false; VIEC.xong = s.moi.length; VIEC.tong = s.moi.length; VIEC.hong = 0; VIEC.loai = loai;
    VIEC.bao = 'Đã lưu ' + s.moi.length + ' câu vào ' + tenCD(loai) + (s.trung ? ' · bỏ ' + s.trung + ' câu trùng' : '') + (s.daiQua ? ' · ' + s.daiQua + ' câu dài quá' : '');
    if (nghe && nghe.xong) nghe.xong(s.moi.length, 0, VIEC.bao);
    log('Ánh sáng: lưu ' + s.moi.length + ' câu vào ' + tenCD(loai));
    setTimeout(() => { doi('giong'); doi('anhsang'); }, 30);
    return 'Đang đọc + lưu ' + s.moi.length + ' câu…';
  }

  /* ---------- Tệp .zip: đọc (gói câu, bản sao lưu) và ghi (bản sao lưu) ---------- */
  const CRC_BANG = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc32(u8) { let c = 0xFFFFFFFF; for (let i = 0; i < u8.length; i++) c = CRC_BANG[(c ^ u8[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  const utf8 = s => new TextEncoder().encode(s);
  const chuTuU8 = u8 => new TextDecoder('utf-8').decode(u8);

  /* tep: [{ ten, du: Uint8Array | Blob }] → Blob .zip (không nén: tiếng, ảnh vốn đã nén sẵn) */
  async function lamZip(tep, tienDo) {
    const phan = [], trungTam = [];
    let vt = 0, xong = 0;
    const d = new Date(), gioDos = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1),
      ngayDos = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
    for (const t of tep) {
      const du = t.du instanceof Uint8Array ? t.du : new Uint8Array(await t.du.arrayBuffer());
      const ten = utf8(t.ten), crc = crc32(du);
      const h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true);
      h.setUint16(10, gioDos, true); h.setUint16(12, ngayDos, true); h.setUint32(14, crc, true);
      h.setUint32(18, du.length, true); h.setUint32(22, du.length, true); h.setUint16(26, ten.length, true); h.setUint16(28, 0, true);
      phan.push(h.buffer, ten, du);
      const c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, 0, true);
      c.setUint16(12, gioDos, true); c.setUint16(14, ngayDos, true); c.setUint32(16, crc, true); c.setUint32(20, du.length, true); c.setUint32(24, du.length, true);
      c.setUint16(28, ten.length, true); c.setUint32(42, vt, true);
      trungTam.push(c.buffer, ten);
      vt += 30 + ten.length + du.length;
      xong++;
      if (tienDo) tienDo(xong, tep.length);
    }
    let coTT = 0;
    trungTam.forEach(x => { coTT += x.byteLength; });
    const e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, tep.length, true); e.setUint16(10, tep.length, true);
    e.setUint32(12, coTT, true); e.setUint32(16, vt, true);
    return new Blob([...phan, ...trungTam, e.buffer], { type: 'application/zip' });
  }

  async function docZip(blob) {
    const co = blob.size;
    if (co < 22) throw new Error('tệp không phải .zip');
    const duoi = new Uint8Array(await blob.slice(Math.max(0, co - 65558)).arrayBuffer());
    let e = -1;
    for (let i = duoi.length - 22; i >= 0; i--) if (duoi[i] === 0x50 && duoi[i + 1] === 0x4b && duoi[i + 2] === 5 && duoi[i + 3] === 6) { e = i; break; }
    if (e < 0) throw new Error('tệp không phải .zip');
    const ev = new DataView(duoi.buffer, e);
    const so = ev.getUint16(10, true), coTT = ev.getUint32(12, true), dauTT = ev.getUint32(16, true);
    if (dauTT === 0xFFFFFFFF) throw new Error('tệp .zip quá lớn');
    const tt = new Uint8Array(await blob.slice(dauTT, dauTT + coTT).arrayBuffer());
    const dv = new DataView(tt.buffer);
    const ds = [];
    let p = 0;
    for (let i = 0; i < so && p + 46 <= tt.length; i++) {
      if (dv.getUint32(p, true) !== 0x02014b50) break;
      const cach = dv.getUint16(p + 10, true), nen = dv.getUint32(p + 20, true), goc = dv.getUint32(p + 24, true);
      const n = dv.getUint16(p + 28, true), x = dv.getUint16(p + 30, true), k = dv.getUint16(p + 32, true), off = dv.getUint32(p + 42, true);
      const ten = chuTuU8(tt.subarray(p + 46, p + 46 + n)).replace(/\\/g, '/');
      if (!ten.endsWith('/')) ds.push({ ten, cach, nen, goc, off });
      p += 46 + n + x + k;
    }
    async function doc(m) {
      const h = new DataView(await blob.slice(m.off, m.off + 30).arrayBuffer());
      if (h.getUint32(0, true) !== 0x04034b50) throw new Error('tệp .zip hỏng');
      const bd = m.off + 30 + h.getUint16(26, true) + h.getUint16(28, true);
      const phan = blob.slice(bd, bd + m.nen);
      if (m.cach === 0) return new Uint8Array(await phan.arrayBuffer());
      if (m.cach !== 8) throw new Error('kiểu nén lạ trong .zip');
      if (typeof DecompressionStream === 'undefined') throw new Error('iPhone cần iOS 16.4 trở lên để mở tệp .zip nén');
      const s = phan.stream().pipeThrough(new DecompressionStream('deflate-raw'));
      return new Uint8Array(await new Response(s).arrayBuffer());
    }
    return { ds, doc };
  }

  /* ---------- Nạp gói câu ánh sáng (NapGoi + AnhSang.napGoi) ---------- */
  const DUOI_TIENG = ['.m4a', '.mp3', '.aac', '.wav', '.ogg'];
  const KIEU_TIENG = { '.m4a': 'audio/mp4', '.mp3': 'audio/mpeg', '.aac': 'audio/aac', '.wav': 'audio/wav', '.ogg': 'audio/ogg' };
  const TRAN_TEP_GOI = 60 << 20, TRAN_TONG_GOI = 400 << 20, TRAN_TXT_GOI = 2 << 20;
  md('goi', { tam: {}, tri: {}, chuDe: {}, duoi: {} });
  const tenHopLe = t => !!t && t.length >= 5 && t.length <= 80 && t[0] !== '.' && /^[A-Za-z0-9_.-]+$/.test(t) && t.indexOf('..') < 0;
  const duoiTieng = t => DUOI_TIENG.find(d => t.toLowerCase().endsWith(d)) || null;
  const maHopLe = m => !!m && m.length <= 40 && m.indexOf('.') < 0 && tenHopLe(m + '.txt');
  function docDsGoi(s) {
    const m = {};
    if (!s) return m;
    s.replace(/^﻿/, '').split('\n').forEach(d => {
      if (d.startsWith('#')) return;
      const f = d.replace(/\r$/, '').split('\t');
      if (f.length < 3 || !maHopLe(f[0]) || !f[2].trim()) return;
      m[f[0]] = [parseInt(f[1], 10) || 0, f[2].trim()];
    });
    return m;
  }
  function docChuDeGoi(s) {
    const m = {};
    if (!s) return m;
    s.replace(/^﻿/, '').split('\n').forEach(d => {
      d = d.replace(/\r$/, '').trim();
      if (!d || d.startsWith('#')) return;
      let t = d.indexOf('\t'); if (t < 0) t = d.indexOf(' ');
      if (t <= 0) return;
      const ma = d.slice(0, t).trim(), ten = chuanTenCD(d.slice(t + 1));
      if (maHopLe(ma) && chuan(ten)) m[ma] = ten;
    });
    return m;
  }
  function dungLaiGoc() {
    for (let i = GOC.length - 1; i >= 0; i--) if (GOC[i].tep === 'goi') GOC.splice(i, 1);
    const g = S.goi;
    [[g.tam, TAM], [g.tri, TRI]].forEach(([ds, l]) => {
      Object.keys(ds).forEach(ma => {
        if (!g.duoi[ma]) return;
        for (let i = GOC.length - 1; i >= 0; i--) if (GOC[i].id === ma) GOC.splice(i, 1);
        GOC.push({ id: ma, ms: ds[ma][0], chu: ds[ma][1], tep: 'goi', giong: g.chuDe[ma] || 'Gói dữ liệu', goc: true, loai: l });
      });
    });
  }
  dungLaiGoc();
  const soCauGoi = () => GOC.filter(c => c.tep === 'goi').length;
  function timChuDeTen(ten) {
    const k = chuan(ten);
    if (k === chuan(TEN_AS[TAM])) return TAM;
    if (k === chuan(TEN_AS[TRI])) return TRI;
    if (k === chuan(TEN_CAO)) return CAO;
    const d = SO().chuDe.find(x => chuan(x.ten) === k);
    return d ? d.id : -1;
  }
  async function napGoi(blob) {
    const z = await docZip(blob);
    if (!z.ds.length) throw new Error('tệp không phải gói .zip');
    const txt = [null, null];
    let txtCD = null, tong = 0, boQua = 0;
    const tieng = {};
    for (const m of z.ds) {
      if (m.ten.startsWith('__MACOSX/')) continue;
      const ten = m.ten.slice(m.ten.lastIndexOf('/') + 1), th = ten.toLowerCase();
      const loai = th === 'tam.txt' ? 0 : th === 'tri.txt' ? 1 : th === 'chu-de.txt' ? 2 : -1;
      if (loai >= 0) {
        if (m.goc > TRAN_TXT_GOI) throw new Error(ten + ' quá lớn');
        const s = chuTuU8(await z.doc(m));
        if (loai === 2) txtCD = s; else txt[loai] = s;
        continue;
      }
      if (!tenHopLe(ten) || !duoiTieng(ten) || !m.goc) { boQua++; continue; }
      if (m.goc > TRAN_TEP_GOI) throw new Error(ten + ' quá lớn');
      tong += m.goc;
      if (tong > TRAN_TONG_GOI) throw new Error('gói quá lớn');
      tieng[ten] = m;
    }
    if (txt[0] == null && txt[1] == null) throw new Error('gói không có tam.txt / tri.txt');
    const g = S.goi, kq = { moi: [0, 0], thay: [0, 0], tepTieng: 0, thieu: 0, boQua, chuDe: {}, maMoi: {}, maLoai: {}, them: [] };
    const coTieng = ma => DUOI_TIENG.some(d => tieng[ma + d]) || !!g.duoi[ma];
    const gop = [Object.assign({}, g.tam), Object.assign({}, g.tri)];
    for (let l = 0; l < 2; l++) {
      if (txt[l] == null) continue;
      const them = docDsGoi(txt[l]);
      Object.keys(them).forEach(ma => {
        if (!coTieng(ma)) { kq.thieu++; return; }
        if (gop[l][ma]) kq.thay[l]++; else { kq.moi[l]++; kq.maMoi[ma] = 1; }
        kq.maLoai[ma] = l;
        gop[l][ma] = them[ma];
      });
    }
    const cdMoi = docChuDeGoi(txtCD);
    Object.keys(cdMoi).forEach(ma => { if (gop[0][ma] || gop[1][ma]) kq.chuDe[ma] = cdMoi[ma]; });
    for (const ten of Object.keys(tieng)) {
      const d = duoiTieng(ten), ma = ten.slice(0, ten.length - d.length);
      if (!gop[0][ma] && !gop[1][ma]) { kq.boQua++; continue; }
      const du = await z.doc(tieng[ten]);
      quenUrl('goi:' + ma);
      await tepGhi('goi:' + ma, new Blob([du], { type: KIEU_TIENG[d] }));
      g.duoi[ma] = d;
      kq.tepTieng++;
    }
    g.tam = gop[0]; g.tri = gop[1];
    Object.keys(g.chuDe).forEach(ma => { if (!g.tam[ma] && !g.tri[ma]) delete g.chuDe[ma]; });
    Object.assign(g.chuDe, kq.chuDe);
    luu();
    dungLaiGoc();
    if (Object.keys(kq.chuDe).length) xepChuDeGoi(kq);
    luu();
    log('Ánh sáng: nạp gói — +' + (kq.moi[0] + kq.moi[1]) + ' câu, cập nhật ' + (kq.thay[0] + kq.thay[1]) + ', ' + kq.tepTieng + ' tệp tiếng, thiếu tiếng ' + kq.thieu + ', bỏ qua ' + kq.boQua);
    let s = '';
    if (kq.moi[0] + kq.thay[0] > 0) s += (kq.moi[0] > 0 ? '+' + kq.moi[0] + ' câu Tâm' : '') + (kq.thay[0] > 0 ? (kq.moi[0] > 0 ? ', ' : '') + 'cập nhật ' + kq.thay[0] + ' câu Tâm' : '');
    if (kq.moi[1] + kq.thay[1] > 0) s += (s ? ' · ' : '') + (kq.moi[1] > 0 ? '+' + kq.moi[1] + ' câu Trí' : '') + (kq.thay[1] > 0 ? (kq.moi[1] > 0 ? ', ' : '') + 'cập nhật ' + kq.thay[1] + ' câu Trí' : '');
    kq.them.forEach(x => { s += (s ? ' · ' : '') + x; });
    return 'Đã nạp gói: ' + (s || 'không có câu nào mới') + (kq.thieu > 0 ? ' · ' + kq.thieu + ' câu thiếu tệp tiếng (bỏ qua)' : '');
  }
  function xepChuDeGoi(kq) {
    const nhom = {}, loi = {}, daTim = {};
    Object.keys(kq.chuDe).forEach(ma => {
      const ten = kq.chuDe[ma];
      const g = GOC.find(c => c.id === ma);
      if (!g || SO().bo[ma]) return;
      const k = chuan(ten);
      let id, tao = false;
      if (daTim[k] != null) id = daTim[k];
      else {
        id = timChuDeTen(ten);
        if (id < 0) { id = themChuDe(ten); tao = id >= 0; }
        daTim[k] = id;
      }
      if (id < 0) { loi[ten] = (loi[ten] || 0) + 1; return; }
      const d = nhom[id] || (nhom[id] = [0, 0, 0, 0]);
      if (tao) d[3] = 1;
      const truoc = loaiCua(g);
      if (truoc !== id) doiLoaiCau(ma, id);
      if (kq.maMoi[ma]) d[0]++; else if (truoc !== id) d[1]++; else d[2]++;
      const l = kq.maLoai[ma];
      if (l != null) { if (kq.maMoi[ma]) kq.moi[l]--; else kq.thay[l]--; }
    });
    Object.keys(nhom).forEach(id => {
      const d = nhom[id];
      let s = d[0] > 0 ? '+' + d[0] + ' câu' : '';
      if (d[1] > 0) s += (s ? ', ' : '') + 'chuyển ' + d[1] + ' câu';
      if (d[2] > 0) s += (s ? ', ' : '') + 'cập nhật ' + d[2] + ' câu';
      kq.them.push(s + (d[0] + d[1] > 0 ? ' vào chủ đề ' : ' ở chủ đề ') + tenCD(+id) + (d[3] ? ' (chủ đề mới)' : ''));
    });
    Object.keys(loi).forEach(t => kq.them.push('không tạo được chủ đề ' + t + ' (đã đủ ' + TOI_DA_CHU_DE + ' chủ đề) — ' + loi[t] + ' câu để ở chỗ cũ'));
  }

  /* ---------- Ghi âm lời nhắc + sửa bản ghi (GhiLoi, SuaGhi) ---------- */
  const GR_RANH = 0, GR_GHI = 1, GR_DA = 2, GR_LUU = 3;
  const TOI_DA_MS = 5 * 60 * 1000, CHUONG_TOI_DA_MS = 15000, CHUONG_GHI_MS = 30000;
  const GL = { tt: GR_RANH, msGhi: 0, muc: 0, bao: '', tuChoi: false, dangNghe: false, choChuong: false, docTep: false, choNote: false,
    suaNote: '', vuaNote: '', pcm: null, n: 0, rate: 44100, catDau: 0, catCuoi: 0, rec: null, stream: null, an: null, hen: 0, bd: 0, daTamRadio: false, quyen: null };
  const toiDaGhi = () => GL.choChuong ? CHUONG_GHI_MS : TOI_DA_MS;
  const daiGhi = () => GL.pcm ? Math.round(GL.n * 1000 / GL.rate) : 0;
  // xử lý âm (AnhSang.locU, catLangGhi, vaoRaMem, heSoChuan, apHeSo)
  function locU(p, n, f) {
    const rc = 1 / (2 * Math.PI * 70), dt = 1 / f, a = rc / (rc + dt);
    let y = 0, xt = n > 0 ? p[0] : 0;
    for (let i = 0; i < n; i++) { const x = p[i]; y = a * (y + x - xt); xt = x; p[i] = y; }
  }
  function catLangGhi(p, n, f) {
    const k = Math.max(1, Math.floor(f / 50)), so = Math.floor(n / k);
    if (!so) return null;
    const rms = new Float64Array(so);
    let to = 0;
    for (let i = 0; i < so; i++) { let e = 0; for (let j = i * k; j < (i + 1) * k; j++) e += p[j] * p[j]; rms[i] = Math.sqrt(e / k); to = Math.max(to, rms[i]); }
    if (to < 0.0018) return null;
    const xep = Array.from(rms).sort((a, b) => a - b);
    const nen = xep[Math.min(xep.length - 1, Math.floor(xep.length / 10))];
    let ng = Math.max(nen * 2.5, to * 0.05);
    if (ng > to * 0.3) ng = to * 0.3;
    let dau = 0, cuoi = so - 1;
    while (dau < so && rms[dau] < ng) dau++;
    while (cuoi > dau && rms[cuoi] < ng) cuoi--;
    if (dau >= so) return null;
    return [Math.max(0, dau * k - Math.floor(f / 4)), Math.min(n, (cuoi + 1) * k + Math.floor(f * 2 / 5))];
  }
  function vaoRaMem(p, dau, cuoi, f, ms) {
    const m = Math.min(Math.floor((cuoi - dau) / 2), Math.floor(f * ms / 1000));
    for (let i = 0; i < m; i++) { const g = i / m; p[dau + i] *= g; p[cuoi - 1 - i] *= g; }
  }
  function heSoChuan(p, n, f) {
    const k = Math.max(1, Math.floor(f / 20)), ng = Math.pow(10, -4.5);
    let tong = 0, so = 0;
    for (let i = 0; i + k <= n; i += k) { let e = 0; for (let j = i; j < i + k; j++) e += p[j] * p[j]; e /= k; if (e > ng) { tong += e * k; so += k; } }
    if (!so) return 1;
    let g = -19 - 10 * Math.log10(tong / so);
    g = Math.max(-15, Math.min(15, g));
    return Math.pow(10, g / 20);
  }
  function apHeSo(p, n, g) {
    const ng = 0.89, tran = 0.977;
    for (let i = 0; i < n; i++) {
      let x = p[i] * g; const a = Math.abs(x);
      if (a > ng) x = Math.sign(x) * (ng + (tran - ng) * Math.tanh((a - ng) / (tran - ng)));
      p[i] = x;
    }
  }
  function wav16(p, dau, cuoi, f) {
    const n = cuoi - dau, b = new ArrayBuffer(44 + n * 2), v = new DataView(b);
    const s = (o, t) => { for (let i = 0; i < t.length; i++) v.setUint8(o + i, t.charCodeAt(i)); };
    s(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); s(8, 'WAVE'); s(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, f, true); v.setUint32(28, f * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); s(36, 'data'); v.setUint32(40, n * 2, true);
    for (let i = 0; i < n; i++) { const x = Math.max(-1, Math.min(1, p[dau + i])); v.setInt16(44 + i * 2, x < 0 ? x * 32768 : x * 32767, true); }
    return new Blob([b], { type: 'audio/wav' });
  }
  async function giaiMa(blob, toiDaMs) {
    const c = amCtx() || new (window.AudioContext || window.webkitAudioContext)();
    const ab = await blob.arrayBuffer();
    const buf = await new Promise((ok, loi) => { const r = c.decodeAudioData(ab, ok, loi); if (r && r.then) r.then(ok, loi); });
    const f = buf.sampleRate, goc = buf.length;
    const n = Math.min(goc, Math.floor(toiDaMs * f / 1000));
    const mau = new Float32Array(n);
    for (let ch = 0; ch < buf.numberOfChannels; ch++) { const d = buf.getChannelData(ch); for (let i = 0; i < n; i++) mau[i] += d[i] / buf.numberOfChannels; }
    return { mau, n, f, catBot: goc > n, goc: Math.round(goc * 1000 / f) };
  }
  function xuLyGhi(f, tong, rate, loiTruoc) {
    let b = loiTruoc || '';
    const bo0 = Math.min(tong, Math.floor(rate / 20)), bo1 = Math.min(tong - bo0, Math.floor(rate * 12 / 100));
    const dau = bo0, cuoi = tong - bo1;
    let ra = null, so = 0;
    if (cuoi - dau > 0) {
      const g = f.slice(dau, cuoi);
      locU(g, g.length, rate);
      const cat = catLangGhi(g, g.length, rate);
      if (!cat) b = (b ? b + ' · ' : '') + 'Không nghe thấy tiếng nói — nói gần micro hơn rồi ghi lại';
      else if (cat[1] - cat[0] < rate * 2 / 5) b = (b ? b + ' · ' : '') + 'Bản ghi ngắn quá — ghi lại, nói dài hơn chút';
      else { so = cat[1] - cat[0]; ra = g.slice(cat[0], cat[1]); vaoRaMem(ra, 0, so, rate, 15); }
    } else if (!b) b = 'Chưa ghi được gì';
    GL.pcm = ra; GL.n = so; GL.rate = rate; GL.catDau = 0; GL.catCuoi = so;
    GL.tt = ra ? GR_DA : GR_RANH; GL.bao = b;
    log('Ghi âm lời nhắc: thô ' + gio(tong * 1000 / rate) + (ra ? ' → giữ ' + gio(so * 1000 / rate) : ' → bỏ') + (b ? ' (' + b + ')' : ''));
    doi('ghiloi');
  }
  function radioTam() { if (dangChay()) { tamDung(); GL.daTamRadio = true; } }
  async function batGhi() {
    if (GL.tt === GR_GHI) return 'Đang ghi âm';
    if (GL.tt === GR_LUU) return 'Đang lưu bản vừa ghi — chờ chút';
    if (!navigator.mediaDevices || !window.MediaRecorder) { GL.bao = 'Máy này chưa cho trình duyệt ghi âm'; doi('ghiloi'); return GL.bao; }
    thoiNgheGhi();
    GL.pcm = null; GL.n = 0; GL.tt = GR_GHI; GL.msGhi = 0; GL.muc = 0; GL.bao = ''; GL.tuChoi = false;
    radioTam(); dungCau(); thoiNoiTts();
    doi('ghiloi');
    try {
      const st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: true, autoGainControl: true } });
      GL.stream = st; GL.quyen = true;
      const kieu = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'].find(t => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t)) || '';
      const r = new MediaRecorder(st, kieu ? { mimeType: kieu } : undefined);
      const phan = [];
      r.ondataavailable = e => { if (e.data && e.data.size) phan.push(e.data); };
      r.onstop = async () => {
        st.getTracks().forEach(t => t.stop());
        clearInterval(GL.hen);
        GL.tt = GR_LUU; doi('ghiloi');
        try {
          const d = await giaiMa(new Blob(phan, { type: r.mimeType || kieu || 'audio/mp4' }), toiDaGhi() + 2000);
          xuLyGhi(d.mau, d.n, d.f, '');
        } catch (x) { GL.tt = GR_RANH; GL.bao = 'Không đọc được bản ghi: ' + x.message; log(GL.bao); doi('ghiloi'); }
      };
      try { const c = amCtx(), src = c.createMediaStreamSource(st), an = c.createAnalyser(); an.fftSize = 1024; src.connect(an); GL.an = an; } catch (x) { GL.an = null; }
      GL.rec = r; GL.bd = now();
      r.start(500);
      clearInterval(GL.hen);
      GL.hen = setInterval(() => {
        GL.msGhi = now() - GL.bd;
        if (GL.an) { const d = new Float32Array(GL.an.fftSize); GL.an.getFloatTimeDomainData(d); let m = 0; d.forEach(v => { m = Math.max(m, Math.abs(v)); }); GL.muc = Math.min(1, Math.sqrt(m)); }
        if (GL.msGhi >= toiDaGhi()) dungGhiLoi();
        doi('ghiloi');
      }, 100);
      return GL.daTamRadio ? 'Đang ghi âm — radio tạm dừng' : 'Đang ghi âm';
    } catch (x) {
      GL.tt = GR_RANH; GL.tuChoi = true; GL.quyen = false;
      GL.bao = 'Chưa được dùng micro — vào Cài đặt › Safari › Micro (hoặc bấm aA trên thanh địa chỉ › Cài đặt trang web) để cho phép';
      log('Micro: ' + x.message);
      doi('ghiloi');
      return '';
    }
  }
  function dungGhiLoi() { if (GL.rec && GL.rec.state !== 'inactive') GL.rec.stop(); }
  function vungChon() {
    if (GL.catDau > 0 || GL.catCuoi < GL.n) { const p = GL.pcm.slice(GL.catDau, GL.catCuoi); vaoRaMem(p, 0, p.length, GL.rate, 10); return p; }
    return GL.pcm.slice(0, GL.n);
  }
  let urlNgheGhi = '';
  function ngheLaiGhi() {
    if (GL.tt !== GR_DA || !GL.pcm) return 'Chưa có bản ghi để nghe';
    thoiNgheGhi();
    const p = vungChon();
    apHeSo(p, p.length, heSoChuan(p, p.length, GL.rate));
    if (urlNgheGhi) URL.revokeObjectURL(urlNgheGhi);
    urlNgheGhi = URL.createObjectURL(wav16(p, 0, p.length, GL.rate));
    dungCau();
    GL.dangNghe = true;
    phatTep(auAs, urlNgheGhi, amAS() || 0.9).then(() => { GL.dangNghe = false; doi('ghiloi'); });
    doi('ghiloi');
    return '';
  }
  function thoiNgheGhi() { if (GL.dangNghe) { auAs.pause(); GL.dangNghe = false; doi('ghiloi'); } }
  function luuGhiLoi(loai, chu) {
    if (GL.tt === GR_LUU) return 'Đang lưu bản vừa ghi — chờ chút';
    if (GL.tt !== GR_DA || !GL.pcm) return 'Chưa có bản ghi để lưu';
    if (GL.choChuong && (GL.catCuoi - GL.catDau) * 1000 / GL.rate > CHUONG_TOI_DA_MS) return 'Chuông dài tối đa ' + CHUONG_TOI_DA_MS / 1000 + ' giây — kéo mép cho ngắn lại';
    thoiNgheGhi();
    const p = vungChon(), len = p.length;
    GL.tt = GR_LUU; GL.bao = '';
    const note = GL.choNote, chuong = GL.choChuong;
    doi('ghiloi');
    (async () => {
      let kq;
      try { kq = note ? await luuGhiNote(p, len) : chuong ? await luuChuong(p, len) : await luuNgam(p, len, loai, chu); }
      catch (x) { kq = 'Không lưu được bản ghi: ' + x.message; }
      if (kq.startsWith('Đã lưu')) { GL.pcm = null; GL.n = 0; GL.tt = GR_RANH; } else GL.tt = GL.pcm ? GR_DA : GR_RANH;
      GL.bao = kq;
      doi('ghiloi'); doi('anhsang');
    })();
    return '';
  }
  async function luuNgam(p, len, loai, chu) {
    if (!coChuDe(loai)) return 'Chủ đề này không còn — chọn chủ đề khác';
    const luc = now();
    let id = maGhi(luc), l2 = luc;
    while (theoIdCau(id)) id = maGhi(++l2);
    let t = String(chu || '').trim();
    if (t.length > DAI_TOI_DA) t = t.slice(0, DAI_TOI_DA);
    apHeSo(p, len, heSoChuan(p, len, GL.rate));
    await tepGhi('cau:' + id, wav16(p, 0, len, GL.rate));
    themCau({ id, loai, chu: t || 'Lời nhắc ghi âm · ' + ngayGio(luc), luc, ms: Math.round(len * 1000 / GL.rate), giong: 'Ghi âm', tep: 'idb' });
    log('Ghi âm lời nhắc: lưu ' + id + ' (' + gio(len * 1000 / GL.rate) + ') vào ' + tenCD(loai));
    return 'Đã lưu bản ghi vào ' + tenCD(loai);
  }
  async function luuChuong(p, len) {
    vaoRaMem(p, 0, len, GL.rate, 12);
    apHeSo(p, len, heSoChuan(p, len, GL.rate));
    quenUrl('chuong-rieng');
    await tepGhi('chuong-rieng', wav16(p, 0, len, GL.rate));
    S.chuongRieng = { ms: Math.round(len * 1000 / GL.rate) };
    A_().tieng = MA_RIENG; A_().chuong = true; luu();
    log('Chuông riêng: lưu ' + gio(len * 1000 / GL.rate));
    return 'Đã lưu chuông riêng — reo trước mỗi câu ánh sáng';
  }
  async function luuGhiNote(p, len) {
    const sua = GL.suaNote || '';
    const ma = sua && /\.wav$/.test(sua) ? sua : 'a' + now().toString(36) + '.wav';
    apHeSo(p, len, heSoChuan(p, len, GL.rate));
    quenUrl('note:' + ma);
    await tepGhi('note:' + ma, wav16(p, 0, len, GL.rate));
    const ms = Math.round(len * 1000 / GL.rate);
    GL.vuaNote = ma + '|' + ms + '|' + sua;
    log('Ghi âm trong note: lưu ' + ma + ' (' + gio(ms) + ')' + (sua ? ' — cắt lại ' + sua : ''));
    return 'Đã lưu bản ghi vào note';
  }
  function songGhi(cot) {
    if (!GL.pcm || GL.tt !== GR_DA) return '{}';
    cot = Math.max(20, Math.min(400, cot | 0));
    const s = [];
    for (let c = 0; c < cot; c++) {
      const tu = Math.floor(GL.n * c / cot), den = Math.floor(GL.n * (c + 1) / cot);
      let d = 0; for (let i = tu; i < den; i++) { const v = Math.abs(GL.pcm[i]); if (v > d) d = v; }
      s.push(Math.round(Math.min(1, Math.sqrt(d)) * 100));
    }
    return JS({ ms: Math.round(GL.n * 1000 / GL.rate), dau: Math.round(GL.catDau * 1000 / GL.rate), cuoi: Math.round(GL.catCuoi * 1000 / GL.rate), s });
  }
  function datCat(dauMs, cuoiMs) {
    if (!GL.pcm || GL.tt !== GR_DA) return;
    const a = Math.max(0, Math.min(GL.n, Math.round(dauMs * GL.rate / 1000))), b = Math.max(0, Math.min(GL.n, Math.round(cuoiMs * GL.rate / 1000)));
    if (b - a < GL.rate * 3 / 10) return;
    thoiNgheGhi();
    GL.catDau = a; GL.catCuoi = b;
    doi('ghiloi');
  }
  const chonMs = () => GL.pcm ? Math.round((GL.catCuoi - GL.catDau) * 1000 / GL.rate) : 0;
  function datCho(chuong) { if (GL.tt === GR_GHI || GL.tt === GR_LUU) return; GL.choChuong = !!chuong; GL.choNote = false; GL.suaNote = ''; }
  function datChoNote() { if (GL.tt === GR_GHI || GL.tt === GR_LUU) return; GL.choNote = true; GL.choChuong = false; GL.suaNote = ''; }
  async function napBlob(blob, sauLoi) {
    if (GL.tt === GR_GHI || GL.tt === GR_LUU) return;
    thoiNgheGhi();
    GL.tt = GR_LUU; GL.docTep = true; GL.bao = '';
    doi('ghiloi');
    let b = '';
    try {
      const toiDa = toiDaGhi();
      const d = await giaiMa(blob, toiDa);
      if (d.n < d.f * 3 / 10) b = 'Tệp này ngắn quá hoặc không có tiếng';
      else {
        const cat = catLangGhi(d.mau, d.n, d.f);
        let a = cat ? cat[0] : 0, z = cat ? cat[1] : d.n;
        if (z - a < d.f * 3 / 10) { a = 0; z = d.n; }
        const ra = d.mau.slice(a, z);
        vaoRaMem(ra, 0, ra.length, d.f, 10);
        GL.pcm = ra; GL.n = ra.length; GL.rate = d.f; GL.catDau = 0; GL.catCuoi = ra.length;
        if (d.catBot) b = 'Tệp dài ' + gio(d.goc) + ' — chỉ lấy ' + gio(toiDa) + ' đầu, kéo mép để chọn đoạn';
      }
    } catch (x) { b = (sauLoi || 'Không đọc được tệp') + ': ' + x.message; log(b); }
    GL.docTep = false;
    GL.tt = GL.pcm ? GR_DA : GR_RANH;
    GL.bao = b;
    doi('ghiloi');
  }
  function ghiChonTep() {
    chonTep('audio/*,.m4a,.mp3,.wav,.aac').then(f => { if (f) napBlob(f); });
  }
  async function moGhiNote(ma) {
    if (GL.tt === GR_GHI || GL.tt === GR_LUU) return 'Đang bận — chờ chút';
    const b = await tepDoc('note:' + ma).catch(() => null);
    if (!b) return 'Không thấy tệp ghi âm này';
    GL.choNote = true; GL.choChuong = false; GL.suaNote = ma; GL.pcm = null; GL.n = 0; GL.tt = GR_RANH;
    napBlob(b);
    return '';
  }
  async function moChuong() {
    const b = await tepDoc('chuong-rieng').catch(() => null);
    if (!b) return 'Chưa có chuông riêng';
    if (GL.tt === GR_GHI || GL.tt === GR_LUU) return 'Đang bận — chờ chút';
    GL.choChuong = true;
    try {
      const d = await giaiMa(b, CHUONG_GHI_MS);
      GL.pcm = d.mau; GL.n = d.n; GL.rate = d.f; GL.catDau = 0; GL.catCuoi = d.n; GL.tt = GR_DA; GL.bao = '';
    } catch (x) { return 'Tệp chuông lạ — ghi hay chọn tệp lại'; }
    doi('ghiloi');
    return '';
  }
  function boGhi() { if (GL.tt === GR_LUU) return; thoiNgheGhi(); if (GL.tt === GR_DA) GL.tt = GR_RANH; GL.pcm = null; GL.n = 0; GL.bao = ''; doi('ghiloi'); }
  function roiGhi() {
    dungGhiLoi(); thoiNgheGhi();
    if (GL.daTamRadio) { GL.daTamRadio = false; if (!dangChay() && P.cur) tiepTuc(); }
  }

  /* ---------- Sổ ghi chú khi nghe (GhiChu) ---------- */
  function ghiChuMoi() {
    const m = { id: now(), luc: now(), chu: '', trucTiep: false, dai: -1, kenhId: '', tenKenh: '', dangPhat: '', uniq: '', showId: 0, tenShow: '', tieuDe: '', url: '', viTri: -1 };
    const c = P.cur;
    if (c && c.k) { m.trucTiep = true; m.dai = c.k.dai; m.kenhId = c.k.id; m.tenKenh = c.k.ten; if (laTG(c.k)) m.url = c.k.urls[0]; }
    else if (c && c.t) { m.uniq = c.t.u; m.tieuDe = c.t.t; m.url = c.t.a || ''; m.viTri = Math.max(0, viTriMs()); m.dai = c.c.dai; m.showId = c.c.id; m.tenShow = c.c.ten; m.tap = { u: c.t.u, t: c.t.t, a: c.t.a, q: c.t.q, ngay: c.t.ngay, giay: c.t.giay }; }
    return m;
  }
  const gcNguon = m => m.nguonCu ? m.nguonCu : m.trucTiep ? 'Trực tiếp ' + m.tenKenh + (m.dangPhat ? ' · ' + m.dangPhat : '')
    : [m.tenShow, m.viTri >= 0 ? gio(m.viTri) : ''].filter(Boolean).join(' · ') + (m.tieuDe ? ' — ' + m.tieuDe : '');
  const gcNgay = m => ngayDu(m.id);
  const gcNgheLaiDuoc = m => !m.trucTiep && !!m.uniq && m.viTri >= 0;
  const gcKenh = m => kenhTheoId(m.kenhId) || (m.url && m.trucTiep ? { dai: DAI_TG, id: m.kenhId || m.url, ten: m.tenKenh, moTa: '', urls: [m.url] } : null);
  function gcJson(m) {
    return { id: String(m.id), chu: m.chu, nguon: m.trucTiep || m.uniq ? gcNguon(m) : '', ngay: gcNgay(m),
      nghe: gcNgheLaiDuoc(m) ? 'lai' : m.trucTiep && gcKenh(m) ? 'kenh' : '',
      huy: m.trucTiep ? 'LIVE' : m.dai >= 0 && m.dai < HUY_DAI.length ? HUY_DAI[m.dai] : 'GHI', mau: m.dai >= 0 ? mauDai(m.dai) : '#C2185B' };
  }
  function ngheMuc(m) {
    if (m.trucTiep) { const k = gcKenh(m); if (!k) return 'Không thấy kênh này nữa'; moKenh(k); return ''; }
    if (!gcNgheLaiDuoc(m)) return 'Ghi chú này không gắn với tập nào';
    const c = SHOW_MAP[m.showId] || { dai: m.dai, id: m.showId, ten: m.tenShow, kenh: '', trang: '', nguon: '' };
    if (!SHOW_MAP[m.showId]) SHOW_MAP[m.showId] = c;
    const t = ganTap(c, m.tap || { u: m.uniq, t: m.tieuDe, a: m.url });
    moTap(c, t, Math.max(0, m.viTri - 5000));
    return '';
  }

  /* ---------- Note thần kỳ (NoteThanKy) ---------- */
  const N_KHONG = -1, N_CHUA_HOI = -2, TEN_GHI_CU = 'Ghi chú khi nghe';
  const NS = () => S.note;
  const noteTheoId = id => NS().ds.find(n => n.id === +id) || null;
  const chuanTenNote = t => { const s = String(t || '').replace(/[\r\n]/g, ' ').trim(); return s.length > 80 ? s.slice(0, 80) : s; };
  function noteDau(n) { for (const l of n.chu.split('\n')) { const t = l.trim(); if (t) return t.length > 120 ? t.slice(0, 120) + '…' : t; } return ''; }
  const cauCon = d => d.id && theoIdCau(d.id);
  const noteSoCau = n => n.cau.filter(cauCon).length + n.doan.filter(cauCon).length;
  function noteGanNhat() {
    const g = NS().ganNhat;
    if (noteTheoId(g)) return g;
    let tot = 0, sua = -1;
    NS().ds.forEach(n => { if (n.sua > sua) { sua = n.sua; tot = n.id; } });
    return tot;
  }
  function noteTao(ten) {
    let id = now();
    NS().ds.forEach(x => { if (x.id >= id) id = x.id + 1; });
    NS().ds.push({ id, luc: id, sua: id, ten: chuanTenNote(ten), chu: '', html: '', as: N_CHUA_HOI, giong: S.giong.ten, toc: S.giong.toc, cao: S.giong.cao, cau: [], doan: [], bao: '' });
    NS().ganNhat = id; luu();
    return id;
  }
  function noteSua(id, ten, chu, html) {
    const n = noteTheoId(id);
    if (!n) return 'Không thấy note';
    const t = chuanTenNote(ten), c = String(chu == null ? '' : chu).replace(/\r\n?/g, '\n');
    const h = html == null ? n.html : html.length > 2 * 1024 * 1024 ? n.html : html;
    if (t === n.ten && c === n.chu && h === n.html) { NS().ganNhat = +id; return '1'; }
    const chiCatDang = !n.html && t === n.ten && c === n.chu;
    n.ten = t; n.chu = c; n.html = h;
    if (!chiCatDang) n.sua = now();
    NS().ganNhat = +id; luu();
    return '1';
  }
  function cacDong(chu) {
    const thay = new Set(), r = [];
    String(chu || '').replace(/[\u2028\u2029]/g, '\n').split('\n').forEach(l => {
      const t = l.replace(/ /g, ' ').trim(), k = chuan(t);
      if (!k || thay.has(k)) return;
      thay.add(k); r.push(t);
    });
    return r;
  }
  function xoaCauNote(id) {
    if (!theoIdCau(id)) return;
    if (AS.doc && AS.doc.id === id) dungCau();
    xoaCauAS(id);
  }
  function noteDatAs(id, moi, giuCau) {
    const n = noteTheoId(id);
    if (!n) return 'Không thấy note';
    if (moi >= 0 && !coChuDe(moi)) return 'Chủ đề này không còn';
    const cu = n.as;
    n.as = moi < 0 ? N_KHONG : moi;
    let kq;
    if (moi < 0) {
      if (!giuCau) n.cau.forEach(d => { if (d.cua && d.id) xoaCauNote(d.id); });
      n.cau = [];
      kq = cu >= 0 ? (giuCau ? 'Note thôi làm ánh sáng · câu đã làm vẫn giữ' : 'Note thôi làm ánh sáng · đã bỏ các câu của note')
        : 'Note này không làm ánh sáng · bôi chọn chữ để làm từng đoạn';
    } else kq = 'Mỗi dòng trong note là một câu ánh sáng · ' + tenCD(moi);
    n.bao = ''; luu();
    if (moi >= 0) dongBoNote(n.id);
    return kq;
  }
  function noteDatGiong(id, giong, toc, cao) {
    const n = noteTheoId(id);
    if (!n) return 'Không thấy note';
    n.giong = giong || ''; n.toc = Math.max(50, Math.min(200, toc | 0)); n.cao = Math.max(50, Math.min(200, cao | 0));
    luu(); return '1';
  }
  function noteDocLai(id) {
    const n = noteTheoId(id);
    if (!n) return 'Không thấy note';
    if (n.as < 0) return 'Note này chưa làm ánh sáng';
    n.cau.forEach(d => { if (d.cua && d.id) xoaCauNote(d.id); });
    n.cau = []; luu();
    dongBoNote(n.id);
    return 'Đang đọc lại cả note bằng giọng mới…';
  }
  function noteXoa(id, xoaCau) {
    const n = noteTheoId(id);
    if (!n) return 'Không thấy note';
    let so = 0;
    if (xoaCau) [...n.cau, ...n.doan].forEach(d => { if (d.cua && d.id && theoIdCau(d.id)) { xoaCauNote(d.id); so++; } });
    tepTrongNote(n.html).forEach(ma => noteXoaTep(ma));
    NS().ds = NS().ds.filter(x => x !== n);
    if (NS().ganNhat === n.id) NS().ganNhat = 0;
    luu();
    return xoaCau && so ? 'Đã xoá note và ' + so + ' câu ánh sáng của note' : 'Đã xoá note';
  }
  const MA_GHI_N = /^a[0-9a-z]{4,24}\.(m4a|wav)$/, MA_ANH_N = /^h[0-9a-z]{4,24}\.jpg$/;
  const maHopNote = ma => MA_GHI_N.test(ma || '') || MA_ANH_N.test(ma || '');
  function tepTrongNote(html) { const r = []; String(html || '').replace(/data-(?:ghi|anh)="([0-9a-z.]{6,40})"/g, (_, m) => { if (maHopNote(m) && r.indexOf(m) < 0) r.push(m); }); return r; }
  function noteXoaTep(ma) { if (!maHopNote(ma)) return; quenUrl('note:' + ma); tepXoa('note:' + ma); }
  // đồng bộ dòng note → câu ánh sáng (dongBoMot): trên iPhone câu lưu dạng chữ, đọc bằng giọng của note
  function dongBoNote(id) {
    const n = noteTheoId(id);
    if (!n || n.as < 0) return;
    if (!coChuDe(n.as)) { n.bao = 'Chủ đề ánh sáng của note không còn — chọn lại chủ đề'; doi('note'); return; }
    const loai = n.as, dong = cacDong(n.chu), khoa = new Set(dong.map(chuan));
    for (let i = n.cau.length - 1; i >= 0; i--) {
      const d = n.cau[i];
      if (!khoa.has(d.k)) { if (d.cua && d.id) xoaCauNote(d.id); n.cau.splice(i, 1); }
      else if (d.cua && d.id) { const c = theoIdCau(d.id); if (c && c.loai !== loai) doiLoaiCau(d.id, loai); }
    }
    const daCo = new Set(n.cau.map(d => d.k));
    let daiQua = 0;
    const moi = [];
    dong.forEach(d => {
      const k = chuan(d);
      if (daCo.has(k)) return;
      if (d.length > DAI_TOI_DA) { daiQua++; return; }
      const tr = trungCau(d);
      if (tr) { n.cau.push({ k, c: d, id: tr, cua: false, l: 0 }); daCo.add(k); return; }
      moi.push(d); daCo.add(k);
    });
    if (moi.length) {
      luuTts(loai, moi.join('\n\n'), n.giong, n.toc, n.cao, { cau: c => n.cau.push({ k: chuan(c.chu), c: c.chu, id: c.id, cua: true, l: c.loai }) });
    }
    n.bao = daiQua ? daiQua + ' dòng dài quá ' + DAI_TOI_DA + ' ký tự — chia nhỏ ra mới thành ánh sáng được' : '';
    luu(); doi('note');
  }
  function noteLamDoan(id, chu, loai) {
    const c = String(chu || '').trim();
    if (!chuan(c)) return 'Chưa chọn chữ nào';
    if (c.length > DAI_TOI_DA) return 'Đoạn dài quá ' + DAI_TOI_DA + ' ký tự — chọn ngắn lại';
    if (!coChuDe(loai)) return 'Chủ đề này không còn';
    if (trungCau(c)) return 'Đoạn này đã có trong ánh sáng rồi';
    const n = noteTheoId(id);
    if (!n) return 'Không thấy note';
    const mot = c.replace(/\r\n?/g, '\n').replace(/[\u2028\u2029]/g, '\n').replace(/\n(?:[ \t ]*\n)+/g, '\n');
    const luc = now();
    const cau = { id: maMoi(luc, 0), loai, chu: mot, ms: Math.round(mot.length * 70), luc, giong: (giongTheoTen(n.giong) || {}).name || 'Giọng đọc của iPhone', tep: '', tts: { giong: n.giong, toc: n.toc, cao: n.cao } };
    themCau(cau);
    n.doan.push({ k: chuan(mot), c: mot, id: cau.id, cua: true, l: loai });
    n.bao = 'Đã thêm đoạn vào ' + tenCD(loai);
    luu(); setTimeout(() => doi('note'), 30);
    return 'Đang biến đoạn này thành ánh sáng · ' + tenCD(loai);
  }
  function noteChuyenGhiChuCu() {
    const moi = S.ghiChu.slice().reverse().filter(m => S.daChuyen.indexOf(m.id) < 0);
    if (!moi.length) return 'Ghi chú cũ đã chuyển hết rồi';
    let dich = NS().ds.find(n => n.ten === TEN_GHI_CU);
    if (!dich) { dich = noteTheoId(noteTao(TEN_GHI_CU)); dich.as = N_KHONG; }
    const b = [dich.chu.trim()].filter(Boolean);
    moi.forEach(m => { const ng = m.trucTiep || m.uniq || m.nguonCu ? gcNguon(m) : ''; b.push(gcNgay(m) + (ng ? ' · ' + ng : '') + '\n' + m.chu.trim()); S.daChuyen.push(m.id); });
    dich.chu = b.join('\n\n'); dich.sua = now(); NS().ganNhat = dich.id;
    luu();
    return 'Đã chuyển ' + moi.length + ' ghi chú vào note “' + TEN_GHI_CU + '” · sổ ghi chú cũ vẫn còn nguyên';
  }
  const soGhiChuChuaChuyen = () => S.ghiChu.filter(m => S.daChuyen.indexOf(m.id) < 0).length;
  // ảnh trong note: thu nhỏ còn cạnh dài 1600px, lưu JPEG trong máy
  function chonAnhNote() {
    chonTep('image/*').then(async f => {
      if (!f) { try { RB.anhNote('-'); } catch (x) { } return; }
      try {
        const bm = await (window.createImageBitmap ? createImageBitmap(f, { imageOrientation: 'from-image' }).catch(() => createImageBitmap(f)) : null);
        let w, h, ve;
        if (bm) { w = bm.width; h = bm.height; ve = c => c.drawImage(bm, 0, 0, c.canvas.width, c.canvas.height); }
        else {
          const img = new Image(); const u = URL.createObjectURL(f);
          await new Promise((ok, loi) => { img.onload = ok; img.onerror = loi; img.src = u; });
          w = img.naturalWidth; h = img.naturalHeight; ve = c => c.drawImage(img, 0, 0, c.canvas.width, c.canvas.height);
        }
        const k = Math.min(1, 1600 / Math.max(w, h));
        const cv = document.createElement('canvas'); cv.width = Math.round(w * k); cv.height = Math.round(h * k);
        ve(cv.getContext('2d'));
        const blob = await new Promise(ok => cv.toBlob(ok, 'image/jpeg', 0.85));
        const ma = 'h' + now().toString(36) + '.jpg';
        await tepGhi('note:' + ma, blob);
        RB.anhNote(ma + '|' + cv.width + '|' + cv.height);
      } catch (x) { log('Chèn ảnh vào note hỏng: ' + x.message); try { RB.anhNote(''); } catch (y) { } }
    });
  }
  const NOTE_NGHE = { ma: '', radioDung: false };
  function ngheGhiNote(ma) {
    thoiNgheNote();
    if (!MA_GHI_N.test(ma || '')) return 'Không thấy tệp ghi âm này';
    urlTep('note:' + ma).then(url => {
      if (!url) { bao('Không thấy tệp ghi âm này'); return; }
      if (dangChay()) { tamDung(); NOTE_NGHE.radioDung = true; }
      NOTE_NGHE.ma = ma;
      phatTep(auNote, url, 1).then(() => { if (NOTE_NGHE.ma === ma) thoiNgheNote(); doi('note'); });
      doi('note');
    }).catch(() => bao('Không phát được bản ghi này'));
    NOTE_NGHE.ma = ma;
    return '';
  }
  function thoiNgheNote() {
    if (NOTE_NGHE.ma) { auNote.pause(); NOTE_NGHE.ma = ''; }
    if (NOTE_NGHE.radioDung) { NOTE_NGHE.radioDung = false; if (!dangChay() && P.cur) tiepTuc(); }
  }
  async function ghiNoteThanhAs(noteId, ma, cd) {
    const b = await tepDoc('note:' + ma).catch(() => null);
    if (!b) return { bao: 'Không thấy tệp ghi âm này', id: '' };
    if (!coChuDe(cd)) return { bao: 'Chủ đề này không còn — chọn chủ đề khác', id: '' };
    const n = noteTheoId(noteId);
    let luc = now(), id = maGhi(luc);
    while (theoIdCau(id)) id = maGhi(++luc);
    await tepGhi('cau:' + id, b);
    let ms = 0;
    try { const d = await giaiMa(b, TOI_DA_MS); ms = Math.round(d.n * 1000 / d.f); } catch (x) { }
    const ten = n ? n.ten : '';
    themCau({ id, loai: cd, chu: ten ? 'Ghi âm trong note “' + ten + '”' : 'Ghi âm trong note · ' + ngayGio(luc), luc, ms, giong: 'Ghi âm', tep: 'idb' });
    return { bao: 'Đã thành câu ánh sáng trong ' + tenCD(cd), id };
  }
  function mocDangNghe() {
    const m = ghiChuMoi();
    if (!m.trucTiep && !gcNgheLaiDuoc(m)) return JS({ bao: 'Chưa nghe gì — mở một kênh rồi chèn mốc' });
    m.chu = '.';
    let tenK = m.tenKenh;
    const k = P.cur && P.cur.k;
    if (k && !laTG(k) && k.moTa && k.moTa.length <= 32) tenK = k.moTa;
    const nhan = m.trucTiep ? tenK + ' · ' + gioChu(new Date()) : gio(Math.max(0, m.viTri)) + ' — ' + (m.tieuDe || m.tenShow);
    return JS({ nhan, d: JS({ k: 'g', d: JS(m) }) });
  }
  function ngheMoc(chuoi) {
    try {
      const o = JSON.parse(chuoi);
      if (o.k !== 'g') return 'Mốc này không mở được trên iPhone';
      const m = JSON.parse(o.d);
      return m ? ngheMuc(m) : 'Mốc này không mở được';
    } catch (x) { return 'Không mở được: ' + x.message; }
  }

  /* ---------- Cạn ráo chữa lành (CanRao) ---------- */
  const CR = () => S.canRao;
  const crTheoId = id => CR().ds.find(x => x.id === id) || null;
  function crDs() {
    const so = CR(), sap = so.ds.slice().sort((p, q) => q.sua - p.sua);
    let tong = so.daXoa.chu, ms = so.daXoa.ms, xong = so.daXoa.xong, kyLuc = so.daXoa.kyLuc;
    const ds = sap.map(x => {
      tong += x.goTay | 0; ms += x.phut || 0; if (x.xong) xong++; kyLuc = Math.max(kyLuc, x.goTay | 0);
      let c = String(x.chu || '').trim(); const xd = c.indexOf('\n'); if (xd >= 0) c = c.slice(0, xd);
      return { id: x.id, tao: x.tao, sua: x.sua, mucTieu: x.mucTieu, goTay: x.goTay, xong: !!x.xong, phut: x.phut || 0, dau: c.length > 90 ? c.slice(0, 90) + '…' : c };
    });
    return { ds, tongChu: tong, tongMs: ms, soCanRao: xong, soNgay: so.ngay.length, kyLuc, napDuoc: true, mucTieuCuoi: so.mucTieuCuoi };
  }
  function crTao(muc) {
    const nay = now(), id = nay.toString(36) + ngauNguyen(1296).toString(36);
    const x = { id, tao: nay, sua: nay, mucTieu: Math.max(0, Math.min(100000, muc | 0)), goTay: 0, dan: 0, chu: '', phut: 0, xong: false };
    CR().ds.push(x); CR().mucTieuCuoi = x.mucTieu; luu();
    return id;
  }
  function crLuu(id, chu, goTay, dan, phut, mucTieu, xong, ngay) {
    const x = crTheoId(id);
    if (!x) return 'Không thấy bài này';
    chu = chu == null ? '' : String(chu);
    if (chu.length > 400000) return 'Bài dài quá (hơn 400 nghìn ký tự)';
    const doiCo = chu !== x.chu || goTay !== x.goTay || !!xong !== !!x.xong || mucTieu !== x.mucTieu;
    if (goTay > x.goTay && /^\d{4}-\d{2}-\d{2}$/.test(ngay || '') && CR().ngay.indexOf(ngay) < 0) CR().ngay.push(ngay);
    x.chu = chu; x.goTay = Math.max(0, goTay | 0); x.dan = Math.max(0, dan | 0); x.phut = Math.max(x.phut || 0, phut || 0);
    x.mucTieu = Math.max(0, Math.min(100000, mucTieu | 0));
    if (xong && !x.xong) x.lucXong = now();
    x.xong = !!(xong || x.xong);
    if (doiCo) x.sua = now();
    luu();
    return '';
  }
  function crXoa(id) {
    const x = crTheoId(id);
    if (!x) return;
    const d = CR().daXoa;
    d.chu += x.goTay | 0; d.ms += x.phut || 0; if (x.xong) d.xong++; d.kyLuc = Math.max(d.kyLuc, x.goTay | 0);
    CR().ds = CR().ds.filter(y => y !== x); luu();
  }
  function crKhoang(tu, den) { return JS(CR().ds.filter(x => x.tao >= tu && x.tao < den).sort((p, q) => p.tao - q.tao)); }
  function crAnhSang(chu, cd) {
    const c = String(chu || '').trim();
    if (!chuan(c)) return 'Chưa chọn chữ nào';
    if (c.length > DAI_TOI_DA) return 'Đoạn dài quá ' + DAI_TOI_DA + ' ký tự — chọn ngắn lại';
    if (!coChuDe(cd)) return 'Chủ đề này không còn';
    if (trungCau(c)) return 'Đoạn này đã có trong ánh sáng rồi';
    setTimeout(() => bao(luuTts(coChuDe(cd) ? cd : TAM, c).replace(/^Đang đọc \+ lưu.*$/, 'Đã thêm đoạn vào ' + tenCD(cd))), 50);
    return 'Đang biến đoạn này thành ánh sáng · ' + tenCD(cd);
  }
  // in bài: mở trang in của Safari (người dùng chọn "Lưu thành PDF" hoặc máy in)
  function crIn(html, ten) {
    try {
      const f = document.createElement('iframe');
      f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;opacity:0';
      document.body.appendChild(f);
      const d = f.contentDocument;
      d.open(); d.write(html.replace(/<title>[^<]*<\/title>/, '') .replace(/<head>/i, '<head><title>' + (ten || 'Cạn ráo chữa lành').replace(/</g, '') + '</title><base href="' + location.href.replace(/[^/]*$/, '') + '">')); d.close();
      setTimeout(() => { try { f.contentWindow.focus(); f.contentWindow.print(); } catch (x) { bao('Máy không mở được trang in'); } setTimeout(() => f.remove(), 60000); }, 600);
    } catch (x) { bao('Không mở được trang in: ' + x.message); }
  }

  /* ---------- Mảng ký ức (VideoNgan) ---------- */
  const VD = () => S.video;

  /* ---------- Một Lá Thư (LaThu) ---------- */
  const THU = { mo: false, chay: false, doan: null, tong: 0, radioTruoc: false, ten: 'Thư' };
  auThu.preload = 'none';
  fetch('assets/thu/mot-la-thu.json').then(r => r.json()).then(j => { THU.doan = j; THU.tong = j.tong || 0; }).catch(e => log('Thư: ' + e.message));
  const laTepThu = () => /mot-la-thu/.test(auThu.src);
  function thuNguon() { if (!laTepThu()) auThu.src = 'assets/thu/mot-la-thu.m4a'; }
  function thuMo(ten) {
    THU.mo = true; THU.ten = ten || 'Thư';
    THU.radioTruoc = radioChay();
    if (THU.radioTruoc) tamDung();
    if (AS.doc) dungCau();
    if (NOTE_NGHE.ma) thoiNgheNote();
    tatNoi();
  }
  function thuDong() {
    if (!THU.mo) return;
    THU.mo = false;
    if (THU.chay) thuTamDung();
    tatNoi();
    if (THU.radioTruoc && P.cur) { THU.radioTruoc = false; tiepTuc(); }
  }
  function thuPhat() {
    thuNguon();
    const t = S.thu;
    if (t.xong) { t.ms = 0; t.xong = false; }
    const tua = () => { try { if (Math.abs(auThu.currentTime * 1000 - t.ms) > 800) auThu.currentTime = t.ms / 1000; } catch (x) { } };
    if (auThu.readyState >= 1) tua(); else auThu.addEventListener('loadedmetadata', tua, { once: true });
    auThu.volume = (t.giong || 90) / 100;
    const p = auThu.play();
    if (p && p.catch) p.catch(e => { log('Thư: ' + e.message); THU.chay = false; doi('thu'); });
    THU.chay = true;
    clearTimeout(NOI.thuDen);
    if (t.loai >= 0) phatNoi(t.loai, t.nen); else tatNoi();
    capPhien('Một Lá Thư', 'Gadio');
    doi('thu');
    return '';
  }
  function thuTamDung() { auThu.pause(); THU.chay = false; S.thu.ms = Math.round(auThu.currentTime * 1000); luu(); tatNoi(); doi('thu'); }
  auThu.addEventListener('timeupdate', () => { if (THU.chay && laTepThu()) S.thu.ms = Math.round(auThu.currentTime * 1000); });
  auThu.addEventListener('ended', () => { if (!laTepThu()) return; THU.chay = false; S.thu.ms = THU.tong; S.thu.xong = true; luu(); tatNoi(); doi('thu'); });
  auThu.addEventListener('loadedmetadata', () => { if (laTepThu() && auThu.duration && isFinite(auThu.duration)) THU.tong = Math.round(auThu.duration * 1000); });
  function dungThuNeuCan() { if (THU.chay) thuTamDung(); }

  /* ---------- Màn chào (ManChao, ChaoChon) ---------- */
  const BUOI_CHU = ['Sáng', 'Trưa', 'Chiều', 'Tối', 'Khuya'];
  const buoiSo = g => g >= 5 && g < 11 ? 0 : g >= 11 && g < 14 ? 1 : g >= 14 && g < 18 ? 2 : g >= 18 && g < 23 ? 3 : 4;
  function loiChao(d) {
    const n = new Date(d); if (d.getHours() < 5) n.setDate(n.getDate() - 1);
    const thu = THU_TEN[n.getDay()];
    return BUOI_CHU[buoiSo(d.getHours())] + ' ' + thu[0].toLowerCase() + thu.slice(1) + ' · ' + n.getDate() + '/' + (n.getMonth() + 1) + '/' + n.getFullYear();
  }
  const TET = [206, 126, 213, 202, 123, 211, 131, 219, 208, 128, 215, 204, 124, 212, 201, 122, 210, 130, 217, 206, 126, 214, 202, 123, 211, 201, 218, 208, 128, 215, 204, 124, 212, 202, 121, 209, 129, 217, 205, 126, 214, 203, 123, 211, 131, 219, 207, 127, 215, 205, 124, 212, 202, 122, 209, 129, 217, 206, 126, 214, 203, 124, 210, 130, 218, 207, 127, 215, 205, 125];
  const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'], CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
  function mungTet(d) {
    const y = d.getFullYear(), i = y - 2027;
    if (i < 0 || i >= TET.length) return 0;
    const t = new Date(y, Math.floor(TET[i] / 100) - 1, TET[i] % 100);
    const ng = Math.round((new Date(y, d.getMonth(), d.getDate()) - t) / 864e5);
    return ng >= 0 && ng < 6 ? ng + 1 : 0;
  }
  const CHAO = { cho: true, data: null, dang: null };
  async function dongTep(duong, i) {
    const r = await fetch(duong); if (!r.ok) return null;
    const ds = (await r.text()).split('\n');
    const s = (ds[i] || '').trim();
    return s || null;
  }
  async function napChao() {
    try {
      const d = new Date(), m = mungTet(d);
      if (m) {
        const y = d.getFullYear(), k = ((y - 2027) % 70 + 70) % 70, khoa = y + '-' + m;
        const luotT = S.tet && S.tet.k === khoa ? S.tet.n : 0;
        S.tet = { k: khoa, n: luotT + 1 }; luu();
        let cau = null;
        for (let lan = 0; lan < 5 && !cau; lan++) cau = await dongTep('assets/man-chao/tet/mung' + m + '.txt', k * 5 + (luotT + lan) % 5);
        if (cau) { CHAO.data = { chao: 'Mùng ' + m + ' Tết ' + CAN[(y + 6) % 10] + ' ' + CHI[(y + 8) % 12], cau, tet: ['ca', 'mai', 'dao'][(m - 1) % 3] }; return; }
      }
      const tong = 3005; // k000–k005: 500 câu mỗi tệp, k006: 5 câu
      const da = new Set(S.chaoDa || []);
      if (da.size > tong * 0.9) da.clear();
      let i = ngauNguyen(tong);
      for (let lan = 0; lan < 30 && da.has(i); lan++) i = ngauNguyen(tong);
      const cau = await dongTep('assets/man-chao/k' + String(Math.floor(i / 500)).padStart(3, '0') + '.txt', i % 500);
      if (!cau) return;
      da.add(i); S.chaoDa = Array.from(da).slice(-2700); luu();
      CHAO.data = { chao: loiChao(d), cau };
    } catch (x) { log('Màn chào hỏng: ' + x.message); }
  }
  napChao().then(() => { if (CHAO.cho && CHAO.data) { try { RB.chao(); } catch (x) { } } });

  /* ---------- Thống kê + động viên (SoNghe, ThongKe, BoiCanhRadio) ---------- */
  const MOC_GIO = [1, 5, 10, 24, 50, 100, 200, 500, 1000, 2000, 5000];
  const THU_NGAN = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const ngayChuTK = ms => { const d = new Date(ms); return hai(d.getDate()) + '/' + hai(d.getMonth() + 1) + '/' + d.getFullYear(); };
  function soLieu() {
    const tk = S.tk, d = new Date();
    const ngayMs = off => { const x = new Date(d); x.setDate(x.getDate() - off); return tk.ngay[ngayKhoa(x)] || 0; };
    const homNay = ngayMs(0), homQua = ngayMs(1), thu2 = (d.getDay() + 6) % 7;
    let tuanNay = 0, tuanTruoc = 0, thangNay = 0, tong = 0, soNgay = 0;
    for (let i = 0; i <= thu2; i++) tuanNay += ngayMs(i);
    for (let i = thu2 + 1; i <= thu2 + 7; i++) tuanTruoc += ngayMs(i);
    for (let i = 0; i < d.getDate(); i++) thangNay += ngayMs(i);
    Object.keys(tk.ngay).forEach(x => { tong += tk.ngay[x]; if (tk.ngay[x] >= 600000) soNgay++; });
    let chuoi = 0, chuoiCho = false, i0 = 0;
    if (homNay < 600000) { chuoiCho = true; i0 = 1; }
    for (let i = i0; i < 4000; i++) { if (ngayMs(i) >= 600000) chuoi++; else break; }
    if (!chuoi) chuoiCho = false;
    let chuoiDaiNhat = 0, ch = 0, truoc = null;
    Object.keys(tk.ngay).sort().forEach(x => {
      if (tk.ngay[x] < 600000) { ch = 0; truoc = null; return; }
      const nay = new Date(x + 'T12:00');
      ch = truoc && (nay - truoc) < 1.5 * 864e5 ? ch + 1 : 1; truoc = nay;
      chuoiDaiNhat = Math.max(chuoiDaiNhat, ch);
    });
    chuoiDaiNhat = Math.max(chuoiDaiNhat, chuoi);
    const bay = [], thuBay = [];
    for (let i = 6; i >= 0; i--) { const x = new Date(d); x.setDate(x.getDate() - i); bay.push(tk.ngay[ngayKhoa(x)] || 0); thuBay.push(THU_NGAN[x.getDay()]); }
    const top = Object.keys(tk.ten).map(t => ({ ten: t, ms: tk.ten[t] })).sort((a, b) => b.ms - a.ms).slice(0, 5);
    let gioVang = -1, mg = 0;
    tk.gio.forEach((ms, g) => { if (ms > mg) { mg = ms; gioVang = g; } });
    const gioTong = Math.floor(tong / 3600000);
    const mocKe = MOC_GIO.find(m => m > gioTong) || 0;
    return { d, homNay, homQua, tuanNay, tuanTruoc, thangNay, tong, soNgay, chuoi, chuoiCho, chuoiDaiNhat, bay, thuBay, top, gioVang, mocKe, conToiMoc: mocKe ? mocKe * 3600000 - tong : 0 };
  }
  const buoiTK = g => g < 5 ? 'khuya' : g < 11 ? 'sáng' : g < 13 ? 'trưa' : g < 18 ? 'chiều' : g < 22 ? 'tối' : 'khuya';
  function tomTatTK() {
    const s = soLieu();
    if (!s.tong) return '';
    return 'Hôm nay ' + (s.homNay ? tgian(s.homNay) : 'chưa nghe') + (s.chuoi > 1 ? ' · ' + s.chuoi + ' ngày liền' : '') + ' · tổng ' + tgian(s.tong);
  }
  function thongKe() {
    const s = soLieu(), tk = S.tk, d = s.d;
    const sn = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(), thang = [];
    for (let i = 1; i <= sn; i++) thang.push(tk.ngay[d.getFullYear() + '-' + hai(d.getMonth() + 1) + '-' + hai(i)] || 0);
    let mocTruoc = 0; MOC_GIO.forEach(m => { if (m < s.mocKe) mocTruoc = m; });
    const loiPhu = [];
    if (s.mocKe) loiPhu.push('Còn ' + tgian(s.conToiMoc) + ' nữa là chạm mốc ' + s.mocKe + ' giờ bên radio.');
    if (s.homQua > 0) loiPhu.push('Hôm qua ' + tgian(s.homQua) + ', hôm nay ' + (s.homNay > 0 ? tgian(s.homNay) : 'chưa mở đài') + '.');
    const o = {
      co: s.tong > 0, homNayChu: THU_TEN[d.getDay()] + ', ' + d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear(),
      homNay: s.homNay, homQua: s.homQua, tuanNay: s.tuanNay, tuanTruoc: s.tuanTruoc, thangNay: s.thangNay, tong: s.tong, trucTiep: tk.tt, ngheLai: tk.nl,
      soNgay: s.soNgay, chuoi: s.chuoi, chuoiDaiNhat: s.chuoiDaiNhat, chuoiCho: s.chuoiCho, soBuoi: tk.soBuoi, soTap: tk.soTap,
      gioVang: s.gioVang, buoiVang: s.gioVang >= 0 ? buoiTK(s.gioVang) : '', bayNgay: s.bay, thuBayNgay: s.thuBay, thang,
      thuDauThang: (new Date(d.getFullYear(), d.getMonth(), 1).getDay() + 6) % 7, ngayHomNay: d.getDate(), thangHomNay: d.getMonth() + 1, namHomNay: d.getFullYear(),
      theoGio: tk.gio, top: s.top, mocKe: s.mocKe, conToiMoc: s.conToiMoc, mocTruoc,
      loiChinh: s.homNay >= 600000 ? 'Hôm nay đã có ' + tgian(s.homNay) + ' bên radio. Một ngày như vậy là một ngày đẹp.' : 'Mở đài lên một chút, cho ngày hôm nay có tiếng người thủ thỉ.',
      loiPhu
    };
    if (tk.daiNhat && tk.daiNhat.ms) o.daiNhat = { ms: tk.daiNhat.ms, ten: tk.daiNhat.ten, ngay: ngayChuTK(tk.daiNhat.bd || now()) };
    if (tk.batDau) o.batDau = ngayChuTK(tk.batDau);
    return o;
  }
  let DV = null;
  fetch('assets/dong-vien/radio.txt').then(r => r.text()).then(t => {
    DV = t.split('\n').map(l => { const p = l.split(' | '); return p.length >= 3 ? { o: p[0].trim(), dk: p[1].trim(), chu: p.slice(2).join(' | ').trim() } : null; }).filter(Boolean);
  }).catch(() => { });
  function dongVien() {
    if (!DV) return { loi: [], cu: [] };
    const s = soLieu(), d = s.d, g = d.getHours(), th = d.getMonth() + 1, tk = S.tk;
    const pt = s.tong ? Math.round(tk.tt * 100 / s.tong) : 0;
    const v = {
      homnay: s.homNay > 0, homnay_phut: Math.floor(s.homNay / 60000), homqua: s.homQua > 0, homqua_phut: Math.floor(s.homQua / 60000),
      tuannay: s.tuanNay > 0, tuannay_phut: Math.floor(s.tuanNay / 60000), thangnay: s.thangNay > 0, thangnay_phut: Math.floor(s.thangNay / 60000),
      tuantruoc: s.tuanTruoc > 0, tuantruoc_phut: Math.floor(s.tuanTruoc / 60000), tong: s.tong > 0, tong_gio: Math.floor(s.tong / 3600000), tong_phut: Math.floor(s.tong / 60000),
      songay: s.soNgay, chuoi: s.chuoi, chuoi_cho: s.chuoiCho, chuoi_dai_nhat: s.chuoiDaiNhat, so_buoi: tk.soBuoi, so_tap: tk.soTap,
      sang: g >= 5 && g < 11, trua: g >= 11 && g < 13, chieu: g >= 13 && g < 18, toi: g >= 18 && g < 22, khuya: g >= 22 || g < 5,
      cuoituan: d.getDay() === 0 || d.getDay() === 6, dautuan: d.getDay() === 1, thu: d.getDay(), ngay: d.getDate(), thang: th,
      muamua: th >= 5 && th <= 11, muakho: th === 12 || th <= 4, cuoinam: th === 12, daunam: th === 1, dauthang: d.getDate() <= 3,
      top1: s.top.length > 0, top2: s.top.length > 1, gio_vang: s.gioVang >= 0, truc_tiep_pt: pt, nghe_lai_pt: s.tong ? 100 - pt : 0,
      dai_nhat: !!(tk.daiNhat && tk.daiNhat.ms), dai_nhat_ten: !!(tk.daiNhat && tk.daiNhat.ten), so_ten: Object.keys(tk.ten).length,
      tb7_phut: Math.floor(s.bay.reduce((a, b) => a + b, 0) / 7 / 60000), tu_dau: !!tk.batDau, moi: s.soNgay <= 3, chua_nghe: s.tong === 0
    };
    const ph = {
      homnay: tgian(s.homNay), homqua: tgian(s.homQua), tuannay: tgian(s.tuanNay), thangnay: tgian(s.thangNay), tuantruoc: tgian(s.tuanTruoc), tong: tgian(s.tong),
      songay: s.soNgay, chuoi: s.chuoi, chuoi_dai_nhat: s.chuoiDaiNhat, so_buoi: tk.soBuoi, so_tap: tk.soTap, top1: s.top[0] && s.top[0].ten, top2: s.top[1] && s.top[1].ten,
      top1_tg: s.top[0] && tgian(s.top[0].ms), gio_vang: s.gioVang >= 0 ? s.gioVang + ' giờ' : '', buoi_vang: s.gioVang >= 0 ? buoiTK(s.gioVang) : '', truc_tiep_pt: v.truc_tiep_pt, nghe_lai_pt: v.nghe_lai_pt,
      dai_nhat: tk.daiNhat && tgian(tk.daiNhat.ms), dai_nhat_ten: tk.daiNhat && tk.daiNhat.ten, dai_nhat_ngay: tk.daiNhat && ngayChuTK(tk.daiNhat.bd || now()),
      tb7: tgian(s.bay.reduce((a, b) => a + b, 0) / 7), so_ten: v.so_ten, ngay_dau: tk.batDau ? ngayChuTK(tk.batDau) : '',
      homnay_clip30: Math.floor(s.homNay / 30000), tuan_clip30: Math.floor(s.tuanNay / 30000), clip30: Math.floor(s.tong / 30000)
    };
    const dung = dk => dk.split(/\s+/).filter(Boolean).every(t => {
      if (t === '-') return true;
      if (t[0] === '#') return false;
      const neg = t[0] === '!'; if (neg) t = t.slice(1);
      const m = /^([a-z_0-9]+)(>=|<=|=|<|>)?(\d+)?$/.exec(t);
      if (!m || !(m[1] in v)) return false;
      const x = v[m[1]];
      let r;
      if (!m[2]) r = !!x;
      else { const n = +m[3]; r = m[2] === '>=' ? x >= n : m[2] === '<=' ? x <= n : m[2] === '<' ? x < n : m[2] === '>' ? x > n : x === n; }
      return neg ? !r : r;
    });
    const thay = c => { let ok = true; const r = c.replace(/\{([a-z_0-9]+)\}/g, (_, k) => { const x = ph[k]; if (x === undefined || x === null || x === '' || x === false) { ok = false; return ''; } return String(x); }); return ok ? r : null; };
    const hat = d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate(), homNayChu = ngayChuTK(now());
    const loi = [];
    ['M', 'C', 'S', 'T'].forEach(o => {
      const ds = DV.filter(x => x.o === o && dung(x.dk)).map(x => thay(x.chu)).filter(Boolean);
      if (ds.length) loi.push({ o, chu: ds[(hat * 7 + o.charCodeAt(0)) % ds.length] });
    });
    if (!S.dvHom || S.dvHom.ngay !== homNayChu) {
      if (S.dvHom) { S.dvCu.unshift(...S.dvHom.loi.map(x => ({ o: x.o, chu: x.chu, ngay: S.dvHom.ngay }))); S.dvCu = S.dvCu.slice(0, 90); }
      S.dvHom = { ngay: homNayChu, loi }; luu();
    }
    return { loi, cu: S.dvCu };
  }

  /* ---------- Tìm đài khắp thế giới (TheGioi + Radio Browser) ---------- */
  const NHAN_TG = ['Giao hưởng', 'Baroque', 'Opera', 'Piano', 'Jazz', 'Thư giãn', 'Nhạc phim', 'Pop'];
  const THE_TG = ['classical', 'baroque', 'opera', 'piano', 'jazz', 'relax', 'soundtrack', 'pop'];
  const MAY_RB = ['de1.api.radio-browser.info', 'de2.api.radio-browser.info', 'all.api.radio-browser.info'];
  const NUOC = { US: 'Mỹ', GB: 'Anh', DE: 'Đức', FR: 'Pháp', IT: 'Ý', AT: 'Áo', CH: 'Thuỵ Sĩ', NL: 'Hà Lan', BE: 'Bỉ', ES: 'Tây Ban Nha', PT: 'Bồ Đào Nha', PL: 'Ba Lan', CZ: 'Séc', SK: 'Slovakia', HU: 'Hungary', RO: 'Romania', BG: 'Bulgaria', GR: 'Hy Lạp', RU: 'Nga', UA: 'Ukraine', SE: 'Thuỵ Điển', NO: 'Na Uy', DK: 'Đan Mạch', FI: 'Phần Lan', IE: 'Ireland', IS: 'Iceland', LU: 'Luxembourg', SI: 'Slovenia', HR: 'Croatia', RS: 'Serbia', EE: 'Estonia', LV: 'Latvia', LT: 'Litva', MT: 'Malta', CY: 'Síp', TR: 'Thổ Nhĩ Kỳ', IL: 'Israel', CA: 'Canada', MX: 'Mexico', BR: 'Brazil', AR: 'Argentina', CL: 'Chile', CO: 'Colombia', PE: 'Peru', AU: 'Úc', NZ: 'New Zealand', JP: 'Nhật', KR: 'Hàn Quốc', CN: 'Trung Quốc', TW: 'Đài Loan', HK: 'Hồng Kông', SG: 'Singapore', TH: 'Thái Lan', MY: 'Malaysia', ID: 'Indonesia', PH: 'Philippines', VN: 'Việt Nam', IN: 'Ấn Độ', ZA: 'Nam Phi', EG: 'Ai Cập', MA: 'Ma-rốc', AE: 'UAE', IR: 'Iran' };
  const CHINH_TRI = ['radio free asia', 'voice of america', 'bbc vietnamese', 'bbc tieng viet', 'rfi tieng viet', 'rfi vietnamien', 'politic', 'chan troi moi', 'dap loi song nui', 'viet nam canh tan', 'viet tan'];
  const TIM = { dang: '', loi: '', cuoi: null, luot: 0 };
  function gonTG(s) { let r = String(s || '').replace(/[\s]+/g, ' ').trim().replace(/^[\s\-_#|*~.:>=+]+/, '').replace(/[\s\-_#|*~:>=+]+$/, '').trim(); return r.length > 70 ? r.slice(0, 70).trim() : r; }
  function lyDoBo(ten, url, codec, hls, ok, tags, ngonNgu, cc) {
    if (!/^https?:\/\//.test(url)) return 'địa chỉ lạ';
    const duong = url.toLowerCase().split('?')[0];
    if (hls || /\.(m3u8|m3u|pls|asx|xspf)$/.test(duong)) return 'luồng kiểu danh sách / HLS';
    if (['MP3', 'AAC', 'AAC+'].indexOf(codec) < 0) return 'kiểu nén ' + codec;
    if (ok === 0) return 'kho báo đang hỏng';
    if ((ten.match(/[A-Za-z]/g) || []).length < 2) return 'tên không có chữ Latin';
    const t = ' ' + boDau(ten + ' ' + tags + ' ' + url) + ' ';
    if (CHINH_TRI.some(x => t.indexOf(x) >= 0) || /(^|[^a-z0-9])(rfa|voa)([^a-z0-9]|$)/.test(t)) return 'chính trị';
    if (boDau(ngonNgu).indexOf('vietnam') >= 0 && cc !== 'VN') return 'tiếng Việt hải ngoại';
    return null;
  }
  function moTaTG(cc, nuocAnh, codec, kbps, tags) {
    let b = NUOC[cc] || (/^The United States/.test(nuocAnh) ? 'Mỹ' : nuocAnh || cc);
    b += (b ? ' · ' : '') + codec + (kbps > 0 ? ' ' + kbps + ' kbps' : '');
    const t = [];
    String(tags || '').split(',').forEach(x => { x = x.trim().toLowerCase(); if (x && x.length <= 20 && t.indexOf(x) < 0 && t.length < 3) t.push(x); });
    return b + (t.length ? ' · ' + t.join(', ') : '');
  }
  function tuJsonTG(h) {
    const goc = String(h.url || '').trim();
    let url = String(h.url_resolved || '').trim() || goc;
    const ten = gonTG(h.name), codec = String(h.codec || '').trim().toUpperCase(), cc = String(h.countrycode || '').trim().toUpperCase();
    if (lyDoBo(ten, url, codec, h.hls | 0, h.lastcheckok == null ? 1 : h.lastcheckok | 0, h.tags || '', h.language || '', cc)) return null;
    const urls = [url];
    if (goc && goc !== url) urls.push(goc);
    // trang https không phát được luồng http — thử đổi sang https trước
    const coS = urls.map(u => u.replace(/^http:/, 'https:'));
    const ds = Array.from(new Set(coS.concat(urls)));
    const id = String(h.stationuuid || '').trim() || url;
    return { dai: DAI_TG, id, ten, moTa: moTaTG(cc, h.country || '', codec, h.bitrate | 0, h.tags || ''), urls: ds, nuoc: cc.length === 2 ? cc : '' };
  }
  async function hoiRB(loc, kq) {
    const duong = '/json/stations/search?' + loc + '&hidebroken=true&order=clickcount&reverse=true&limit=60';
    let loi = null;
    for (const m of MAY_RB) {
      try {
        const r = await fetch('https://' + m + duong);
        if (!r.ok) throw new Error('kho trả ' + r.status);
        const j = await r.json();
        if (!Array.isArray(j)) throw new Error('kho trả dữ liệu lạ');
        j.forEach(h => {
          const n = tuJsonTG(h);
          if (!n) { kq.bo++; return; }
          if (!kq.dai.some(c => c.id === n.id || c.urls[0] === n.urls[0])) { kq.dai.push(n); KCACHE[n.id] = n; }
        });
        return;
      } catch (x) { loi = x; log('Kho đài ' + m + ' hỏng: ' + x.message); }
    }
    throw loi || new Error('không hỏi được');
  }
  async function timTG(theLoai, chu) {
    const lan = ++TIM.luot;
    TIM.dang = chu != null ? 'Đang tìm "' + chu + '"…' : 'Đang tìm đài ' + NHAN_TG[theLoai] + '…';
    TIM.loi = '';
    doi('tim');
    let kq = null, l = '';
    try {
      kq = { dai: [], bo: 0, hoi: '' };
      let i = theLoai;
      if (chu != null) { const bd = boDau(chu); i = NHAN_TG.findIndex((n, k) => bd === boDau(n) || bd === THE_TG[k]); }
      if (i >= 0) { kq.hoi = NHAN_TG[i]; await hoiRB('tag=' + encodeURIComponent(THE_TG[i]) + (i === 0 ? '&tagExact=true' : ''), kq); }
      else {
        kq.hoi = 'chữ "' + chu + '"';
        await hoiRB('name=' + encodeURIComponent(chu), kq);
        try { await hoiRB('tag=' + encodeURIComponent(chu.toLowerCase()), kq); } catch (x) { if (!kq.dai.length) throw x; }
      }
      log('Tìm đài thế giới: ' + kq.dai.length + ' đài (bỏ ' + kq.bo + ')');
    } catch (x) { l = 'Không hỏi được kho đài: ' + x.message + '. Thử lại sau chút nữa.'; kq = null; }
    if (lan !== TIM.luot) return;
    TIM.dang = ''; TIM.loi = l;
    if (kq) TIM.cuoi = kq;
    doi('tim');
  }

  /* ---------- Sao lưu · chuyển máy (SaoLuu / SaoLuuMay) — bản iPhone ----------
     Một tệp .zip: gadio-sao-luu.txt (đầu tệp), du-lieu.json (sổ của app), tep/… (tiếng, ảnh trong bộ nhớ trình duyệt).
     Khôi phục = GỘP: cái chưa có thì thêm, có rồi thì giữ — không xoá gì, không trùng. */
  const DAU_SL = 'GADIO-SAO-LUU', DINH_DANG_SL = 1, KHO_KP = 'gadio-khoi-phuc';
  md('saoLuu', { cuoi: 0, cuoiCo: 0 });
  const SL = { viec: '', xong: false, pt: 0, loi: '', kq: '', file: null, tenFile: '', khoi: null, co: null, dangDem: false };
  async function tepKhoa() {
    const d = await db();
    return new Promise((ok, loi) => { const r = d.transaction('tep').objectStore('tep').getAllKeys(); r.onsuccess = () => ok(r.result || []); r.onerror = () => loi(r.error); });
  }
  const laTaiVeKhoa = k => String(k).indexOf('tai:') === 0;
  async function demCoSL() {
    if (SL.dangDem) return;
    SL.dangDem = true;
    try {
      let taiVe = 0, con = 0;
      for (const k of await tepKhoa()) {
        const b = await tepDoc(k).catch(() => null);
        const n = b && b.size || 0;
        if (laTaiVeKhoa(k)) taiVe += n; else con += n;
      }
      con += (localStorage.getItem(KHO) || '').length;
      SL.co = { taiVe, con };
      if (window.RB) doi('saoluu');
    } catch (e) { SL.co = { taiVe: 0, con: 0 }; }
    SL.dangDem = false;
  }
  const chuCo = b => b < 1048576 ? Math.max(1, Math.round(b / 1024)) + ' KB' : (b / 1048576).toFixed(1).replace('.', ',') + ' MB';
  function ngayVN(ms) { const d = new Date(ms); return hai(d.getDate()) + '/' + hai(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + hai(d.getHours()) + ':' + hai(d.getMinutes()); }
  function tomTatSL(s) {
    const b = [];
    const so = s.asSo || {};
    const nCau = (so.them || []).length;
    if (nCau) b.push(nCau + ' câu ánh sáng tự thêm');
    if ((so.chuDe || []).length) b.push(so.chuDe.length + ' chủ đề');
    const nNote = ((s.note || {}).ds || []).length;
    if (nNote) b.push(nNote + ' note');
    const nCR = ((s.canRao || {}).ds || []).length;
    if (nCR) b.push(nCR + ' lần cạn ráo');
    const y = s.ytSo || {};
    if ((y.luu || []).length) b.push(y.luu.length + ' mục ▶ Radio đã lưu');
    if ((s.theGioi || []).length) b.push(s.theGioi.length + ' đài thế giới');
    const g = s.goi || {};
    const nGoi = Object.keys(g.tam || {}).length + Object.keys(g.tri || {}).length;
    if (nGoi) b.push(nGoi + ' câu từ gói');
    return b.length ? b.join(', ') : 'cài đặt và lịch sử nghe';
  }
  function tinSL() {
    if (!SL.co) demCoSL();
    const c = SL.co || { taiVe: 0, con: 0 };
    return { cuoi: S.saoLuu.cuoi ? ngayVN(S.saoLuu.cuoi) + (S.saoLuu.cuoiCo ? ' · ' + chuCo(S.saoLuu.cuoiCo) : '') : '',
      ghiDai: 0, ghiDaiChu: '', taiVe: c.taiVe, taiVeChu: chuCo(c.taiVe), conLai: c.con,
      noiSao: 'Tải về (mở bằng app Tệp)', tu: false, ky: 7, canQuyen: false, luuRieng: false, coTu: false, choGui: !!SL.file, tenFile: SL.tenFile };
  }
  function ttSL() { return { viec: SL.viec, xong: SL.xong, pt: SL.pt, loi: SL.loi, kq: SL.kq }; }
  function ganSL(viec) { SL.viec = viec; SL.xong = false; SL.pt = 0; SL.loi = ''; SL.kq = ''; }
  function xongSL(loi, kq) { SL.xong = true; SL.pt = 100; SL.loi = loi || ''; SL.kq = kq || ''; doi('saoluu'); }

  async function lamBanSaoLuu(taiVe) {
    luuNgay();
    const tep = [];
    const s = JSON.parse(localStorage.getItem(KHO) || '{}');
    const ds = [];
    const khoa = (await tepKhoa()).filter(k => taiVe || !laTaiVeKhoa(k));
    let i = 0;
    for (const k of khoa) {
      const b = await tepDoc(k).catch(() => null);
      if (b && b.size) { const ten = 'tep/' + (i++) + '.bin'; ds.push({ ten, khoa: k, kieu: b.type || '' }); tep.push({ ten, du: b }); }
      SL.pt = Math.round(40 * (++SL.pt0) / Math.max(1, khoa.length));
    }
    const luc = now();
    const dau = DAU_SL + '\ndinhDang\t' + DINH_DANG_SL + '\nluc\t' + luc + '\nmay\tiphone\nban\t' + PHIEN_BAN + '\ntomTat\t' + tomTatSL(s) + '\n';
    tep.unshift({ ten: 'gadio-sao-luu.txt', du: utf8(dau) }, { ten: 'du-lieu.json', du: utf8(JSON.stringify(s)) }, { ten: 'tep/danh-sach.json', du: utf8(JSON.stringify(ds)) });
    const z = await lamZip(tep, (x, n) => { SL.pt = 40 + Math.round(55 * x / n); });
    const d = new Date(luc);
    const ten = 'Gadio sao lưu ' + d.getFullYear() + '-' + hai(d.getMonth() + 1) + '-' + hai(d.getDate()) + ' ' + hai(d.getHours()) + hai(d.getMinutes()) + '.zip';
    S.saoLuu.cuoi = luc; S.saoLuu.cuoiCo = z.size; luu();
    return { z, ten, tomTat: tomTatSL(s) };
  }
  function taiFile(blob, ten) {
    const u = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = u; a.download = ten; a.style.display = 'none';
    document.body.appendChild(a); a.click();
    setTimeout(() => { a.remove(); URL.revokeObjectURL(u); }, 60000);
  }
  function batDauSaoLuu(viec, taiVe) {
    if (SL.viec && !SL.xong) return;
    ganSL(viec); SL.pt0 = 0;
    (async () => {
      try {
        const r = await lamBanSaoLuu(taiVe);
        SL.file = new File([r.z], r.ten, { type: 'application/zip' }); SL.tenFile = r.ten;
        SL.co = null;
        if (viec !== 'gui') taiFile(SL.file, r.ten);
        log('Sao lưu: ' + r.ten + ' · ' + chuCo(r.z.size));
        xongSL('', viec === 'gui' ? '' : 'Đã làm tệp ' + r.ten + ' (' + chuCo(r.z.size) + '): ' + r.tomTat + '.\n'
          + 'iPhone hỏi thì bấm Tải về — tệp nằm trong app Tệp › Tải về. Không thấy thì bấm "Lưu / gửi tệp vừa làm" bên dưới, chọn Lưu vào Tệp hoặc gửi qua Zalo, Gmail.');
      } catch (e) { log('Sao lưu hỏng: ' + (e && e.message)); xongSL('Không làm được bản sao lưu: ' + (e && e.message || e)); }
    })();
  }
  function guiFileSL() {
    const f = SL.file;
    if (!f) { bao('Bấm Sao lưu trước đã'); return; }
    if (navigator.canShare && navigator.canShare({ files: [f] })) {
      navigator.share({ files: [f], title: f.name }).catch(e => {
        if (!e || e.name === 'AbortError') return;
        if (e.name === 'NotAllowedError') { bao('Tệp đã sẵn sàng — bấm "Lưu / gửi tệp vừa làm" để gửi'); doi('saoluu'); return; }
        taiFile(f, f.name); bao('Máy không mở được bảng gửi — đã tải tệp về, mở app Tệp để gửi');
      });
    } else { taiFile(f, f.name); bao('Đã tải tệp về — mở app Tệp › Tải về để gửi'); }
  }

  /* ---------- Khôi phục: đọc tệp, hỏi, gộp ---------- */
  async function docDauSL(f) {
    const z = await docZip(f);
    const m = z.ds.find(x => x.ten === 'gadio-sao-luu.txt');
    if (!m) return null;
    const s = chuTuU8(await z.doc(m));
    if (s.split('\n')[0].trim() !== DAU_SL) return null;
    const dau = {};
    s.split('\n').slice(1).forEach(d => { const t = d.indexOf('\t'); if (t > 0) dau[d.slice(0, t)] = d.slice(t + 1).trim(); });
    dau.z = z;
    return dau;
  }
  function chonKhoiPhuc() {
    chonTep('.zip,application/zip,application/x-zip-compressed,application/octet-stream').then(async f => {
      if (!f) return;
      let dau = null;
      try { dau = await docDauSL(f); } catch (e) { bao('Không mở được tệp đã chọn: ' + (e && e.message)); return; }
      if (!dau) { bao('Tệp này không phải bản sao lưu Gadio'); return; }
      if (dau.may !== 'iphone') { bao('Đây là bản sao lưu của Gadio trên Android — bản iPhone chưa đọc được kiểu tệp này'); return; }
      SL.khoi = { f, dau };
      const luc = +dau.luc || 0;
      try {
        RB.khoiHoi({ moiHon: (+dau.dinhDang || 1) > DINH_DANG_SL, ngay: luc ? ngayVN(luc) : '', tomTat: dau.tomTat || '', co: chuCo(f.size) });
      } catch (e) { }
    });
  }

  const KHOA_ID = ['id', 'ma', 'u', 'k', 'luc'];
  function gopGiaTri(cu, moi) {
    if (cu === undefined || cu === null) return moi;
    if (moi === undefined || moi === null) return cu;
    if (Array.isArray(cu) && Array.isArray(moi)) {
      if (!moi.length) return cu;
      if (moi.every(x => x === null || typeof x !== 'object')) {
        if (cu.length === moi.length && cu.every(x => typeof x === 'number')) return cu;
        moi.forEach(x => { if (cu.indexOf(x) < 0) cu.push(x); });
        return cu;
      }
      const k = KHOA_ID.find(kk => moi.every(x => x && x[kk] != null));
      if (!k) return cu;
      const co = {};
      cu.forEach(x => { if (x && x[k] != null) co[x[k]] = 1; });
      moi.forEach(x => { if (!co[x[k]]) { cu.push(x); co[x[k]] = 1; } });
      return cu;
    }
    if (typeof cu === 'object' && typeof moi === 'object' && !Array.isArray(cu) && !Array.isArray(moi)) {
      Object.keys(moi).forEach(k => { cu[k] = k in cu ? gopGiaTri(cu[k], moi[k]) : moi[k]; });
      return cu;
    }
    return cu;
  }
  function gopTK(cu, moi) {
    if (!moi) return;
    ['ngay', 'ten'].forEach(k => { const a = cu[k] = cu[k] || {}; Object.keys(moi[k] || {}).forEach(x => { a[x] = Math.max(a[x] || 0, moi[k][x] || 0); }); });
    if (Array.isArray(moi.gio)) cu.gio = (cu.gio || []).map((v, i) => Math.max(v || 0, moi.gio[i] || 0));
    ['tt', 'nl', 'soBuoi', 'soTap'].forEach(k => { cu[k] = Math.max(cu[k] || 0, moi[k] || 0); });
    if (moi.batDau && (!cu.batDau || moi.batDau < cu.batDau)) cu.batDau = moi.batDau;
    if (moi.daiNhat && (!cu.daiNhat || moi.daiNhat.ms > cu.daiNhat.ms)) cu.daiNhat = moi.daiNhat;
  }
  function gopAnhSang(cu, moi) {
    if (!moi) return;
    // chủ đề: khớp theo tên, chưa có thì tạo mã mới — rồi đổi mã trong câu của bản sao lưu cho khớp
    const doiMa = {};
    let maMoi = 2;
    (cu.chuDe || []).forEach(d => { maMoi = Math.max(maMoi, d.id + 1); });
    (cu.them || []).forEach(c => { if (c.loai !== CAO) maMoi = Math.max(maMoi, c.loai + 1); });
    Object.keys(cu.doiLoai || {}).forEach(k => { const l = cu.doiLoai[k]; if (l !== CAO) maMoi = Math.max(maMoi, l + 1); });
    (moi.chuDe || []).forEach(d => {
      const k = chuan(d.ten);
      const co = (cu.chuDe || []).find(x => chuan(x.ten) === k);
      if (co) doiMa[d.id] = co.id;
      else if ((cu.chuDe || []).length < TOI_DA_CHU_DE) {
        if (maMoi === CAO) maMoi++;
        cu.chuDe.push({ id: maMoi, ten: d.ten, bat: d.bat !== false });
        doiMa[d.id] = maMoi++;
      } else doiMa[d.id] = TAM;
    });
    const ma = l => l === TAM || l === TRI || l === CAO ? l : doiMa[l] != null ? doiMa[l] : TAM;
    const coCau = {};
    (cu.them || []).forEach(c => { coCau[c.id] = 1; });
    (moi.them || []).forEach(c => { if (!coCau[c.id]) { c.loai = ma(c.loai); cu.them.push(c); } });
    Object.keys(moi.doiLoai || {}).forEach(k => { if (!(k in cu.doiLoai)) cu.doiLoai[k] = ma(moi.doiLoai[k]); });
    ['bo', 'tat', 'daPhat', 'luot'].forEach(k => { cu[k] = cu[k] || {}; Object.keys(moi[k] || {}).forEach(x => { if (!(x in cu[k])) cu[k][x] = moi[k][x]; }); });
  }
  const laMayMoi = s => !(s.tk && s.tk.batDau) && !((s.asSo || {}).them || []).length && !((s.note || {}).ds || []).length && !((s.canRao || {}).ds || []).length;
  async function lamKhoiPhuc() {
    const k = SL.khoi;
    SL.khoi = null;
    if (!k) return 'Chọn lại tệp sao lưu';
    if (GL.tt === GR_GHI) return 'Đang ghi âm — dừng ghi rồi khôi phục';
    ganSL('khoi');
    (async () => {
      try {
        const z = k.dau.z;
        const dm = z.ds.find(x => x.ten === 'du-lieu.json');
        if (!dm) throw new Error('tệp sao lưu thiếu dữ liệu');
        const moi = JSON.parse(chuTuU8(await z.doc(dm)));
        SL.pt = 10;
        const dsm = z.ds.find(x => x.ten === 'tep/danh-sach.json');
        const ds = dsm ? JSON.parse(chuTuU8(await z.doc(dsm))) : [];
        const coKhoa = {};
        (await tepKhoa()).forEach(x => { coKhoa[x] = 1; });
        let them = 0;
        for (let i = 0; i < ds.length; i++) {
          const x = ds[i];
          SL.pt = 10 + Math.round(70 * (i + 1) / Math.max(1, ds.length));
          if (coKhoa[x.khoa]) continue;
          const m = z.ds.find(y => y.ten === x.ten);
          if (!m) continue;
          await tepGhi(x.khoa, new Blob([await z.doc(m)], { type: x.kieu || '' }));
          them++;
        }
        luuNgay();
        const cu = JSON.parse(localStorage.getItem(KHO) || '{}');
        const moiTinh = laMayMoi(cu);
        if (moiTinh) ['as', 'tron', 'giong', 'thu', 'video', 'canAm', 'daiChinh', 'cuoi', 'saoLuu'].forEach(x => { if (moi[x] !== undefined) cu[x] = moi[x]; });
        gopTK(cu.tk = cu.tk || {}, moi.tk);
        gopAnhSang(cu.asSo = cu.asSo || { them: [], doiLoai: {}, bo: {}, tat: {}, daPhat: {}, luot: {}, chuDe: [] }, moi.asSo);
        ['tk', 'asSo', 'vt'].forEach(x => { delete moi[x]; });
        Object.keys(moi.vt || {}).forEach(x => { cu.vt = cu.vt || {}; if (!(x in cu.vt)) cu.vt[x] = moi.vt[x]; });
        if (moi.ytSo && cu.ytSo && !(cu.ytSo.hang || []).length) { cu.ytSo.hang = moi.ytSo.hang || []; cu.ytSo.vi = moi.ytSo.vi; cu.ytSo.nl = moi.ytSo.nl; cu.ytSo.nm = moi.ytSo.nm; cu.ytSo.nt = moi.ytSo.nt; cu.ytSo.tiep = moi.ytSo.tiep; }
        if (moi.ytSo) delete moi.ytSo.hang;
        gopGiaTri(cu, moi);
        if (cu.ytSo && cu.ytSo.tim && cu.ytSo.tim.length > 8) cu.ytSo.tim.length = 8;
        localStorage.setItem(KHO, JSON.stringify(cu));
        const luc = +k.dau.luc || 0;
        localStorage.setItem(KHO_KP, JSON.stringify({ ok: true, ngay: luc ? ngayVN(luc) : '', chu: 'đã gộp ' + (k.dau.tomTat || 'dữ liệu') + (them ? ' · thêm ' + them + ' tệp tiếng/ảnh' : '') + '.' }));
        window.removeEventListener('pagehide', luuNgay);
        S = cu;
        SL.xong = true; SL.pt = 100;
        setTimeout(() => location.reload(), 700);
      } catch (e) {
        log('Khôi phục hỏng: ' + (e && e.message));
        xongSL('Khôi phục chưa xong: ' + (e && e.message || e) + '. Dữ liệu đang có vẫn còn nguyên.');
      }
    })();
    return '';
  }
  function baoKhoiPhuc() {
    const s = localStorage.getItem(KHO_KP);
    if (!s) return '';
    localStorage.removeItem(KHO_KP);
    log('Khôi phục: ' + s);
    return s;
  }

  /* ---------- Vòng nhịp 1 giây ---------- */
  let nhipTruoc = now();
  setInterval(() => {
    const t = now();
    let d = t - nhipTruoc; nhipTruoc = t;
    if (d > 3000 || d < 0) d = 1000;
    demGiay(); nhipAS(d); kiemHen();
  }, 1000);

  /* ---------- Dựng dòng cho giao diện ---------- */
  function dongKenh(k, theGioi) {
    const x = { k: k.id, ten: k.ten };
    if (P.cur && P.cur.k && P.cur.k.id === k.id) { x.mo = trangThaiNgan(); x.dang = true; }
    else x.mo = k.moTa;
    x.huy = theGioi ? huyK(k) : huyKenh(k);
    x.mau = theGioi ? mauTG(k.id) : mauDai(k.dai);
    x.sao = theGioi ? tgCo(k.id) || daiCo('k' + k.id) : ytCo('k' + k.id);
    x.live = true;
    return x;
  }
  function dongDai(d) {
    const s = showCua(d), n = kenhCua(d).length;
    let mo = MO_TA_DAI[d];
    if (s.length) mo += ' · ' + s.length + (d <= VOV ? ' show' : ' podcast');
    if (n) mo += ' · ' + n + ' kênh';
    return { d, ten: TEN_DAI[d], mo, huy: HUY_DAI[d], mau: mauDai(d) };
  }
  function moTaShow(c) {
    const t = EP[c.id];
    const so = t && t.ds.length ? Math.max(t.tong || 0, t.ds.length) : 0;
    return kenhDu(c) + (so ? ' · ' + soChu(so) + ' tập' : '');
  }
  const dongShow = c => ({ s: c.id, ten: c.ten, mo: moTaShow(c), huy: huyShow(c), mau: mauDai(c.dai), sao: ytCo('s' + c.id) });
  function dongChinh(kh) {
    let x = null;
    if (kh === KHOA_YT) {
      x = { yt: true, ten: '▶ Radio', huy: '▶', mau: '#C4302B' };
      if (P.cur && P.cur.y) { x.mo = (dangChay() ? 'Đang phát: ' : 'Đang nghe: ') + (P.cur.y.t || '…'); x.dang = true; }
      else x.mo = 'Tìm bài, kênh, danh sách phát · nghe ngay trong Gadio';
    }
    else if (kh[0] === 'd') { const d = +kh.slice(1); if (d >= 0 && d < TEN_DAI.length) x = dongDai(d); }
    else if (kh[0] === 'k') { const k = kenhTheoId(kh.slice(1)); if (k) { x = dongKenh(k, laTG(k)); delete x.sao; } }
    if (x) x.khoa = kh;
    return x;
  }
  function tomTatAnhSang() {
    const a = A_(), b = [];
    if (a.tam) b.push('Tâm ' + soCau(TAM));
    if (a.tri) b.push('Trí ' + soCau(TRI));
    dsChuDe().slice(2).forEach(id => { if (batChuDe(id)) b.push(tenCD(id) + ' ' + soCau(id)); });
    const mo = (b.length ? b.join(' · ') + ' câu' : 'chưa chọn chủ đề nào') + ' · ' + chuKhoang() + ' một câu' + (a.xao ? ' · xáo trộn' : ' · theo thứ tự');
    return { bat: a.bat, mo };
  }
  function dsChuDeJson() {
    return dsChuDe().map(id => {
      const x = { id, ten: tenCD(id), bat: batChuDe(id), so: soCau(id) };
      if (id < 2) x.mo = MO_TA_AS[id];
      else if (id === CAO) { x.mo = MO_TA_CAO; x.cao = true; x.uuTien = A_().uuTien; }
      else x.tuThem = soCauTuThem(id);
      x.coSan = coSan(id); x.tat = soTat(id); x.nghe = daNgheTrongPhien(id);
      return x;
    });
  }
  function loiChuDe(ma) {
    return ma === LOI_TRONG ? 'Gõ tên chủ đề' : ma === LOI_TRUNG ? 'Đã có chủ đề tên này' : ma === LOI_NHIEU ? 'Đã đủ ' + TOI_DA_CHU_DE + ' chủ đề — xoá bớt rồi tạo' : 'Không thấy chủ đề';
  }
  function phatJson() {
    const o = { co: coTap(), hen: henTrangThai(), coHen: henCo() };
    if (!P.cur) return o;
    const k = P.cur.k, t = P.cur.t, c = P.cur.c, y = P.cur.y, vt = viTriMs(), tong = tongMs();
    o.live = !!k;
    if (y) {
      const ke = baiKe();
      Object.assign(o, { ytBai: true, huy: '▶', mau: '#C4302B', nho: '▶ RADIO' + (y.k ? ' · ' + y.k : ''), kenh: y.k || '▶ Radio',
        nhan: '▶ Radio · nghe ngay trong Gadio', lon: y.t || 'Đang tìm bài…',
        phu: ke ? (SOY.tu ? 'Tiếp theo: ' : 'Bài kế (tự phát đang tắt): ') + (ke.t || 'bài kế') : SOY.nt || '',
        ytId: y.id, ytKenhId: y.ki || '', ytLuu: daLuuYt(VIDEO, y.id), ytKe: !!ke, ytTruoc: !!baiTruoc(), ytTuPhat: SOY.tu, ytHang: SOY.hang.length,
        anh: y.a || anhVideo(y.id), tai: '', kim: tong > 0 ? Math.min(1, vt / tong) : 0, trai: '0:00', vt, tong,
        thoiGian: gio(vt) + (tong > 0 ? ' / ' + gio(tong) : '') });
      if (tong > 0) o.phai = gio(tong);
    } else if (k) {
      o.huy = huyK(k); o.mau = laTG(k) ? mauTG(k.id) : mauDai(k.dai);
      o.nho = 'TRỰC TIẾP · ' + k.ten; o.kenh = laTG(k) ? k.ten : k.moTa;
      o.nhan = ''; o.lon = laTG(k) ? k.ten : k.moTa;
      o.phu = laTG(k) ? k.moTa : 'Đang nghe đúng lúc đài phát · không tua được';
      o.kim = kimKenh(k);
      if (k.dai === VOH) { o.trai = '88'; o.phai = '108'; }
      o.thoiGian = 'Đã nghe ' + gio(vt);
      if (laTG(k) && !kenhChonCo(k.id)) o.theGioi = true;
      o.ytKhoa = 'k' + k.id; o.yt = daiCo('k' + k.id); o.kenhId = k.id;
    } else {
      const m = taiTheoUniq(t.u), offline = m && m.tt === XONG;
      o.huy = c.dai < HUY_DAI.length ? HUY_DAI[c.dai] : 'TẢI'; o.mau = mauDai(c.dai);
      o.nho = c.ten + ' · ' + kenhDu(c); o.kenh = c.ten;
      o.nhan = offline ? 'Nghe offline (đã tải)' : 'Nghe lại';
      o.lon = t.t; o.phu = ngayHien(t.ngay) ? 'Phát sóng ' + ngayHien(t.ngay) : '';
      o.kim = tong > 0 ? Math.min(1, vt / tong) : 0; o.trai = '0:00';
      if (tong > 0) o.phai = gio(tong);
      o.vt = vt; o.tong = tong; o.thoiGian = gio(vt) + (tong > 0 ? ' / ' + gio(tong) : '');
      o.ytKhoa = 's' + c.id; o.yt = ytCo('s' + c.id); o.showId = c.id;
      o.tai = chuTai(m); o.uniq = t.u;
    }
    if (AS.doc) o.anhSang = { chu: AS.doc.chu, loai: tenCD(AS.doc.loai) };
    if (AS.vua && theoIdCau(AS.vua.id)) o.asVua = true;
    if (A_().bat && soCauDung() > 0) o.keTiep = 'Ánh sáng: câu kế sau ' + gio(conLaiMs()) + ' nghe';
    o.tt = P.tt;
    o.ttChu = P.tt === DANG_NAP ? 'Đang nạp…' : P.tt === DANG_PHAT ? (P.cho ? 'Đang nạp… (mạng chậm)' : 'Đang phát') : P.tt === TAM_DUNG ? 'Tạm dừng'
      : P.tt === HET ? (k ? 'Kênh ngưng phát' : y ? (SOY.tu ? 'Hết bài — hàng chờ đã hết.' : 'Hết bài. "Tự phát bài kế" đang tắt.') : 'Đã nghe hết tập') : P.tt === LOI ? P.loi : '';
    if (y && YTP.canCham && P.tt === DANG_NAP) o.ttChu = 'Đang nạp… Nếu YouTube đang chạy quảng cáo thì chờ chút. Nếu khung video đứng yên, chạm vào nó một lần.';
    o.chay = dangChay();
    o.ghiChu = P.ghiChu;
    if (S.tron.bat) o.on = tenOn(S.tron.loai, S.tron.nhip);
    return o;
  }

  /* ---------- Lớp App (MainActivity.Cau) ---------- */
  const A = {};
  const loiChua = 'Bản iPhone chưa làm được việc này';
  A.phienBan = () => PHIEN_BAN;
  A.khoaThongTin = () => '{}'; A.khoaDan = () => ''; A.khoaMo = () => ''; A.khoaGui = () => { }; A.khoaChep = () => { };
  A.manChao = () => {
    if (!CHAO.cho || !CHAO.data) return '';
    CHAO.cho = false; CHAO.dang = CHAO.data;
    return JS(Object.assign({ ky: 'GADIO' }, CHAO.data));
  };
  A.dongChao = () => { CHAO.dang = null; };
  A.vaoChonBinhAn = () => { moKhoaAm(); };
  A.chupChao = () => { try { RB.chaoAnh(true); } catch (x) { } bao('Bấm cùng lúc nút nguồn + tăng âm lượng để chụp màn hình'); setTimeout(() => { try { RB.chaoAnh(false); } catch (x) { } }, 6000); };
  A.thongKe = () => JS(thongKe());
  A.dongVien = () => JS(dongVien());
  A.rung = () => { try { navigator.vibrate && navigator.vibrate(12); } catch (x) { } };
  A.trangChu = () => {
    const o = {};
    if (P.cur) {
      const hen = henCo() ? ' · tắt lúc ' + gioChu(new Date(henG.het)) : '';
      if (P.cur.y) o.dangNghe = { ten: P.cur.y.t || '▶ Radio', mo: trangThaiNgan() + hen + ' · ' + (P.cur.y.k || '▶ Radio') };
      else if (P.cur.k) { const k = P.cur.k; o.dangNghe = { ten: laTG(k) ? k.ten : k.moTa, mo: trangThaiNgan() + hen + (laTG(k) ? ' · ' + k.moTa : '') }; }
      else o.dangNghe = { ten: P.cur.c.ten, mo: trangThaiNgan() + hen + ' · ' + P.cur.t.t };
    }
    o.chinh = daiChinh().map(dongChinh).filter(Boolean);
    o.theGioi = S.theGioi.filter(k => !kenhChonTrung(k) && !daiCo('k' + k.id)).map(k => dongKenh(k, true));
    o.taiXong = S.tai.filter(x => x.tt === XONG).length;
    o.taiCho = S.tai.filter(x => x.tt === CHO || x.tt === DANG).length;
    o.taiYt = 0; o.soGhi = 0;
    o.anhSang = tomTatAnhSang();
    const tk = tomTatTK(); if (tk) o.tk = tk;
    return JS(o);
  };
  A.dai = d => {
    d = +d;
    if (!(d >= 0 && d < TEN_DAI.length)) return '{}';
    const ds = [], ks = kenhCua(d), shows = showCua(d);
    const yt = [];
    ks.forEach(k => { if (ytCo('k' + k.id)) yt.push([k, ytLuc('k' + k.id)]); });
    shows.forEach(s => { if (ytCo('s' + s.id)) yt.push([s, ytLuc('s' + s.id)]); });
    yt.sort((a, b) => b[1] - a[1]);
    if (yt.length) { ds.push({ muc: 'YÊU THÍCH', sao: true }); yt.forEach(x => ds.push(x[0].urls ? dongKenh(x[0], false) : dongShow(x[0]))); }
    let coKenh = false;
    ks.forEach(k => { if (ytCo('k' + k.id)) return; if (!coKenh) ds.push({ muc: 'TRỰC TIẾP' }); coKenh = true; ds.push(dongKenh(k, false)); });
    let coBxh = false;
    shows.forEach(s => { if (ytCo('s' + s.id) || !laBxh(s.ten)) return; if (!coBxh) ds.push({ muc: 'BẢNG XẾP HẠNG' }); coBxh = true; ds.push(dongShow(s)); });
    let nhom = null;
    shows.forEach(s => {
      if (ytCo('s' + s.id) || laBxh(s.ten)) return;
      if (s.kenh !== nhom) { nhom = s.kenh; ds.push({ muc: d > VOV ? 'PODCAST · NGHE LẠI' : nhom.toUpperCase() }); }
      ds.push(dongShow(s));
    });
    return JS({ ds, ten: TEN_DAI[d], soShow: shows.length, dangTai: false, nguon: NGUON_DAI(d), chiTrucTiep: d > VOV && !shows.length, mau: mauDai(d), coLamMoi: false });
  };
  A.moDai = () => { };
  A.lamMoiDai = () => { bao('Danh sách show đi kèm app · tập mới tự cập nhật mỗi 6 giờ'); };
  A.show = id => {
    const c = SHOW_MAP[+id];
    if (!c) return '{}';
    const d = dsTap(c.id);
    const ds = d.ds.map(t => {
      const x = { u: t.u, t: t.t };
      let mo = ngayHien(t.ngay);
      if (t.giay > 0) mo += (mo ? ' · ' : '') + Math.floor((t.giay + 30) / 60) + ' phút';
      if (P.cur && P.cur.t && P.cur.t.u === t.u) { mo += ' · ' + trangThaiNgan(); x.dang = true; }
      else { const v = S.vt[t.u]; if (v) { if (v[1] === 1) mo += ' · đã nghe hết'; else if (v[0] > 30000) mo += ' · đang nghe ' + gio(v[0]); } }
      x.mo = mo;
      const m = taiTheoUniq(t.u);
      if (m) { if (m.tt === XONG) x.tai = 'OFFLINE'; else if (m.tt === DANG) x.tai = phanTram(m) >= 0 ? phanTram(m) + '%' : 'đang tải'; else if (m.tt === CHO) x.tai = 'chờ tải'; }
      return x;
    });
    return JS({ ten: c.ten, mo: kenhDu(c), mau: mauDai(c.dai), sao: ytCo('s' + c.id), trangThai: d.tt, dangTai: d.dangTai,
      conLai: Math.max(0, (d.tong || 0) - d.ds.length), coThem: c.nguon === 'voh' && vohTrucTiep === true && d.trang < d.tongTrang, ds });
  };
  A.moShow = id => { const c = SHOW_MAP[+id]; if (!c) return; const d = dsTap(c.id); if (!d.dangTai && (!d.ds.length || now() - d.luc > 30 * 60000)) taiTap(c); };
  A.taiThemTap = id => { const c = SHOW_MAP[+id]; if (c) taiTap(c, true); };
  A.taiLaiShow = id => { const c = SHOW_MAP[+id]; if (c) taiTap(c); };
  A.phatTap = (sid, u) => { const c = SHOW_MAP[+sid]; if (!c) return; const t = dsTap(c.id).ds.find(x => x.u === u); if (t) moTap(c, t); };
  A.taiVeTap = (sid, u) => { const c = SHOW_MAP[+sid]; if (!c) return 'Không thấy show'; const t = dsTap(c.id).ds.find(x => x.u === u); if (!t) return 'Không thấy tập'; return taiThem(c, t); };
  A.phatKenh = id => { const k = kenhTheoId(id); if (k) moKenh(k); };
  A.yeuThich = kh => {
    if (kh && kh[0] === 'k') { const k = kenhTheoId(kh.slice(1)); if (k) return daiDao(k) ? '1' : '0'; }
    return ytDao(kh) ? '1' : '0';
  };
  A.coYt = () => false;
  /* Sao lưu · chuyển máy (phần lõi ở 85-saoluu.js) */
  A.coSaoLuu = () => true;
  A.saoLuuTin = () => JS(tinSL());
  A.saoLuuTT = () => JS(ttSL());
  A.saoLuuDaXem = () => { if (SL.xong) SL.viec = ''; };
  A.saoLuuNgay = (ghiDai, taiVe) => batDauSaoLuu('sao', !!taiVe && taiVe !== 'false');
  A.saoLuuChon = (ghiDai, taiVe) => batDauSaoLuu('sao', !!taiVe && taiVe !== 'false');
  A.saoLuuGui = (ghiDai, taiVe) => batDauSaoLuu('gui', !!taiVe && taiVe !== 'false');
  A.saoLuuMoGui = () => guiFileSL();
  A.khoiPhucChon = () => chonKhoiPhuc();
  A.saoLuuDs = () => '[]';
  A.khoiPhucTu = () => chonKhoiPhuc();
  A.saoLuuXinQuyen = () => { };
  A.khoiPhucLam = () => lamKhoiPhuc();
  A.baoKhoiPhuc = () => baoKhoiPhuc();
  A.tuSaoLuu = () => bao('Trang web không tự ghi tệp được — nhớ bấm Sao lưu thỉnh thoảng nha');
  A.luuRieng = () => { };
  A.chepRiengNgay = () => { };
  /* ▶ Radio — CauYt / SoYt (phần lõi ở 25-yt.js) */
  A.ytChinh = () => JS(chinhYtJson());
  A.ytHieu = q => {
    q = String(q || '').trim();
    if (!q) return '{}';
    const l = hieuLink(q);
    return JS(l ? { di: l[0], ma: l[1] } : { di: 'tim', ma: q });
  };
  A.ytHoi = (loai, ma, them) => ytHoi(loai, ma, !!them && them !== 'false');
  A.ytTrang = (loai, ma) => JS(trangYtJson(loai, ma));
  A.ytHang = () => JS(hangYtJson());
  A.ytPhatTrang = (loai, ma, i) => phatTrangYt(loai, ma, +i) ? '1' : '0';
  A.ytPhatMot = id => { if (laMaYt(id)) phatMotYt(id); };
  A.ytPhatTuDong = id => { if (laMaYt(id)) phatTuDongYt(id); };
  A.ytPhatTiep = (id, t) => laMaYt(id) ? phatTiepYt(id, t) : '';
  A.ytPhatHang = i => { i = +i; if (i < 0 || i >= SOY.hang.length) return '0'; phatMucYt(SOY.hang[i]); return '1'; };
  A.ytLuu = (loai, ma, i) => {
    i = +i;
    let m = null;
    if (loai === 'dang') { if (P.cur && P.cur.y) m = chepMuc(P.cur.y); }
    else if (loai === 'gan' || loai === 'luu') { const g = loai === 'gan' ? SOY.gan : SOY.luu; if (i >= 0 && i < g.length) m = g[i]; }
    else {
      const k = TRANG[khoaTrang(loai, ma)];
      if (k && i >= 0 && i < k.ds.length) m = k.ds[i];
      else if (k && i < 0) {
        const kenh = loai.indexOf('kenh') === 0;
        const v = k.ds.find(x => x.l === VIDEO);
        m = { l: kenh ? KENH_YT : DS_YT, id: k.kenhId || ma, t: k.tieuDe || (kenh ? 'Kênh' : 'Danh sách phát'), k: '', ki: '', g: 0, phu: '', a: v ? v.a || anhVideo(v.id) : '' };
      }
    }
    if (!m) return '';
    if (m.l === VIDEO && !m.a) m.a = anhVideo(m.id);
    return daoLuuYt(m) ? '1' : '0';
  };
  A.ytTuPhat = () => { SOY.tu = !SOY.tu; luu(); return SOY.tu; };
  A.ytChuyen = ke => ytChuyen(!!ke && ke !== 'false');
  A.ytXoaGanDay = id => { const i = viTriTrong(SOY.gan, VIDEO, id); if (i >= 0) { SOY.gan.splice(i, 1); luu(); } };
  A.ytXoaTim = q => { const i = SOY.tim.indexOf(q); if (i >= 0) { SOY.tim.splice(i, 1); luu(); } };
  A.datThuTuDai = json => { try { return daiDatThuTu(JSON.parse(json)) ? '1' : '0'; } catch (x) { log('Lưu thứ tự các đài hỏng: ' + x.message); return '0'; } };
  A.phat = () => JS(phatJson());
  A.batTat = () => batTat();
  A.tua = ms => tua(+ms);
  A.tuaToi = ms => tuaToi(+ms);
  A.ngheLaiTuDau = () => { if (P.cur && P.cur.y) { ytTua(0); if (!dangChay()) tiepTuc(); return; } if (P.cur && P.cur.t) { try { au.currentTime = 0; } catch (x) { } if (!dangChay()) tiepTuc(); } };
  A.dungHan = () => dungHan();
  A.taiVeDangNghe = () => P.cur && P.cur.y ? 'Bản iPhone chưa tải bài ▶ Radio về máy được — cần mạng để nghe' : P.cur && P.cur.t ? taiThem(P.cur.c, P.cur.t) : 'Đang nghe trực tiếp — không tải được';
  A.datHenGio = p => { datHenMs(p * 60000); doi('phat'); };
  A.themHenGio = p => { const con = henG.het ? Math.max(0, henG.het - now()) : 0; datHenMs(con + p * 60000); doi('phat'); };
  A.henGioThu = () => { };
  A.boHenGio = () => { huyHen(); doi('phat'); };
  A.canAm = () => !!S.canAm;
  A.daoCanAm = () => { S.canAm = !S.canAm; luu(); return S.canAm ? 'Cân âm: BẬT — đài nhỏ (VOH trực tiếp…) được nâng lên cho đều tiếng' : 'Cân âm: TẮT — nghe đúng độ to gốc của đài'; };
  A.gopMono = () => -1;
  A.daoGopMono = () => '';
  A.mucChatLuongGhi = () => 0;
  A.nenHong = () => true;
  A.chatLuongGhi = () => JS({ muc: 0, hong: true });
  A.datChatLuongGhi = () => '';
  A.nenGhiCu = () => '';
  // trộn âm, tiếng ồn
  A.tron = () => { const t = S.tron; return JS({ radio: t.radio, on: t.on, anhSang: t.anhSang, asBat: A_().bat, bat: t.bat, loai: t.loai, nhip: t.nhip, ten: tenOn(t.loai, t.nhip), dangPhat: dangChay(), keu: dangNoi() }); };
  A.datAm = (kenh, muc) => {
    muc = Math.max(0, Math.min(100, muc | 0));
    if (kenh === 'on') { S.tron.on = muc; if (NOI.muc == null) capAmNoi(); }
    else if (kenh === 'anhsang') { S.tron.anhSang = muc; auAs.volume = amAS(); }
    else { S.tron.radio = muc; apAmLuong(); }
    luu();
  };
  A.batOn = bat => {
    S.tron.bat = !!bat; luu();
    if (!bat) { if (!THU.chay) tatNoi(); return 'Đã tắt tiếng ồn song song'; }
    if (radioChay() || thuOnMo) phatNoi(S.tron.loai);
    return radioChay() || thuOnMo ? 'Tiếng ồn song song: ' + tenOn(S.tron.loai, S.tron.nhip) : 'Đã bật — tiếng ồn sẽ kêu cùng radio khi bạn nghe';
  };
  A.chonOn = (l, nhip) => {
    S.tron.loai = l >= 0 && l < TEN_ON.length ? +l : 2;
    if (+nhip > 0) S.tron.nhip = chuanNhip(nhip);
    S.tron.bat = true; luu();
    if (radioChay() || thuOnMo) phatNoi(S.tron.loai);
  };
  A.thuOn = co => {
    thuOnMo = !!co && !THU.mo;
    if (thuOnMo) { if (S.tron.bat && !dangNoi()) phatNoi(S.tron.loai); }
    else if (!radioChay() && !THU.chay) tatNoi();
  };
  A.ghiThuOn = () => { };
  A.tenNen = () => JS(TEN_ON);
  // Một Lá Thư + Mảng ký ức
  A.moThu = () => thuMo('Thư');
  A.dongThu = () => thuDong();
  A.chuThu = () => JS(THU.doan || { doan: [] });
  A.thu = () => { const t = S.thu; return JS({ chay: THU.chay, xong: !!t.xong, ms: THU.chay ? Math.round(auThu.currentTime * 1000) : t.ms, tong: THU.tong || (THU.doan && THU.doan.tong) || 0, giong: t.giong, nen: t.nen, loai: t.loai }); };
  A.thuBatTat = () => { if (THU.chay) { thuTamDung(); return ''; } return thuPhat(); };
  A.thuPhat = () => thuPhat();
  A.thuTamDung = () => thuTamDung();
  A.thuTuaToi = ms => { thuNguon(); S.thu.ms = +ms; S.thu.xong = false; try { auThu.currentTime = ms / 1000; } catch (x) { } };
  A.thuTua = ms => { thuNguon(); const t = Math.max(0, (THU.chay ? auThu.currentTime * 1000 : S.thu.ms) + (+ms)); S.thu.ms = t; S.thu.xong = false; try { auThu.currentTime = t / 1000; } catch (x) { } };
  A.thuNen = l => {
    S.thu.loai = +l; luu();
    if (THU.chay) { if (+l >= 0) phatNoi(+l, S.thu.nen); else tatNoi(); }
    else if (+l >= 0) { phatNoi(+l, S.thu.nen); clearTimeout(NOI.thuDen); NOI.thuDen = setTimeout(() => { if (!THU.chay) tatNoi(); }, 5000); }
    else tatNoi();
  };
  A.thuAm = (k, v) => {
    v = Math.max(0, Math.min(100, v | 0));
    if (k === 'giong') { S.thu.giong = v; auThu.volume = v / 100; }
    else { S.thu.nen = v; NOI.muc = v; capAmNoi(); }
    luu();
  };
  A.coVideo = () => true;
  A.luotVideo = () => VD().luot;
  A.demVideo = () => { VD().luot++; luu(); return VD().luot; };
  A.videoNhe = () => false;
  A.moVideoNgan = () => thuMo('Mảng ký ức');
  A.amVideo = () => VD().am;
  A.datAmVideo = v => { VD().am = Math.max(0, Math.min(100, v | 0)); luu(); };
  A.nhatKyVideo = s => log('Mảng ký ức: ' + String(s || '').slice(0, 200));
  // Cạn ráo chữa lành
  A.coCanRao = () => true;
  A.canRaoDs = () => JS(crDs());
  A.canRaoMo = id => { const x = crTheoId(id); return x ? JS(x) : ''; };
  A.canRaoTao = muc => crTao(muc);
  A.canRaoLuu = (id, chu, goTay, dan, phut, mucTieu, xong, ngay) => crLuu(id, chu, goTay | 0, dan | 0, +phut || 0, mucTieu | 0, !!xong, ngay);
  A.canRaoXoa = id => crXoa(id);
  A.canRaoAnhSang = (chu, cd) => crAnhSang(chu, +cd);
  A.canRaoKhoang = (tu, den) => crKhoang(+tu, +den);
  A.canRaoIn = (html, ten) => { crIn(String(html || ''), String(ten || '').trim() || 'Cạn ráo chữa lành'); return ''; };
  // Note thần kỳ
  A.coNote = () => true;
  A.dsNote = () => {
    const ds = NS().ds.slice().sort((a, b) => b.sua - a.sua).map(n => {
      const x = { id: String(n.id), ten: n.ten, dau: noteDau(n), sua: ngayGio(n.sua), as: n.as, soCau: noteSoCau(n) };
      if (n.as >= 0 && coChuDe(n.as)) x.tenAs = tenCD(n.as);
      return x;
    });
    return JS({ mo: NS().mo, ganNhat: String(noteGanNhat()), napDuoc: true, ds, soGhiCu: S.ghiChu.length, chuaChuyen: soGhiChuChuaChuyen() });
  };
  A.note = id => {
    const n = noteTheoId(id);
    if (!n) return '{}';
    const o = { id: String(n.id), ten: n.ten, chu: n.chu, html: n.html, as: n.as, giong: n.giong, toc: n.toc, cao: n.cao, bao: n.bao, sua: ngayGio(n.sua),
      soDong: cacDong(n.chu).length, soCau: n.cau.filter(cauCon).length, soDoan: n.doan.filter(cauCon).length, dang: false, chuDe: dsChuDeJson() };
    if (n.as >= 0 && coChuDe(n.as)) o.tenAs = tenCD(n.as);
    return JS(o);
  };
  A.taoNote = ten => String(noteTao(ten));
  A.luuNote = (id, ten, chu) => noteSua(id, ten, chu, null);
  A.luuNote2 = (id, ten, chu, html) => noteSua(id, ten, chu, html);
  A.chonAnhNote = () => chonAnhNote();
  A.ngheGhiNote = ma => ngheGhiNote(ma);
  A.thoiNgheGhiNote = () => { thoiNgheNote(); doi('note'); };
  A.dangNgheGhiNote = () => NOTE_NGHE.ma;
  A.ghiNoteThanhAs = (noteId, ma, cd) => {
    ghiNoteThanhAs(noteId, ma, +cd).then(r => { bao(r.bao); doi('note'); doi('anhsang'); });
    return JS({ bao: '', id: '' });
  };
  A.xoaTepNote = ma => { if (ma === NOTE_NGHE.ma) thoiNgheNote(); noteXoaTep(ma); };
  A.ghiChoNote = sua => {
    if (!sua) { datChoNote(); return ''; }
    moGhiNote(sua).then(r => { if (r) bao(r); });
    return '';
  };
  A.layGhiNote = () => { const s = GL.vuaNote; GL.vuaNote = ''; return s; };
  A.mocDangNghe = () => mocDangNghe();
  A.ngheMoc = s => ngheMoc(s);
  A.dongBoNote = id => { const n = noteTheoId(id); if (n && n.as >= 0) dongBoNote(n.id); };
  A.moNote = id => { if (noteTheoId(id) && NS().ganNhat !== +id) { NS().ganNhat = +id; luu(); } };
  A.datAsNote = (id, cd, giu) => noteDatAs(id, +cd, !!+giu);
  A.datGiongNote = (id, giong, toc, cao) => noteDatGiong(id, giong, +toc, +cao);
  A.ngheThuNote = (id, chu) => { const n = noteTheoId(id); if (!n) return 'Không thấy note'; noiTts(chu || 'Xin chào, đây là giọng đọc của note này.', { giong: n.giong, toc: n.toc, cao: n.cao }); return 'Đang đọc thử'; };
  A.docLaiNote = id => noteDocLai(id);
  A.lamAnhSangDoan = (id, chu, cd) => noteLamDoan(id, chu, +cd);
  A.xoaNote = (id, xoaCau) => noteXoa(id, !!+xoaCau);
  A.datMoNote = m => { NS().mo = m === 'chu' ? 'chu' : 'gan'; luu(); };
  A.chuyenGhiChuCu = () => noteChuyenGhiChuCu();
  // tìm đài thế giới
  A.timTheLoai = i => { if (i >= 0 && i < NHAN_TG.length) timTG(+i, null); };
  A.timChu = q => { q = String(q || '').trim(); if (q) timTG(-1, q); };
  A.ketQuaTim = () => {
    const o = { dang: TIM.dang, loi: TIM.loi, theLoai: NHAN_TG };
    if (TIM.cuoi) { o.hoi = TIM.cuoi.hoi; o.bo = TIM.cuoi.bo; o.ds = TIM.cuoi.dai.map(k => dongKenh(k, true)); }
    return JS(o);
  };
  A.daoDai = id => {
    const k = kenhTheoId(id);
    if (!k || !laTG(k)) return 'Không thấy đài';
    if (daiCo('k' + k.id)) { daiBoKenh(k.id); if (tgCo(k.id)) tgBo(k.id); return 'Đã bỏ "' + k.ten + '" khỏi màn đầu'; }
    return tgCo(k.id) ? tgBo(k.id) : tgThem(k);
  };
  A.lenDauDai = id => tgLenDau(id);
  // đã tải
  A.daTai = () => {
    const tong = S.tai.reduce((n, m) => n + (m.co || m.daTai || 0), 0);
    const ds = S.tai.map(m => {
      let mo = m.tenShow + (ngayHien(m.ngay) ? ' · ' + ngayHien(m.ngay) : '');
      if (m.tt === XONG) mo += ' · ' + co(m.co || m.daTai);
      else if (m.tt === DANG) mo += ' · đang tải ' + (phanTram(m) >= 0 ? phanTram(m) + '%' : co(m.daTai));
      else if (m.tt === CHO) mo += ' · chờ tải';
      else if (m.tt === DUNG) mo += ' · tạm dừng';
      else if (m.tt === LOI_TAI) mo += ' · lỗi: ' + m.loi;
      return { u: m.u, t: m.t, mo, tt: m.tt, phai: m.tt === XONG ? 'OFFLINE' : m.tt === DANG && phanTram(m) >= 0 ? phanTram(m) + '%' : '',
        huy: m.dai < HUY_DAI.length ? HUY_DAI[m.dai] : 'TẢI', mau: mauDai(m.dai) };
    });
    return JS({ noi: 'Lưu trong bộ nhớ của Gadio trên iPhone · các tệp đã tải chiếm ' + co(tong) + ' · xoá dữ liệu trang web của Safari là mất', yt: [], wifi: true, ds, ghi: [], coGhi: '0 KB' });
  };
  A.phatDaTai = u => { const m = taiTheoUniq(u); if (!m || m.tt !== XONG) return; const c = SHOW_MAP[m.s] || { dai: m.dai, id: m.s, ten: m.tenShow, kenh: '', trang: '', nguon: '' }; moTap(c, ganTap(c, { u: m.u, t: m.t, a: m.a, q: m.q, ngay: m.ngay, giay: m.giay })); };
  A.xoaTai = u => taiXoa(u);
  A.xoaHetTai = () => { S.tai.slice().forEach(m => taiXoa(m.u)); };
  A.dungTai = u => { const ac = DANG_TAI[u]; if (ac) ac.abort(); };
  A.taiTiep = u => { const m = taiTheoUniq(u); if (!m || m.tt === XONG) return; m.tt = CHO; m.loi = ''; chayTai(m); doi('tai'); };
  // sổ ghi chú khi nghe
  let choGhi = null;
  A.ghiChuMoi = () => { const m = ghiChuMoi(); choGhi = m; return JS({ nguon: m.trucTiep || m.uniq ? gcNguon(m) : 'Không nghe gì — ghi chú rời', ngay: gcNgay(m) }); };
  A.luuGhiChu = chu => {
    const m = choGhi || ghiChuMoi();
    m.chu = String(chu || '');
    if (!m.chu.trim()) return 'Chưa gõ gì — không lưu';
    m.chu = m.chu.trim();
    S.ghiChu.unshift(m); choGhi = null; luu();
    log('Ghi chú mới');
    return 'Đã lưu ghi chú';
  };
  A.ghiChu = () => JS(S.ghiChu.map(gcJson));
  A.manDau = () => '';
  A.ghiChuNgauNhien = () => S.ghiChu.length ? JS(gcJson(S.ghiChu[ngauNguyen(S.ghiChu.length)])) : '{}';
  A.suaGhiChu = (id, chu) => { const m = S.ghiChu.find(x => String(x.id) === String(id)); if (!m) return 'Không thấy ghi chú'; if (!String(chu || '').trim()) return 'Ghi chú trống — muốn bỏ thì bấm Xoá'; m.chu = String(chu).trim(); m.luc = now(); luu(); return 'Đã sửa ghi chú'; };
  A.xoaGhiChu = id => { const n = S.ghiChu.length; S.ghiChu = S.ghiChu.filter(x => String(x.id) !== String(id)); luu(); return n === S.ghiChu.length ? 'Không thấy ghi chú' : 'Đã xoá ghi chú'; };
  A.ngheGhiChu = id => { const m = S.ghiChu.find(x => String(x.id) === String(id)); return m ? ngheMuc(m) : 'Không thấy ghi chú'; };
  A.guiGhiChu = () => chiaSe('Ghi chú khi nghe — Gadio', 'GHI CHÚ KHI NGHE — Gadio (' + S.ghiChu.length + ' ghi chú)\n\n' + S.ghiChu.map(m => gcNgay(m) + ' · ' + gcNguon(m) + '\n' + m.chu).join('\n\n'));
  A.soGhiChu = () => S.ghiChu.length;
  // ánh sáng
  A.anhSang = () => {
    const a = A_();
    const o = { bat: a.bat, tam: a.tam, tri: a.tri, phut: a.phut, giay: a.giay, khoangGiay: Math.floor(khoangMs() / 1000), khoang: chuKhoang(), xao: a.xao, ha: a.ha,
      chuong: a.chuong, mucHa: a.mucHa, tieng: chuanTieng(a.tieng), cao: a.cao, uuTien: a.uuTien, uuTienToiDa: UU_TIEN_TOI_DA, dsTieng: TIENG,
      coRieng: !!S.chuongRieng, soTam: soCau(TAM), soTri: soCau(TRI), chuDe: dsChuDeJson(), soDung: soCauDung(), conLai: conLaiMs(), conPhien: conTrongPhien(),
      congBang: true, gocXoa: soGocDaXoa(), dangPhat: dangChay(), viec: VIEC, dongBo: { bat: false } };
    if (S.chuongRieng) o.riengMs = S.chuongRieng.ms;
    if (AS.doc) { o.docId = AS.doc.id; o.docChu = AS.doc.chu; o.docThu = AS.thu; o.docLai = AS.lai; }
    if (AS.vua && theoIdCau(AS.vua.id)) o.vuaChu = AS.vua.chu;
    return JS(o);
  };
  A.dsCau = l => {
    l = +l;
    return JS(cua(coChuDe(l) ? l : TAM).map(c => {
      const x = { id: c.id, chu: c.chu, ms: c.ms, giong: c.giong, goc: !!c.goc, luot: luotCau(c.id) };
      if (ghiAm(c)) x.ghi = true;
      if (tatCau(c.id)) x.tat = true;
      return x;
    }));
  };
  A.datAnhSang = (khoa, gt) => {
    const a = A_(), b = gt != 0;
    let kq;
    switch (khoa) {
      case 'bat': a.bat = b; dem = 0; if (!b) dungCau(); kq = b ? 'Ánh sáng: BẬT — cứ ' + chuKhoang() + ' nghe radio là một câu' : 'Ánh sáng: TẮT'; break;
      case 'tam': a.tam = b; kq = TEN_AS[TAM] + (b ? ': có' : ': bỏ'); break;
      case 'tri': a.tri = b; kq = TEN_AS[TRI] + (b ? ': có' : ': bỏ'); break;
      case 'phut': a.phut = chuanPhut(gt | 0); a.giay = 0; dem = 0; kq = 'Cứ ' + chuKhoang() + ' nghe radio là một câu'; break;
      case 'giay': datKhoang(gt | 0); dem = 0; kq = 'Cứ ' + chuKhoang() + ' nghe radio là một câu'; break;
      case 'xao': a.xao = b; kq = b ? 'Xáo trộn ngẫu nhiên: BẬT' : dsChuDe().length > 3 || soCau(CAO) > 0 ? 'Xáo trộn: TẮT — đọc theo thứ tự, các chủ đề xen kẽ' : 'Xáo trộn: TẮT — đọc theo thứ tự'; break;
      case 'ha': a.ha = b; kq = b ? 'Lúc đọc câu: radio nhỏ xuống' : 'Lúc đọc câu: tiếng câu bằng tiếng radio'; break;
      case 'muc': a.mucHa = Math.max(0, Math.min(100, gt | 0)); apAmLuong(); capAmNoi(); kq = 'Radio lúc đọc câu: ' + (a.mucHa <= 0 ? 'câm' : a.mucHa + '%'); break;
      case 'uuTien': a.uuTien = Math.max(0, Math.min(UU_TIEN_TOI_DA, gt | 0)); kq = a.uuTien === 0 ? TEN_CAO + ': đọc ngang các câu khác' : TEN_CAO + ': chiếm ' + a.uuTien + '% lượt đọc'; break;
      case 'chuong': a.chuong = b; kq = b ? 'Chuông định tâm: BẬT — chuông reo, 2 giây sau mới vào câu' : 'Chuông định tâm: TẮT — câu vào thẳng'; break;
      default: return '';
    }
    luu();
    return kq;
  };
  A.chonTieng = ma => { A_().tieng = chuanTieng(ma); A_().chuong = true; luu(); ngheTieng().then(r => { if (r) bao(r); }); return 'Tiếng báo trước câu: ' + tenTieng(A_().tieng); };
  A.ngheCau = id => {
    const c = !id ? bocCau() : theoIdCau(id);
    if (!c) return 'Chưa có câu nào — bấm "Thêm câu"';
    if (THU.mo) return 'Đang mở thư — đóng thư rồi nghe';
    docAS(c, true, false);
    return '';
  };
  A.dungCau = () => dungCau();
  A.ngheLaiCau = () => ngheLaiCau();
  A.xoaCau = id => { if (AS.doc && AS.doc.id === id) dungCau(); return xoaCauAS(id) == null ? 'Không thấy câu' : 'Đã xoá câu'; };
  A.doiLoaiCau = id => { if (!doiLoaiCau(id)) return 'Không thấy câu'; const c = theoIdCau(id); return 'Đã chuyển sang ' + (c ? tenCD(c.loai) : 'loại kia'); };
  A.datTatCau = (id, tat) => datTatCau(id, !!+tat) ? (+tat ? 'Đã tắt câu này' : 'Đã bật lại câu này') : 'Không thấy câu';
  A.dongBo = () => JS({ bat: false });
  A.datDongBo = () => '';
  A.dongBoNgay = () => 'Bản iPhone chưa đồng bộ được với máy khác';
  A.chuyenCau = (id, l) => { l = +l; if (!coChuDe(l)) return 'Chủ đề này không còn'; return doiLoaiCau(id, l) ? 'Đã chuyển sang ' + tenCD(l) : 'Không thấy câu'; };
  A.batChuDe = (id, gt) => datBatChuDe(+id, gt != 0) ? tenCD(+id) + (gt != 0 ? ': có' : ': bỏ') : 'Chủ đề này không còn';
  A.themChuDe = ten => { const id = themChuDe(ten); return JS({ id, bao: id >= 2 ? 'Đã tạo chủ đề ' + tenCD(id) : loiChuDe(id) }); };
  A.doiTenChuDe = (id, ten) => { id = +id; if (coSan(id)) return tenCD(id) + ' là mục có sẵn, giữ tên'; const r = doiTenChuDe(id, ten); return r ? loiChuDe(r) : 'Đã đổi tên: ' + tenCD(id); };
  A.xoaChuDe = (id, xoa) => {
    id = +id;
    if (id < 2 || coSan(id) || !coChuDe(id)) return 'Không xoá được chủ đề có sẵn';
    const ten = tenCD(id);
    if (AS.doc && AS.doc.loai === id) dungCau();
    const n = xoaChuDe(id, !!+xoa);
    if (n < 0) return 'Không thấy chủ đề';
    return n === 0 ? 'Đã xoá chủ đề ' + ten : 'Đã xoá chủ đề ' + ten + (+xoa ? ' và ' + n + ' câu trong đó' : ' · ' + n + ' câu chuyển về ' + TEN_AS[TAM]);
  };
  A.layLaiCauGoc = () => 'Đã lấy lại ' + layLaiGoc() + ' câu có sẵn đã xoá';
  A.chonGoiCau = () => {
    chonTep('.zip,application/zip,application/x-zip-compressed,application/octet-stream').then(async f => {
      if (!f) return;
      bao('Đang nạp gói…');
      let r;
      try { r = await napGoi(f); } catch (e) { r = 'Không nạp được gói: ' + (e && e.message || e); log('Ánh sáng: nạp gói hỏng — ' + (e && e.message)); }
      try { RB.toi && RB.toi('anhsang'); } catch (x) { }
      doi('anhsang'); bao(r);
    });
  };
  A.soCauGoi = () => soCauGoi();
  A.napGoiTep = () => '';
  // ghi âm lời nhắc
  A.ghiLoi = () => JS({ tt: GL.tt, ms: GL.msGhi, muc: GL.muc, dai: daiGhi(), nghe: GL.dangNghe, bao: GL.bao, quyen: GL.quyen !== false, tuChoi: GL.tuChoi,
    toiDa: toiDaGhi(), cho: GL.choChuong, note: GL.choNote, docTep: GL.docTep, chon: chonMs() });
  A.batGhiLoi = () => { batGhi(); return GL.tt === GR_GHI ? 'Đang mở micro…' : GL.tt === GR_LUU ? 'Đang lưu bản vừa ghi — chờ chút' : 'Đang mở micro…'; };
  A.dungGhiLoi = () => dungGhiLoi();
  A.ngheLaiGhi = () => ngheLaiGhi();
  A.thoiNgheGhi = () => thoiNgheGhi();
  A.luuGhiLoi = (l, chu) => luuGhiLoi(+l, chu);
  A.boGhiLoi = () => boGhi();
  A.ghiSong = cot => songGhi(+cot);
  A.ghiCat = (a, b) => datCat(+a, +b);
  A.ghiCho = chuong => datCho(!!chuong);
  A.ghiChonTep = () => ghiChonTep();
  A.moChuongRieng = () => { moChuong().then(r => { if (r) bao(r); }); return ''; };
  A.xoaChuongRieng = () => { quenUrl('chuong-rieng'); tepXoa('chuong-rieng'); delete S.chuongRieng; if (A_().tieng === MA_RIENG) A_().tieng = 'chuong'; luu(); return 'Đã xoá chuông riêng — trở lại Chuông tỉnh thức'; };
  A.roiGhiLoi = () => roiGhi();
  A.thuChonTep = () => '';
  A.thuGhiTep = () => '';
  // ghi âm đài trực tiếp: trình duyệt không thu được luồng của đài
  const KHONG_GHI = 'Trên iPhone chưa ghi âm được đài trực tiếp — trình duyệt không cho thu luồng của đài';
  A.batGhi = () => KHONG_GHI;
  A.dungGhi = () => '';
  A.phatGhi = () => 'Không thấy bản ghi';
  A.xoaGhi = () => 'Không thấy bản ghi';
  A.catGhiRadio = () => { setTimeout(() => { try { RB.catGhiXong(KHONG_GHI); } catch (x) { } }, 10); };
  A.ngheGhiTu = () => 'Không thấy bản ghi';
  A.ngheGhiDung = () => { };
  A.veKenhTrucTiep = id => { const k = kenhTheoId(id); if (k) moKenh(k); };
  // giọng đọc
  A.giong = tatCa => {
    napGiong();
    const viet = GIONGS.filter(v => /^vi/i.test(v.lang));
    const ds = (tatCa ? GIONGS : viet).map(v => ({ ten: v.name, ngonNgu: v.lang, viet: /^vi/i.test(v.lang), chon: S.giong.ten === v.name }));
    return JS({ tt: window.speechSynthesis ? 2 : 3, loi: window.speechSynthesis ? '' : 'Trình duyệt này không có máy đọc chữ', may: 'ios', giong: S.giong.ten, toc: S.giong.toc, cao: S.giong.cao,
      macDinh: 'ios', tenMacDinh: 'Giọng đọc của iPhone', mays: window.speechSynthesis ? [{ goi: 'ios', ten: 'Giọng đọc của iPhone', macDinh: true }] : [],
      mayThat: 'ios', tenMayThat: 'Giọng đọc của iPhone', soViet: viet.length, giongs: ds, coChon: !!S.giong.ten, soKhac: GIONGS.length - viet.length, viec: VIEC,
      nguon: [{ i: 0, ten: 'Tải giọng tiếng Việt cho iPhone', mo: 'Cài đặt › Trợ năng › Nội dung được đọc › Giọng nói › Tiếng Việt › tải giọng Linh (bản Nâng cao nghe tự nhiên hơn).', cach: 'Tải xong quay lại đây, giọng mới tự hiện.', daCai: viet.length > 0, goi: 'ios' }] });
  };
  A.nhaGiong = () => { };
  A.chonMay = () => 'Đang dùng giọng đọc của iPhone';
  A.chonGiong = ten => { S.giong.ten = ten || ''; luu(); };
  A.datGiong = (k, pt) => { pt = Math.max(50, Math.min(200, pt | 0)); if (k === 'cao') S.giong.cao = pt; else S.giong.toc = pt; luu(); };
  A.ngheThuGiong = (ten, chu) => { noiTts(chu || 'Xin chào, đây là giọng đọc câu ánh sáng của bạn.', { giong: ten || S.giong.ten }); return 'Đang đọc thử'; };
  A.thoiGiong = () => { if (window.speechSynthesis && !AS.doc) speechSynthesis.cancel(); };
  A.soatCau = chu => { const s = soatAS(chu); return JS({ moi: s.moi.length, trung: s.trung, daiQua: s.daiQua, cau: s.moi.slice(0, 50) }); };
  A.luuCau = (l, chu) => luuTts(coChuDe(+l) ? +l : TAM, chu);
  A.huyLuuCau = () => { VIEC.dang = false; };
  A.moCaiDatGiong = () => bao('Mở Cài đặt › Trợ năng › Nội dung được đọc › Giọng nói');
  A.taiDuLieuGiong = () => bao('Cài đặt › Trợ năng › Nội dung được đọc › Giọng nói › Tiếng Việt');
  A.moApp = () => bao('Mở Cài đặt của iPhone để tải giọng');
  A.moNguonGiong = () => bao('Cài đặt › Trợ năng › Nội dung được đọc › Giọng nói › Tiếng Việt › Linh');
  A.moQuyenApp = () => bao('Vào Cài đặt của iPhone › Safari › Micro để cho phép');
  // bổ sung, nhật ký
  A.luuBoSung = (man, chu) => { if (!String(chu || '').trim()) return 'Chưa gõ gì'; S.boSung.push({ man, chu: String(chu).trim(), luc: now() }); luu(); return 'Đã lưu vào sổ Bổ sung tính năng'; };
  A.soBoSung = () => S.boSung.length;
  A.guiBoSung = () => chiaSe('Bổ sung tính năng — Gadio', S.boSung.map(x => '• [' + x.man + '] ' + x.chu + ' (' + ngayDu(x.luc) + ')').join('\n'));
  A.nhatKy = () => 'Gadio ' + PHIEN_BAN + '\nMạng: ' + (navigator.onLine ? 'có' : 'KHÔNG') + '\nTrình phát: ' + trangThaiNgan() + '\n' + navigator.userAgent + '\n\n' + NHAT.join('\n');
  A.guiNhatKy = () => chiaSe('Nhật ký Gadio', A.nhatKy());

  window.App = A;

  // vùng tai thỏ / thanh home của iPhone
  function capVien() {
    const d = document.createElement('div');
    d.style.cssText = 'position:fixed;top:0;left:0;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom);visibility:hidden;pointer-events:none';
    document.body.appendChild(d);
    const cs = getComputedStyle(d);
    const t = parseFloat(cs.paddingTop) || 0, b = parseFloat(cs.paddingBottom) || 0;
    d.remove();
    try { RB.vien(t, b); } catch (x) { }
  }
  window.addEventListener('load', capVien);
  window.addEventListener('orientationchange', () => setTimeout(capVien, 300));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { try { RB.hienLai(); } catch (x) { } } });
  log('Gadio ' + PHIEN_BAN + ' mở');
  window.GADIO_NOI_BO = { S, P, EP, AS, NOI, GL, log };
})();
