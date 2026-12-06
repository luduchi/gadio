'use strict';
/* Gadio cho iPhone — lớp App viết lại bằng JavaScript thay cho phần code Android.
   Giao diện (app.js) gọi window.App.xxx() đồng bộ và nhận chuỗi JSON / chuỗi thông báo.
   Việc mạng chạy bất đồng bộ, xong thì gọi RB.doi('...') để giao diện vẽ lại. */
(function () {
  const PHIEN_BAN = 'iPhone 1.0';
  const DS = window.GADIO_DS || { show: [], cau: [] };
  const JS = o => JSON.stringify(o);
  const now = () => Date.now();
  const doi = loai => { try { window.RB && RB.doi && RB.doi(loai); } catch (x) { log('doi ' + x); } };
  const bao = s => { try { window.RB && RB.bao && RB.bao(s); } catch (x) { } };
  const NHAT = [];
  function log(s) { NHAT.push(new Date().toLocaleTimeString('vi-VN') + ' ' + s); if (NHAT.length > 300) NHAT.shift(); }
  window.addEventListener('error', ev => log('Lỗi: ' + ev.message));
  const hai = n => (n < 10 ? '0' : '') + n;
  const ngayKhoa = d => d.getFullYear() + '-' + hai(d.getMonth() + 1) + '-' + hai(d.getDate());
  const THU_TEN = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  const ngayChu = d => THU_TEN[d.getDay()] + ', ' + d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear();
  const gioChu = d => hai(d.getHours()) + ':' + hai(d.getMinutes());
  function gio(ms) {
    let s = Math.max(0, Math.floor(ms / 1000));
    const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, g = s % 60;
    return (h ? h + ':' + hai(m) : m) + ':' + hai(g);
  }
  function tgian(ms) {
    const p = Math.floor(ms / 60000);
    if (p < 1) return 'dưới một phút';
    if (p < 60) return p + ' phút';
    const g = Math.floor(p / 60), le = p % 60;
    return le ? g + ' giờ ' + le + ' phút' : g + ' giờ';
  }
  const boDau = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'd').toLowerCase();
  const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  /* ---------- Lưu trữ ---------- */
  const KHO = 'gadio1';
  let S = {};
  try { S = JSON.parse(localStorage.getItem(KHO) || '{}') || {}; } catch (x) { S = {}; }
  const md = (k, v) => { if (S[k] === undefined) S[k] = v; return S[k]; };
  md('yt', []); md('theGioi', []); md('ghiChu', []); md('boSung', []); md('vt', {}); md('daNghe', {});
  md('tron', { bat: false, loai: 2, radio: 80, on: 40, anhSang: null, nhip: 10 });
  md('as', { bat: false, tam: true, tri: false, xao: true, chuong: true, ha: true, mucHa: 50, giay: 300, tieng: 'chuong', tat: {}, xoaGoc: [], cauTu: [], chuDe: [], viTri: 0, uuTien: 0 });
  md('thu', { ms: 0, loai: 13, giong: 90, nen: 35, xong: false });
  md('tk', { ngay: {}, gio: Array(24).fill(0), ten: {}, tt: 0, nl: 0, soBuoi: 0, soTap: 0, daiNhat: null, batDau: '' });
  md('giong', { ten: '', toc: 90, cao: 100 });
  md('tai', []);
  md('canAm', false);
  md('cuoi', null);
  let henLuu = 0;
  function luu() { clearTimeout(henLuu); henLuu = setTimeout(luuNgay, 400); }
  function luuNgay() { try { localStorage.setItem(KHO, JSON.stringify(S)); } catch (x) { log('Không lưu được: ' + x); } }
  window.addEventListener('pagehide', luuNgay);
  document.addEventListener('visibilitychange', () => { if (document.hidden) luuNgay(); });

  /* IndexedDB cho tệp tiếng (bản ghi lời nhắc, tập đã tải) */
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
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });

  /* ---------- Danh sách kênh ---------- */
  const DAI = [
    { d: 0, ten: 'VOH · Đài TP.HCM', huy: 'VOH', mau: '#C2185B', mo: '5 kênh trực tiếp · nghe lại các show' },
    { d: 1, ten: 'VOV · Đài Tiếng nói Việt Nam', huy: 'VOV', mau: '#B23A2E', mo: 'VOV1–5, VOV24/7, Giao thông · podcast, sách nói' },
    { d: 2, ten: 'Cổ điển & thư giãn', huy: 'NHẠC', mau: '#4F6FA8', mo: 'Giao hưởng, opera, baroque · podcast âm nhạc' }
  ];
  const VOHJ = 'https://1011337676.vnns.net/-eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.';
  const KENH = [
    { k: 'voh999', d: 0, ten: 'VOH FM 99.9 MHz', ngan: 'FM 99.9', mo: 'Thông tin, giải trí, ca nhạc', f: 99.9, u: [VOHJ + 'eyJ1cmkiOiIvaHR2Yy9WT0gtRk05OS45LmFkbS50bXMvIiwiZXhwIjoxOTI0OTI1MjI4fQ.zVLoKcCW3tFLySpEQHcYh11PHIxk2ZE1pj5P-GFIm1I-/htvc/VOH-FM99.9.adm.tms/playlist.m3u8'] },
    { k: 'voh956', d: 0, ten: 'VOH FM 95.6 MHz', ngan: 'FM 95.6', mo: 'Giao thông, đời sống', f: 95.6, u: [VOHJ + 'eyJ1cmkiOiIvaHR2Yy9WT0gtRk05NS42LmFkbS50bXMvIiwiZXhwIjoxOTI0OTI1MjI4fQ.isr2nlUkXOPGSxT-KT8FcZQFCcXn58RZrCyqoB3zDGg-/htvc/VOH-FM95.6.adm.tms/playlist.m3u8'] },
    { k: 'voh877', d: 0, ten: 'VOH FM 87.7 MHz', ngan: 'FM 87.7', mo: 'Sức khoẻ, người cao tuổi', f: 87.7, u: [VOHJ + 'eyJ1cmkiOiIvaHR2Yy9WT0gtRk04Ny43LmFkbS50bXMvIiwiZXhwIjoxOTI0OTI1MjI4fQ.uqGbd46T32wvTu5qrL2cOng9Vsf7ZHbSTE10PHpP2bE-/htvc/VOH-FM87.7.adm.tms/playlist.m3u8'] },
    { k: 'voh925', d: 0, ten: 'VOH-M FM 92.5 MHz', ngan: 'FM 92.5', mo: 'Âm nhạc', f: 92.5, u: [VOHJ + 'eyJ1cmkiOiIvaHR2Yy9WT0gtRk05Mi41LmFkbS50bXMvIiwiZXhwIjoxOTI0OTI1MjI4fQ.u5XcdU9KljAz3HgehDbCBbNEvSzWNAQTEKkU-DwH2K8-/htvc/VOH-FM92.5.adm.tms/playlist.m3u8'] },
    { k: 'voh610', d: 0, ten: 'VOH AM 610 KHz', ngan: 'AM 610', mo: 'Cải lương, văn nghệ, tin tức', am: 610, u: [VOHJ + 'eyJ1cmkiOiIvaHR2Yy9WT0gtQU02MTAuYWRtLnRtcy8iLCJleHAiOjE5MjQ5MjUyMjh9.dAa1es3LlAVnvQ-oLGNBqfEI0yz7fPrjEML_rJAklMQ-/htvc/VOH-AM610.adm.tms/playlist.m3u8'] },
    { k: 'vov1', d: 1, ten: 'VOV1 · Thời sự', ngan: 'VOV1', mo: 'Thời sự, chính trị, tổng hợp', u: ['https://stream.vovlive.vn/vovlive/vov1vov5Vietnamese.sdp_aac/playlist.m3u8', 'https://audio-lss.vov.vn/live/vov1.m3u8'] },
    { k: 'vov2', d: 1, ten: 'VOV2 · Văn hoá – Xã hội', ngan: 'VOV2', mo: 'Văn hoá, đời sống, khoa giáo', u: ['https://stream.vovlive.vn/vovlive/vov2.sdp_aac/playlist.m3u8', 'https://audio-lss.vov.vn/live/vov2.m3u8'] },
    { k: 'vov3', d: 1, ten: 'VOV3 · Âm nhạc', ngan: 'VOV3', mo: 'Âm nhạc, thông tin, giải trí', u: ['https://stream.vovlive.vn/vovlive/vov3.sdp_aac/playlist.m3u8', 'https://audio-lss.vov.vn/live/vov3.m3u8'] },
    { k: 'vov5', d: 1, ten: 'VOV5 · Đối ngoại', ngan: 'VOV5', mo: 'Người Việt muôn phương', u: ['https://audio-lss.vov.vn/live/vov5.m3u8'] },
    { k: 'vov247', d: 1, ten: 'VOV24/7', ngan: 'VOV24/7', mo: 'Tiếng Anh, thông tin quốc tế', u: ['https://stream.vovlive.vn/vovlive/vov247vov5English.sdp_aac/playlist.m3u8', 'https://audio-lss.vov.vn/live/vov24_7.m3u8'] },
    { k: 'vovgthcm', d: 1, ten: 'VOV Giao thông TP.HCM', ngan: 'VOV GT HCM', mo: 'FM 91 MHz · giao thông, âm nhạc', f: 91, u: ['https://play.vovgiaothong.vn/live/gthcm/playlist.m3u8', 'https://stream.vovlive.vn/vovlive/vovGTHCM.sdp_aac/playlist.m3u8'] },
    { k: 'vovgthn', d: 1, ten: 'VOV Giao thông Hà Nội', ngan: 'VOV GT HN', mo: 'FM 91 MHz · giao thông, âm nhạc', f: 91, u: ['https://play.vovgiaothong.vn/live/gthn/playlist.m3u8', 'https://audio-lss.vov.vn/live/giao_thong_ha_noi.m3u8'] },
    { k: 'vovmekong', d: 1, ten: 'VOV Mekong FM', ngan: 'VOV Mekong', mo: 'FM 90 MHz · miền Tây', f: 90, u: ['https://play.vovgiaothong.vn/live/mekong/playlist.m3u8'] },
    { k: 'wqxr', d: 2, ten: 'WQXR 105.9 New York', ngan: 'WQXR', mo: 'Nhạc cổ điển, New York', f: 105.9, u: ['https://stream.wqxr.org/wqxr'] },
    { k: 'operavore', d: 2, ten: 'WQXR Operavore', ngan: 'Operavore', mo: 'Opera suốt ngày đêm', u: ['https://stream.wqxr.org/operavore'] },
    { k: 'swissclassic', d: 2, ten: 'Radio Swiss Classic', ngan: 'Swiss Classic', mo: 'Cổ điển êm, ít lời', u: ['https://stream.srg-ssr.ch/srgssr/rsc_de/mp3/128'] },
    { k: 'walm', d: 2, ten: 'WALM Classic', ngan: 'WALM', mo: 'Cổ điển và nhạc xưa', u: ['https://icecast.walmradio.com:8443/classic'] },
    { k: 'francemusique', d: 2, ten: 'France Musique Concerts', ngan: 'France Musique', mo: 'Hoà nhạc của Radio France', u: ['https://icecast.radiofrance.fr/francemusiqueconcertsradiofrance-midfi.mp3'] },
    { k: 'absolutrelax', d: 2, ten: 'Absolut Relax', ngan: 'Absolut Relax', mo: 'Nhạc thư giãn, Đức', u: ['https://absolut-relax.live-sm.absolutradio.de/absolut-relax/stream/aacp?maxvbr=3'] }
  ];
  const MAU_KENH = { 0: '#C2185B', 1: '#B23A2E', 2: '#4F6FA8', w: '#6A5BA8' };
  const HUY_KENH = { 0: 'VOH', 1: 'VOV', 2: 'NHẠC', w: 'THẾ GIỚI' };
  const KENH_MAP = {};
  KENH.forEach(x => { x.huy = x.ngan.length <= 7 ? x.ngan.toUpperCase() : HUY_KENH[x.d]; x.mau = MAU_KENH[x.d]; KENH_MAP[x.k] = x; });
  const WCACHE = {};
  function kenh(k) {
    if (KENH_MAP[k]) return KENH_MAP[k];
    const w = S.theGioi.find(x => x.k === k) || WCACHE[k];
    if (w) return { k, d: 'w', ten: w.ten, ngan: w.ten, mo: w.mo, u: [w.url], huy: 'THẾ GIỚI', mau: MAU_KENH.w, theGioi: true };
    return null;
  }
  DS.show = DS.show.filter(x => !(x.nguon === 'vov' && /^vovplus:/.test(x.id))); // VOV+ chưa lấy được tập
  const SHOW_MAP = {};
  DS.show.forEach(x => { SHOW_MAP[x.s] = x; });
  const dOfShow = x => x.nguon === 'voh' ? 0 : x.nguon === 'vov' ? 1 : 2;
  const showMau = x => MAU_KENH[dOfShow(x)];
  const showHuy = x => x.nguon === 'voh' ? (x.nhom.split(' ')[0] === 'AM' ? 'AM' : 'FM') : x.nguon === 'vov' ? 'VOV' : 'POD';

  /* ---------- Âm thanh: phần tử phát ---------- */
  function lamAudio() {
    const a = document.createElement('audio');
    a.setAttribute('playsinline', '');
    a.setAttribute('webkit-playsinline', '');
    a.preload = 'auto';
    document.body.appendChild(a);
    return a;
  }
  const au = lamAudio();
  const auAs = lamAudio();
  const auThu = lamAudio();
  const IM = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
  let moKhoa = false;
  function moKhoaAm() {
    if (moKhoa) return;
    moKhoa = true;
    [auAs, auThu].forEach(a => { if (!a.src) { a.src = IM; a.play().then(() => a.pause()).catch(() => { }); } });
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

  /* ---------- Trình phát chính ---------- */
  const P = { cur: null, tt: 0, loi: '', batDau: 0, urlIdx: 0, ganDay: null, cho: false };
  // tt: 0 chưa, 1 đang nạp, 2 đang phát, 3 tạm dừng, 4 hết, 5 lỗi
  function apAmLuong() {
    const t = S.tron;
    let v = (t.radio == null ? 80 : t.radio) / 100;
    if (AS.doc && S.as.ha) v *= (S.as.mucHa == null ? 50 : S.as.mucHa) / 100;
    if (henG.mo != null) v *= henG.mo;
    au.volume = Math.max(0, Math.min(1, v));
    // iPhone bỏ qua volume của <audio>: dùng tắt tiếng khi cần hạ hẳn
    au.muted = isIOS && ((AS.doc && S.as.ha && (S.as.mucHa || 0) < 35) || (henG.mo != null && henG.mo < 0.3));
  }
  function datNguon(url) {
    au.src = url;
    au.load();
  }
  function choiAu() {
    apAmLuong();
    const p = au.play();
    if (p && p.catch) p.catch(e => { log('play: ' + e.name + ' ' + e.message); if (e.name === 'NotAllowedError') { P.tt = 3; doi('phat'); } });
  }
  function phatKenh(k) {
    const kn = kenh(k);
    if (!kn) return;
    dongBuoi();
    dungThuNeuCan();
    P.cur = { loai: 'kenh', k, ten: kn.ten, kn };
    P.urlIdx = 0; P.tt = 1; P.loi = ''; P.batDau = now();
    datNguon(kn.u[0]);
    choiAu();
    S.cuoi = { loai: 'kenh', k };
    if (kn.theGioi && !KENH_MAP[k]) WCACHE[k] = WCACHE[k] || { ten: kn.ten, url: kn.u[0], mo: kn.mo };
    capPhien();
    luu(); doi('phat');
    batNoiNeuCan();
  }
  function timTap(s, u) {
    const c = EP[s];
    return c && (c.ds || []).find(x => x.u === u);
  }
  async function phatTap(s, u, tuMs) {
    const sh = SHOW_MAP[s];
    const ep = timTap(s, u) || (S.cuoi && S.cuoi.ep && S.cuoi.ep.u === u ? S.cuoi.ep : null);
    if (!sh || !ep) { bao('Không tìm thấy tập này'); return; }
    dongBuoi();
    dungThuNeuCan();
    P.cur = { loai: 'tap', s, u, ten: ep.t, sh, ep };
    P.tt = 1; P.loi = ''; P.batDau = now();
    S.cuoi = { loai: 'tap', s, u, ep: { u: ep.u, t: ep.t, mo: ep.mo, a: ep.a, q: ep.q } };
    capPhien();
    doi('phat');
    let url = '';
    const tai = S.tai.find(x => x.u === u && x.tt === 2);
    if (tai) {
      try { const b = await tepDoc('tai:' + u); if (b) url = URL.createObjectURL(b); } catch (x) { }
    }
    if (!url) url = ep.a || await layAudioVoh(ep);
    if (P.cur !== null && P.cur.u !== u) return;
    if (!url) { P.tt = 5; P.loi = 'Tập này chưa có tệp tiếng — thử lại sau'; doi('phat'); return; }
    ep.a = ep.a || url;
    datNguon(url);
    const vt = tuMs != null ? tuMs : (S.vt[u] || 0);
    if (vt > 3000) {
      const tua = () => { try { au.currentTime = vt / 1000; } catch (x) { } au.removeEventListener('loadedmetadata', tua); };
      au.addEventListener('loadedmetadata', tua);
    }
    choiAu();
    luu();
    batNoiNeuCan();
  }
  async function layAudioVoh(ep) {
    if (!ep.q) return '';
    try {
      const r = await fetch('https://api5.voh.com.vn/api/Radios/GetRadioDetail?uniqId=' + encodeURIComponent(ep.q));
      const j = await r.json();
      return ((j.data || {}).radioDetail || {}).audioUrl || '';
    } catch (x) { log('VOH audio: ' + x.message); return ''; }
  }
  function batTat() {
    if (!P.cur) {
      const c = S.cuoi;
      if (c && c.loai === 'kenh') phatKenh(c.k);
      else if (c && c.loai === 'tap') { EP[c.s] = EP[c.s] || { ds: [c.ep] }; if (!timTap(c.s, c.u)) EP[c.s].ds.push(c.ep); phatTap(c.s, c.u); }
      return;
    }
    if (P.tt === 2 || P.tt === 1) {
      au.pause();
      P.tt = 3;
      dongBuoi();
      dungNoiNeuCan();
    } else {
      if (P.cur.loai === 'kenh') { // trực tiếp: nạp lại cho đúng giờ đang phát
        P.tt = 1; datNguon(P.cur.kn.u[P.urlIdx] || P.cur.kn.u[0]);
      } else if (P.tt === 4) { try { au.currentTime = 0; } catch (x) { } }
      P.batDau = now();
      choiAu();
      if (P.tt !== 1) P.tt = 1;
      capPhien();
      batNoiNeuCan();
    }
    doi('phat');
  }
  function dungHan() {
    if (P.cur && P.cur.loai === 'tap') S.vt[P.cur.u] = Math.round(au.currentTime * 1000);
    au.pause();
    au.removeAttribute('src');
    au.load();
    dongBuoi();
    P.cur = null; P.tt = 0;
    tatNoi();
    huyHen();
    luu();
    doi('phat');
  }
  au.addEventListener('playing', () => { P.tt = 2; P.cho = false; doi('phat'); });
  au.addEventListener('waiting', () => { if (P.tt === 2) { P.cho = true; doi('phat'); } });
  au.addEventListener('pause', () => { if (P.tt === 2 && !au.ended && !AS.tamDungRadio) { P.tt = 3; dongBuoi(); doi('phat'); } });
  au.addEventListener('ended', () => {
    if (!P.cur) return;
    P.tt = 4;
    if (P.cur.loai === 'tap') {
      S.vt[P.cur.u] = 0; S.daNghe[P.cur.u] = 1; S.tk.soTap++;
      luu();
    }
    dongBuoi();
    dungNoiNeuCan();
    doi('phat');
  });
  au.addEventListener('error', () => {
    if (!P.cur || !au.getAttribute('src')) return;
    const e = au.error;
    log('Lỗi phát (' + (e ? e.code : '?') + '): ' + au.currentSrc);
    if (P.cur.loai === 'kenh' && P.urlIdx + 1 < P.cur.kn.u.length) {
      P.urlIdx++;
      datNguon(P.cur.kn.u[P.urlIdx]);
      choiAu();
      return;
    }
    P.tt = 5;
    P.loi = P.cur.loai === 'kenh' ? 'Đài đang không phát được — thử lại sau, hoặc chọn đài khác' : 'Tập này không phát được';
    dongBuoi();
    doi('phat');
  });
  au.addEventListener('timeupdate', () => {
    if (P.cur && P.cur.loai === 'tap' && au.currentTime > 2) {
      const ms = Math.round(au.currentTime * 1000);
      if (Math.abs((S.vt[P.cur.u] || 0) - ms) > 5000) { S.vt[P.cur.u] = ms; luu(); }
    }
  });

  if ('mediaSession' in navigator) {
    const ms = navigator.mediaSession;
    try {
      ms.setActionHandler('play', () => { if (P.tt !== 2) batTat(); });
      ms.setActionHandler('pause', () => { if (P.tt === 2 || P.tt === 1) batTat(); });
      ms.setActionHandler('seekbackward', () => tua(-30000));
      ms.setActionHandler('seekforward', () => tua(30000));
      ms.setActionHandler('stop', () => dungHan());
    } catch (x) { }
  }
  function capPhien() {
    if (!('mediaSession' in navigator) || !P.cur) return;
    try {
      const c = P.cur;
      navigator.mediaSession.metadata = new MediaMetadata({
        title: c.ten,
        artist: c.loai === 'kenh' ? 'Trực tiếp · Gadio' : c.sh.ten,
        album: 'Gadio',
        artwork: [{ src: 'icon-512.png', sizes: '512x512', type: 'image/png' }]
      });
    } catch (x) { }
  }
  function tua(ms) {
    if (!P.cur || P.cur.loai !== 'tap') return;
    try { au.currentTime = Math.max(0, au.currentTime + ms / 1000); } catch (x) { }
    doi('phat');
  }
  function tuaToi(ms) {
    if (!P.cur || P.cur.loai !== 'tap') return;
    try { au.currentTime = Math.max(0, ms / 1000); } catch (x) { }
  }

  /* ---------- Hẹn giờ ngủ ---------- */
  const henG = { het: 0, mo: null };
  function datHen(phut) { henG.het = now() + phut * 60000; henG.mo = null; apAmLuong(); }
  function huyHen() { henG.het = 0; henG.mo = null; apAmLuong(); }
  function chuHen() {
    if (!henG.het) return '';
    if (henG.het - now() <= 10000) return 'Tới giờ ngủ, tiếng đang nhỏ dần';
    return 'Hẹn giờ tắt lúc ' + gioChu(new Date(henG.het)) + ' (còn ' + tgian(henG.het - now() + 59000) + ')';
  }
  function kiemHen() {
    if (!henG.het) return;
    const con = henG.het - now();
    if (con <= 0) {
      if (P.cur && (P.tt === 2 || P.tt === 1)) { batTat(); }
      if (THU.chay) thuTamDung();
      tatNoi();
      huyHen();
      bao('Đã tắt theo hẹn giờ');
      doi('phat');
    } else if (con <= 10000) { henG.mo = con / 10000; apAmLuong(); if (NOI.g) NOI.g.gain.value = henG.mo * mucNoi(); }
  }

  /* ---------- Thống kê nghe ---------- */
  let buoi = null;
  function demGiay() {
    if (!P.cur || P.tt !== 2 || P.cho || au.paused) return;
    const d = new Date(), k = ngayKhoa(d), tk = S.tk;
    if (!tk.batDau) tk.batDau = d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear();
    tk.ngay[k] = (tk.ngay[k] || 0) + 1000;
    tk.gio[d.getHours()] = (tk.gio[d.getHours()] || 0) + 1000;
    const ten = P.cur.loai === 'kenh' ? P.cur.kn.ten : P.cur.sh.ten;
    tk.ten[ten] = (tk.ten[ten] || 0) + 1000;
    if (P.cur.loai === 'kenh') tk.tt += 1000; else tk.nl += 1000;
    if (!buoi) { buoi = { ms: 0, ten }; tk.soBuoi++; }
    buoi.ms += 1000;
    if (!tk.daiNhat || buoi.ms > tk.daiNhat.ms) tk.daiNhat = { ms: buoi.ms, ten, ngay: d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear() };
    if (buoi.ms % 15000 === 0) luu();
  }
  function dongBuoi() { if (buoi) { buoi = null; luu(); } }

  /* ---------- Danh sách tập (show) ---------- */
  const EP = {};
  const thoiLuong = s => s >= 3600 ? Math.floor(s / 3600) + ' giờ ' + (Math.round(s / 60) % 60 ? Math.round(s / 60) % 60 + ' phút' : '') : Math.round(s / 60) + ' phút';
  function ngayTap(iso) {
    const d = new Date(iso);
    if (isNaN(d)) return '';
    return THU_TEN[d.getDay()] + ' ' + d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear();
  }
  function vohSangTap(x) {
    const m = /-([A-Za-z0-9=]+)\.html$/.exec(x.slug || '');
    return { u: 'voh' + (x.idNew || x.id), q: m ? m[1] : '', t: x.title, mo: ngayTap(x.broadcastTime || x.publishedDate) + (x.duration ? ' · ' + thoiLuong(x.duration) : ''), a: x.audioUrl || '', ts: Date.parse(x.broadcastTime || x.publishedDate) || 0 };
  }
  async function taiTap(s, them) {
    const sh = SHOW_MAP[s];
    if (!sh) return;
    const c = EP[s] = EP[s] || { ds: [], trang: 0, tongTrang: 1, tong: 0, dangTai: false, cap: 0 };
    if (c.dangTai) return;
    c.dangTai = true; c.loi = '';
    doi('tap');
    try {
      if (sh.nguon === 'voh') await taiVoh(sh, c, them);
      else if (sh.nguon === 'rss') await taiRss(sh, c);
      else await taiTep(sh, c);
    } catch (x) { log('Tải tập ' + sh.ten + ': ' + x.message); c.loi = 'Chưa lấy được danh sách tập — kiểm tra mạng rồi bấm làm mới'; }
    c.dangTai = false;
    doi('tap');
  }
  async function taiTep(sh, c) {
    const r = await fetch('data/ep/' + sh.s + '.json', { cache: 'no-cache' });
    if (!r.ok) { c.loi = 'Danh sách tập của show này đang được cập nhật, quay lại sau ít phút'; return; }
    const j = await r.json();
    c.ds = j.ds || []; c.cap = j.cap || 0; c.trang = 1; c.tongTrang = 1; c.tong = j.tong || c.ds.length;
    c.nguonTt = 'Cập nhật ' + (c.cap ? ngayTap(new Date(c.cap).toISOString()) + ' ' + gioChu(new Date(c.cap)) : '');
  }
  let vohTrucTiep = null; // null: chưa thử, true: gọi thẳng được, false: phải dùng tệp cập nhật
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
        c.nguonTt = 'Lấy thẳng từ VOH lúc ' + gioChu(new Date());
        return;
      } catch (x) { log('VOH trực tiếp không được (' + x.message + '), dùng bản cập nhật'); vohTrucTiep = false; }
    }
    if (!them) await taiTep(sh, c);
  }
  async function taiRss(sh, c) {
    let xml = '';
    try {
      const r = await fetch(sh.id);
      xml = await r.text();
    } catch (x) { log('RSS trực tiếp không được: ' + x.message); }
    if (!xml) { await taiTep(sh, c); return; }
    const d = new DOMParser().parseFromString(xml, 'text/xml');
    const ds = [];
    d.querySelectorAll('item').forEach(it => {
      const enc = it.querySelector('enclosure');
      if (!enc) return;
      const t = (it.querySelector('title') || {}).textContent || '';
      const pd = (it.querySelector('pubDate') || {}).textContent || '';
      let dur = '';
      const du = it.getElementsByTagName('itunes:duration')[0];
      if (du) { const p = du.textContent.split(':').map(Number); const sgi = p.reduce((a, b) => a * 60 + b, 0); if (sgi) dur = ' · ' + thoiLuong(sgi); }
      ds.push({ u: 'r' + (enc.getAttribute('url') || '').slice(-60), a: enc.getAttribute('url'), t: t.trim(), mo: ngayTap(pd) + dur });
    });
    c.ds = ds.slice(0, 200); c.trang = 1; c.tongTrang = 1; c.tong = ds.length;
    c.nguonTt = 'Lấy thẳng từ podcast lúc ' + gioChu(new Date());
  }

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
  const ngau = (a, b) => a + Math.random() * (b - a);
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
  const radioChay = () => P.cur && (P.tt === 2 || P.tt === 1);

  /* ---------- Ánh sáng ---------- */
  const TIENG = [['chuong', 'Chuông tỉnh thức', 'chuongbat'], ['chuonggio', 'Chuông gió', 'chuonggio'], ['baotin', 'Báo tin', 'baotin'], ['binhminh', 'Bình minh', 'binhminh'],
    ['chim', 'Chim hót', 'chim'], ['chimsom', 'Chim sớm', 'chimsom'], ['dango', 'Đàn gõ', 'dango'], ['danhac', 'Đàn hạc', 'danhac'], ['giot', 'Giọt nước', 'giot'],
    ['giotsuong', 'Giọt sương', 'giotsuong'], ['hopnhac', 'Hộp nhạc', 'hopnhac'], ['kalimba', 'Kalimba', 'kalimba'], ['kalimbasang', 'Kalimba sáng', 'kalimbasang'],
    ['piano', 'Piano', 'piano'], ['sao', 'Lấp lánh', 'sao'], ['song', 'Sóng', 'song'], ['tich', 'Tích', 'tich']];
  const AS = { dem: 0, doc: null, vua: null, phien: new Set(), urlGhi: {}, tamDungRadio: false, hen: 0 };
  const A_ = () => S.as;
  function tatCaCau() {
    const a = A_(), ds = [];
    DS.cau.forEach(x => { if (a.xoaGoc.indexOf(x.id) < 0) ds.push({ id: x.id, chu: x.chu, ms: x.ms, l: a.chuyen && a.chuyen[x.id] != null ? a.chuyen[x.id] : 0, goc: true, giong: 'Giọng đọc có sẵn' }); });
    a.cauTu.forEach(x => ds.push({ id: x.id, chu: x.chu, ms: x.ms || 0, l: x.l, ghi: !!x.ghi, giong: x.ghi ? 'Ghi âm của bạn' : 'Giọng đọc của iPhone' }));
    return ds;
  }
  function chuDe() {
    const a = A_(), ds = tatCaCau();
    const dem = l => ds.filter(x => x.l === l).length, tat = l => ds.filter(x => x.l === l && a.tat[x.id]).length;
    const r = [{ id: 0, ten: 'Ánh sáng Tâm', bat: !!a.tam, so: dem(0), tat: tat(0) }];
    if (dem(1) > 0 || a.tri) r.push({ id: 1, ten: 'Ánh sáng Trí', bat: !!a.tri, so: dem(1), tat: tat(1) });
    a.chuDe.forEach(c => r.push({ id: c.id, ten: c.ten, bat: !!c.bat, so: dem(c.id), tat: tat(c.id), tuThem: ds.filter(x => x.l === c.id && !x.goc).length }));
    return r;
  }
  function cauDung() {
    const a = A_(), bat = new Set(chuDe().filter(c => c.bat).map(c => c.id));
    return tatCaCau().filter(x => bat.has(x.l) && !a.tat[x.id]);
  }
  const khoangGiay = () => Math.max(10, A_().giay || 300);
  function chuKhoang(t) { const m = Math.floor(t / 60), g = t % 60; return m === 0 ? g + ' giây' : g === 0 ? m + ' phút' : m + ' phút ' + g + ' giây'; }
  function chonCau() {
    const ds = cauDung();
    if (!ds.length) return null;
    const a = A_();
    if (a.xao) {
      let con = ds.filter(x => !AS.phien.has(x.id));
      if (!con.length) { AS.phien.clear(); con = ds; }
      const x = con[Math.floor(Math.random() * con.length)];
      AS.phien.add(x.id);
      return x;
    }
    const i = (a.viTri || 0) % ds.length;
    a.viTri = i + 1; luu();
    return ds[i];
  }
  const tenCD = l => (chuDe().find(c => c.id === l) || { ten: 'Ánh sáng' }).ten;
  function cho(ms) { return new Promise(ok => { AS.hen = setTimeout(ok, ms); }); }
  function phatTep(a, url) {
    return new Promise(ok => {
      let xong = false;
      const het = () => { if (xong) return; xong = true; a.removeEventListener('ended', het); a.removeEventListener('error', het); ok(); };
      a.addEventListener('ended', het); a.addEventListener('error', het);
      a.src = url;
      a.volume = Math.max(0, Math.min(1, (S.tron.anhSang == null ? S.tron.radio : S.tron.anhSang) / 100));
      const p = a.play();
      if (p && p.catch) p.catch(e => { log('Ánh sáng không phát được: ' + e.message); het(); });
      AS.dungPhat = () => { a.pause(); het(); };
    });
  }
  function noiChu(chu) {
    return new Promise(ok => {
      if (!window.speechSynthesis) { ok(); return; }
      const u = new SpeechSynthesisUtterance(chu);
      u.lang = 'vi-VN';
      const v = giongTheoTen(S.giong.ten);
      if (v) u.voice = v;
      u.rate = (S.giong.toc || 90) / 100; u.pitch = (S.giong.cao || 100) / 100;
      u.volume = Math.max(0, Math.min(1, (S.tron.anhSang == null ? S.tron.radio : S.tron.anhSang) / 100));
      let xong = false;
      const het = () => { if (!xong) { xong = true; ok(); } };
      u.onend = het; u.onerror = het;
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
      AS.dungPhat = () => { speechSynthesis.cancel(); het(); };
      setTimeout(het, 8000 + chu.length * 150);
    });
  }
  async function docCau(x, kieu) {
    if (!x) return 'Chưa có câu nào để đọc';
    if (AS.doc) dungCau();
    const a = A_(), luot = {};
    AS.luot = luot;
    AS.doc = { id: x.id, chu: x.chu, loai: tenCD(x.l), lai: kieu === 'lai', thu: kieu === 'thu' };
    apAmLuong(); haNoi(true);
    doi('anhsang');
    if (a.chuong) {
      const t = TIENG.find(y => y[0] === (a.tieng || 'chuong')) || TIENG[0];
      await phatTep(auAs, 'assets/tiengbao/' + t[2] + '.wav');
      if (AS.luot !== luot) return '';
      await cho(2000);
      if (AS.luot !== luot) return '';
    }
    if (x.goc) await phatTep(auAs, 'assets/anhsang/' + x.id + '.m4a');
    else if (x.ghi) {
      let url = AS.urlGhi[x.id];
      if (!url) { try { const b = await tepDoc('cau:' + x.id); if (b) url = AS.urlGhi[x.id] = URL.createObjectURL(b); } catch (e) { } }
      if (url) await phatTep(auAs, url);
    } else await noiChu(x.chu);
    if (AS.luot !== luot) return '';
    await cho(a.ha ? 2000 : 300);
    if (AS.luot !== luot) return '';
    xongCau();
    return '';
  }
  function xongCau() {
    if (AS.doc) AS.vua = { id: AS.doc.id, chu: AS.doc.chu, loai: AS.doc.loai };
    AS.doc = null; AS.luot = null;
    apAmLuong(); haNoi(false);
    doi('anhsang'); doi('phat');
  }
  function dungCau() {
    clearTimeout(AS.hen);
    if (AS.dungPhat) AS.dungPhat();
    if (AS.doc) xongCau();
  }
  function haNoi(ha) {
    if (!NOI.g || !ctxA) return;
    const v = ha && A_().ha ? mucNoi() * (A_().mucHa == null ? 50 : A_().mucHa) / 100 : mucNoi();
    NOI.g.gain.setTargetAtTime(v, ctxA.currentTime, 0.3);
  }
  function demAnhSang() {
    const a = A_();
    if (!a.bat || AS.doc || THU.mo) return;
    if (!(P.cur && P.tt === 2 && !P.cho && !au.paused)) return;
    AS.dem += 1000;
    if (AS.dem >= khoangGiay() * 1000) {
      AS.dem = 0;
      docCau(chonCau(), 'tu');
    }
  }

  /* ---------- Ghi âm lời nhắc (micro) ---------- */
  const GL = { tt: 0, ms: 0, dai: 0, muc: 0, bao: '', quyen: true, tuChoi: false, rec: null, blob: null, url: '', nghe: false, bd: 0, hen: 0, stream: null, an: null };
  const TOI_DA = 300000;
  async function batGhiLoi() {
    if (!navigator.mediaDevices || !window.MediaRecorder) { GL.bao = 'Máy này chưa cho trình duyệt ghi âm'; doi('ghiloi'); return; }
    try {
      if (GL.url) { URL.revokeObjectURL(GL.url); GL.url = ''; }
      GL.blob = null;
      const st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
      GL.stream = st; GL.quyen = true; GL.tuChoi = false;
      if (P.tt === 2) { GL.radioDung = true; au.pause(); }
      const kieu = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'].find(t => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t)) || '';
      const r = new MediaRecorder(st, kieu ? { mimeType: kieu } : undefined);
      const phan = [];
      r.ondataavailable = e => { if (e.data && e.data.size) phan.push(e.data); };
      r.onstop = () => {
        st.getTracks().forEach(t => t.stop());
        GL.blob = new Blob(phan, { type: r.mimeType || kieu || 'audio/mp4' });
        GL.dai = now() - GL.bd;
        GL.tt = GL.blob.size ? 2 : 0;
        clearInterval(GL.hen);
        doi('ghiloi');
      };
      try {
        const c = amCtx(), src = c.createMediaStreamSource(st), an = c.createAnalyser();
        an.fftSize = 512; src.connect(an); GL.an = an;
      } catch (x) { GL.an = null; }
      GL.rec = r; GL.bd = now(); GL.tt = 1; GL.bao = '';
      r.start(500);
      clearInterval(GL.hen);
      GL.hen = setInterval(() => {
        GL.ms = now() - GL.bd;
        if (GL.an) { const d = new Uint8Array(GL.an.fftSize); GL.an.getByteTimeDomainData(d); let m = 0; d.forEach(v => { m = Math.max(m, Math.abs(v - 128)); }); GL.muc = Math.min(1, m / 90); }
        if (GL.ms >= TOI_DA) dungGhiLoi();
        doi('ghiloi');
      }, 200);
      doi('ghiloi');
    } catch (x) {
      GL.tuChoi = true; GL.quyen = false; GL.bao = 'Chưa được dùng micro. Vào Cài đặt › Safari › Micro (hoặc bấm aA trên thanh địa chỉ › Cài đặt trang web) để cho phép.';
      doi('ghiloi');
    }
  }
  function dungGhiLoi() { if (GL.rec && GL.rec.state !== 'inactive') GL.rec.stop(); }
  function roiGhiLoi() {
    if (GL.tt === 1) dungGhiLoi();
    if (GL.nghe) { auAs.pause(); GL.nghe = false; }
    if (GL.radioDung && P.cur) { GL.radioDung = false; batTat(); }
  }
  async function luuGhiLoi(l, chu) {
    if (!GL.blob) return 'Chưa có bản ghi';
    GL.tt = 3; doi('ghiloi');
    const id = 'g' + now();
    try {
      await tepGhi('cau:' + id, GL.blob);
      const d = new Date();
      S.as.cauTu.push({ id, l, chu: (chu || '').trim() || 'Lời nhắc ghi âm · ' + gioChu(d) + ' ' + d.getDate() + '/' + (d.getMonth() + 1), ghi: true, ms: GL.dai });
      luu();
      GL.blob = null; GL.tt = 0; GL.bao = 'Đã lưu bản ghi vào ' + tenCD(l);
    } catch (x) { GL.tt = 2; GL.bao = 'Không lưu được: ' + x.message; }
    doi('ghiloi');
  }

  /* ---------- Giọng đọc (máy đọc chữ của iPhone) ---------- */
  let GIONGS = [];
  function napGiong() { if (window.speechSynthesis) GIONGS = speechSynthesis.getVoices() || []; }
  napGiong();
  if (window.speechSynthesis) speechSynthesis.onvoiceschanged = () => { napGiong(); doi('giong'); };
  function giongTheoTen(ten) {
    const viet = GIONGS.filter(v => /^vi/i.test(v.lang));
    if (ten) return GIONGS.find(v => v.name === ten) || viet[0] || null;
    return viet[0] || null;
  }
  const VIEC = { dang: false, xong: 0, tong: 0, bao: '', hong: false };
  function tachCau(chu) {
    return String(chu || '').split(/\n\s*\n/).map(x => x.replace(/\s+/g, ' ').trim()).filter(Boolean);
  }
  function soatCau(chu) {
    const co = new Set(tatCaCau().map(x => boDau(x.chu)));
    let moi = 0, trung = 0, daiQua = 0; const cau = [];
    tachCau(chu).forEach(c => {
      if (c.length > 1200) { daiQua++; return; }
      if (co.has(boDau(c))) { trung++; return; }
      co.add(boDau(c)); moi++; cau.push(c);
    });
    return { moi, trung, daiQua, cau };
  }

  /* ---------- Một lá thư ---------- */
  const THU = { mo: false, chay: false, doan: null, tong: 0, thuNenHen: 0, radioTruoc: false };
  auThu.preload = 'none';
  fetch('assets/thu/mot-la-thu.json').then(r => r.json()).then(j => { THU.doan = j; THU.tong = j.tong || 0; }).catch(e => log('Thư: ' + e.message));
  function thuNguon() { if (!/mot-la-thu/.test(auThu.src)) { auThu.src = 'assets/thu/mot-la-thu.m4a'; } }
  function thuPhat() {
    thuNguon();
    const t = S.thu;
    if (t.xong) { t.ms = 0; t.xong = false; }
    const bat = () => { try { if (Math.abs(auThu.currentTime * 1000 - t.ms) > 800) auThu.currentTime = t.ms / 1000; } catch (x) { } };
    if (auThu.readyState >= 1) bat(); else auThu.addEventListener('loadedmetadata', bat, { once: true });
    auThu.volume = (t.giong || 90) / 100;
    const p = auThu.play();
    if (p && p.catch) p.catch(e => { log('Thư: ' + e.message); THU.chay = false; doi('thu'); });
    THU.chay = true;
    clearTimeout(THU.thuNenHen);
    if (t.loai >= 0) phatNoi(t.loai, t.nen); else tatNoi();
    if ('mediaSession' in navigator) try { navigator.mediaSession.metadata = new MediaMetadata({ title: 'Một Lá Thư', artist: 'Gadio', artwork: [{ src: 'icon-512.png', sizes: '512x512', type: 'image/png' }] }); } catch (x) { }
    doi('thu');
    return '';
  }
  function thuTamDung() { auThu.pause(); THU.chay = false; S.thu.ms = Math.round(auThu.currentTime * 1000); luu(); tatNoi(); doi('thu'); }
  auThu.addEventListener('timeupdate', () => { if (THU.chay && /mot-la-thu/.test(auThu.src)) { S.thu.ms = Math.round(auThu.currentTime * 1000); } });
  auThu.addEventListener('ended', () => { if (!/mot-la-thu/.test(auThu.src)) return; THU.chay = false; S.thu.ms = THU.tong; S.thu.xong = true; luu(); tatNoi(); doi('thu'); });
  auThu.addEventListener('loadedmetadata', () => { if (/mot-la-thu/.test(auThu.src) && auThu.duration && isFinite(auThu.duration)) THU.tong = Math.round(auThu.duration * 1000); });
  function dungThuNeuCan() { if (THU.chay) thuTamDung(); }

  /* ---------- Màn chào ---------- */
  let CHAO = null, chaoDaHien = false;
  (function napChao() {
    const i = Math.floor(Math.random() * 25);
    fetch('assets/man-chao/k' + String(i).padStart(3, '0') + '.txt').then(r => r.text()).then(t => {
      const ds = t.split('\n').map(x => x.trim()).filter(Boolean);
      if (!ds.length) return;
      CHAO = ds[Math.floor(Math.random() * ds.length)];
      if (!chaoDaHien) { try { RB.chao(); } catch (x) { } }
    }).catch(() => { });
  })();

  /* ---------- Động viên (lời nhắn trong sổ thống kê) ---------- */
  let DV = null;
  fetch('assets/dong-vien/radio.txt').then(r => r.text()).then(t => {
    DV = t.split('\n').map(l => { const p = l.split(' | '); return p.length >= 3 ? { o: p[0].trim(), dk: p[1].trim(), chu: p.slice(2).join(' | ').trim() } : null; }).filter(Boolean);
  }).catch(() => { });

  function soLieu() {
    const tk = S.tk, d = new Date(), k = ngayKhoa(d);
    const ngayMs = off => { const x = new Date(d); x.setDate(x.getDate() - off); return tk.ngay[ngayKhoa(x)] || 0; };
    const homNay = ngayMs(0), homQua = ngayMs(1);
    const thu2 = (d.getDay() + 6) % 7;
    let tuanNay = 0, tuanTruoc = 0, thangNay = 0, tong = 0, soNgay = 0;
    for (let i = 0; i <= thu2; i++) tuanNay += ngayMs(i);
    for (let i = thu2 + 1; i <= thu2 + 7; i++) tuanTruoc += ngayMs(i);
    for (let i = 0; i < d.getDate(); i++) thangNay += ngayMs(i);
    Object.keys(tk.ngay).forEach(x => { tong += tk.ngay[x]; if (tk.ngay[x] >= 600000) soNgay++; });
    let chuoi = 0, chuoiCho = false, i0 = 0;
    if (homNay < 600000) { chuoiCho = true; i0 = 1; }
    for (let i = i0; i < 4000; i++) { if (ngayMs(i) >= 600000) chuoi++; else break; }
    if (chuoi === 0) chuoiCho = false;
    let chuoiDaiNhat = 0, ch = 0;
    Object.keys(tk.ngay).sort().forEach((x, idx, arr) => {
      if (tk.ngay[x] < 600000) { ch = 0; return; }
      const truoc = idx ? new Date(arr[idx - 1] + 'T12:00') : null, nay = new Date(x + 'T12:00');
      ch = truoc && (nay - truoc) < 1.5 * 864e5 && tk.ngay[arr[idx - 1]] >= 600000 ? ch + 1 : 1;
      chuoiDaiNhat = Math.max(chuoiDaiNhat, ch);
    });
    chuoiDaiNhat = Math.max(chuoiDaiNhat, chuoi);
    const bay = []; const thuBay = [];
    for (let i = 6; i >= 0; i--) { const x = new Date(d); x.setDate(x.getDate() - i); bay.push(tk.ngay[ngayKhoa(x)] || 0); thuBay.push(['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][x.getDay()]); }
    const top = Object.keys(tk.ten).map(t => ({ ten: t, ms: tk.ten[t] })).sort((a, b) => b.ms - a.ms).slice(0, 5);
    let gioVang = -1, mg = 0;
    tk.gio.forEach((ms, g) => { if (ms > mg) { mg = ms; gioVang = g; } });
    const buoi = g => g < 5 ? 'khuya' : g < 11 ? 'sáng' : g < 13 ? 'trưa' : g < 18 ? 'chiều' : g < 22 ? 'tối' : 'khuya';
    return { d, k, homNay, homQua, tuanNay, tuanTruoc, thangNay, tong, soNgay, chuoi, chuoiCho, chuoiDaiNhat, bay, thuBay, top, gioVang, buoiVang: gioVang >= 0 ? buoi(gioVang) : '', buoi };
  }
  function thongKe() {
    const s = soLieu(), tk = S.tk, d = s.d;
    const sn = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    const thang = [];
    for (let i = 1; i <= sn; i++) thang.push(tk.ngay[d.getFullYear() + '-' + hai(d.getMonth() + 1) + '-' + hai(i)] || 0);
    const gioTong = Math.floor(s.tong / 3600000);
    const MOC = [1, 5, 10, 24, 50, 100, 200, 500, 1000, 2000, 5000];
    const mocTruoc = MOC.filter(m => m <= gioTong).pop() || 0, mocKe = MOC.find(m => m > gioTong) || 0;
    const loiPhu = [];
    if (mocKe) loiPhu.push('Còn ' + tgian(mocKe * 3600000 - s.tong) + ' nữa là chạm mốc ' + mocKe + ' giờ bên radio.');
    if (s.homQua > 0) loiPhu.push('Hôm qua ' + tgian(s.homQua) + ', hôm nay ' + (s.homNay > 0 ? tgian(s.homNay) : 'chưa mở đài') + '.');
    return {
      homNayChu: ngayChu(d), co: s.tong > 0, homNay: s.homNay, tuanNay: s.tuanNay, thangNay: s.thangNay, tong: s.tong,
      chuoi: s.chuoi, chuoiCho: s.chuoiCho, soNgay: s.soNgay, chuoiDaiNhat: s.chuoiDaiNhat, mocTruoc, mocKe,
      bayNgay: s.bay, thuBayNgay: s.thuBay, thang, ngayHomNay: d.getDate(), thangHomNay: d.getMonth() + 1, namHomNay: d.getFullYear(),
      thuDauThang: (new Date(d.getFullYear(), d.getMonth(), 1).getDay() + 6) % 7, theoGio: tk.gio, gioVang: s.gioVang, buoiVang: s.buoiVang,
      top: s.top, trucTiep: tk.tt, ngheLai: tk.nl, soBuoi: tk.soBuoi, daiNhat: tk.daiNhat || { ms: 0 }, soTap: tk.soTap,
      homQua: s.homQua, tuanTruoc: s.tuanTruoc, batDau: tk.batDau,
      loiChinh: s.homNay >= 600000 ? 'Hôm nay đã có ' + tgian(s.homNay) + ' bên radio. Một ngày như vậy là một ngày đẹp.' : 'Mở đài lên một chút, cho ngày hôm nay có tiếng người thủ thỉ.',
      loiPhu
    };
  }
  function dongVien() {
    if (!DV) return { loi: [], cu: [] };
    const s = soLieu(), d = s.d, g = d.getHours(), th = d.getMonth() + 1;
    const pt = s.tong ? Math.round(S.tk.tt * 100 / s.tong) : 0;
    const v = {
      homnay: s.homNay > 0, homnay_phut: Math.floor(s.homNay / 60000), homqua: s.homQua > 0, homqua_phut: Math.floor(s.homQua / 60000),
      tuannay: s.tuanNay > 0, tuannay_phut: Math.floor(s.tuanNay / 60000), thangnay: s.thangNay > 0, thangnay_phut: Math.floor(s.thangNay / 60000),
      tuantruoc: s.tuanTruoc > 0, tuantruoc_phut: Math.floor(s.tuanTruoc / 60000), tong: s.tong > 0, tong_gio: Math.floor(s.tong / 3600000), tong_phut: Math.floor(s.tong / 60000),
      songay: s.soNgay, chuoi: s.chuoi, chuoi_cho: s.chuoiCho, chuoi_dai_nhat: s.chuoiDaiNhat, so_buoi: S.tk.soBuoi, so_tap: S.tk.soTap,
      sang: g >= 5 && g < 11, trua: g >= 11 && g < 13, chieu: g >= 13 && g < 18, toi: g >= 18 && g < 22, khuya: g >= 22 || g < 5,
      cuoituan: d.getDay() === 0 || d.getDay() === 6, dautuan: d.getDay() === 1, thu: d.getDay(), ngay: d.getDate(), thang: th,
      muamua: th >= 5 && th <= 11, muakho: th === 12 || th <= 4, cuoinam: th === 12, daunam: th === 1, dauthang: d.getDate() <= 3,
      top1: s.top.length > 0, top2: s.top.length > 1, gio_vang: s.gioVang >= 0, truc_tiep_pt: pt, nghe_lai_pt: s.tong ? 100 - pt : 0,
      dai_nhat: !!(S.tk.daiNhat && S.tk.daiNhat.ms), dai_nhat_ten: !!(S.tk.daiNhat && S.tk.daiNhat.ten), so_ten: Object.keys(S.tk.ten).length,
      tb7_phut: Math.floor(s.bay.reduce((a, b) => a + b, 0) / 7 / 60000), tu_dau: !!S.tk.batDau, moi: s.soNgay <= 3, chua_nghe: s.tong === 0
    };
    const ph = {
      homnay: tgian(s.homNay), homqua: tgian(s.homQua), tuannay: tgian(s.tuanNay), thangnay: tgian(s.thangNay), tuantruoc: tgian(s.tuanTruoc), tong: tgian(s.tong),
      songay: s.soNgay, chuoi: s.chuoi, chuoi_dai_nhat: s.chuoiDaiNhat, so_buoi: S.tk.soBuoi, so_tap: S.tk.soTap, top1: s.top[0] && s.top[0].ten, top2: s.top[1] && s.top[1].ten,
      top1_tg: s.top[0] && tgian(s.top[0].ms), gio_vang: s.gioVang >= 0 ? s.gioVang + ' giờ' : '', buoi_vang: s.buoiVang, truc_tiep_pt: v.truc_tiep_pt, nghe_lai_pt: v.nghe_lai_pt,
      dai_nhat: S.tk.daiNhat && tgian(S.tk.daiNhat.ms), dai_nhat_ten: S.tk.daiNhat && S.tk.daiNhat.ten, dai_nhat_ngay: S.tk.daiNhat && S.tk.daiNhat.ngay,
      tb7: tgian(s.bay.reduce((a, b) => a + b, 0) / 7), so_ten: v.so_ten, ngay_dau: S.tk.batDau, songay_thang: 0,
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
    const hat = (s.d.getFullYear() * 400 + s.d.getMonth() * 31 + s.d.getDate());
    const loi = [];
    ['M', 'C', 'S', 'T'].forEach(o => {
      const ds = DV.filter(x => x.o === o && dung(x.dk)).map(x => thay(x.chu)).filter(Boolean);
      if (ds.length) loi.push({ o, chu: ds[(hat * 7 + o.charCodeAt(0)) % ds.length] });
    });
    const cu = (S.dvCu || []).filter(x => x.ngay !== ngayChu(s.d));
    if (!S.dvHom || S.dvHom.ngay !== ngayChu(s.d)) {
      if (S.dvHom) { (S.dvCu = S.dvCu || []).unshift(...S.dvHom.loi.map(x => ({ o: x.o, chu: x.chu, ngay: S.dvHom.ngay }))); S.dvCu = S.dvCu.slice(0, 60); }
      S.dvHom = { ngay: ngayChu(s.d), loi }; luu();
    }
    return { loi, cu };
  }

  /* ---------- Tìm đài thế giới (Radio Browser) ---------- */
  const THE_LOAI = [['Giao hưởng', 'classical'], ['Baroque', 'baroque'], ['Opera', 'opera'], ['Piano', 'piano'], ['Jazz', 'jazz'], ['Thư giãn', 'relax'], ['Lo-fi', 'lofi'], ['Ambient', 'ambient'], ['Tiếng Việt', 'vietnamese']];
  const TIM = { hoi: '', dang: '', loi: '', ds: [], bo: 0 };
  const MAY_RB = ['de1.api.radio-browser.info', 'de2.api.radio-browser.info', 'all.api.radio-browser.info'];
  async function timRB(duong, hoi) {
    TIM.hoi = hoi; TIM.dang = 'Đang tìm ' + hoi + '…'; TIM.loi = ''; TIM.ds = [];
    doi('tim');
    let j = null;
    for (const m of MAY_RB) {
      try { const r = await fetch('https://' + m + duong); if (r.ok) { j = await r.json(); break; } } catch (x) { log('RB ' + m + ': ' + x.message); }
    }
    TIM.dang = '';
    if (!j) { TIM.loi = 'Không kết nối được kho đài — kiểm tra mạng rồi thử lại'; doi('tim'); return; }
    const chinhTri = /(news|politic|talk|chính trị|religio|church|islam|quran|bible)/i;
    let bo = 0; const ds = [], thay = new Set();
    j.forEach(x => {
      const url = x.url_resolved || x.url || '';
      const ten = (x.name || '').trim();
      if (!/^https:/.test(url) || !ten || /[^\u0000-ɏḀ-ỿ\s\d\p{P}\p{S}]/u.test(ten) || chinhTri.test((x.tags || '') + ' ' + ten) || thay.has(ten.toLowerCase())) { bo++; return; }
      if (x.codec && !/mp3|aac|ogg|flac/i.test(x.codec)) { bo++; return; }
      thay.add(ten.toLowerCase());
      const k = 'w' + x.stationuuid;
      WCACHE[k] = { ten, url, mo: [x.country, (x.tags || '').split(',').slice(0, 3).join(', '), x.bitrate ? x.bitrate + ' kbps' : ''].filter(Boolean).join(' · ') };
      ds.push(k);
    });
    TIM.ds = ds.slice(0, 80); TIM.bo = bo;
    doi('tim');
  }

  /* ---------- Tải tập về máy ---------- */
  const DANG_TAI = {};
  function taiVe(s, ep) {
    let x = S.tai.find(y => y.u === ep.u);
    if (x && x.tt === 2) return 'Tập này đã tải rồi';
    const sh = SHOW_MAP[s];
    if (!x) { x = { u: ep.u, s, t: ep.t, mo: ep.mo, a: ep.a, q: ep.q, show: sh ? sh.ten : '', tt: 0, pt: 0 }; S.tai.push(x); }
    luu();
    chayTai(x);
    return 'Đang tải về máy — tập lớn có thể mất vài phút, giữ app mở';
  }
  async function chayTai(x) {
    if (DANG_TAI[x.u]) return;
    const ac = new AbortController();
    DANG_TAI[x.u] = ac;
    x.tt = 1; x.loi = ''; doi('tai');
    try {
      const url = x.a || await layAudioVoh(x);
      if (!url) throw new Error('không có tệp');
      x.a = url;
      const r = await fetch(url, { signal: ac.signal });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const tong = +r.headers.get('content-length') || 0;
      const rd = r.body.getReader(); const phan = []; let co = 0, lan = 0;
      for (; ;) {
        const { done, value } = await rd.read();
        if (done) break;
        phan.push(value); co += value.length;
        if (tong) x.pt = Math.round(co * 100 / tong);
        x.mb = (co / 1048576).toFixed(1);
        if (++lan % 40 === 0) doi('tai');
      }
      await tepGhi('tai:' + x.u, new Blob(phan, { type: r.headers.get('content-type') || 'audio/mpeg' }));
      x.tt = 2; x.size = co;
    } catch (e) {
      x.tt = e.name === 'AbortError' ? 3 : 4;
      x.loi = e.name === 'AbortError' ? '' : (/Failed to fetch|Load failed|NetworkError/i.test(e.message) ? 'Đài không cho tải bằng trình duyệt — vẫn nghe trực tuyến được' : e.message);
      log('Tải ' + x.t + ': ' + e.message);
    }
    delete DANG_TAI[x.u];
    luu(); doi('tai');
  }

  /* ---------- Ghi chú ---------- */
  function ngCtx() {
    const d = new Date(), ngay = gioChu(d) + ' ' + d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear();
    if (!P.cur) return { nguon: '', ngay };
    if (P.cur.loai === 'kenh') return { nguon: P.cur.kn.ten, ngay, k: P.cur.k };
    return { nguon: P.cur.sh.ten + ' · ' + P.cur.ep.t + ' · phút ' + gio(au.currentTime * 1000), ngay, s: P.cur.s, u: P.cur.u, ep: S.cuoi && S.cuoi.ep, ms: Math.max(0, Math.round(au.currentTime * 1000) - 15000) };
  }
  function ghiChuRa(x) {
    const kn = x.k ? kenh(x.k) : null, sh = x.s ? SHOW_MAP[x.s] : null;
    return { id: x.id, chu: x.chu, nguon: x.nguon, ngay: x.ngay, huy: kn ? kn.huy : sh ? showHuy(sh) : 'GHI', mau: kn ? kn.mau : sh ? showMau(sh) : '#C2185B', nghe: x.u ? 'lai' : x.k ? 'kenh' : '' };
  }

  /* ---------- Vòng nhịp 1 giây ---------- */
  setInterval(() => { demGiay(); demAnhSang(); kiemHen(); }, 1000);

  /* ---------- Trạng thái đang phát cho giao diện ---------- */
  function phatJson() {
    const c = P.cur;
    if (!c) return { co: false };
    const live = c.loai === 'kenh';
    const kn = live ? c.kn : null, sh = live ? null : c.sh;
    const p = { co: true, live, tt: P.tt, chay: P.tt === 2 || P.tt === 1, coHen: !!henG.het, hen: chuHen() };
    if (live) {
      p.kenh = kn.ten; p.kenhId = c.k; p.huy = kn.huy; p.mau = kn.mau;
      p.nho = kn.d === 0 ? 'VOH · Đài Tiếng nói Nhân dân TP.HCM' : kn.d === 1 ? 'VOV · Đài Tiếng nói Việt Nam' : kn.theGioi ? 'Đài thế giới' : 'Cổ điển & thư giãn';
      p.nhan = 'TRỰC TIẾP'; p.lon = kn.ten; p.phu = kn.mo || '';
      if (kn.f) { p.trai = 'FM 87.5'; p.phai = '108'; p.kim = (kn.f - 87.5) / 20.5; }
      else if (kn.am) { p.trai = 'AM 530'; p.phai = '1610'; p.kim = (kn.am - 530) / 1080; }
      else { p.trai = ''; p.phai = ''; let h = 0; for (const ch of c.k) h = (h * 31 + ch.charCodeAt(0)) % 997; p.kim = 0.1 + (h % 80) / 100; }
      p.thoiGian = P.tt === 2 ? 'Đã nghe ' + gio(now() - P.batDau) : '';
      p.theGioi = !!kn.theGioi; p.daThem = S.theGioi.some(x => x.k === c.k);
      p.ytKhoa = kn.theGioi ? '' : 'k' + c.k; p.yt = S.yt.indexOf('k' + c.k) >= 0;
      p.dsGhi = [];
    } else {
      p.kenh = sh.ten; p.huy = showHuy(sh); p.mau = showMau(sh);
      p.nho = sh.nhom; p.nhan = sh.ten; p.lon = c.ep.t; p.phu = c.ep.mo || '';
      p.vt = Math.round((au.currentTime || 0) * 1000); p.tong = isFinite(au.duration) ? Math.round(au.duration * 1000) : 0;
      p.kim = p.tong ? p.vt / p.tong : 0; p.trai = gio(p.vt); p.phai = p.tong ? gio(p.tong) : '';
      p.ytKhoa = 's' + c.s; p.yt = S.yt.indexOf('s' + c.s) >= 0; p.uniq = c.u;
      const t = S.tai.find(x => x.u === c.u);
      p.tai = t ? (t.tt === 2 ? 'xong' : t.tt === 1 ? (t.pt ? t.pt + '%' : (t.mb || 0) + ' MB') : t.tt === 4 ? 'lỗi' : 'chờ') : '';
      if (sh.nguon === 'voh') { const k = KENH.find(x => x.d === 0 && x.ngan === sh.nhom.replace('FM 92-92.5', 'FM 92.5')); if (k) p.veKenh = k.k; }
    }
    p.ttChu = P.tt === 1 ? 'Đang nạp…' : P.cho ? 'Đang chờ sóng…' : P.tt === 3 ? 'Tạm dừng' : P.tt === 4 ? 'Hết tập' : P.tt === 5 ? P.loi : '';
    if (AS.doc) p.anhSang = { loai: AS.doc.loai, chu: AS.doc.chu };
    p.asVua = !!AS.vua;
    if (AS.vua) p.asVuaThe = { loai: AS.vua.loai, chu: AS.vua.chu };
    if (A_().bat && !AS.doc && p.chay) {
      const con = khoangGiay() * 1000 - AS.dem;
      p.keTiep = cauDung().length ? 'Câu ánh sáng kế tiếp sau ' + gio(con) + ' nghe' : '';
    }
    if (S.tron.bat && dangNoi()) p.on = TEN_ON[S.tron.loai];
    p.ghiChu = isIOS ? 'Trên iPhone: chỉnh âm lượng radio bằng phím bên hông máy' : '';
    return p;
  }

  /* ---------- Lớp App cho giao diện ---------- */
  const A = {};
  const coDangPhat = k => P.cur && P.cur.loai === 'kenh' && P.cur.k === k;
  const dongKenh = kn => ({ k: kn.k, huy: kn.huy, mau: kn.mau, ten: kn.ten, mo: kn.mo, dang: coDangPhat(kn.k), sao: S.yt.indexOf('k' + kn.k) >= 0 });

  A.phienBan = () => PHIEN_BAN;
  A.manDau = () => (S.ghiChu.length ? 'mo' : 'chinh');
  A.trangChu = () => {
    const tk = soLieu();
    const r = { dai: DAI.map(x => ({ d: x.d, huy: x.huy, mau: x.mau, ten: x.ten, mo: x.mo })) };
    if (P.cur) r.dangNghe = { ten: P.cur.loai === 'kenh' ? P.cur.kn.ten : P.cur.ep.t, mo: P.cur.loai === 'kenh' ? 'Trực tiếp' : P.cur.sh.ten };
    r.tk = tk.tong ? 'Hôm nay ' + (tk.homNay ? tgian(tk.homNay) : 'chưa nghe') + (tk.chuoi > 1 ? ' · ' + tk.chuoi + ' ngày liền' : '') + ' · tổng ' + tgian(tk.tong) : '';
    r.chon = S.yt.filter(k => k[0] === 'k' && KENH_MAP[k.slice(1)]).map(k => dongKenh(KENH_MAP[k.slice(1)]));
    r.theGioi = S.theGioi.map(w => ({ k: w.k, huy: 'THẾ GIỚI', mau: MAU_KENH.w, ten: w.ten, mo: w.mo, dang: coDangPhat(w.k) }));
    const a = A_();
    r.anhSang = { bat: a.bat, mo: cauDung().length + ' câu · ' + chuKhoang(khoangGiay()) + ' một câu' };
    r.taiXong = S.tai.filter(x => x.tt === 2).length; r.taiCho = S.tai.filter(x => x.tt === 0 || x.tt === 1).length; r.soGhi = 0;
    return JS(r);
  };
  A.moDai = d => { };
  A.lamMoiDai = d => { doi('dai'); };
  A.dai = d => {
    d = +d;
    const x = DAI.find(y => y.d === d) || DAI[0];
    const ds = [{ muc: 'TRỰC TIẾP' }];
    KENH.filter(k => k.d === d).forEach(k => ds.push(dongKenh(k)));
    const shows = DS.show.filter(s => dOfShow(s) === d);
    const yt = shows.filter(s => S.yt.indexOf('s' + s.s) >= 0);
    const dongShow = s => ({ s: s.s, huy: showHuy(s), mau: showMau(s), ten: s.ten, mo: s.nhom, sao: S.yt.indexOf('s' + s.s) >= 0 });
    if (yt.length) { ds.push({ muc: 'YÊU THÍCH', sao: true }); yt.forEach(s => ds.push(dongShow(s))); }
    let nhom = '';
    shows.forEach(s => { if (s.nhom !== nhom) { nhom = s.nhom; ds.push({ muc: (d === 0 ? 'NGHE LẠI · ' : '') + nhom.toUpperCase() }); } ds.push(dongShow(s)); });
    return JS({ ten: x.ten, soShow: shows.length, ds, coLamMoi: false, nguon: d === 0 ? 'voh.com.vn' : d === 1 ? 'vovlive.vn' : 'podcast' });
  };
  A.moShow = s => { const c = EP[s]; if (!c || (!c.ds.length && !c.dangTai) || (now() - (c.luc || 0) > 30 * 60000)) { EP[s] = c || { ds: [] }; EP[s].luc = now(); taiTap(+s); } };
  A.show = s => {
    s = +s;
    const sh = SHOW_MAP[s] || { ten: '' };
    const c = EP[s] || { ds: [] };
    const ds = (c.ds || []).map(x => {
      const t = S.tai.find(y => y.u === x.u);
      const dang = P.cur && P.cur.u === x.u;
      const vt = S.vt[x.u];
      return { u: x.u, t: x.t, mo: x.mo + (S.daNghe[x.u] ? ' · đã nghe' : vt > 60000 ? ' · đang nghe dở ' + gio(vt) : ''), dang, tai: t ? (t.tt === 2 ? 'OFFLINE' : t.tt === 1 ? 'ĐANG TẢI' : t.tt === 4 ? 'LỖI TẢI' : 'CHỜ') : '' };
    });
    const coThem = sh.nguon === 'voh' && vohTrucTiep && c.trang < c.tongTrang;
    return JS({
      ten: sh.ten, sao: S.yt.indexOf('s' + s) >= 0, ds, dangTai: !!c.dangTai, coThem, conLai: Math.max(0, (c.tong || 0) - ds.length),
      trangThai: c.dangTai && !ds.length ? 'Đang lấy danh sách tập…' : c.loi ? c.loi : ds.length ? ds.length + (c.tong > ds.length ? '/' + c.tong : '') + ' tập · ' + (c.nguonTt || '') : ''
    });
  };
  A.taiThemTap = s => taiTap(+s, true);
  A.taiLaiShow = s => { EP[s] = EP[s] || { ds: [] }; EP[s].luc = now(); taiTap(+s); };
  A.phatKenh = k => phatKenh(k);
  A.phatTap = (s, u) => phatTap(+s, u);
  A.phat = () => JS(phatJson());
  A.batTat = () => batTat();
  A.tua = ms => tua(+ms);
  A.tuaToi = ms => tuaToi(+ms);
  A.ngheLaiTuDau = () => { tuaToi(0); if (P.tt !== 2) batTat(); };
  A.dungHan = () => dungHan();
  A.veKenhTrucTiep = k => phatKenh(k);
  A.datHenGio = p => { datHen(+p); doi('phat'); };
  A.themHenGio = p => { if (henG.het) henG.het += (+p) * 60000; else datHen(+p); doi('phat'); };
  A.boHenGio = () => { huyHen(); doi('phat'); };
  A.yeuThich = khoa => {
    const i = S.yt.indexOf(khoa);
    if (i >= 0) S.yt.splice(i, 1); else S.yt.unshift(khoa);
    luu();
    return i >= 0 ? '0' : '1';
  };

  // Tìm đài
  A.ketQuaTim = () => JS({
    theLoai: THE_LOAI.map(x => x[0]), hoi: TIM.hoi, dang: TIM.dang, loi: TIM.loi, bo: TIM.bo,
    ds: TIM.ds.map(k => { const w = WCACHE[k]; return { k, huy: 'THẾ GIỚI', mau: MAU_KENH.w, ten: w.ten, mo: w.mo, dang: coDangPhat(k), sao: S.theGioi.some(x => x.k === k) }; })
  });
  A.timChu = q => timRB('/json/stations/search?name=' + encodeURIComponent(q) + '&hidebroken=true&order=clickcount&reverse=true&limit=150', q);
  A.timTheLoai = i => { const t = THE_LOAI[+i]; if (t) timRB('/json/stations/bytag/' + encodeURIComponent(t[1]) + '?hidebroken=true&order=clickcount&reverse=true&limit=150', t[0]); };
  A.daoDai = k => {
    const i = S.theGioi.findIndex(x => x.k === k);
    if (i >= 0) { S.theGioi.splice(i, 1); luu(); return 'Đã bỏ khỏi màn đầu'; }
    const w = WCACHE[k] || (P.cur && P.cur.k === k ? { ten: P.cur.kn.ten, url: P.cur.kn.u[0], mo: P.cur.kn.mo } : null);
    if (!w) return 'Không thêm được đài này';
    S.theGioi.push({ k, ten: w.ten, url: w.url, mo: w.mo }); luu();
    return 'Đã thêm vào màn đầu, nhóm Thế giới';
  };
  A.lenDauDai = k => { const i = S.theGioi.findIndex(x => x.k === k); if (i > 0) { S.theGioi.unshift(S.theGioi.splice(i, 1)[0]); luu(); } };

  // Trộn âm, tiếng ồn
  A.tron = () => {
    const t = S.tron;
    return JS({ bat: t.bat, loai: t.loai, ten: TEN_ON[t.loai], radio: t.radio, on: t.on, anhSang: t.anhSang, asBat: A_().bat, nhip: t.nhip, dangPhat: !!(dangNoi() && radioChay()) });
  };
  A.datAm = (k, v) => {
    v = +v;
    if (k === 'radio') { S.tron.radio = v; apAmLuong(); }
    else if (k === 'on') { S.tron.on = v; if (NOI.g && NOI.muc == null && ctxA) NOI.g.gain.setTargetAtTime(mucNoi(), ctxA.currentTime, 0.1); }
    else if (k === 'anhsang') { S.tron.anhSang = v; auAs.volume = v / 100; }
    luu();
  };
  A.batOn = bat => {
    S.tron.bat = !!bat; luu();
    if (bat) { if (radioChay() || thuOnMo) phatNoi(S.tron.loai); return 'Tiếng ồn: BẬT · ' + TEN_ON[S.tron.loai]; }
    if (!THU.chay) tatNoi();
    return 'Đã tắt tiếng ồn';
  };
  A.chonOn = (l, hz) => {
    S.tron.loai = +l; S.tron.bat = true;
    if (+hz) S.tron.nhip = +hz;
    luu();
    phatNoi(S.tron.loai);
  };
  A.thuOn = co => {
    thuOnMo = !!co;
    if (co) { if (S.tron.bat && !dangNoi()) phatNoi(S.tron.loai); }
    else if (!radioChay()) tatNoi();
  };

  // Một lá thư
  A.moThu = () => { THU.mo = true; THU.radioTruoc = radioChay(); if (THU.radioTruoc) { au.pause(); P.tt = 3; dongBuoi(); } if (AS.doc) dungCau(); tatNoi(); };
  A.dongThu = () => {
    if (!THU.mo) return;
    THU.mo = false;
    if (THU.chay) thuTamDung();
    tatNoi();
    if (THU.radioTruoc && P.cur) { THU.radioTruoc = false; batTat(); }
  };
  A.chuThu = () => JS(THU.doan || { doan: [] });
  A.thu = () => { const t = S.thu; return JS({ chay: THU.chay, ms: THU.chay ? Math.round(auThu.currentTime * 1000) : t.ms, tong: THU.tong || (THU.doan && THU.doan.tong) || 0, xong: t.xong, loai: t.loai, giong: t.giong, nen: t.nen }); };
  A.thuPhat = () => thuPhat();
  A.thuTamDung = () => thuTamDung();
  A.thuBatTat = () => { if (THU.chay) { thuTamDung(); return ''; } return thuPhat(); };
  A.thuTua = ms => { thuNguon(); const t = Math.max(0, (THU.chay ? auThu.currentTime * 1000 : S.thu.ms) + (+ms)); S.thu.ms = t; S.thu.xong = false; try { auThu.currentTime = t / 1000; } catch (x) { } };
  A.thuTuaToi = ms => { thuNguon(); S.thu.ms = +ms; S.thu.xong = false; try { auThu.currentTime = (+ms) / 1000; } catch (x) { } };
  A.thuNen = l => {
    S.thu.loai = +l; luu();
    if (THU.chay) { if (+l >= 0) phatNoi(+l, S.thu.nen); else tatNoi(); }
    else if (+l >= 0) { phatNoi(+l, S.thu.nen); clearTimeout(NOI.thuDen); NOI.thuDen = setTimeout(() => { if (!THU.chay) tatNoi(); }, 5000); }
    else tatNoi();
  };
  A.thuAm = (k, v) => {
    v = +v;
    if (k === 'giong') { S.thu.giong = v; auThu.volume = v / 100; }
    else { S.thu.nen = v; NOI.muc = v; if (NOI.g && ctxA) NOI.g.gain.setTargetAtTime(mucNoi(), ctxA.currentTime, 0.1); }
    luu();
  };

  // Ghi chú
  A.ghiChuMoi = () => JS(ngCtx());
  A.luuGhiChu = chu => {
    const c = ngCtx();
    S.ghiChu.unshift(Object.assign({ id: 'n' + now(), chu: String(chu).trim() }, c));
    luu();
    return 'Đã lưu ghi chú';
  };
  A.suaGhiChu = (id, chu) => { const x = S.ghiChu.find(y => y.id === id); if (!x) return 'Không thấy ghi chú'; x.chu = String(chu).trim(); luu(); return 'Đã sửa ghi chú'; };
  A.xoaGhiChu = id => { S.ghiChu = S.ghiChu.filter(y => y.id !== id); luu(); return 'Đã xoá ghi chú'; };
  A.ghiChu = () => JS(S.ghiChu.map(ghiChuRa));
  A.soGhiChu = () => S.ghiChu.length;
  A.ghiChuNgauNhien = () => S.ghiChu.length ? JS(ghiChuRa(S.ghiChu[Math.floor(Math.random() * S.ghiChu.length)])) : '{}';
  A.ngheGhiChu = id => {
    const x = S.ghiChu.find(y => y.id === id);
    if (!x) return 'Không thấy ghi chú';
    if (x.u && x.ep) { EP[x.s] = EP[x.s] || { ds: [] }; if (!timTap(x.s, x.u)) EP[x.s].ds.push(x.ep); phatTap(x.s, x.u, x.ms || 0); return ''; }
    if (x.k && kenh(x.k)) { phatKenh(x.k); return ''; }
    return 'Ghi chú này không gắn với đài nào';
  };
  function chiaSe(tieuDe, chu) {
    if (navigator.share) { navigator.share({ title: tieuDe, text: chu }).catch(() => { }); return; }
    if (navigator.clipboard) navigator.clipboard.writeText(chu).then(() => bao('Đã chép vào bộ nhớ tạm')).catch(() => bao('Không chép được'));
  }
  A.guiGhiChu = () => chiaSe('Sổ ghi chú Gadio', S.ghiChu.map(x => '• ' + x.chu + '\n  (' + (x.nguon ? x.nguon + ' · ' : '') + x.ngay + ')').join('\n\n'));

  // Bổ sung, nhật ký, linh tinh
  A.luuBoSung = (man, chu) => { S.boSung.push({ man, chu: String(chu).trim(), luc: new Date().toLocaleString('vi-VN') }); luu(); return 'Đã lưu ý tưởng'; };
  A.soBoSung = () => S.boSung.length;
  A.guiBoSung = () => chiaSe('Gadio · bổ sung tính năng', S.boSung.map(x => '• [' + x.man + '] ' + x.chu + ' (' + x.luc + ')').join('\n'));
  A.nhatKy = () => 'Gadio ' + PHIEN_BAN + '\n' + navigator.userAgent + '\n\n' + NHAT.slice().reverse().join('\n');
  A.guiNhatKy = () => chiaSe('Nhật ký Gadio', A.nhatKy());
  A.rung = () => { try { navigator.vibrate && navigator.vibrate(30); } catch (x) { } };
  A.canAm = () => !!S.canAm;
  A.daoCanAm = () => { S.canAm = !S.canAm; luu(); return S.canAm ? 'Cân âm lượng: BẬT' : 'Cân âm lượng: TẮT'; };
  A.moQuyenApp = () => bao('Vào Cài đặt của iPhone › Safari › Micro để cho phép');

  // Màn chào
  A.manChao = () => {
    if (chaoDaHien || !CHAO) return '{}';
    chaoDaHien = true;
    const d = new Date();
    return JS({ chao: ngayChu(d), cau: CHAO, ky: 'Gadio' });
  };
  A.dongChao = () => { };
  A.vaoChonBinhAn = () => { moKhoaAm(); };
  A.chupChao = () => { try { RB.chaoAnh(true); } catch (x) { } bao('Bấm nút nguồn + tăng âm lượng để chụp màn hình'); setTimeout(() => { try { RB.chaoAnh(false); } catch (x) { } }, 5000); };

  // Thống kê
  A.thongKe = () => JS(thongKe());
  A.dongVien = () => JS(dongVien());

  // Đã tải
  A.daTai = () => JS({
    noi: 'Tập đã tải nằm trong bộ nhớ của trình duyệt trên iPhone, nghe được khi không có mạng. Xoá dữ liệu Safari là mất.',
    wifi: true, coGhi: '', ghi: [],
    ds: S.tai.map(x => ({ u: x.u, t: x.t, mo: (x.show ? x.show + ' · ' : '') + (x.mo || '') + (x.loi ? ' · ' + x.loi : ''), huy: 'TẢI', mau: '#7FA88A', tt: x.tt,
      phai: x.tt === 2 ? (x.size ? (x.size / 1048576).toFixed(0) + ' MB' : 'XONG') : x.tt === 1 ? (x.pt ? x.pt + '%' : (x.mb || 0) + ' MB') : x.tt === 3 ? 'DỪNG' : x.tt === 4 ? 'LỖI' : 'CHỜ' }))
  });
  A.taiVeTap = (s, u) => { const ep = timTap(+s, u); return ep ? taiVe(+s, ep) : 'Không thấy tập'; };
  A.taiVeDangNghe = () => P.cur && P.cur.loai === 'tap' ? taiVe(P.cur.s, P.cur.ep) : 'Không có tập đang nghe';
  A.phatDaTai = u => { const x = S.tai.find(y => y.u === u); if (!x) return; EP[x.s] = EP[x.s] || { ds: [] }; if (!timTap(x.s, u)) EP[x.s].ds.push({ u: x.u, t: x.t, mo: x.mo, a: x.a, q: x.q }); phatTap(x.s, u); };
  A.dungTai = u => { const ac = DANG_TAI[u]; if (ac) ac.abort(); };
  A.taiTiep = u => { const x = S.tai.find(y => y.u === u); if (x) chayTai(x); };
  A.xoaTai = u => { A.dungTai(u); S.tai = S.tai.filter(y => y.u !== u); tepXoa('tai:' + u); luu(); doi('tai'); };
  A.xoaHetTai = () => { S.tai.forEach(x => { A.dungTai(x.u); tepXoa('tai:' + x.u); }); S.tai = []; luu(); doi('tai'); };

  // Ghi âm radio: không làm được trên trình duyệt
  const KHONG_GHI = 'Trên iPhone chưa ghi âm được đài trực tiếp (trình duyệt không cho thu luồng của đài)';
  A.batGhi = () => KHONG_GHI;
  A.dungGhi = () => '';
  A.phatGhi = id => 'Không có bản ghi này';
  A.xoaGhi = id => 'Đã xoá';
  A.mucChatLuongGhi = () => 0;
  A.nenHong = () => true;
  A.chatLuongGhi = () => JS({ hong: true });
  A.datChatLuongGhi = () => '';
  A.nenGhiCu = () => '';

  // Ánh sáng
  A.anhSang = () => {
    const a = A_(), cds = chuDe(), dung = cauDung();
    return JS({
      bat: a.bat, tam: !!a.tam, tri: !!a.tri, soTam: tatCaCau().filter(x => x.l === 0).length, soTri: tatCaCau().filter(x => x.l === 1).length,
      chuDe: cds, uuTien: 0, uuTienToiDa: 0, khoangGiay: khoangGiay(), khoang: chuKhoang(khoangGiay()),
      phut: khoangGiay() % 60 ? Math.floor(khoangGiay() / 60) : khoangGiay() / 60, giay: khoangGiay() % 60 !== 0,
      xao: a.xao, chuong: a.chuong, tieng: a.tieng, dsTieng: TIENG.map(t => [t[0], t[1]]), ha: a.ha, mucHa: a.mucHa,
      docId: AS.doc ? AS.doc.id : '', docChu: AS.doc ? AS.doc.chu : '', docLai: AS.doc && AS.doc.lai, docThu: AS.doc && AS.doc.thu,
      soDung: dung.length, dangPhat: !!(P.cur && P.tt === 2), conLai: Math.max(0, khoangGiay() * 1000 - AS.dem), conPhien: Math.max(0, dung.length - AS.phien.size),
      vuaChu: AS.vua ? AS.vua.chu : '', gocXoa: a.xoaGoc.length, dongBo: { bat: false }
    });
  };
  A.datAnhSang = (k, v) => {
    const a = A_(); v = +v;
    switch (k) {
      case 'bat': a.bat = !!v; if (!v) dungCau(); AS.dem = 0; luu(); return v ? 'Ánh sáng: BẬT' : 'Ánh sáng: TẮT';
      case 'tam': case 'tri': a[k] = !!v; luu(); return (k === 'tam' ? 'Ánh sáng Tâm' : 'Ánh sáng Trí') + (v ? ': bật' : ': tắt');
      case 'xao': a.xao = !!v; AS.phien.clear(); luu(); return v ? 'Xáo trộn: bật' : 'Đọc theo thứ tự';
      case 'chuong': a.chuong = !!v; luu(); return v ? 'Có tiếng báo trước câu' : 'Không có tiếng báo';
      case 'ha': a.ha = !!v; luu(); return v ? 'Radio nhỏ xuống lúc đọc câu' : 'Radio giữ nguyên lúc đọc câu';
      case 'muc': a.mucHa = v; apAmLuong(); luu(); return '';
      case 'phut': a.giay = v * 60; AS.dem = Math.min(AS.dem, a.giay * 1000); luu(); return 'Cứ ' + v + ' phút nghe radio là một câu';
      case 'giay': a.giay = v; AS.dem = Math.min(AS.dem, v * 1000); luu(); return 'Cứ ' + chuKhoang(v) + ' nghe radio là một câu';
      case 'uuTien': a.uuTien = v; luu(); return '';
    }
    return '';
  };
  A.chonTieng = ma => {
    A_().tieng = ma; luu();
    const t = TIENG.find(y => y[0] === ma);
    if (t && !AS.doc) { auAs.src = 'assets/tiengbao/' + t[2] + '.wav'; auAs.volume = Math.max(0, Math.min(1, (S.tron.anhSang == null ? S.tron.radio : S.tron.anhSang) / 100)); auAs.play().catch(() => { }); }
    return t ? 'Tiếng báo: ' + t[1] : '';
  };
  A.dsCau = l => JS(tatCaCau().filter(x => x.l === +l).map(x => ({ id: x.id, chu: x.chu, giong: x.giong, ms: x.ms, tat: !!A_().tat[x.id], ghi: x.ghi, goc: x.goc })));
  A.ngheCau = id => {
    const x = id ? tatCaCau().find(y => y.id === id) : chonCau();
    if (!x) return 'Chưa có câu nào để đọc — chọn chủ đề hoặc thêm câu';
    docCau(x, 'thu');
    return '';
  };
  A.dungCau = () => dungCau();
  A.ngheLaiCau = () => {
    const id = AS.doc ? AS.doc.id : AS.vua && AS.vua.id;
    const x = id && tatCaCau().find(y => y.id === id);
    if (!x) return 'Chưa có câu nào vừa đọc';
    docCau(x, 'lai');
    return '';
  };
  A.datTatCau = (id, tat) => { if (+tat) A_().tat[id] = 1; else delete A_().tat[id]; luu(); return +tat ? 'Đã tắt câu này' : 'Đã bật lại câu này'; };
  A.doiLoaiCau = id => {
    const x = tatCaCau().find(y => y.id === id);
    if (!x) return '';
    return A.chuyenCau(id, x.l === 0 ? 1 : 0);
  };
  A.chuyenCau = (id, l) => {
    l = +l;
    const a = A_(), tu = a.cauTu.find(y => y.id === id);
    if (tu) tu.l = l; else { a.chuyen = a.chuyen || {}; a.chuyen[id] = l; }
    if (l === 1) a.tri = true;
    luu();
    return 'Đã chuyển sang ' + tenCD(l);
  };
  A.xoaCau = id => {
    const a = A_(), i = a.cauTu.findIndex(y => y.id === id);
    if (i >= 0) { const x = a.cauTu.splice(i, 1)[0]; if (x.ghi) tepXoa('cau:' + id); }
    else if (a.xoaGoc.indexOf(id) < 0) a.xoaGoc.push(id);
    luu();
    return 'Đã xoá câu';
  };
  A.layLaiCauGoc = () => { const n = A_().xoaGoc.length; A_().xoaGoc = []; luu(); return 'Đã lấy lại ' + n + ' câu có sẵn'; };
  A.themChuDe = ten => {
    ten = String(ten || '').trim();
    if (!ten) return JS({ bao: 'Chưa gõ tên chủ đề' });
    if (chuDe().some(c => c.ten.toLowerCase() === ten.toLowerCase())) return JS({ bao: 'Đã có chủ đề tên này' });
    const a = A_(), id = Math.max(1, ...a.chuDe.map(c => c.id)) + 1;
    a.chuDe.push({ id, ten, bat: true }); luu();
    return JS({ bao: 'Đã thêm chủ đề ' + ten, id });
  };
  A.doiTenChuDe = (id, ten) => { const c = A_().chuDe.find(y => y.id === +id); ten = String(ten || '').trim(); if (!c || !ten) return 'Chưa gõ tên'; c.ten = ten; luu(); return 'Đã đổi tên chủ đề'; };
  A.xoaChuDe = (id, xoa) => {
    const a = A_(); id = +id;
    if (+xoa) { a.cauTu.filter(x => x.l === id && x.ghi).forEach(x => tepXoa('cau:' + x.id)); a.cauTu = a.cauTu.filter(x => x.l !== id); }
    else a.cauTu.forEach(x => { if (x.l === id) x.l = 0; });
    if (a.chuyen) Object.keys(a.chuyen).forEach(k => { if (a.chuyen[k] === id) a.chuyen[k] = 0; });
    a.chuDe = a.chuDe.filter(c => c.id !== id); luu();
    return 'Đã xoá chủ đề';
  };
  A.batChuDe = (id, bat) => {
    id = +id;
    if (id === 0) A_().tam = !!+bat; else if (id === 1) A_().tri = !!+bat;
    else { const c = A_().chuDe.find(y => y.id === id); if (c) c.bat = !!+bat; }
    luu();
    return +bat ? 'Đã bật chủ đề' : 'Đã tắt chủ đề';
  };
  A.soCauGoi = () => 0;
  A.chonGoiCau = () => bao('Bản iPhone chưa nạp được gói câu .zip — dùng "+ Thêm câu" để dán câu vào');
  A.dongBo = () => JS({ bat: false });
  A.datDongBo = () => '';
  A.dongBoNgay = () => '';

  // Ghi âm lời nhắc
  A.ghiLoi = () => JS({ tt: GL.tt, nghe: GL.nghe, tuChoi: GL.tuChoi, quyen: GL.quyen, bao: GL.bao, dai: GL.dai, ms: GL.ms, muc: GL.muc, toiDa: TOI_DA });
  A.batGhiLoi = () => { batGhiLoi(); return 'Đang mở micro…'; };
  A.dungGhiLoi = () => dungGhiLoi();
  A.ngheLaiGhi = () => {
    if (!GL.blob) return 'Chưa có bản ghi';
    if (!GL.url) GL.url = URL.createObjectURL(GL.blob);
    GL.nghe = true;
    phatTep(auAs, GL.url).then(() => { GL.nghe = false; doi('ghiloi'); });
    return '';
  };
  A.thoiNgheGhi = () => { auAs.pause(); GL.nghe = false; doi('ghiloi'); };
  A.luuGhiLoi = (l, chu) => { luuGhiLoi(+l, chu); return ''; };
  A.boGhiLoi = () => { GL.blob = null; GL.tt = 0; GL.bao = ''; doi('ghiloi'); };
  A.roiGhiLoi = () => roiGhiLoi();

  // Thêm câu + giọng đọc
  A.soatCau = chu => JS(soatCau(chu));
  A.giong = tatCa => {
    napGiong();
    const viet = GIONGS.filter(v => /^vi/i.test(v.lang));
    const ds = (tatCa ? GIONGS : viet).map(v => ({ ten: v.name, ngonNgu: v.lang, mang: !v.localService, chon: S.giong.ten === v.name }));
    return JS({
      tt: window.speechSynthesis ? 2 : 3, loi: window.speechSynthesis ? '' : 'Trình duyệt này không có máy đọc chữ',
      mays: window.speechSynthesis ? [{ goi: 'ios', ten: 'Giọng đọc của iPhone', macDinh: true }] : [], mayThat: 'ios', tenMayThat: 'Giọng đọc của iPhone',
      soViet: viet.length, giongs: ds, coChon: !!S.giong.ten, soKhac: GIONGS.length - viet.length, toc: S.giong.toc, cao: S.giong.cao, giong: S.giong.ten,
      viec: VIEC, nguon: [{ i: 0, ten: 'Tải giọng tiếng Việt cho iPhone', mo: 'Cài đặt › Trợ năng › Nội dung được đọc › Giọng nói › Tiếng Việt › tải giọng Linh (bản Nâng cao nghe tự nhiên hơn).', cach: 'Tải xong quay lại đây, giọng mới tự hiện.', daCai: viet.length > 0, goi: 'ios' }]
    });
  };
  A.chonMay = () => 'Đang dùng giọng đọc của iPhone';
  A.chonGiong = ten => { S.giong.ten = ten || ''; luu(); };
  A.datGiong = (k, v) => { S.giong[k] = +v; luu(); };
  A.ngheThuGiong = (ten, cau) => {
    const cu = S.giong.ten; S.giong.ten = ten || '';
    noiChu(cau || 'Xin chào, đây là giọng đọc câu ánh sáng của bạn.');
    S.giong.ten = cu || ten || '';
    return 'Đang đọc thử';
  };
  A.thoiGiong = () => { if (window.speechSynthesis) speechSynthesis.cancel(); };
  A.nhaGiong = () => { };
  A.luuCau = (l, chu) => {
    const s = soatCau(chu);
    if (!s.moi) return 'Không có câu mới để lưu';
    s.cau.forEach((c, i) => A_().cauTu.push({ id: 't' + now() + '_' + i, l: +l, chu: c }));
    if (+l === 1) A_().tri = true;
    luu();
    VIEC.dang = false; VIEC.xong = s.moi; VIEC.tong = s.moi; VIEC.hong = false; VIEC.bao = 'Đã lưu ' + s.moi + ' câu vào ' + tenCD(+l) + ' — lúc phát, iPhone đọc bằng giọng đã chọn';
    setTimeout(() => doi('giong'), 50);
    return VIEC.bao;
  };
  A.huyLuuCau = () => { VIEC.dang = false; };
  A.moCaiDatGiong = () => bao('Mở Cài đặt › Trợ năng › Nội dung được đọc › Giọng nói');
  A.taiDuLieuGiong = () => bao('Cài đặt › Trợ năng › Nội dung được đọc › Giọng nói › Tiếng Việt');
  A.moApp = () => bao('Mở Cài đặt của iPhone để tải giọng');
  A.moNguonGiong = () => bao('Cài đặt › Trợ năng › Nội dung được đọc › Giọng nói › Tiếng Việt › Linh');

  window.App = new Proxy(A, {
    get(t, k) {
      if (k in t) return t[k];
      return function () { log('Chưa có hàm App.' + String(k)); return ''; };
    }
  });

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
  window.GADIO_NOI_BO = { S, P, EP, AS, NOI, log };
})();
