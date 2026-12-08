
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
