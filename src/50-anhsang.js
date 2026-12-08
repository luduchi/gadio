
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
