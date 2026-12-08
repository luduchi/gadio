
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
