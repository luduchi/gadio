
  /* ---------- Danh sách tập của show (DsTap) ---------- */
  // tập: { u, t, mo, a (tệp tiếng), q (mã VOH), ngay 'yyyy-mm-dd…', giay }
  const EP = {};
  const thoiLuong = s => s >= 3600 ? Math.floor(s / 3600) + ' giờ' + (Math.round(s / 60) % 60 ? ' ' + Math.round(s / 60) % 60 + ' phút' : '') : Math.max(1, Math.round(s / 60)) + ' phút';
  const ngayHien = n => n && n.length >= 10 ? n.substr(8, 2) + '/' + n.substr(5, 2) + '/' + n.substr(0, 4) : '';
  function isoVn(ts) { const d = new Date(ts + 7 * 3600e3); return d.toISOString().slice(0, 19); }
  function dsTap(s) { return EP[s] || (EP[s] = { ds: [], trang: 0, tongTrang: 1, tong: 0, dangTai: false, tt: 'Đang mở…', luc: 0 }); }
  function ganTap(sh, t) {
    const d = dsTap(sh.id);
    let x = d.ds.find(y => y.u === t.u);
    if (!x) { x = Object.assign({}, t); d.ds.push(x); }
    return x;
  }
  function tapTuTep(x) {
    const ngay = x.ts ? isoVn(x.ts) : x.ngay || '';
    let giay = x.giay || 0;
    if (!giay && x.mo) { const m = /(\d+) giờ(?: (\d+) phút)?|(\d+) phút/.exec(x.mo); if (m) giay = m[3] ? +m[3] * 60 : (+m[1] * 3600 + (+m[2] || 0) * 60); }
    return { u: x.u, t: x.t, a: x.a || '', q: x.q || '', ngay, giay };
  }
  function vohSangTap(x) {
    const m = /-([A-Za-z0-9=]+)\.html$/.exec(x.slug || '');
    const ts = Date.parse((x.broadcastTime || x.publishedDate || '') + '+07:00') || 0;
    return { u: 'voh' + (x.idNew || x.id), q: m ? m[1] : '', t: x.title, a: x.audioUrl || '', ngay: ts ? isoVn(ts) : '', giay: x.duration || 0 };
  }
  async function taiTap(sh, them) {
    const c = dsTap(sh.id);
    if (c.dangTai) return;
    c.dangTai = true;
    if (!c.ds.length) c.tt = 'Đang hỏi đài danh sách tập…';
    doi('tap');
    try {
      if (sh.nguon === 'voh') await taiVoh(sh, c, them);
      else if (sh.nguon === 'rss') await taiRss(sh, c);
      else await taiTep(sh, c);
    } catch (x) {
      log('Tải tập ' + sh.ten + ' hỏng: ' + x.message);
      c.tt = c.ds.length ? 'Chưa làm mới được — đang xem bản cũ' : 'Chưa lấy được danh sách tập — kiểm tra mạng rồi bấm làm mới';
    }
    c.dangTai = false; c.luc = now();
    doi('tap');
  }
  async function taiTep(sh, c) {
    const r = await fetch('data/ep/' + sh.id + '.json', { cache: 'no-cache' });
    if (!r.ok) { c.tt = 'Danh sách tập của show này đang được cập nhật — quay lại sau ít phút'; return; }
    const j = await r.json();
    c.ds = (j.ds || []).map(tapTuTep); c.trang = 1; c.tongTrang = 1; c.tong = c.ds.length;
    c.tt = c.ds.length ? c.ds.length + ' tập · cập nhật ' + ngayGio(j.cap) : 'Show này chưa có tập nào';
  }
  let vohTrucTiep = null; // null: chưa thử; true: gọi thẳng được; false: dùng bản cập nhật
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
        c.tt = c.ds.length + '/' + c.tong + ' tập · lấy thẳng từ VOH lúc ' + gioChu(new Date());
        return;
      } catch (x) { log('VOH không cho gọi thẳng (' + x.message + ') → dùng bản cập nhật'); vohTrucTiep = false; }
    }
    if (!them) await taiTep(sh, c);
  }
  async function taiRss(sh, c) {
    let xml = '';
    try { const r = await fetch(sh.trang); if (r.ok) xml = await r.text(); } catch (x) { log('Podcast không cho gọi thẳng: ' + x.message); }
    if (!xml) { await taiTep(sh, c); return; }
    const d = new DOMParser().parseFromString(xml, 'text/xml');
    const ds = [];
    d.querySelectorAll('item').forEach(it => {
      const enc = it.querySelector('enclosure');
      if (!enc) return;
      const t = ((it.querySelector('title') || {}).textContent || '').trim();
      const ts = Date.parse((it.querySelector('pubDate') || {}).textContent || '') || 0;
      let giay = 0;
      const du = it.getElementsByTagName('itunes:duration')[0];
      if (du) giay = du.textContent.split(':').map(Number).reduce((a, b) => a * 60 + b, 0) || 0;
      const a = enc.getAttribute('url') || '';
      if (t && a) ds.push({ u: 'r' + a.slice(-60), a, t, ngay: ts ? isoVn(ts) : '', giay });
    });
    c.ds = ds.slice(0, 200); c.trang = 1; c.tongTrang = 1; c.tong = c.ds.length;
    c.tt = c.ds.length + ' tập · lấy thẳng từ podcast lúc ' + gioChu(new Date());
  }

  /* ---------- Tải tập về máy (TaiVe) ---------- */
  const CHO = 0, DANG = 1, XONG = 2, DUNG = 3, LOI_TAI = 4;
  const DANG_TAI = {};
  function taiThem(c, t) {
    let m = S.tai.find(x => x.u === t.u);
    if (m && m.tt === XONG) return 'Tập này đã tải về máy rồi';
    if (m && (m.tt === DANG || m.tt === CHO)) return 'Đang tải tập này';
    if (!m) { m = { u: t.u, s: c.id, dai: c.dai, t: t.t, tenShow: c.ten, a: t.a || '', q: t.q || '', ngay: t.ngay || '', giay: t.giay || 0, tt: CHO, loi: '', daTai: 0, co: 0, tong: 0 }; S.tai.push(m); }
    m.tt = CHO; m.loi = '';
    luu(); chayTai(m);
    return 'Đang tải "' + t.t + '" về máy — giữ app mở tới khi xong';
  }
  const phanTram = m => m.tong > 0 ? Math.min(100, Math.floor(m.daTai * 100 / m.tong)) : -1;
  async function chayTai(m) {
    if (DANG_TAI[m.u]) return;
    const ac = new AbortController();
    DANG_TAI[m.u] = ac;
    m.tt = DANG; m.loi = ''; doi('tai');
    try {
      const url = m.a || await layAudioVoh(m);
      if (!url) throw new Error('không có tệp tiếng');
      m.a = url;
      const r = await fetch(url, { signal: ac.signal });
      if (!r.ok) throw new Error('đài trả ' + r.status);
      m.tong = +r.headers.get('content-length') || 0;
      const rd = r.body.getReader(); const phan = []; let lan = 0;
      m.daTai = 0;
      for (; ;) {
        const { done, value } = await rd.read();
        if (done) break;
        phan.push(value); m.daTai += value.length;
        if (++lan % 40 === 0) { doi('tai'); doi('phat'); }
      }
      await tepGhi('tai:' + m.u, new Blob(phan, { type: r.headers.get('content-type') || 'audio/mpeg' }));
      m.tt = XONG; m.co = m.daTai;
      log('Tải xong "' + m.t + '" (' + co(m.co) + ')');
    } catch (e) {
      m.tt = e.name === 'AbortError' ? DUNG : LOI_TAI;
      m.loi = e.name === 'AbortError' ? '' : (/Failed to fetch|Load failed|NetworkError|TypeError/i.test(e.message + e.name) ? 'đài không cho tải bằng trình duyệt — vẫn nghe trực tuyến được' : e.message);
      log('Tải "' + m.t + '" hỏng: ' + e.message);
    }
    delete DANG_TAI[m.u];
    luu(); doi('tai'); doi('phat');
  }
  function taiXoa(u) {
    const ac = DANG_TAI[u]; if (ac) ac.abort();
    S.tai = S.tai.filter(x => x.u !== u);
    quenUrl('tai:' + u); tepXoa('tai:' + u);
    luu(); doi('tai');
  }
  const taiTheoUniq = u => S.tai.find(x => x.u === u);
  const chuTai = m => !m ? '' : m.tt === XONG ? 'xong' : m.tt === DANG ? (phanTram(m) >= 0 ? phanTram(m) + '%' : 'đang tải') : 'chờ';
