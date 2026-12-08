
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
