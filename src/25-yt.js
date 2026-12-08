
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
