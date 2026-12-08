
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
