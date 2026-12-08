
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
