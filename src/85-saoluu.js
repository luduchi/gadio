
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
