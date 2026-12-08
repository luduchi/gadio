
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
