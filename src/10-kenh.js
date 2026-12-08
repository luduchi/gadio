
  /* ---------- Đài, kênh, show (ChuongTrinh, Kenh, KenhChon, DsShow, DaiChinh, YeuThich, TheGioi) ---------- */
  const VOH = 0, VOV = 1, DAI_TG = 8;
  const TEN_DAI = ['VOH', 'VOV', 'Capital', 'Heart', 'Classic FM', 'France Musique', 'WQXR', 'Swiss Classic'];
  const MO_TA_DAI = ['Đài Tiếng nói Nhân dân TP.HCM', 'Đài Tiếng nói Việt Nam', 'Hit Music · London', 'Feel Good · London',
    'Giao hưởng · London', 'Giao hưởng · Paris', 'Giao hưởng · New York', 'Giao hưởng · Zürich'];
  const HUY_DAI = ['VOH', 'VOV', 'CAP', 'HRT', 'CFM', 'FMU', 'WQXR', 'RSC'];
  const THU_TU_DAI = [0, 1, 4, 5, 6, 7, 2, 3];
  const MAU_DAI = ['#E0705C', '#B9524A', '#4F86C6', '#E07A9E', '#6A5ACD', '#3E7C8C', '#8E6BB0', '#C0392B'];
  const mauDai = d => d >= 0 && d < MAU_DAI.length ? MAU_DAI[d] : d === 9 ? '#7FA88A' : '#9C7A54';
  const MAU_TG = ['#C0392B', '#4F86C6', '#3E7C8C', '#8E6BB0', '#B5651D', '#6A8D3A', '#D35F8D', '#5A6E8C', '#9C7A54', '#2E8B7A'];
  function mauTG(id) { let h = 0; for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0; return MAU_TG[(h & 0x7fffffff) % MAU_TG.length]; }

  const VOHJ = 'https://1011337676.vnns.net/-eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.';
  const vohU = (b, p) => [VOHJ + b + '/htvc/' + p + '.adm.tms/playlist.m3u8'];
  const mp3MR = (dai, ma, ten, moTa) => ({ dai, id: ma, ten, moTa, urls: ['https://media-ssl.musicradio.com/' + ma] });
  const rf = (ma, ten, moTa) => ({ dai: 5, id: ma, ten, moTa, urls: ['https://icecast.radiofrance.fr/' + ma + '-midfi.mp3'] });
  const KENH = [
    { dai: 0, id: 'fm999mhz', ten: 'FM 99.9', moTa: 'VOH FM 99.9 MHz', urls: vohU('eyJ1cmkiOiIvaHR2Yy9WT0gtRk05OS45LmFkbS50bXMvIiwiZXhwIjoxOTI0OTI1MjI4fQ.zVLoKcCW3tFLySpEQHcYh11PHIxk2ZE1pj5P-GFIm1I-', 'VOH-FM99.9') },
    { dai: 0, id: 'fm956mhz', ten: 'FM 95.6', moTa: 'VOH FM 95.6 MHz', urls: vohU('eyJ1cmkiOiIvaHR2Yy9WT0gtRk05NS42LmFkbS50bXMvIiwiZXhwIjoxOTI0OTI1MjI4fQ.isr2nlUkXOPGSxT-KT8FcZQFCcXn58RZrCyqoB3zDGg-', 'VOH-FM95.6') },
    { dai: 0, id: 'fm877mhz', ten: 'FM 87.7', moTa: 'VOH FM 87.7 MHz', urls: vohU('eyJ1cmkiOiIvaHR2Yy9WT0gtRk04Ny43LmFkbS50bXMvIiwiZXhwIjoxOTI0OTI1MjI4fQ.uqGbd46T32wvTu5qrL2cOng9Vsf7ZHbSTE10PHpP2bE-', 'VOH-FM87.7') },
    { dai: 0, id: 'am610khz', ten: 'AM 610', moTa: 'VOH AM 610 KHz', urls: vohU('eyJ1cmkiOiIvaHR2Yy9WT0gtQU02MTAuYWRtLnRtcy8iLCJleHAiOjE5MjQ5MjUyMjh9.dAa1es3LlAVnvQ-oLGNBqfEI0yz7fPrjEML_rJAklMQ-', 'VOH-AM610') },
    { dai: 0, id: 'fm925mhz', ten: 'FM 92-92.5', moTa: 'VOH-M FM 92 - 92.5 MHz', urls: vohU('eyJ1cmkiOiIvaHR2Yy9WT0gtRk05Mi41LmFkbS50bXMvIiwiZXhwIjoxOTI0OTI1MjI4fQ.u5XcdU9KljAz3HgehDbCBbNEvSzWNAQTEKkU-DwH2K8-', 'VOH-FM92.5') },
    { dai: 1, id: 'vov1', ten: 'VOV1', moTa: 'VOV1 · Thời sự', urls: ['https://audio-lss.vov.vn/live/vov1.m3u8', 'https://stream.vovlive.vn/vovlive/vov1vov5Vietnamese.sdp_aac/playlist.m3u8'] },
    { dai: 1, id: 'vov2', ten: 'VOV2', moTa: 'VOV2 · Văn hoá – Xã hội', urls: ['https://audio-lss.vov.vn/live/vov2.m3u8', 'https://stream.vovlive.vn/vovlive/vov2.sdp_aac/playlist.m3u8'] },
    { dai: 1, id: 'vov3', ten: 'VOV3', moTa: 'VOV3 · Âm nhạc', urls: ['https://audio-lss.vov.vn/live/vov3.m3u8', 'https://stream.vovlive.vn/vovlive/vov3.sdp_aac/playlist.m3u8'] },
    { dai: 1, id: 'vov4', ten: 'VOV4', moTa: 'VOV4 · Dân tộc', urls: ['https://audio-lss.vov.vn/live/vov4.m3u8'] },
    { dai: 1, id: 'vov5', ten: 'VOV5', moTa: 'VOV5 · Đối ngoại', urls: ['https://audio-lss.vov.vn/live/vov5.m3u8'] },
    { dai: 1, id: 'vov247', ten: 'VOV24/7', moTa: 'VOV24/7 · English', urls: ['https://audio-lss.vov.vn/live/vov24_7.m3u8', 'https://stream.vovlive.vn/vovlive/vov247vov5English.sdp_aac/playlist.m3u8'] },
    { dai: 1, id: 'gthn', ten: 'VOV GT Hà Nội', moTa: 'VOV Giao thông Hà Nội', urls: ['https://play.vovgiaothong.vn/live/gthn/playlist.m3u8', 'https://audio-lss.vov.vn/live/giao_thong_ha_noi.m3u8'] },
    { dai: 1, id: 'gthcm', ten: 'VOV GT TP.HCM', moTa: 'VOV Giao thông TP.HCM', urls: ['https://play.vovgiaothong.vn/live/gthcm/playlist.m3u8', 'https://stream.vovlive.vn/vovlive/vovGTHCM.sdp_aac/playlist.m3u8'] },
    { dai: 1, id: 'mekong', ten: 'VOV Mekong', moTa: 'VOV Mekong FM', urls: ['https://play.vovgiaothong.vn/live/mekong/playlist.m3u8'] },
    mp3MR(2, 'CapitalMP3', 'Capital UK', 'Capital · No.1 Hit Music'),
    mp3MR(2, 'CapitalXTRANationalMP3', 'Capital XTRA', 'Capital XTRA · Hip-hop, R&B'),
    mp3MR(2, 'CapitalDanceMP3', 'Capital Dance', 'Capital Dance'),
    mp3MR(2, 'CapitalChillMP3', 'Capital Chill', 'Capital Chill'),
    mp3MR(3, 'HeartUKMP3', 'Heart UK', 'Heart · Feel Good'),
    mp3MR(3, 'HeartLondonMP3', 'Heart London', 'Heart London'),
    mp3MR(3, 'Heart70sMP3', 'Heart 70s', 'Heart 70s'),
    mp3MR(3, 'Heart80sMP3', 'Heart 80s', 'Heart 80s'),
    mp3MR(3, 'Heart90sMP3', 'Heart 90s', 'Heart 90s'),
    mp3MR(3, 'Heart00sMP3', 'Heart 00s', 'Heart 00s'),
    mp3MR(3, 'HeartDanceMP3', 'Heart Dance', 'Heart Dance'),
    mp3MR(3, 'HeartXmasMP3', 'Heart Xmas', 'Heart Christmas'),
    mp3MR(4, 'ClassicFMMP3', 'Classic FM', "Classic FM · The World's Greatest Music"),
    mp3MR(4, 'ClassicFMCalmMP3', 'Classic FM Calm', 'Classic FM Calm · nhẹ, thư giãn'),
    mp3MR(4, 'ClassicFMMoviesMP3', 'Classic FM Movies', 'Classic FM Movies · nhạc phim'),
    rf('francemusique', 'France Musique', 'France Musique · Radio France'),
    rf('francemusiqueclassiqueplus', 'Classique Plus', 'France Musique · Classique Plus'),
    rf('francemusiquebaroque', 'Baroque', 'France Musique · Baroque'),
    rf('francemusiqueopera', 'Opéra', 'France Musique · Opéra'),
    rf('francemusiqueconcertsradiofrance', 'Concerts', 'France Musique · Concerts Radio France'),
    { dai: 6, id: 'wqxr', ten: 'WQXR', moTa: 'WQXR 105.9 · New York', urls: ['https://stream.wqxr.org/wqxr'] },
    { dai: 6, id: 'operavore', ten: 'Operavore', moTa: 'WQXR Operavore · opera', urls: ['https://stream.wqxr.org/operavore'] },
    { dai: 7, id: 'rsc', ten: 'Swiss Classic', moTa: 'Radio Swiss Classic', urls: ['https://stream.srg-ssr.ch/srgssr/rsc_de/mp3/128', 'https://stream.srg-ssr.ch/m/rsc_de/mp3_128'] }
  ];
  const KENH_CHON = [
    { dai: DAI_TG, id: '96225a38-0601-11e8-ae97-52543be04c81', ten: "1.FM - Otto's Baroque Music Radio", moTa: 'Nhạc thính phòng cả ngày, bà bầu và trẻ em nghe càng tốt kkkk',
      urls: ['https://strm112.1.fm/baroque_mobile_mp3', 'http://strm112.1.fm/baroque_mobile_mp3'], nuoc: 'CH' },
    { dai: DAI_TG, id: '01042cd5-5fa0-4667-a023-283cb8aafc92', ten: 'Top Hits', moTa: 'Nhạc Mỹ mới, ngon hơn Spotify vì có biên tập viên chọn dùm kkkk',
      urls: ['https://api.onlyhit.us/tophits', 'https://cdn.onlyhitsradio.net/tophits'], nuoc: 'US' },
    { dai: DAI_TG, id: 'ae209b3a-d20a-48f2-b303-22d68e385bf4', ten: 'Absolut Relax', moTa: 'Kênh tui thích nhất, vì nhạc vibe tích cực được lựa chọn qua đôi tai của biên tập viên âm nhạc',
      urls: ['https://absolut-relax.live-sm.absolutradio.de/absolut-relax/stream/aacp?maxvbr=3', 'https://absolut-relax.live-sm.absolutradio.de/absolut-relax', 'https://edge19.live-sm.absolutradio.de/absolut-relax/stream/aacp'], nuoc: 'DE' },
    { dai: DAI_TG, id: 'd1a54d2e-623e-4970-ab11-35f7b56c5ec3', ten: 'Classic Vinyl HD', moTa: 'Chỗ phát nhạc xưa Mỹ, tui ghiền lắm kkk',
      urls: ['https://icecast.walmradio.com:8443/classic'], nuoc: 'US' }
  ];
  const laTG = k => k && k.dai === DAI_TG;
  const huyK = k => k.dai >= 0 && k.dai < HUY_DAI.length ? HUY_DAI[k.dai] : (k.nuoc || 'WEB');
  function huyKenh(k) {
    if (k.dai === VOH) return k.ten.substring(k.ten.indexOf(' ') + 1);
    if (k.dai === VOV) return k.ten.startsWith('VOV GT') ? 'GT' : k.ten.length <= 6 ? k.ten : 'VOV';
    return huyK(k);
  }
  const kenhCua = d => KENH.filter(k => k.dai === d);
  const KCACHE = {}; // kênh thế giới gặp khi tìm
  function kenhTheoId(id) {
    if (!id) return null;
    return KENH.find(k => k.id === id) || KENH_CHON.find(k => k.id === id) || S.theGioi.find(k => k.id === id) || KCACHE[id] || null;
  }
  const kenhChonCo = id => KENH_CHON.some(k => k.id === id);
  const gonTen = s => boDau(s).replace(/[^a-z0-9]/g, '');
  const kenhChonTrung = k => !!k && (kenhChonCo(k.id) || KENH_CHON.some(c => gonTen(c.ten) === gonTen(k.ten)));

  /* Show (ChuongTrinh) */
  const SHOW = DS.show.map(x => {
    const dai = x.d != null ? x.d : x.nguon === 'voh' ? 0 : x.nguon === 'vov' ? 1 : x.dai;
    return { dai, id: x.s, kenh: x.nhom, ten: x.ten, trang: x.trang || x.id || '', guid: x.guid || '', nguon: x.nguon };
  });
  const SHOW_MAP = {};
  SHOW.forEach(s => { SHOW_MAP[s.id] = s; });
  const showCua = d => SHOW.filter(s => s.dai === d);
  const kenhDu = c => c.dai === VOH ? 'VOH ' + c.kenh : TEN_DAI[c.dai] + ' · ' + c.kenh;
  const huyShow = c => c.dai === VOH ? (c.kenh.startsWith('AM') ? 'AM' : 'FM') : c.dai === VOV ? 'VOV' : 'POD';
  function laBxh(ten) {
    const t = ' ' + boDau(ten) + ' ';
    if (t.indexOf('xep hang') >= 0 || t.indexOf('lan song xanh') >= 0 || t.indexOf('billboard') >= 0) return true;
    return t.split(/[^a-z0-9]+/).some(w => w === 'top' || w === 'hit' || w === 'hits' || w === 'chart' || w === 'charts');
  }
  const NGUON_DAI = d => d === VOH ? 'bản sẵn trong app · tập mới cập nhật mỗi 6 giờ' : d === VOV ? 'bản sẵn trong app (VOV+ và vovlive.vn) · tập mới cập nhật mỗi 6 giờ' : 'podcast chọn sẵn trong app';

  /* Yêu thích (YeuThich) — khoá: k<id kênh> | s<id show> */
  const ytCo = kh => S.yt[kh] != null;
  const ytLuc = kh => S.yt[kh] || 0;
  function ytDao(kh) { if (ytCo(kh)) { delete S.yt[kh]; luu(); return false; } S.yt[kh] = now(); luu(); return true; }

  /* Thứ tự các đài ở màn đầu (DaiChinh) — ▶ Radio trên iPhone mở YouTube ngoài */
  const KHOA_YT = 'yt';
  const khoaDai = d => 'd' + d;
  function hopLeKhoa(k) {
    if (k === KHOA_YT) return true;
    if (!k || k.length < 2) return false;
    if (k[0] === 'k') return true;
    if (k[0] !== 'd') return false;
    const d = +k.slice(1);
    return d >= 0 && d < TEN_DAI.length;
  }
  function daiMacDinh() {
    const v = [];
    let i = 0;
    for (; i < THU_TU_DAI.length; i++) { v.push(khoaDai(THU_TU_DAI[i])); if (THU_TU_DAI[i] === VOV) { i++; break; } }
    v.push(KHOA_YT);
    KENH_CHON.forEach(k => v.push('k' + k.id));
    KENH.filter(k => ytCo('k' + k.id) && v.indexOf('k' + k.id) < 0).sort((a, b) => ytLuc('k' + a.id) - ytLuc('k' + b.id)).forEach(k => v.push('k' + k.id));
    for (; i < THU_TU_DAI.length; i++) v.push(khoaDai(THU_TU_DAI[i]));
    return v;
  }
  function daiChinh() {
    if (!S.daiChinh) { S.daiChinh = daiMacDinh(); luu(); }
    const v = S.daiChinh.filter((k, i, a) => hopLeKhoa(k) && a.indexOf(k) === i);
    for (let i = 0; i < THU_TU_DAI.length; i++) {
      const k = khoaDai(THU_TU_DAI[i]);
      if (v.indexOf(k) >= 0) continue;
      let sau = -1;
      for (let j = i - 1; j >= 0 && sau < 0; j--) sau = v.indexOf(khoaDai(THU_TU_DAI[j]));
      v.splice(sau + 1, 0, k);
    }
    if (v.indexOf(KHOA_YT) < 0) v.splice(v.indexOf(khoaDai(VOV)) + 1, 0, KHOA_YT);
    S.daiChinh = v;
    return v;
  }
  const daiCo = kh => daiChinh().indexOf(kh) >= 0;
  function choChenDai() {
    const v = daiChinh();
    for (let i = v.length - 1; i >= 0; i--) if (v[i][0] === 'k' || v[i] === KHOA_YT) return i + 1;
    const i = v.indexOf(khoaDai(VOV));
    return i >= 0 ? i + 1 : v.length;
  }
  function daiDao(k) {
    const kh = 'k' + k.id, v = daiChinh();
    const i = v.indexOf(kh);
    let moi;
    if (i >= 0) {
      v.splice(i, 1); moi = false;
      const j = S.daiThem.indexOf(kh);
      if (j >= 0) { S.daiThem.splice(j, 1); if (tgCo(k.id)) tgBo(k.id); }
      if (ytCo(kh)) delete S.yt[kh];
    } else {
      v.splice(choChenDai(), 0, kh); moi = true;
      if (laTG(k) && !kenhChonCo(k.id) && !tgCo(k.id)) { tgThem(k); if (tgCo(k.id) && S.daiThem.indexOf(kh) < 0) S.daiThem.push(kh); }
      if (!ytCo(kh)) S.yt[kh] = now();
    }
    luu();
    log(moi ? 'Gắn sao một kênh (vào nhóm Các đài)' : 'Bỏ sao một kênh (rời nhóm Các đài)');
    return moi;
  }
  function daiBoKenh(id) {
    const kh = 'k' + id, v = daiChinh(), i = v.indexOf(kh);
    if (i < 0) return;
    v.splice(i, 1);
    const j = S.daiThem.indexOf(kh); if (j >= 0) S.daiThem.splice(j, 1);
    if (ytCo(kh)) delete S.yt[kh];
    luu();
  }
  function daiDatThuTu(moi) {
    const cu = daiChinh();
    const v = [];
    moi.forEach(k => { if (k && cu.indexOf(k) >= 0 && v.indexOf(k) < 0) v.push(k); });
    if (!v.length) return false;
    cu.forEach((k, i) => {
      if (v.indexOf(k) >= 0) return;
      let sau = -1;
      for (let j = i - 1; j >= 0 && sau < 0; j--) sau = v.indexOf(cu[j]);
      v.splice(sau + 1, 0, k);
    });
    S.daiChinh = v; luu();
    return true;
  }

  /* Đài thế giới đã thêm (TheGioi) */
  const TOI_DA_THEM = 60;
  const tgCo = id => S.theGioi.some(k => k.id === id);
  function tgThem(k) {
    if (tgCo(k.id)) return 'Đã có "' + k.ten + '" ở màn đầu rồi';
    if (S.theGioi.length >= TOI_DA_THEM) return 'Đã đủ ' + TOI_DA_THEM + ' đài — bỏ bớt rồi thêm';
    S.theGioi.push({ dai: DAI_TG, id: k.id, ten: k.ten, moTa: k.moTa, urls: k.urls.slice(), nuoc: k.nuoc || '' });
    luu();
    return 'Đã thêm "' + k.ten + '" vào màn đầu';
  }
  function tgBo(id) {
    const i = S.theGioi.findIndex(k => k.id === id);
    if (i < 0) return 'Không thấy đài';
    const k = S.theGioi.splice(i, 1)[0];
    luu();
    return 'Đã bỏ "' + k.ten + '" khỏi màn đầu';
  }
  function tgLenDau(id) { const i = S.theGioi.findIndex(k => k.id === id); if (i > 0) { S.theGioi.unshift(S.theGioi.splice(i, 1)[0]); luu(); } }
  const tgViTri = id => S.theGioi.findIndex(k => k.id === id);
  function kimKenh(k) {
    if (laTG(k)) { const i = tgViTri(k.id), n = S.theGioi.length; return i >= 0 ? (i + 1) / (n + 1) : 0.5; }
    if (k.dai === VOH) {
      const f = parseInt(k.id.replace(/\D/g, ''), 10) / 10;
      return f >= 88 && f <= 108 ? (f - 88) / 20 : 0.5;
    }
    const ds = kenhCua(k.dai), i = ds.indexOf(k);
    return i >= 0 ? (i + 1) / (ds.length + 1) : 0.5;
  }

  /* Chuyển dữ liệu từ bản iPhone 1.0 (chạy trước khi có mã nguồn mới) */
  function chuyenTuBanCu() {
    if (!CU) return;
    try {
      const doiK = { voh999: 'fm999mhz', voh956: 'fm956mhz', voh877: 'fm877mhz', voh925: 'fm925mhz', voh610: 'am610khz', vovgthcm: 'gthcm', vovgthn: 'gthn', vovmekong: 'mekong', swissclassic: 'rsc' };
      (CU.yt || []).forEach(kh => {
        if (kh[0] === 's') S.yt[kh] = now();
        else if (kh[0] === 'k') { const id = doiK[kh.slice(1)] || kh.slice(1); if (kenhTheoId(id)) S.yt['k' + id] = now(); }
      });
      (CU.theGioi || []).forEach(w => { if (w && w.k && w.url) S.theGioi.push({ dai: DAI_TG, id: w.k.replace(/^w/, ''), ten: w.ten, moTa: w.mo || '', urls: [w.url], nuoc: '' }); });
      (CU.ghiChu || []).forEach(g => {
        const id = +String(g.id).replace(/\D/g, '') || now();
        S.ghiChu.push({ id, chu: g.chu || '', trucTiep: !!g.k, kenhId: doiK[g.k] || g.k || '', tenKenh: g.nguon || '', dangPhat: '', dai: g.k ? -1 : (g.s ? (SHOW_MAP[g.s] || {}).dai : -1),
          uniq: g.u || '', showId: g.s || 0, tenShow: '', tieuDe: g.ep ? g.ep.t : '', url: g.ep ? g.ep.a || '' : '', viTri: g.u ? (g.ms || 0) : -1, nguonCu: g.nguon || '' });
      });
      if (CU.tk) S.tk = Object.assign(S.tk, CU.tk, { batDau: 0 });
      if (CU.tron) S.tron = Object.assign(S.tron, CU.tron);
      if (CU.thu) S.thu = Object.assign(S.thu, CU.thu);
      if (CU.giong) S.giong = Object.assign(S.giong, CU.giong);
      if (CU.vt) Object.keys(CU.vt).forEach(u => { S.vt[u] = [CU.vt[u], CU.daNghe && CU.daNghe[u] ? 1 : 0]; });
      S.chuyenCu = CU.as || null; // ánh sáng chuyển ở phần ánh sáng
      log('Đã chuyển dữ liệu từ bản iPhone 1.0');
    } catch (x) { log('Chuyển dữ liệu bản cũ hỏng: ' + x.message); }
    luu();
  }
  chuyenTuBanCu();
