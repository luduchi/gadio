'use strict';

(function () {
  const A = window.App;
  const $ = (s, r) => (r || document).querySelector(s);
  const man = $('#man'), mini = $('#mini'), che = $('#che'), baoEl = $('#bao');
  const e = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const J = s => { try { return JSON.parse(s || '{}'); } catch (x) { return {}; } };

  const sv = d => '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>';
  const IC = {
    lui: sv('<path d="M15 5 8 12l7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'),
    sao: sv('<path d="M12 2.8l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.6l-5.4 2.9 1.1-6.1L3.2 9.2l6.1-.8z" fill="#E0A800" stroke="#C2185B" stroke-width="1"/>'),
    saoRong: sv('<path d="M12 2.8l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.6l-5.4 2.9 1.1-6.1L3.2 9.2l6.1-.8z" fill="none" stroke="#96727F" stroke-width="1.6"/>'),
    phat: sv('<path d="M8 5l11 7-11 7z" fill="currentColor"/>'),
    tam: sv('<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/>'),
    dung: sv('<rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor"/>'),
    lai: sv('<path d="M4.6 12.2a7.4 7.4 0 1 0 2.3-5.5" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/><path d="M4.4 3.6v4.8h4.8" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>'),
    lui30: sv('<path d="M11 6 4 12l7 6zM20 6l-7 6 7 6z" fill="currentColor"/>'),
    toi30: sv('<path d="M13 6l7 6-7 6zM4 6l7 6-7 6z" fill="currentColor"/>'),
    hen: sv('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" fill="currentColor"/>'),
    tai: sv('<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'),
    menu: sv('<circle cx="12" cy="5.5" r="2" fill="currentColor"/><circle cx="12" cy="12" r="2" fill="currentColor"/><circle cx="12" cy="18.5" r="2" fill="currentColor"/>'),
    tim: sv('<circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M15 15l5 5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>'),
    lamMoi: sv('<path d="M19 8a8 8 0 1 0 1 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M20 3v5h-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'),
    xoa: sv('<path d="M5 7h14M10 7V4.5h4V7M7 7l1 13h8l1-13" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'),
    dau: sv('<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" fill="currentColor"/>'),
    but: sv('<path d="M4 20l1-4.5L15.5 5a2 2 0 0 1 2.8 0l.7.7a2 2 0 0 1 0 2.8L8.5 19z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M13.5 7l3.5 3.5" stroke="currentColor" stroke-width="2"/>'),
    gui: sv('<path d="M4 12l16-8-6 16-2.5-6.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'),
    song: sv('<path d="M2 12c2.5-5 4.5-5 7 0s4.5 5 7 0 4.5-5 6 0" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'),
    sang: sv('<circle cx="12" cy="12" r="4.2" fill="currentColor"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'),
    loa: sv('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'),
    mic: sv('<rect x="9" y="2.5" width="6" height="11.5" rx="3" fill="currentColor"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>')
  };

  let stack = [{ ten: 'chinh' }];
  const hienTai = () => stack[stack.length - 1];
  function di(ten, tham) {
    hienTai().cuon = window.scrollY;
    stack.push(Object.assign({ ten }, tham || {}));
    ve(true);
  }
  function lui() {
    if (dongChao()) return true;
    if (dongHop()) return true;
    if (hienTai().ten === 'mo') { roiMo(); return true; }
    if (stack.length > 1) {
      stack.pop();
      ve(true, hienTai().cuon || 0);
      return true;
    }
    return false;
  }

  function roiMo() {
    if (stack.length > 1) {
      stack.pop();
      ve(true, hienTai().cuon || 0);
    } else veChinh();
  }
  function veChinh() {
    stack = [{ ten: 'chinh' }];
    ve(true);
  }

  let dangThu = false;
  function thu(co, epGui) {
    if (co === dangThu && !epGui) return;
    dangThu = co;
    A.thuOn(co);
  }

  window.RB = {
    quayLai: () => lui(),

    hienLai: () => { if (!$('#oGhi')) ve(false); veMini(); if (hienTai().ten === 'on') thu(true, true); RB.chao(); },

    moNgauNhien: () => {
      const g = $('#oGhi') ? {} : J(A.ghiChuNgauNhien());
      if (!g.id) { RB.hienLai(); return; }
      if (hienTai().ten === 'mo') { hienTai().gc = g; ve(true); }
      else di('mo', { gc: g });
      veMini();
    },
    toi: ten => { if (hienTai().ten !== ten) { stack = [{ ten: 'chinh' }, { ten }]; ve(true); } else { ve(false); veMini(); } },
    vien: (t, b) => {
      document.documentElement.style.setProperty('--tren', t + 'px');
      document.documentElement.style.setProperty('--duoi', b + 'px');
      if (chaoMo()) vuaChao();
    },
    doi: loai => doi(loai),
    bao: s => bao(s)
  };

  const MAY_ANH = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" '
    + 'stroke-linejoin="round"><path d="M4 8h3l1.6-2.2h6.8L17 8h3v11H4z"/><circle cx="12" cy="13.2" r="3.6"/></svg>';
  const LOI_CHAO = 'Có thích thì <span class="chao-chup" data-chao="chup">bấm vào đây để ' + MAY_ANH + ' màn hình lại</span> đi, đừng có '
    + 'để dành cái gì tốt đẹp cho tương lai. Chúng ta chỉ có <b>giây phút này</b> để tận hưởng mà thôi. Chưa chắc gặp lại câu này lần '
    + 'hai đâu, nên thích thì nên <b class="chao-hup" data-chao="chup">húp</b> liền nhen.';
  let chaoEl = null;
  function dungChao() {
    if (chaoEl) return chaoEl;
    const song = '<svg class="chao-song" viewBox="0 0 520 520" aria-hidden="true"><g fill="none" stroke="#E2709E" stroke-opacity=".22">'
      + [70, 120, 175, 235].map((r, i) => '<circle cx="260" cy="58" r="' + r + '" stroke-width="' + (2.2 - i * .4).toFixed(1) + '"/>').join('')
      + '</g></svg>';
    chaoEl = document.createElement('div');
    chaoEl.id = 'chao';
    chaoEl.className = 'an';
    chaoEl.setAttribute('role', 'dialog');
    chaoEl.innerHTML = song + '<div class="chao-logo"><img src="chao/logo.png" alt=""></div><div class="chao-ngay"></div>'
      + '<div class="chao-giua"><div class="chao-dan"></div><div class="chao-khoi"><div class="chao-ngoac">“</div><p class="chao-cau"></p></div>'
      + '<div class="chao-dan chao-dan2"></div><p class="chao-loi">' + LOI_CHAO + '</p><div class="chao-dan"></div></div>'
      + '<div class="chao-ky"></div>'
      + '<div class="chao-duoi"><button class="chao-nut" data-chao="vao">' + IC.phat + 'Vào chốn bình an</button></div>';
    chaoEl.addEventListener('click', ev => {
      const b = ev.target.closest('[data-chao]');
      if (!b) return;
      if (b.dataset.chao === 'chup') A.chupChao();
      else if (b.dataset.chao === 'vao') { A.vaoChonBinhAn(); dongChao(); }
    });
    document.body.appendChild(chaoEl);
    return chaoEl;
  }
  function chaoMo() { return !!chaoEl && !chaoEl.classList.contains('an'); }
  function dongChao() {
    if (!chaoMo()) return false;
    chaoEl.classList.add('an');
    chaoEl.classList.remove('chao-anh');
    A.dongChao();
    veMini();
    return true;
  }

  function vuaChao() {
    const p = $('.chao-cau', chaoEl), g = $('.chao-giua', chaoEl);
    p.style.fontSize = '';
    let co = parseFloat(getComputedStyle(p).fontSize) || 26;
    for (let i = 0; i < 16 && g.scrollHeight > g.clientHeight + 1 && co > 15; i++) {
      co -= 1;
      p.style.fontSize = co + 'px';
    }
  }
  RB.chao = () => {
    if (!A.manChao) return;
    const o = J(A.manChao());
    if (!o.cau) return;
    const c = dungChao();
    $('.chao-ngay', c).textContent = o.chao || '';
    $('.chao-cau', c).textContent = o.cau;
    $('.chao-ky', c).textContent = o.ky || '';
    c.classList.remove('chao-anh');
    c.classList.remove('an');
    vuaChao();
  };
  RB.chaoAnh = co => { if (chaoEl) { chaoEl.classList.toggle('chao-anh', !!co); if (!co) vuaChao(); } };
  window.addEventListener('resize', () => { if (chaoMo()) vuaChao(); });

  let henBao = 0;
  function bao(s) {
    if (!s) return;
    baoEl.textContent = s;
    baoEl.classList.add('hien');
    clearTimeout(henBao);
    henBao = setTimeout(() => baoEl.classList.remove('hien'), 2600);
  }

  function hop(tieuDe, loiDan, nuts) {
    let h = '<div class="hop" role="dialog">';
    if (tieuDe) h += '<h2>' + e(tieuDe) + '</h2>';
    if (loiDan) h += '<p>' + e(loiDan) + '</p>';
    nuts.forEach((n, i) => { h += '<button class="nut' + (n.dam ? ' dam' : '') + '" data-hop="' + i + '">' + (n.ic || '') + e(n.chu) + '</button>'; });
    h += '<button class="nut giua-chu" data-hop="-1">Thôi</button></div>';
    che.innerHTML = h;
    che.classList.remove('an');
    che.onclick = ev => {
      const b = ev.target.closest('[data-hop]');
      if (!b && ev.target !== che) return;
      const i = b ? +b.dataset.hop : -1;
      dongHop();
      if (i >= 0 && nuts[i].lam) nuts[i].lam();
    };
  }
  function dongHop() {
    if (che.classList.contains('an')) return false;
    che.classList.add('an');
    che.innerHTML = '';
    return true;
  }

  const dau = (tieu, trai, phai) => '<header class="dau">' + (trai || '') + '<h1>' + tieu + '</h1>' + (phai || '') + '</header>';
  const nutLui = '<button class="nut-dau" data-hd="lui" aria-label="Quay lại">' + IC.lui + '</button>';
  const muc = (chu, sao) => '<div class="muc">' + (sao ? IC.sao : '') + e(chu) + '</div>';
  const huy = (chu, mau) => chu ? '<span class="huy" style="background:' + e(mau || '#9C6A80') + '">' + e(chu) + '</span>' : '';
  function dong(o) {

    let d = '';
    for (const k in (o.data || {})) d += ' data-' + k + '="' + e(o.data[k]) + '"';
    let h = '<div class="dong' + (o.dang ? ' dang' : '') + (o.chon ? ' chon' : '') + (o.lop ? ' ' + o.lop : '') + '" role="button" tabindex="0" data-hd="' + o.hd + '"' + d + '>' + huy(o.huy, o.mau)
      + '<div class="giua"><div class="t1">' + e(o.t1) + '</div>' + (o.t2 ? '<div class="t2">' + e(o.t2) + '</div>' : '') + '</div>';
    if (o.phai) h += '<span class="phai' + (o.live ? ' live' : '') + '">' + e(o.phai) + '</span>';
    if (o.saoHd) h += '<button class="sao-nut" data-hd="' + o.saoHd + '"' + d + ' aria-label="Yêu thích">' + (o.sao ? IC.sao : IC.saoRong) + '</button>';
    if (o.them) h += o.them;
    return h + '</div>';
  }
  const boDau = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'd').toLowerCase();

  let dangGiong = false, dangGhiLoi = false;
  function ve(moi, cuon) {
    const m = hienTai();
    dongHop();
    clearInterval(henPhat);
    clearInterval(henThu);

    if (laThu(m.ten) && !dangThuMo) { dangThuMo = true; A.moThu(); }
    else if (!laThu(m.ten) && dangThuMo) { dangThuMo = false; A.dongThu(); }
    if (m.ten === 'mo') veMo();
    else if (m.ten === 'thu') veThu();
    else if (m.ten === 'thudoc') veThuDoc();
    else if (m.ten === 'chinh') veChinhMan();
    else if (m.ten === 'dai') veDai(moi);
    else if (m.ten === 'show') veShow(moi);
    else if (m.ten === 'phat') vePhat(true);
    else if (m.ten === 'tim') veTim(moi);
    else if (m.ten === 'datai') veDaTai();
    else if (m.ten === 'nhatky') veNhatKy();
    else if (m.ten === 'ghichu') veGhiChu();
    else if (m.ten === 'on') veOn();
    else if (m.ten === 'anhsang') veAnhSang();
    else if (m.ten === 'themcau') veThemCau();
    else if (m.ten === 'giong') veGiong();
    else if (m.ten === 'ghiloi') veGhiLoi();
    else if (m.ten === 'thongke') veThongKe();
    thu(m.ten === 'on');

    if (m.ten !== 'ghiloi' && dangGhiLoi) { dangGhiLoi = false; A.roiGhiLoi(); }
    if (m.ten === 'ghiloi') dangGhiLoi = true;

    if (m.ten !== 'themcau' && m.ten !== 'giong' && dangGiong) { dangGiong = false; A.thoiGiong(); A.nhaGiong(); }
    if (m.ten === 'themcau' || m.ten === 'giong') dangGiong = true;
    if (moi) window.scrollTo(0, cuon || 0);
    veMini();
    if (m.ten === 'phat') henPhat = setInterval(() => vePhat(false), 1000);
    if (m.ten === 'thudoc') henThu = setInterval(capThu, 250);
  }

  function doi(loai) {
    const m = hienTai();
    if (loai === 'phat') {
      veMini();
      if (m.ten === 'phat') vePhat(false);
      else if (m.ten === 'chinh') veChinhMan();
      else if (m.ten === 'show') veDsShow();
      else if (m.ten === 'dai') veDsDai();
      else if (m.ten === 'tim') veDsTim();
      else if (m.ten === 'on') capOn(J(A.tron()));
    } else if (loai === 'nap') {
      if (m.ten === 'chinh') veChinhMan();
      else if (m.ten === 'dai') veDsDai();
      else if (m.ten === 'phat') vePhat(true);
      else if (m.ten === 'on') veOn();
    } else if (loai === 'dai' && m.ten === 'dai') veDsDai();
    else if (loai === 'tap' && m.ten === 'show') veDsShow();
    else if (loai === 'tai') {
      if (m.ten === 'datai') veDaTai();
      else if (m.ten === 'show') veDsShow();
      else if (m.ten === 'chinh') veChinhMan();
      else if (m.ten === 'phat') vePhat(false);
    } else if (loai === 'tim' && m.ten === 'tim') veDsTim();
    else if (loai === 'anhsang') {
      if (m.ten === 'anhsang') capAnhSang(J(A.anhSang()));
      else if (m.ten === 'phat') vePhat(false);
      if (m.ten === 'anhsang' && $('.the-cau')) document.querySelectorAll('.the-cau').forEach(x => x.classList.toggle('dang', x.dataset.id === J(A.anhSang()).docId));
    } else if (loai === 'giong') {
      if (m.ten === 'themcau' || m.ten === 'giong') {
        const g = J(A.giong(!!m.tatCa));
        const v = g.viec || {};

        if (m.g && m.g.tt === g.tt && m.g.mayThat === g.mayThat && (m.g.giongs || []).length === (g.giongs || []).length) capViec(v);
        else veKhungGiong();
        if (!v.dang && v.xong && m.ten === 'themcau' && m.luuLuc && m.daXong !== v.bao) {
          m.daXong = v.bao;

          if (!v.hong && v.xong === v.tong) {
            m.chu = '';
            const o = $('#oCau');
            if (o) o.value = '';
          }
          demCau();
        }
      }
    } else if (loai === 'thu') {
      if (m.ten === 'thu' && !$('.man-che:not(.an)')) veThu();
      else if (m.ten === 'thudoc') capThu();
    } else if (loai === 'dongbo') {
      if (m.ten === 'anhsang') veAnhSang();
    } else if (loai === 'dongbo1') {
      if (m.ten === 'anhsang') capDongBo(J(A.dongBo()));
    } else if (loai === 'ghiloi') {
      if (m.ten === 'ghiloi') capGhiLoi(J(A.ghiLoi()));
      else if (m.ten === 'anhsang' && J(A.ghiLoi()).tt !== m.glTt) veAnhSang();
    } else if (loai === 'ghi') {
      veMini();
      if (m.ten === 'phat') vePhat(true);
      else if (m.ten === 'datai') veDaTai();
      else if (m.ten === 'dai') veDsDai();
      else if (m.ten === 'chinh') veChinhMan();
    }
  }

  function veChinhMan() {
    const d = J(A.trangChu());
    let h = dau('<b>GADIO</b>', '', '<button class="nut-dau" data-hd="menuChinh" aria-label="Thêm">' + IC.menu + '</button>');
    h += '<div class="trang">';

    h += muc('MỘT LÁ THƯ');
    h += dong({ hd: 'moThu', huy: 'THƯ', mau: '#9B2C22', t1: 'Một Lá Thư', lop: 'dong-thu' });
    if (d.dangNghe) {
      h += muc('ĐANG NGHE');
      h += dong({ hd: 'moPhat', huy: 'NGHE', mau: '#D2453A', t1: d.dangNghe.ten, t2: d.dangNghe.mo, dang: true });
    }

    h += muc('KHOẢNG ĐỜI ĐẸP NHẤT');
    h += dong({ hd: 'moThongKe', huy: 'SỔ', mau: '#7FA88A', t1: 'Thống kê nghe + lời của hôm nay',
      t2: d.tk || 'Nghe là app ghi lại — xem lại những giờ đẹp nhất ở đây' });
    h += muc('CÁC ĐÀI');

    const chon = () => (d.chon || []).map(x => dong({ hd: 'phatKenh', data: { k: x.k }, huy: x.huy, mau: x.mau, t1: x.ten, t2: x.mo,
      phai: 'LIVE', live: true, dang: x.dang, lop: 'kenh-chon' })).join('');
    let daChon = false;
    (d.dai || []).forEach(x => {
      h += dong({ hd: 'moDai', data: { d: x.d }, huy: x.huy, mau: x.mau, t1: x.ten, t2: x.mo, phai: 'LIVE', live: true });
      if (x.d === 1 && !daChon) { h += chon(); daChon = true; }
    });
    if (!daChon) h += chon();
    h += muc('THẾ GIỚI');
    const tg = d.theGioi || [];
    h += dong({ hd: 'moTim', huy: 'TÌM', mau: '#C2185B', t1: 'Tìm đài khắp thế giới',
      t2: tg.length ? 'Tìm thêm · ' + tg.length + ' đài đã thêm ở dưới' : 'Giao hưởng, baroque, opera, jazz… nghe thử rồi thêm vào đây' });
    tg.forEach(x => {
      h += dong({ hd: 'phatKenh', data: { k: x.k }, huy: x.huy, mau: x.mau, t1: x.ten, t2: x.mo, phai: 'LIVE', live: true, dang: x.dang,
        them: '<button class="sao-nut" data-hd="menuTheGioi" data-k="' + e(x.k) + '" aria-label="Tuỳ chọn">' + IC.menu + '</button>' });
    });
    const as = d.anhSang || {};
    h += muc('ÁNH SÁNG');
    h += dong({ hd: 'moAnhSang', huy: 'SÁNG', mau: '#E2709E', t1: 'Câu ánh sáng xen giữa lúc nghe', t2: as.bat ? as.mo : 'Đang tắt · chạm để bật, thêm câu', phai: as.bat ? 'BẬT' : '' });
    const tr = J(A.tron()), loaiOn = ON[tr.loai] || ON[2];
    h += muc('TIẾNG ỒN SONG SONG');
    h += dong({ hd: 'moOn', huy: loaiOn.huy, mau: loaiOn.mau, t1: 'Trộn radio với tiếng ồn',
      t2: tr.bat ? tr.ten + ' · radio ' + tr.radio + ' · tiếng ồn ' + tr.on : 'Đang tắt · chạm để chọn tiếng ồn', phai: tr.bat ? 'BẬT' : '' });
    const soGhi = A.soGhiChu();
    h += muc('SỔ GHI CHÚ');
    h += dong({ hd: 'moGhiChu', huy: 'GHI', mau: '#C2185B', t1: 'Ghi chú khi nghe',
      t2: soGhi ? soGhi + ' ghi chú · bấm để xem, nghe lại đúng đoạn lúc ghi' : 'Đang nghe mà nảy ý: bấm "Ghi chú" ở màn đang nghe', phai: soGhi ? String(soGhi) : '' });
    h += muc('NGHE OFFLINE (LÁI XE)');
    h += dong({ hd: 'moDaTai', huy: 'TẢI', mau: '#7FA88A', t1: 'Đã tải',
      t2: (d.taiXong || 0) + ' tập nghe không cần mạng' + (d.soGhi ? ' · ' + d.soGhi + ' bản ghi radio' : '') + (d.taiCho ? ' · ' + d.taiCho + ' đang tải' : ''),
      phai: String((d.taiXong || 0) + (d.soGhi || 0)) });
    h += '<p class="ghi" style="text-align:center;margin-top:22px">Gadio ' + e(A.phienBan()) + ' · hết tập là thôi, không tự phát tập khác</p>';
    h += '</div>';
    man.innerHTML = h;
  }

  function veDai(moi) {
    const m = hienTai();
    if (moi) A.moDai(m.d);
    const o = J(A.dai(m.d));
    m.coLamMoi = o.coLamMoi;
    let h = dau(e(o.ten || ''), nutLui, o.coLamMoi ? '<button class="nut-dau" data-hd="lamMoiDai" aria-label="Làm mới danh sách show">' + IC.lamMoi + '</button>' : '');
    h += '<div class="trang">';
    if ((o.soShow || 0) > 8) {
      h += '<div class="o-tim"><input id="loc" type="search" placeholder="Lọc show — gõ vài chữ, không cần dấu" autocomplete="off" value="'
        + e(m.loc || '') + '"></div>';
    }
    h += '<div id="ds"></div></div>';
    man.innerHTML = h;
    const loc = $('#loc');
    if (loc) loc.oninput = () => { m.loc = loc.value; veDsDai(); };
    veDsDai();
  }

  function veDsDai() {
    const m = hienTai(), ds = $('#ds');
    if (!ds) return;
    const o = J(A.dai(m.d));
    const loc = boDau(m.loc || '').trim();
    let h = '', mucCho = null, coDong = false;
    (o.ds || []).forEach(x => {
      if (x.muc) { mucCho = x; return; }
      if (loc && boDau(x.ten).indexOf(loc) < 0) return;
      if (mucCho) { h += muc(mucCho.muc, mucCho.sao); mucCho = null; }
      coDong = true;
      if (x.k) h += dong({ hd: 'phatKenh', data: { k: x.k, khoa: 'k' + x.k }, huy: x.huy, mau: x.mau, t1: x.ten,
        t2: x.mo + (x.dangGhi ? ' · ● đang ghi' : x.soGhi ? ' · ' + x.soGhi + ' bản ghi' : ''), phai: 'LIVE', live: true, dang: x.dang, saoHd: 'yt', sao: x.sao });
      else h += dong({ hd: 'moShow', data: { s: x.s, khoa: 's' + x.s }, huy: x.huy, mau: x.mau, t1: x.ten, t2: x.mo, saoHd: 'yt', sao: x.sao });
    });
    if (loc && !coDong) h += '<p class="trong">Không có show nào khớp "' + e(m.loc) + '".</p>';
    if (!loc) {
      if (o.coLamMoi && !o.soShow) h += '<p class="trong">' + (o.dangTai ? 'Đang tải danh sách show…' : 'Chưa có danh sách show — bấm nút làm mới ở góc trên.') + '</p>';
      if (o.chiTrucTiep) h += '<p class="trong">Đài này không mở nghe lại cho người ở nước ngoài — chỉ nghe trực tiếp.</p>';
      if (o.soShow && o.coLamMoi) h += '<p class="ghi" style="text-align:center">' + (o.dangTai ? 'Đang hỏi đài danh sách show mới…' : 'Danh sách: ' + e(o.nguon)) + '</p>';
    }
    ds.innerHTML = h;
  }

  function veShow(moi) {
    const m = hienTai();
    if (moi) A.moShow(m.s);
    const o = J(A.show(m.s));
    m.khoa = 's' + m.s;
    let h = dau(e(o.ten || ''), nutLui, '<button class="nut-dau" data-hd="ytShow" aria-label="Yêu thích">' + (o.sao ? IC.sao : IC.saoRong) + '</button>'
      + '<button class="nut-dau" data-hd="taiLaiShow" aria-label="Xem tập mới">' + IC.lamMoi + '</button>');
    h += '<div class="trang"><p class="ghi" id="ttShow"></p><div id="ds"></div></div>';
    man.innerHTML = h;
    veDsShow();
  }

  function veDsShow() {
    const m = hienTai(), ds = $('#ds');
    if (!ds) return;
    const o = J(A.show(m.s));
    const tt = $('#ttShow');
    if (tt) tt.textContent = o.trangThai || '';
    const sao = $('[data-hd="ytShow"]');
    if (sao) sao.innerHTML = o.sao ? IC.sao : IC.saoRong;
    let h = '';
    (o.ds || []).forEach(x => {
      const them = x.tai ? '' : '<button class="sao-nut" data-hd="taiTap" data-u="' + e(x.u) + '" aria-label="Tải về nghe offline">' + IC.tai + '</button>';
      h += dong({ hd: 'phatTap', data: { u: x.u }, huy: x.tai === 'OFFLINE' ? 'TẢI' : '', mau: '#7FA88A', t1: x.t, t2: x.mo, phai: x.tai || '', dang: x.dang, them });
    });
    if (o.coThem) {
      h += dong({ hd: o.dangTai ? 'khong' : 'taiThem', t1: o.dangTai ? 'Đang tải…' : 'Tải thêm tập cũ hơn',
        t2: o.dangTai ? 'Chờ chút' : 'Còn ' + (o.conLai || 0).toLocaleString('vi-VN') + ' tập nữa' });
    }
    if (!(o.ds || []).length && !o.dangTai && !o.coThem) h += '<p class="trong">Chưa có tập nào.</p>';
    ds.innerHTML = h;
  }

  let henPhat = 0, keo = false, kyHieu = '';
  function vePhat(daDu) {
    const p = J(A.phat());
    if (!p.co) {
      man.innerHTML = dau('Đang nghe', nutLui, '') + '<div class="trang"><p class="trong">Chưa nghe gì. Chọn một đài hay một tập ở màn đầu.</p>'
        + '<div class="hang"><button class="nut" data-hd="veChinh">' + IC.dau + 'Về màn đầu</button></div></div>';
      kyHieu = '';
      return;
    }

    const ky = [p.live, p.chay, p.tt, p.yt, p.daThem, p.coHen, p.uniq, p.kenhId, p.theGioi, p.banGhi, p.veKenh,
      (p.dsGhi || []).map(x => x.id + (x.dang ? '*' : '')).join(',')].join('|');
    if (daDu || ky !== kyHieu || !$('#lon')) {
      kyHieu = ky;
      keo = false;
      man.innerHTML = khungPhat(p);
      ganTron(man);
      const r = $('#tien');
      if (r) {
        r.addEventListener('input', () => { keo = true; capTien(+r.value, +r.max); });
        const tha = () => { if (keo) { keo = false; A.tuaToi(+r.value); } };
        r.addEventListener('change', tha);
        r.addEventListener('pointerup', tha);
        r.addEventListener('pointercancel', () => { keo = false; });
        r.addEventListener('blur', () => { keo = false; });
      }
    }
    capPhat(p);
  }

  function khungPhat(p) {
    let h = dau('Đang nghe', nutLui, '<button class="nut-dau" data-hd="veChinh" aria-label="Màn đầu">' + IC.dau + '</button>');
    h += '<div class="trang"><div class="the-phat">';
    let vach = '';
    for (let i = 0; i <= 40; i++) {
      const cao = i % 10 === 0 ? 32 : i % 5 === 0 ? 20 : 12;
      vach += '<i style="left:' + (i * 2.5) + '%;height:' + cao + 'px"></i>';
    }
    h += '<div class="mat-do"><span class="so trai" id="soTrai"></span><span class="so phai" id="soPhai"></span>'
      + '<div class="vach-do">' + vach + '<div class="kim" id="kim"></div></div></div>';
    h += '<div class="dong-dai">' + huy(p.huy, p.mau) + '<div class="nho" id="nho"></div></div>';
    h += '<div class="nhan-phat" id="nhan"></div><div class="lon" id="lon"></div><div class="phu" id="phu"></div>';
    if (!p.live) {
      h += '<div class="tien"><input id="tien" type="range" min="0" max="1000" step="1000" value="0" aria-label="Tua"></div>'
        + '<div class="gio"><span id="gioVt">0:00</span><span id="gioTong"></span></div>';
    } else {
      h += '<div class="gio" style="justify-content:center;margin-top:12px"><span id="gioVt"></span></div>';
    }

    h += '<div id="theAnh" class="noi-anh"></div>';
    h += '</div>';
    h += '<p class="trang-thai" id="tt"></p>';
    const nutPhat = '<button class="nut to" data-hd="batTat" id="nutPhat">' + (p.chay ? IC.tam + 'Tạm dừng' : IC.phat + (p.tt === 4 ? 'Nghe lại' : 'Phát')) + '</button>';
    if (p.live) {
      h += '<div class="dieu-khien"><button class="nut ghi" id="nutGhi" data-hd="batGhi"><i class="cham"></i>Ghi âm</button>' + nutPhat + '</div>';
    } else {
      h += '<div class="dieu-khien"><button class="nut" data-hd="tua" data-ms="-30000">' + IC.lui30 + '30s</button>' + nutPhat
        + '<button class="nut" data-hd="tua" data-ms="30000">30s' + IC.toi30 + '</button></div>';
      h += '<div class="hang"><button class="nut nho" data-hd="tua" data-ms="-300000">Lùi 5 phút</button>'
        + '<button class="nut nho" data-hd="tua" data-ms="300000">Tới 5 phút</button>'
        + '<button class="nut nho" data-hd="tuDau">Nghe lại từ đầu</button></div>';
    }

    h += '<button class="nut nut-ngu' + (p.coHen ? ' chon' : '') + '" data-hd="henGio" id="nutNgu">' + IC.hen + '<span id="chuNgu">' + e(chuNgu(p)) + '</span></button>';
    h += '<div class="hang"><button class="nut nho" data-hd="ghiMoi">' + IC.but + 'Ghi chú</button>';
    if (p.theGioi) h += '<button class="nut nho" data-hd="daoDaiPhat" data-k="' + e(p.kenhId) + '">' + (p.daThem ? IC.sao + 'Bỏ màn đầu' : IC.saoRong + 'Thêm màn đầu') + '</button>';
    else if (p.ytKhoa) h += '<button class="nut nho" data-hd="ytPhat" data-khoa="' + e(p.ytKhoa) + '">' + (p.yt ? IC.sao + 'Bỏ thích' : IC.saoRong + 'Yêu thích') + '</button>';
    h += '</div>';
    h += khoiTron(J(A.tron()), true);
    h += '<div class="hang">';
    if (!p.live && p.uniq) h += '<button id="nutTai"></button>';
    if (p.veKenh) h += '<button class="nut nho" data-hd="veKenh" data-k="' + e(p.veKenh) + '">' + IC.phat + 'Nghe trực tiếp kênh này</button>';
    h += '<button class="nut nho" data-hd="moAnhSang">' + IC.sang + 'Ánh sáng</button>';
    h += '<button class="nut nho" data-hd="dungHan">' + IC.dung + 'Dừng hẳn</button>';

    h += '<button class="nut nho' + (p.asVua ? '' : ' an') + '" id="nutLai" data-hd="asNgheLai">' + IC.lai + 'Nghe lại câu ánh sáng</button></div>';
    h += '<p class="ghi giu-cho" id="keTiep" style="text-align:center"></p>';
    h += htmlDsGhi(p);
    h += '<p class="ghi" id="ghiChu" style="text-align:center"></p>';
    h += '<p class="ghi" style="text-align:center">Phím bên hông: âm lượng chung của máy · khung Trộn âm: chỉnh riêng radio, tiếng ồn · tắt màn hình vẫn nghe tiếp · hết tập là thôi</p>';
    return h + '</div>';
  }

  function capTien(vt, tong) {
    const r = $('#tien');
    if (r) r.style.setProperty('--p', (tong > 0 ? vt * 100 / tong : 0) + '%');
    const g = $('#gioVt');
    if (g) g.textContent = gio(vt);
  }

  function capNutTai(p) {
    const nt = $('#nutTai');
    if (!nt) return;
    const k = p.tai || '';
    if (nt.dataset.k === k && nt.innerHTML) return;
    nt.dataset.k = k;
    nt.className = 'nut nho' + (k === 'xong' ? ' chon' : '');
    nt.dataset.hd = k === 'xong' ? 'khong' : k ? 'moDaTai' : 'taiDangNghe';
    nt.innerHTML = IC.tai + (k === 'xong' ? 'Đã tải về máy' : k ? 'Đang tải ' + e(k) : 'Tải về (offline)');
  }

  let anVua = '';
  function vuaKhungAnh(ta) {
    const c = ta.querySelector('.chu-anh');
    if (!c) return;
    let co = parseFloat(c.style.fontSize) || 19;
    if (c.scrollHeight <= c.clientHeight + 1) return;
    c.style.webkitLineClamp = 'unset';
    while (c.scrollHeight > c.clientHeight + 1 && co > 12) {
      co -= 0.5;
      c.style.fontSize = co + 'px';
    }
  }

  function capPhat(p) {
    capNutTai(p);
    capNutGhi(p);
    const ta = $('#theAnh');
    if (ta) {
      const a = p.anhSang;

      const v = !a && p.asVuaThe && anVua !== p.asVuaThe.loai + '|' + p.asVuaThe.chu ? p.asVuaThe : null;
      const b = a || v;

      const k = b ? (a ? 'd|' : 'v|') + b.loai + '|' + b.chu : '';
      if (ta.dataset.k !== k) {
        const cungCau = !!ta.dataset.k && !!k && ta.dataset.k.slice(2) === k.slice(2);
        ta.dataset.k = k;
        ta.innerHTML = b ? '<div class="the-anh' + (cungCau ? ' giu' : '') + (a ? '' : ' vua') + '"><div class="mo-nhan">' + IC.sang
          + e(a ? b.loai : 'Câu vừa rồi · ' + b.loai) + '</div><div class="chu-anh">' + e(b.chu) + '</div>'
          + '<div class="hang nut-anh"><button class="nut nho" data-hd="asNgheLai">' + IC.lai + (a ? 'Đọc lại từ đầu' : 'Nghe lại câu này') + '</button>'
          + (a ? '' : '<button class="nut nho" data-hd="asAnVua">Ẩn</button>') + '</div></div>' : '';
      }
      if (b) vuaKhungAnh(ta);
    }
    const kt = $('#keTiep');
    if (kt) { const s = p.chay && !p.anhSang ? (p.keTiep || '') : ''; if (kt.textContent !== s) kt.textContent = s; }
    const nl = $('#nutLai');
    if (nl && nl.classList.contains('an') === !!p.asVua) nl.classList.toggle('an', !p.asVua);
    const dat = (id, s) => { const x = $('#' + id); if (x && x.textContent !== (s || '')) x.textContent = s || ''; };
    dat('nho', p.nho);
    dat('nhan', p.nhan);
    dat('lon', p.lon);
    dat('phu', p.phu);
    dat('soTrai', p.trai);
    dat('soPhai', p.phai);
    const tt = $('#tt');
    if (tt) { tt.textContent = p.ttChu || ''; tt.className = 'trang-thai' + (p.tt === 5 ? ' loi' : ''); }
    dat('chuNgu', chuNgu(p));
    const ng = $('#nutNgu');
    if (ng && ng.classList.contains('chon') !== !!p.coHen) ng.classList.toggle('chon', !!p.coHen);
    dat('ghiChu', p.ghiChu);
    const kim = $('#kim');
    if (kim) kim.style.left = (Math.max(0, Math.min(1, p.kim || 0)) * 100) + '%';
    if (p.live) dat('gioVt', p.thoiGian);
    else if (!keo) {
      const r = $('#tien');
      if (r) {
        const tong = Math.max(1000, p.tong || 0);
        if (+r.max !== tong) r.max = tong;
        r.value = Math.min(tong, p.vt || 0);
        capTien(p.vt || 0, tong);
      }
      dat('gioTong', p.tong > 0 ? gio(p.tong) : '');
    }
  }

  function gio(ms) {
    let s = Math.max(0, Math.floor(ms / 1000));
    const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, g = s % 60;
    return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(g).padStart(2, '0');
  }

  function veMini() {
    const m = hienTai();
    const p = J(A.phat());
    if (!p.co || m.ten === 'phat' || laThu(m.ten)) { mini.classList.add('an'); return; }
    mini.classList.remove('an');

    const t1 = p.kenh || p.lon;
    const t2 = [p.ghi ? '● Đang ghi ' + gio(p.ghi.ms) : '', p.anhSang ? '☀ ' + p.anhSang.loai : '', p.live ? 'Trực tiếp' : '',
      p.lon && p.lon !== t1 ? p.lon : '', p.ttChu || '', p.on ? '+ ' + p.on : '', p.hen ? p.hen.replace('Hẹn giờ tắt ', '') : '']
      .filter(Boolean).join(' · ');
    mini.innerHTML = '<div class="giua" data-hd="moPhat"><div class="t1">' + e(t1) + '</div><div class="t2">' + e(t2) + '</div></div>'
      + '<button class="nut-tron nhat" data-hd="ghiMoi" aria-label="Ghi chú">' + IC.but + '</button>'
      + '<button class="nut-tron" data-hd="batTat" aria-label="' + (p.chay ? 'Tạm dừng' : 'Phát') + '">' + (p.chay ? IC.tam : IC.phat) + '</button>';
  }
  setInterval(() => { if (!document.hidden && hienTai().ten !== 'phat' && !mini.classList.contains('an')) veMini(); }, 2000);

  const ON = [
    { huy: 'TRẮNG', mau: '#9C9486', mo: 'Đều mọi tần số — xè xè như tivi mất sóng, sáng và chói nhất' },
    { huy: 'HỒNG', mau: '#D9788C', mo: 'Dịu hơn tiếng trắng, rào rào đều như mưa to' },
    { huy: 'NÂU', mau: '#8B5A2B', mo: 'Trầm ấm, ù ù như thác xa, gió lớn — lót dưới tiếng nói ít lấn lời nhất' },
    { huy: 'XANH', mau: '#4A86C5', mo: 'Sáng hơn tiếng trắng, xì xì như vòi nước phun' },
    { huy: 'TÍM', mau: '#8E6BBF', mo: 'Rất sáng, gần như chỉ còn tiếng xì cao' },
    { huy: 'BIỂN', mau: '#3E9AA8', mo: 'Sóng dâng lên, vỗ rồi rút, chừng 7–12 giây một con' },
    { huy: 'MƯA', mau: '#6F8FA8', mo: 'Nền xào xạc, hạt mưa lộp độp rơi ngẫu nhiên' },
    { huy: '2 TAI', mau: '#C2185B', mo: 'Tai trái 200 Hz, tai phải cao hơn đúng bằng nhịp đã chọn — phải đeo tai nghe' },
    { huy: 'NHỊP', mau: '#C2477F', mo: 'Một âm 250 Hz bật tắt đều theo nhịp — nghe loa ngoài cũng được' },

    { huy: 'RÂM', mau: '#86A3B8', mo: 'Mưa nhỏ hạt rả rích ngoài hiên, thưa và êm như ru' },
    { huy: 'TÔN', mau: '#7D8A96', mo: 'Mưa gõ lộp độp trên mái tôn — ấm cúng như ngồi trong nhà lúc trời mưa' },
    { huy: 'RÀO', mau: '#4F7393', mo: 'Mưa to ào ào, dày hạt, dâng lên từng đợt — lấp kín tiếng ồn xung quanh' },
    { huy: 'SẤM', mau: '#5D6B8A', mo: 'Mưa đều, thỉnh thoảng sấm rền ở đằng xa (nửa phút tới hơn một phút một lần)' },
    { huy: 'SUỐI', mau: '#3FA39B', mo: 'Nước suối róc rách qua đá, bọt nước lóc bóc' },
    { huy: 'GIÓ', mau: '#8FA9A0', mo: 'Gió thổi từng cơn, lúc dâng lúc lặng, có tiếng rít khẽ' },
    { huy: 'LỬA', mau: '#D9733B', mo: 'Lửa trại cháy ù ù, củi tí tách, thỉnh thoảng nổ lách tách' },
    { huy: 'DẾ', mau: '#5E7D4C', mo: 'Đêm quê yên ả, mấy con dế gáy râm ran mỗi con một nhịp' },
    { huy: 'CHIM', mau: '#6FAE5A', mo: 'Sáng sớm trong rừng, vài con chim hót xa gần, mỗi con một kiểu' },
    { huy: 'PAD', mau: '#9C7FC2', mo: 'Hợp âm êm ái đổi chậm chừng 10 giây một lần — như tấm chăn âm thanh, thả lỏng' },
    { huy: '432', mau: '#C79A5B', mo: 'Hoà âm trưởng ngân dài, lên dây theo La = 432 Hz, dâng lặn rất chậm' },
    { huy: 'HANG', mau: '#B07C4F', mo: 'Trống thép hang drum gõ chậm rãi, nốt nào cũng hoà với nhau, ngân dài' },
    { huy: 'KALI', mau: '#D987A8', mo: 'Đàn kalimba gảy từng câu ngắn trong trẻo rồi nghỉ, có tiếng vọng' },
    { huy: 'LO-FI', mau: '#8A7468', mo: 'Đàn trầm ấm chơi chậm, lẫn mưa nhẹ và tiếng đĩa than lẹt xẹt' },
    { huy: 'ĐÊM', mau: '#3C5A78', mo: 'Biển đêm: sóng vỗ bờ, dế kêu, nền nhạc 432 Hz rất nhỏ' }
  ];
  const NHIP = [[2, 'Delta'], [6, 'Theta'], [10, 'Alpha'], [16, 'Beta'], [40, 'Gamma']];

  function thanhAm(k, ten, muc, tat) {
    return '<div class="am' + (tat ? ' tat' : '') + '"><div class="am-nhan"><span>' + ten + '</span><b data-so="' + k + '">' + muc + '</b></div>'
      + '<div class="am-keo"><button class="nut-nac" data-nac="' + k + '" data-d="-1" aria-label="Nhỏ một nấc">−</button>'
      + '<input type="range" min="0" max="100" step="1" value="' + muc + '" data-am="' + k + '" style="--p:' + muc + '%" aria-label="Âm lượng">'
      + '<button class="nut-nac" data-nac="' + k + '" data-d="1" aria-label="To một nấc">+</button></div></div>';
  }

  function khoiTron(t, coDoi) {
    let h = '<div class="tron"><div class="tron-dau">' + IC.song + 'TRỘN ÂM</div>';
    h += thanhAm('radio', 'Radio', t.radio, false);

    h += thanhAm('anhsang', t.asBat === false ? 'Ánh sáng (đang tắt)' : 'Ánh sáng · câu + tiếng báo', t.anhSang == null ? t.radio : t.anhSang, t.asBat === false);
    h += thanhAm('on', t.bat ? 'Tiếng ồn · ' + e(t.ten) : 'Tiếng ồn (đang tắt)', t.on, !t.bat);
    h += '<div class="hang"><button class="nut nho' + (t.bat ? ' chon' : '') + '" data-hd="batOn">' + (t.bat ? 'Tiếng ồn: BẬT' : 'Tiếng ồn: TẮT') + '</button>';
    if (coDoi) h += '<button class="nut nho" data-hd="moOn">Đổi tiếng ồn</button>';
    return h + '</div></div>';
  }

  function datMuc(k, v) {
    v = Math.max(0, Math.min(100, Math.round(v)));
    if (k === 'thuGiong' || k === 'thuNen') A.thuAm(k === 'thuGiong' ? 'giong' : 'nen', v);
    else A.datAm(k, v);
    document.querySelectorAll('input[data-am="' + k + '"]').forEach(r => { if (+r.value !== v) r.value = v; r.style.setProperty('--p', v + '%'); });
    document.querySelectorAll('[data-so="' + k + '"]').forEach(x => { x.textContent = v; });
  }

  function ganTron(goc) {
    goc.querySelectorAll('input[data-am]').forEach(r => r.addEventListener('input', () => datMuc(r.dataset.am, +r.value)));
    goc.querySelectorAll('[data-nac]').forEach(b => {
      const buoc = () => {
        const r = goc.querySelector('input[data-am="' + b.dataset.nac + '"]');
        if (r) datMuc(b.dataset.nac, +r.value + (+b.dataset.d));
      };
      ganNac(b, buoc);
    });
  }

  function ganNac(b, buoc) {
    let cho = 0, lap = 0, daLap = false;
    const luot = () => !!(window.ChamNham && ChamNham.daLuot());
    const thoi = () => { clearTimeout(cho); clearInterval(lap); cho = 0; lap = 0; };
    b.addEventListener('pointerdown', ev => {
      ev.preventDefault(); thoi(); daLap = false;
      cho = setTimeout(() => {
        if (luot()) return;
        daLap = true; buoc();
        lap = setInterval(() => { if (luot()) thoi(); else buoc(); }, 90);
      }, 450);
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(x => b.addEventListener(x, thoi));
    b.addEventListener('click', ev => { ev.stopPropagation(); if (daLap) { daLap = false; return; } buoc(); });
    b.addEventListener('contextmenu', ev => ev.preventDefault());
  }

  function veOn() {
    const t = J(A.tron());
    let h = dau('Tiếng ồn song song', nutLui, '');
    h += '<div class="trang"><p class="ghi">Radio vẫn phát như thường, cùng lúc có thêm một kênh tiếng ồn. Mỗi bên một thanh âm lượng — kéo để trộn tuỳ ý '
      + '(cùng số thì tiếng ồn nhỏ hơn radio một chút). Tiếng ồn tạo ngay trong máy, không cần mạng.</p>';
    h += khoiTron(t, false);
    h += '<p class="ghi cam" id="ttOn" style="text-align:center"></p>';
    const hang = l => dong({ hd: 'chonOn', data: { l }, huy: ON[l].huy, mau: ON[l].mau, t1: TEN_ON[l], t2: ON[l].mo,
      phai: t.loai === l ? (t.bat ? 'ĐANG BẬT' : 'ĐÃ CHỌN') : '', chon: t.loai === l });
    h += '<div class="ds-on">' + muc('TIẾNG ỒN MÀU');
    [0, 1, 2, 3, 4].forEach(l => { h += hang(l); });
    h += muc('MƯA');
    [6, 9, 10, 11, 12].forEach(l => { h += hang(l); });
    h += muc('THIÊN NHIÊN (MÁY TẠO)');
    [5, 13, 14, 15, 16, 17].forEach(l => { h += hang(l); });
    h += muc('CHILL · CHỮA LÀNH');
    [18, 19, 20, 21, 22, 23].forEach(l => { h += hang(l); });
    h += muc('NHỊP');
    [7, 8].forEach(l => { h += hang(l); });
    h += '<div class="chips nhip">';
    NHIP.forEach(([hz, ten]) => { h += '<button class="nut' + (t.nhip === hz ? ' chon' : '') + '" data-hd="nhipOn" data-hz="' + hz + '">' + ten + ' ' + hz + ' Hz</button>'; });
    h += '</div><p class="ghi">Nhịp dùng cho Binaural và Isochronic (số Hz càng nhỏ càng chậm). Binaural: mỗi tai một âm, hai âm lệch nhau đúng số Hz '
      + 'đã chọn — loa ngoài trộn hai âm lại nên không còn hiệu ứng hai tai, phải đeo tai nghe. Chạm một nhịp khi đang chọn loại khác '
      + 'thì app chuyển sang Binaural.</p></div></div>';
    man.innerHTML = h;
    ganTron(man);
    capOn(t);
  }

  const TEN_ON = ['Trắng', 'Hồng', 'Nâu', 'Xanh dương', 'Tím', 'Sóng biển', 'Mưa', 'Binaural', 'Isochronic',
    'Mưa lâm râm', 'Mưa mái tôn', 'Mưa rào', 'Mưa có sấm xa', 'Suối chảy', 'Gió', 'Lửa trại', 'Đêm dế', 'Chim rừng',
    'Pad ấm', '432 Hz', 'Hang drum', 'Kalimba', 'Lo-fi mưa', 'Biển đêm'];

  function capOn(t) {
    const x = $('#ttOn');
    if (!x) return;
    x.textContent = !t.bat ? 'Tiếng ồn song song đang TẮT — chạm một loại bên dưới là bật.'
      : t.dangPhat ? 'Đang phát cùng radio: ' + t.ten
      : 'Đang nghe thử: ' + t.ten + '. Rời màn này thì tiếng ồn tắt; lúc nghe radio nó sẽ kêu cùng.';
  }

  let THU = null, henThu = 0, dangThuMo = false, cauThu = -1, chamThuLuc = 0;
  const NEN_THU = [
    ['Thiên nhiên', [13, 9, 10, 11, 12, 5, 23, 14, 16, 17, 15]],
    ['Chill · chữa lành', [18, 19, 20, 21, 22]],
    ['Tiếng ồn êm', [2, 1]]
  ];
  const laThu = t => t === 'thu' || t === 'thudoc';
  function chuThu() {
    if (!THU || !THU.doan) {
      THU = J(A.chuThu());
      let k = 0;
      (THU.doan || []).forEach(d => d.cau.forEach(c => { c.i = k++; }));
    }
    return THU;
  }
  const tgThu = ms => { const s = Math.max(0, Math.round(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const dongHoThu = ms => { const s = Math.round(ms / 1000), p = Math.floor(s / 60), g = s % 60; return p + ' phút' + (g ? ' ' + g + ' giây' : ''); };
  const tenNenThu = l => l < 0 ? 'không có' : (TEN_ON[l] || '');
  const SAP = '<g transform="translate(160 121)"><circle r="25" fill="#9B2C22"/><circle cx="19" cy="-14" r="7" fill="#9B2C22"/>'
    + '<circle cx="-22" cy="9" r="6" fill="#9B2C22"/><circle cx="6" cy="23" r="6.5" fill="#9B2C22"/><circle cx="-12" cy="-21" r="5" fill="#9B2C22"/>'
    + '<circle r="18.5" fill="none" stroke="#C4554A" stroke-width="1.6"/><circle r="5.2" fill="#F1C7A3"/>'
    + '<path d="M0-13v4.4M0 8.6V13M-13 0h4.4M8.6 0H13M-9.2-9.2l3.1 3.1M6.1 6.1l3.1 3.1M-9.2 9.2l3.1-3.1M6.1-6.1l3.1-3.1" stroke="#F1C7A3" stroke-width="2" stroke-linecap="round"/></g>';
  const PHONG_BI = '<svg class="pb-svg" viewBox="0 0 320 200" aria-hidden="true">'
    + '<rect x="1.5" y="1.5" width="317" height="197" rx="9" fill="#F9DCE7" stroke="#E0A9BF" stroke-width="1.5"/>'
    + '<path d="M2 197 L134 104 M318 197 L186 104" stroke="#E7B9CB" stroke-width="1.4" fill="none"/>'
    + '<path d="M2 197 L160 92 L318 197 Z" fill="#F4CCDB" stroke="#E0A9BF" stroke-width="1.2" stroke-linejoin="round"/>'
    + '<path d="M3 3 L160 121 L317 3 Z" fill="#FCE8F0" stroke="#D99BB4" stroke-width="1.4" stroke-linejoin="round"/>'
    + SAP + '</svg>';

  function veThu() {
    const t = J(A.thu()), d = chuThu();
    const tua = ((d.doan || [])[0] || { cau: [{}] }).cau[0].chu || '';
    let h = dau('Một Lá Thư', nutLui, '');
    h += '<div class="trang thu-trang">';
    h += '<div class="pb-khung" role="button" tabindex="0" data-hd="thuMo" aria-label="Mở thư">' + PHONG_BI + '</div>';
    h += '<p class="pb-tua">' + e(tua) + '</p>';
    if (t.tong) h += '<p class="pb-dai">Bản đọc ' + dongHoThu(t.tong) + '</p>';
    h += '<div class="pb-nut">';
    if (t.chay) {
      h += '<button class="nut dam pb-nghe" data-hd="thuMo">' + IC.phat + 'Đang nghe · mở thư</button>'
        + '<button class="nut" data-hd="thuDung">' + IC.tam + 'Tạm dừng</button>';
    } else if (t.ms > 1500 && !t.xong) {
      h += '<button class="nut dam pb-nghe" data-hd="thuNghe">' + IC.phat + 'Nghe tiếp từ ' + tgThu(t.ms) + '</button>'
        + '<button class="nut" data-hd="thuTuDau">Nghe từ đầu</button>';
    } else {
      h += '<button class="nut dam pb-nghe" data-hd="thuNghe">' + IC.phat + 'Nghe lá thư</button>'
        + '<button class="nut" data-hd="thuMo">Mở thư đọc</button>';
    }
    h += '</div>';
    h += muc('TIẾNG NỀN KHI NGHE THƯ');
    h += htmlNenThu(t);
    h += '<p class="ghi" style="text-align:center;margin-top:14px">Thư mở thì radio, Ánh sáng và tiếng ồn tạm im.</p>';
    h += '</div>';
    const y = window.scrollY;
    man.innerHTML = h;
    ganTron(man);
    window.scrollTo(0, y);
  }

  function htmlNenThu(t) {
    let h = '<p class="ghi">Chạm một tiếng để chọn (lúc chưa nghe thư: phát thử 5 giây).</p>';
    NEN_THU.forEach(([ten, ds]) => {
      h += '<div class="nhom-nen">' + e(ten) + '</div><div class="chips nen-thu">'
        + ds.map(l => '<button class="nut' + (t.loai === l ? ' chon' : '') + '" data-hd="thuNen" data-l="' + l + '">' + e(TEN_ON[l]) + '</button>').join('')
        + '</div>';
    });
    h += '<div class="chips nen-thu"><button class="nut' + (t.loai < 0 ? ' chon' : '') + '" data-hd="thuNen" data-l="-1">Không có tiếng nền</button></div>';
    h += '<div class="tron">' + thanhAm('thuGiong', 'Giọng đọc', t.giong, false)
      + thanhAm('thuNen', '<span data-ten-nen>Tiếng nền · ' + e(tenNenThu(t.loai)) + '</span>', t.nen, t.loai < 0) + '</div>';
    return h;
  }

  function veThuDoc() {
    const d = chuThu();
    let h = dau('Một Lá Thư', nutLui, '<button class="nut-dau" data-hd="thuNenMenu" aria-label="Tiếng nền và âm lượng">' + IC.song + '</button>');
    h += '<div class="ban-thu"><article class="giay"><div class="giay-dau">' + IC.sang + '</div>';
    (d.doan || []).forEach(p => {

      const chu = c => p.loai === 'KET' ? e(c.chu).split(/(?<=,) /).map(x => '<span class="lien">' + x + '</span>').join(' ') : e(c.chu);
      const cs = p.cau.map(c => '<span class="cau" data-hd="thuCau" data-i="' + c.i + '" data-a="' + (c.a || 0) + '">' + chu(c) + '</span>').join(' ');
      const lop = { TUA: 'thu-tua', PHU: 'thu-phu', KET: 'thu-ket', KY: 'thu-ky' }[p.loai] || 'thu-doan';
      h += (p.loai === 'TUA' ? '<h2 class="' : '<p class="') + lop + '">' + cs + (p.loai === 'TUA' ? '</h2>' : '</p>');
    });
    h += '</article></div>';
    h += '<div class="thu-thanh"><div class="thu-tien"><i></i></div><div class="thu-dk">'
      + '<span class="thu-gio" id="thuGio"></span>'
      + '<button class="thu-nut" data-hd="thuLui" aria-label="Lùi 15 giây">' + IC.lui30 + '<small>15</small></button>'
      + '<button class="thu-nut to" data-hd="thuBatTat" id="thuNut" aria-label="Nghe">' + IC.phat + '</button>'
      + '<button class="thu-nut" data-hd="thuToi" aria-label="Tới 15 giây">' + IC.toi30 + '<small>15</small></button>'
      + '<span class="thu-gio phai" id="thuTong"></span></div></div>';
    man.innerHTML = h;
    cauThu = -1;
    capThu();
  }

  function capThu() {
    const nut = $('#thuNut');
    if (!nut) return;
    const t = J(A.thu());
    const chay = !!t.chay;
    if (nut.dataset.chay !== String(chay)) {
      nut.dataset.chay = String(chay);
      nut.innerHTML = chay ? IC.tam : IC.phat;
      nut.setAttribute('aria-label', chay ? 'Tạm dừng' : 'Nghe');
    }
    const tong = t.tong || 1;
    $('#thuGio').textContent = tgThu(t.ms);
    $('#thuTong').textContent = tgThu(tong);
    $('.thu-tien i').style.width = Math.min(100, 100 * t.ms / tong) + '%';

    let i = -1;
    if ((chay || t.ms > 0) && !t.xong) {
      const ds = document.querySelectorAll('.giay .cau');
      for (let k = 0; k < ds.length; k++) { if (+ds[k].dataset.a <= t.ms + 120) i = k; else break; }
    }
    if (i !== cauThu) {
      const ds = document.querySelectorAll('.giay .cau');
      const cu = $('.giay .cau.dang');

      const thay = x => { const r = x.getBoundingClientRect(); return r.bottom > 60 && r.top < innerHeight - 110; };
      const theo = !cu || thay(cu);
      if (cu) cu.classList.remove('dang');
      cauThu = i;
      const el = i >= 0 ? ds[i] : null;
      if (el) {
        el.classList.add('dang');
        if (chay && theo && Date.now() - chamThuLuc > 1500) {
          const r = el.getBoundingClientRect(), tren = 70, duoi = innerHeight - 130;
          if (r.top < tren + 20 || r.bottom > duoi - 20) window.scrollTo({ top: window.scrollY + r.top - innerHeight * 0.3, behavior: 'smooth' });
        }
      }
    }
  }
  ['pointerdown', 'pointermove'].forEach(x => document.addEventListener(x, ev => { if (laThu(hienTai().ten) && (x === 'pointerdown' || ev.buttons || ev.pointerType === 'touch')) chamThuLuc = Date.now(); }, { passive: true }));

  function moNenThu() {
    const t = J(A.thu());
    che.innerHTML = '<div class="hop" role="dialog"><h2>Tiếng nền · âm lượng</h2>' + htmlNenThu(t)
      + '<button class="nut giua-chu" data-hop="-1">Xong</button></div>';
    che.classList.remove('an');
    ganTron(che);
    che.onclick = ev => {
      const b = ev.target.closest('[data-hd="thuNen"]');
      if (b) { ev.stopPropagation(); chonNenThu(+b.dataset.l); return; }
      if (ev.target.closest('[data-hop]') || ev.target === che) dongHop();
    };
  }

  function chonNenThu(l) {
    A.thuNen(l);
    document.querySelectorAll('[data-hd="thuNen"]').forEach(b => b.classList.toggle('chon', +b.dataset.l === l));
    document.querySelectorAll('[data-ten-nen]').forEach(x => { x.textContent = 'Tiếng nền · ' + tenNenThu(l); });
    document.querySelectorAll('input[data-am="thuNen"]').forEach(r => r.closest('.am').classList.toggle('tat', l < 0));
  }

  function chuNgu(p) {
    if (!p.coHen || !p.hen) return 'Hẹn giờ ngủ';
    if (/nhỏ dần/.test(p.hen)) return 'Tới giờ ngủ · tiếng đang nhỏ dần';
    return p.hen.replace('Hẹn giờ tắt lúc ', 'Tắt lúc ');
  }

  function moHenGio() {
    const p = J(A.phat());
    const nhan = ['15 phút', '30 phút', '45 phút', '1 tiếng', '1 tiếng rưỡi', '2 tiếng'], phut = [15, 30, 45, 60, 90, 120];
    let h = '<div class="hop"><h2>Hẹn giờ ngủ</h2><p>Tới giờ: tiếng nhỏ dần trong 10 giây rồi app tự tắt (nhớ chỗ đang nghe).</p>';
    h += '<p class="ghi cam" style="margin:0 8px 6px">' + e(p.hen || 'Chưa hẹn giờ.') + '</p>';
    for (let r = 0; r < 2; r++) {
      h += '<div class="hang" style="margin:8px 0">';
      for (let i = r * 3; i < r * 3 + 3; i++) h += '<button class="nut" data-phut="' + phut[i] + '">' + nhan[i] + '</button>';
      h += '</div>';
    }
    if (p.coHen) h += '<div class="hang" style="margin:8px 0"><button class="nut" data-them="15">Thêm 15 phút</button><button class="nut" data-bo="1">Bỏ hẹn giờ</button></div>';
    h += '<p>Đồng hồ vẫn đếm cả lúc tạm dừng hay tắt màn hình. Bấm giờ khác là đếm lại từ đầu.</p>';
    h += '<button class="nut giua-chu" data-hop="-1">Đóng</button></div>';
    che.innerHTML = h;
    che.classList.remove('an');
    che.onclick = ev => {
      const b = ev.target.closest('button');
      if (!b && ev.target !== che) return;
      if (b && b.dataset.phut) { A.datHenGio(+b.dataset.phut); bao('Đã hẹn tắt sau ' + b.textContent); }
      else if (b && b.dataset.them) { A.themHenGio(15); bao('Đã thêm 15 phút'); }
      else if (b && b.dataset.bo) { A.boHenGio(); bao('Đã bỏ hẹn giờ'); }
      dongHop();
      if (hienTai().ten === 'phat') vePhat(true);
      veMini();
    };
  }

  function veTim(moi) {
    const m = hienTai();
    const o = J(A.ketQuaTim());
    let h = dau('Tìm đài khắp thế giới', nutLui, '');
    h += '<div class="trang"><div class="o-tim"><input id="oTim" type="search" enterkeyhint="search" placeholder="Tên đài hoặc thể loại (vd mozart)" autocomplete="off" value="'
      + e(m.q || '') + '"><button data-hd="timChu">Tìm</button></div><div class="chips">';
    (o.theLoai || []).forEach((n, i) => { h += '<button class="nut' + (o.hoi === n ? ' chon' : '') + '" data-hd="theLoai" data-i="' + i + '">' + e(n) + '</button>'; });
    h += '</div><p class="ghi" id="ttTim"></p><div id="ds"></div></div>';
    man.innerHTML = h;
    const oTim = $('#oTim');
    oTim.oninput = () => { m.q = oTim.value; };
    oTim.onkeydown = ev => { if (ev.key === 'Enter') { ev.preventDefault(); timChu(); } };
    veDsTim();
  }

  function timChu() {
    const o = $('#oTim');
    const q = o ? o.value.trim() : '';
    if (!q) return;
    if (o) o.blur();
    A.timChu(q);
  }

  function veDsTim() {
    const ds = $('#ds');
    if (!ds) return;
    const o = J(A.ketQuaTim());
    const tt = $('#ttTim');
    const n = (o.ds || []).length;
    let chu;
    if (o.dang) chu = o.dang;
    else if (o.loi) chu = o.loi;
    else if (!o.hoi) chu = 'Kho đài mở Radio Browser (khoảng 50.000 đài). App chỉ giữ đài máy phát được, bỏ đài tên chữ lạ và kênh chính trị. Bấm một đài là nghe thử · ngôi sao: thêm vào màn đầu.';
    else if (!n) chu = 'Không thấy đài nào phát được cho ' + o.hoi + (o.bo ? ' (bỏ ' + o.bo + ' đài không hợp)' : '') + '.';
    else chu = o.hoi + ': ' + n + ' đài, phổ biến trên đầu' + (o.bo ? ' · đã bỏ ' + o.bo + ' đài máy không phát được' : '') + '. Bấm là nghe thử · ngôi sao: thêm vào màn đầu.';
    if (tt) { tt.textContent = chu; tt.className = 'ghi' + (o.loi ? ' cam' : ''); }
    document.querySelectorAll('.chips .nut').forEach(b => b.classList.toggle('chon', !o.dang && b.textContent === o.hoi));
    let h = '';
    (o.ds || []).forEach(x => { h += dong({ hd: 'phatKenh', data: { k: x.k }, huy: x.huy, mau: x.mau, t1: x.ten, t2: x.mo, dang: x.dang, saoHd: 'daoDai', sao: x.sao }); });
    ds.innerHTML = h;
  }

  function veDaTai() {
    const o = J(A.daTai());
    const ds = o.ds || [];
    let h = dau('Đã tải', nutLui, ds.length ? '<button class="nut-dau" data-hd="xoaHet" aria-label="Xoá hết">' + IC.xoa + '</button>' : '');
    h += '<div class="trang"><p class="ghi">' + e(o.noi || '') + '</p>';
    if (!o.wifi && ds.some(x => x.tt === 0)) h += '<p class="ghi cam">Đang không ở Wi-Fi — tập chờ tải sẽ tự tải khi vào Wi-Fi (khỏi tốn 4G).</p>';
    if (!ds.length && !(o.ghi || []).length) h += '<p class="trong">Chưa tải tập nào. Mở một show, bấm nút tải bên cạnh tập muốn nghe offline (lúc lái xe, không cần mạng). App chỉ tải khi có Wi-Fi. Mỗi tập VOH khoảng 30 phút ≈ 28 MB — nghe xong nhớ xoá cho đỡ đầy máy.</p>';
    ds.forEach(x => {
      h += dong({ hd: 'mucTai', data: { u: x.u }, huy: x.huy, mau: x.mau, t1: x.t, t2: x.mo, phai: x.phai,
        them: '<button class="sao-nut" data-hd="menuTai" data-u="' + e(x.u) + '" aria-label="Tuỳ chọn">' + IC.menu + '</button>' });
    });
    const ghi = o.ghi || [];
    if (ghi.length) {
      h += muc('BẢN GHI RADIO · ' + ghi.length + ' · ' + (o.coGhi || ''));
      h += dongChatLuong();
      ghi.forEach(x => {
        h += dong({ hd: 'phatGhi', data: { id: x.id }, huy: 'GHI', mau: '#C0392B', t1: x.ten, t2: 'Ghi lúc ' + x.luc + ' · ' + x.dai + ' · ' + x.co + phuGhi(x),
          phai: x.dang ? 'ĐANG NGHE' : 'OFFLINE', dang: x.dang,
          them: '<button class="sao-nut" data-hd="menuGhiAm" data-id="' + e(x.id) + '" aria-label="Tuỳ chọn">' + IC.menu + '</button>' });
      });
    }
    man.innerHTML = h + '</div>';
    hienTai().ds = ds;
    hienTai().ghi = ghi;
  }

  function menuTai(u) {
    const x = (hienTai().ds || []).find(y => y.u === u);
    if (!x) return;
    const nuts = [];
    if (x.tt === 2) nuts.push({ chu: 'Nghe tập này', ic: IC.phat, lam: () => { A.phatDaTai(u); di('phat'); } });
    if (x.tt === 0 || x.tt === 1) nuts.push({ chu: 'Tạm dừng tải', ic: IC.tam, lam: () => A.dungTai(u) });
    if (x.tt === 3 || x.tt === 4) nuts.push({ chu: 'Tải tiếp', ic: IC.tai, lam: () => A.taiTiep(u) });
    nuts.push({ chu: 'Xoá tệp này', ic: IC.xoa, lam: () => { A.xoaTai(u); bao('Đã xoá'); } });
    hop(x.t, x.mo, nuts);
  }

  function soanGhiChu(sua) {
    const ctx = sua ? { nguon: sua.nguon, ngay: sua.ngay } : J(A.ghiChuMoi());
    const h = '<div class="hop"><h2>' + (sua ? 'Sửa ghi chú' : 'Ghi chú khi nghe') + '</h2>'
      + '<p>' + e(ctx.nguon || '') + (ctx.ngay ? ' · ' + e(ctx.ngay) : '') + '</p>'
      + '<textarea id="oGhi" class="o-ghi" rows="5" placeholder="Ý tưởng vừa nảy ra…">' + e(sua ? sua.chu : '') + '</textarea>'
      + '<div class="hang" style="margin:8px 0"><button class="nut" data-thoi="1">Thôi</button><button class="nut dam" data-luu="1">' + IC.but + 'Lưu</button></div></div>';
    che.innerHTML = h;
    che.classList.remove('an');
    const o = $('#oGhi');
    setTimeout(() => { o.focus(); o.setSelectionRange(o.value.length, o.value.length); }, 60);
    che.onclick = ev => {
      const b = ev.target.closest('button');
      if (!b) return;
      if (b.dataset.luu) {
        const chu = o.value;
        if (!chu.trim()) { bao('Chưa gõ gì'); return; }
        const kq = sua ? A.suaGhiChu(sua.id, chu) : A.luuGhiChu(chu);
        bao(kq);
        if (!/^Đã/.test(kq)) return;
        o.blur();
        dongHop();
        if (hienTai().ten === 'ghichu') veGhiChu();
        if (hienTai().ten === 'chinh') veChinhMan();
      } else if (b.dataset.thoi) {
        o.blur();
        dongHop();
      }
    };
  }

  function veGhiChu() {
    const ds = J(A.ghiChu());
    const m = hienTai();
    m.ds = Array.isArray(ds) ? ds : [];
    let h = dau('Ghi chú khi nghe', nutLui, m.ds.length ? '<button class="nut-dau" data-hd="guiGhiChu" aria-label="Gửi cả sổ">' + IC.gui + '</button>' : '');
    h += '<div class="trang">';
    if (!m.ds.length) h += '<p class="trong">Chưa có ghi chú nào. Đang nghe mà nảy ý thì bấm "Ghi chú" (ở màn đang nghe hoặc nút bút trên thanh nhỏ dưới đáy) — app nhớ luôn đang nghe gì, ở phút nào. Bấm ghi chú để nghe lại đúng đoạn đó.</p>';
    else h += '<p class="ghi">' + m.ds.length + ' ghi chú, mới nhất trên cùng · bấm một ghi chú để nghe lại đoạn đó, sửa hay xoá</p>';
    m.ds.forEach(x => {
      h += '<div class="the-ghi" role="button" tabindex="0" data-hd="mucGhi" data-id="' + e(x.id) + '">'
        + '<div class="chu-ghi">' + e(x.chu) + '</div>'
        + '<div class="nguon-ghi">' + huy(x.huy, x.mau) + '<span>' + e((x.nguon ? x.nguon + ' · ' : '') + x.ngay) + '</span></div></div>';
    });
    man.innerHTML = h + '</div>';
  }

  function menuGhi(id) {
    const x = (hienTai().ds || []).find(y => y.id === id);
    if (!x) return;
    const nghe = () => { const l = A.ngheGhiChu(id); if (l) bao(l); else di('phat'); };
    const nuts = [];
    if (x.nghe === 'lai') nuts.push({ chu: 'Nghe lại đoạn này', ic: IC.phat, lam: nghe });
    if (x.nghe === 'kenh') nuts.push({ chu: 'Nghe kênh này', ic: IC.phat, lam: nghe });
    nuts.push({ chu: 'Sửa', ic: IC.but, lam: () => soanGhiChu(x) });
    nuts.push({ chu: 'Xoá ghi chú', ic: IC.xoa, lam: () => {
      hop('Xoá ghi chú này?', x.chu.length > 120 ? x.chu.slice(0, 120) + '…' : x.chu,
        [{ chu: 'Xoá', ic: IC.xoa, dam: true, lam: () => { bao(A.xoaGhiChu(id)); veGhiChu(); } }]);
    } });
    hop('', (x.nguon ? x.nguon + ' · ' : '') + x.ngay, nuts);
  }

  function veMo() {
    const x = hienTai().gc || {};
    let h = '<div class="mo-dau"><div class="mo-nhan">' + IC.but + 'Ghi chú của bạn</div>'
      + '<blockquote class="mo-chu">' + e(x.chu || '') + '</blockquote>'
      + '<div class="mo-nguon">' + e((x.nguon ? x.nguon + ' · ' : '') + (x.ngay || '')) + '</div><div class="mo-nut">';
    if (x.nghe === 'lai') h += '<button class="nut" data-hd="ngheMo">' + IC.phat + 'Nghe lại đoạn này</button>';
    else if (x.nghe === 'kenh') h += '<button class="nut" data-hd="ngheMo">' + IC.phat + 'Nghe kênh này</button>';
    h += '<button class="nut dam" data-hd="vaoRadio">Vào radio</button></div>'
      + '<p class="ghi" style="text-align:center;margin-top:18px">Mỗi lần mở app hiện một ghi chú ngẫu nhiên · ' + A.soGhiChu() + ' ghi chú trong sổ</p></div>';
    man.innerHTML = h;
  }

  const MOC_PHUT = [1, 2, 3, 5, 10, 15, 20, 30, 45, 60];
  const TEN_AS = ['Ánh sáng Tâm', 'Ánh sáng Trí'];
  const MO_AS = ['Tâm linh, thức tỉnh — có sẵn câu chọn từ sách A New Earth (Eckhart Tolle)', 'Kiến thức tâm lý, kinh tế…'];
  const MAU_AS = ['#E2709E', '#4F86C6'];

  function oTick(hd, co, t1, t2, data) {
    let d = '';
    for (const k in (data || {})) d += ' data-' + k + '="' + e(data[k]) + '"';
    return '<div class="dong o-tick' + (co ? ' co' : '') + '" role="checkbox" aria-checked="' + (co ? 'true' : 'false') + '" tabindex="0" data-hd="' + hd + '"' + d + '>'
      + '<span class="tick">' + (co ? '✓' : '') + '</span><div class="giua"><div class="t1">' + e(t1) + '</div>' + (t2 ? '<div class="t2">' + e(t2) + '</div>' : '') + '</div></div>';
  }

  const MO_CD = {};
  let cdVua = 0;

  function veAnhSang() {
    const m = hienTai();
    const a = J(A.anhSang());
    let h = dau('Ánh sáng', nutLui, '');
    h += '<div class="trang">';
    h += '<p class="ghi">Đang nghe radio thì cứ vài phút app xen vào MỘT câu ánh sáng. Chỉ đếm lúc radio đang phát — tạm dừng thì đồng hồ cũng dừng.</p>';
    h += '<div class="hang"><button class="nut to-rong' + (a.bat ? ' chon' : '') + '" data-hd="asBat">' + IC.sang + (a.bat ? 'Ánh sáng: BẬT' : 'Ánh sáng: TẮT') + '</button></div>';
    h += '<div id="ttAs"></div>';

    const gl = J(A.ghiLoi());
    m.glTt = gl.tt;
    if (gl.tt === 2) h += '<div class="the-canh">Có một bản ghi âm (' + gio(gl.dai) + ') chưa lưu.<div class="hang"><button class="nut" data-hd="ghiAm" data-l="' + loaiGhiCuoi + '">' + IC.mic + 'Mở để lưu</button></div></div>';

    const cds = dsCD(a), coRieng = cds.some(c => c.id >= 2 && (!c.cao || c.so > 0));
    h += muc('CHỦ ĐỀ ÁNH SÁNG');
    cds.forEach(x => {
      if (x.id === 0) h += oTick('asLoai', a.tam, 'Ánh sáng Tâm · ' + (a.soTam || 0) + ' câu', MO_AS[0], { k: 'tam' });
      else if (x.id === 1) h += oTick('asLoai', a.tri, 'Ánh sáng Trí · ' + (a.soTri || 0) + ' câu', MO_AS[1], { k: 'tri' });
      else if (x.cao) h += oTick('asChuDe', x.bat, x.ten + ' · ' + x.so + ' câu', 'Có sẵn · ' + chuUu(a.uuTien), { id: x.id });
      else h += oTick('asChuDe', x.bat, x.ten + ' · ' + x.so + ' câu', 'Chủ đề bạn tạo', { id: x.id });
    });
    h += '<div class="hang"><button class="nut nho" data-hd="themChuDe">+ Thêm chủ đề</button></div>';
    h += muc('BAO LÂU MỘT CÂU (phút đang nghe)');
    h += '<div class="chips phut">';
    let coMoc = false;
    MOC_PHUT.forEach(p => { const c = !a.giay && p === a.phut; if (c) coMoc = true; h += '<button class="nut' + (c ? ' chon' : '') + '" data-hd="asPhut" data-p="' + p + '">' + p + ' phút</button>'; });

    h += '<button class="nut' + (coMoc ? '' : ' chon') + '" data-hd="asPhutKhac">' + (coMoc ? 'Chỉnh phút, giây…' : e(a.khoang || a.phut + ' phút') + ' · chỉnh') + '</button></div>';
    h += '<p class="ghi">Muốn lẻ giây (như 2 phút 30 giây, 45 giây) thì bấm ô cuối rồi kéo ô phút, ô giây.</p>';
    h += muc('CÁCH ĐỌC');
    h += oTick('asDao', a.xao, 'Xáo trộn ngẫu nhiên', a.xao ? 'Câu nào ra câu nấy — trong một buổi nghe không lặp câu'
      : coRieng ? 'Đang TẮT: đọc theo thứ tự, các chủ đề xen kẽ, nhớ chỗ đang đọc' : 'Đang TẮT: đọc theo thứ tự, nhớ chỗ đang đọc', { k: 'xao' });
    const tenTieng = tenTiengBao(a);
    h += oTick('asDao', a.chuong, 'Chuông định tâm trước câu', a.chuong
      ? (!a.tieng || a.tieng === 'chuong' ? 'Chuông reo, 2 giây sau mới vào câu — kịp định tâm' : 'Tiếng ' + tenTieng + ' báo trước, 2 giây sau mới vào câu — kịp định tâm')
        + (a.ha ? '; radio nhỏ dần 1 giây trước chuông, câu xong giữ nhỏ thêm 2 giây' : '')
      : 'Đang TẮT: câu vào thẳng, không chuông', { k: 'chuong' });
    if (a.chuong) h += chipTieng(a);
    h += oTick('asDao', a.ha, 'Làm nhỏ tiếng radio', a.ha ? 'Có tick: lúc đọc câu, radio (và tiếng ồn) nhỏ xuống để câu nghe rõ hơn' : 'Không tick: radio giữ nguyên, tiếng câu theo thanh Ánh sáng', { k: 'ha' });
    if (a.ha) h += thanhHa(a.mucHa == null ? 50 : a.mucHa);

    const trA = J(A.tron());
    h += '<div class="tron tron-as">' + thanhAm('anhsang', 'Âm lượng câu + tiếng báo', trA.anhSang == null ? trA.radio : trA.anhSang, false)
      + '<p class="ghi">Thanh riêng của câu ánh sáng, không dính thanh Radio (cùng thanh "Ánh sáng" ở khung TRỘN ÂM). Cùng số thì câu to ngang đài có tiếng nhỏ; đài to thì kéo câu lên hay kéo radio xuống.</p></div>';
    h += '<div class="hang"><button class="nut" data-hd="asNghe">' + IC.phat + 'Nghe thử một câu</button><button class="nut" data-hd="moGiong">' + IC.loa + 'Giọng đọc của máy</button></div>';

    h += muc('CÂU ÁNH SÁNG');
    if (!cds.some(cd => cd.id === cdVua)) cdVua = 0;
    h += '<div class="hang"><button class="nut dam" data-hd="themCau" data-l="' + cdVua + '" data-chung="1">+ Thêm câu</button>'
      + '<button class="nut" data-hd="ghiAm" data-l="' + cdVua + '" data-chung="1">' + IC.mic + 'Ghi âm</button></div>';
    h += '<p class="ghi">Bấm tên chủ đề để xem câu. Công tắc bên phải mỗi câu: gạt tắt thì Gadio không đọc câu đó nữa, câu vẫn nằm đây, gạt lại là bật.</p>';
    cds.forEach(cd => {
      const l = cd.id, mo = !!MO_CD[l];
      h += '<div class="dau-cd' + (mo ? ' mo' : '') + '" role="button" tabindex="0" aria-expanded="' + mo + '" data-hd="gapCD" data-l="' + l + '">'
        + '<span class="mui">' + (mo ? '▾' : '▸') + '</span><span class="ten-cd">' + e(l < 2 ? TEN_AS[l] : cd.ten) + '</span>'
        + '<span class="so-cd">' + (cd.so || 0) + ' câu' + (cd.tat ? ' · ' + cd.tat + ' tắt' : '') + (cd.cao && a.uuTien ? ' · <b data-so-uu2>' + a.uuTien + '%</b>' : '') + '</span>'
        + (l >= 2 && !cd.coSan ? '<button class="nut nho" data-hd="menuChuDe" data-l="' + l + '">' + IC.but + 'Sửa</button>' : '') + '</div>';
      if (!mo) return;
      const ds = J(A.dsCau(l));
      const arr = Array.isArray(ds) ? ds : [];
      h += '<div class="trong-cd">';

      if (cd.cao) h += '<div class="giai-cao"><p>Chỗ cho lời nhắc quan trọng nhất của bạn lúc này: điều bạn đang ưu tiên số một, lý tưởng bạn đang theo đuổi. '
        + 'Cả mục này được giữ riêng một phần lượt đọc, nên dù chủ đề khác có hàng trăm câu, câu ở đây vẫn được nhắc tới nhắc lui cho thấm dần vào tiềm thức. '
        + 'Khi ưu tiên của bạn đổi thì sửa lại câu ở đây.</p>'
        + '<div class="uu-tien"><div class="uu-chu">Mục này chiếm<b data-so-uu>' + (a.uuTien ? a.uuTien + '% lượt đọc' : 'ngang câu khác') + '</b>'
        + '<span class="ghi" data-ghi-uu>' + ghiUu(a.uuTien, a.khoangGiay, a.khoang) + '</span></div>'
        + '<div class="am-keo"><button class="nut-nac" data-nac-uu="-10" aria-label="Bớt 10%">−</button><button class="nut-nac" data-nac-uu="10" aria-label="Thêm 10%">+</button></div></div></div>';
      h += '<div class="hang"><button class="nut nho dam" data-hd="themCau" data-l="' + l + '">+ Thêm câu</button>'
        + '<button class="nut nho" data-hd="ghiAm" data-l="' + l + '">' + IC.mic + 'Ghi âm</button></div>';
      if (!arr.length) h += '<p class="trong">' + 'Chưa có câu nào. Bấm "+ Thêm câu", dán câu vào (nhiều câu thì cách nhau một dòng trống), nghe thử giọng rồi lưu.'
        + ' Hoặc bấm "Ghi âm" để tự nói lời nhắc bằng giọng của bạn.</p>';
      const hetDs = m['het' + l];
      arr.slice(0, hetDs ? arr.length : 20).forEach(x => {
        h += '<div class="the-cau' + (a.docId === x.id ? ' dang' : '') + (x.ghi ? ' ghi-am' : '') + (x.tat ? ' tat' : '') + '" role="button" tabindex="0" data-hd="mucCau" data-id="' + e(x.id) + '" data-l="' + l + '">'
          + '<div class="cau-tren"><div class="chu-cau">' + e(x.chu) + '</div>'
          + '<button class="cong-tac' + (x.tat ? '' : ' bat') + '" role="switch" aria-checked="' + (x.tat ? 'false' : 'true') + '" aria-label="' + (x.tat ? 'Bật câu này' : 'Tắt câu này')
          + '" data-hd="tatCau" data-id="' + e(x.id) + '" data-tat="' + (x.tat ? 0 : 1) + '"><i></i></button></div>'
          + '<div class="nguon-ghi">' + (x.ghi ? IC.mic : '') + e(x.giong + (x.ms ? ' · ' + gio(x.ms) : '') + (x.tat ? ' · đang tắt' : '')) + '</div></div>';
      });
      if (arr.length > 20 && !hetDs) h += '<div class="hang"><button class="nut nho" data-hd="hetCau" data-l="' + l + '">Xem hết ' + arr.length + ' câu</button></div>';
      h += '</div>';
    });

    const db = a.dongBo || {};
    if (a.gocXoa) h += '<div class="hang"><button class="nut nho" data-hd="layLaiGoc">Lấy lại ' + a.gocXoa + ' câu có sẵn đã xoá</button></div>';

    const soGoi = A.soCauGoi ? A.soCauGoi() : 0;
    h += '<div class="hang"><button class="nut nho" data-hd="napGoi">' + IC.sang + 'Nạp gói câu (.zip)…</button></div>'
      + '<p class="ghi">Có gói câu mới (tệp .zip) thì bấm nút trên rồi chọn tệp, hoặc mở tệp gói bằng Gadio — câu vào liền, khỏi cài lại app. '
      + 'Câu trùng mã thì bản trong gói mới thay bản cũ, tệp tiếng cũ bị xoá.' + (soGoi ? ' Đang có ' + soGoi + ' câu từ gói đã nạp.' : '') + '</p>';
    h += '<p class="ghi">Câu Ánh sáng Tâm có sẵn là những đoạn chọn từ sách A New Earth của Eckhart Tolle. '
      + 'Câu bạn tự thêm và câu từ gói nằm riêng trong máy, cập nhật app không mất.</p>';
    man.innerHTML = h + '</div>';
    m.as = a;
    ganHa();
    ganUu(a);
    ganTron(man);
    capAnhSang(a);
    capDongBo(a.dongBo || {});
  }

  function capDongBo(db) {
    const x = $('#ttDb');
    if (!x) return;
    let h = '';
    if (!db.bat) h = '';
    else if (!db.coBenKia) h = '';
    else {
      let t = db.dangChay ? 'Đang đồng bộ…' : db.lanCuoi ? 'Đồng bộ lần cuối ' + gioNgay(db.lanCuoi) + (db.nhan ? ' · ' + db.nhan + ' thay đổi' : ' · không có gì mới') : 'Chưa đồng bộ lần nào';
      if (db.loi) t += ' · ' + db.loi;
      h = '<p class="ghi cam">' + e(t) + (db.soCau ? ' · ' + db.soCau + ' câu tự thêm đang đồng bộ' : '') + '</p>'
        + '<div class="hang"><button class="nut nho" data-hd="dbNgay"' + (db.dangChay ? ' disabled' : '') + '>Đồng bộ ngay</button></div>';
    }
    if (x.dataset.k !== h) { x.dataset.k = h; x.innerHTML = h; }
  }

  function gioNgay(ms) {
    const d = new Date(ms), n = new Date(), hai = v => (v < 10 ? '0' : '') + v;
    const g = hai(d.getHours()) + ':' + hai(d.getMinutes());
    return d.toDateString() === n.toDateString() ? 'lúc ' + g : g + ' ngày ' + d.getDate() + '/' + (d.getMonth() + 1);
  }

  function tenTiengBao(a) {
    const x = (a.dsTieng || []).find(t => t[0] === a.tieng);
    return x ? x[1] : 'Chuông tỉnh thức';
  }

  function chipTieng(a) {
    let h = '<div class="muc-con">TIẾNG BÁO TRƯỚC CÂU · đang chọn: <b data-ten-tieng="1">' + e(tenTiengBao(a)) + '</b></div><div class="chips tieng">';
    (a.dsTieng || []).forEach(([ma, ten]) => {
      h += '<button class="nut' + (ma === (a.tieng || 'chuong') ? ' chon' : '') + '" data-hd="asTieng" data-t="' + e(ma) + '">' + e(ten) + '</button>';
    });
    return h + '</div><p class="ghi">Chạm một tiếng để chọn và nghe thử ngay. Tiếng nào cũng đã cân cho to bằng nhau và ngắn gọn (dưới 4 giây).</p>';
  }

  function chuHa(v) { return v <= 0 ? 'Câm' : v >= 100 ? '100% · giữ nguyên' : v + '%'; }

  function thanhHa(v) {
    return '<div class="am am-ha"><div class="am-nhan"><span>Radio lúc đọc câu</span><b data-so-ha="1">' + chuHa(v) + '</b></div>'
      + '<div class="am-keo"><button class="nut-nac" data-nac-ha="-1" aria-label="Radio nhỏ hơn một nấc">−</button>'
      + '<input type="range" min="0" max="100" step="1" value="' + v + '" data-ha-muc="1" style="--p:' + v + '%" aria-label="Radio lúc đọc câu">'
      + '<button class="nut-nac" data-nac-ha="1" aria-label="Radio to hơn một nấc">+</button></div>'
      + '<p class="ghi">Đài to thì kéo xuống, đài nhỏ thì kéo lên. 50% là mức cũ, 0% là tắt hẳn tiếng radio lúc đọc. Đang đọc câu mà kéo là nghe đổi liền.</p></div>';
  }

  function datHa(v) {
    v = Math.max(0, Math.min(100, Math.round(v)));
    A.datAnhSang('muc', v);
    const r = man.querySelector('input[data-ha-muc]');
    if (r) { if (+r.value !== v) r.value = v; r.style.setProperty('--p', v + '%'); }
    const b = man.querySelector('[data-so-ha]');
    if (b) b.textContent = chuHa(v);
    const m = hienTai();
    if (m.as) m.as.mucHa = v;
  }

  function chuUu(u) {
    return u ? 'chiếm ' + u + '% lượt đọc' : 'đọc ngang câu khác';
  }

  function phanCao(u, kg) {
    if (!u) return 0;
    const l30 = 1800 / Math.max(1, kg || 300);
    return Math.min(1, Math.max(u / 100, Math.min(0.5, 1 / l30)));
  }

  function ghiUu(u, kg, khoang) {
    if (!u) return 'Đang để ngang: câu ở đây đọc chung vòng với câu ở chủ đề khác.';
    const l30 = 1800 / Math.max(1, kg || 300), p = phanCao(u, kg);
    const nang = p > u / 100 + 1e-9 ? ' Nhịp thưa nên app nâng lên cho chắc mỗi 30 phút có ít nhất 1 câu của mục này.' : '';
    if (l30 >= 2) {
      const x = l30 * p, tron = Math.round(x);
      const soCau = Math.abs(l30 - Math.round(l30)) < 1e-6 ? String(Math.round(l30)) : 'khoảng ' + Math.round(l30);
      const soMuc = Math.abs(x - tron) < 0.05 ? String(tron) : Math.floor(x) + '–' + Math.ceil(x);
      return 'Mỗi 30 phút nghe: ' + soCau + ' câu (' + (khoang || '') + ' một câu) → mục này ' + soMuc + ' câu, chia đều cho các câu trong mục.' + nang;
    }
    const moi = Math.round(1 / p);
    return 'Đọc ' + (khoang || '') + ' một câu → cứ ' + moi + ' câu thì có 1 câu của mục này.' + nang;
  }

  function ganUu(a) {
    man.querySelectorAll('[data-nac-uu]').forEach(b => {
      const buoc = () => {
        const now = J(A.anhSang());
        const v = Math.max(0, Math.min(now.uuTienToiDa || 100, (now.uuTien || 0) + (+b.dataset.nacUu)));
        if (v === now.uuTien) return;
        A.datAnhSang('uuTien', v);
        man.querySelectorAll('[data-so-uu]').forEach(x => { x.textContent = v ? v + '% lượt đọc' : 'ngang câu khác'; });
        man.querySelectorAll('[data-so-uu2]').forEach(x => { x.textContent = v + '%'; });
        man.querySelectorAll('[data-ghi-uu]').forEach(x => { x.textContent = ghiUu(v, now.khoangGiay, now.khoang); });
      };
      ganNac(b, buoc);
    });
  }

  function ganHa() {
    const r = man.querySelector('input[data-ha-muc]');
    if (!r) return;
    r.addEventListener('input', () => datHa(+r.value));
    man.querySelectorAll('[data-nac-ha]').forEach(b => {
      const buoc = () => { const x = man.querySelector('input[data-ha-muc]'); if (x) datHa(+x.value + (+b.dataset.nacHa)); };
      ganNac(b, buoc);
    });
  }

  function capAnhSang(a) {
    const x = $('#ttAs');
    if (!x) return;
    let h = '';
    if (a.docId) {
      h = '<div class="the-anh"><div class="mo-nhan">' + IC.sang + (a.docLai ? 'Đang nghe lại' : a.docThu ? 'Đang đọc thử' : 'Đang đọc') + '</div><div class="chu-anh">' + e(a.docChu) + '</div>'
        + '<div class="hang"><button class="nut nho" data-hd="asDung">' + IC.dung + 'Thôi đọc</button>'
        + '<button class="nut nho" data-hd="asNgheLai">' + IC.lai + 'Đọc lại từ đầu</button></div></div>';
    } else if (!a.bat) h = '<p class="ghi cam">Đang TẮT — bật lên thì lúc nghe radio sẽ có câu xen vào.</p>';
    else if (!a.soDung) h = (a.chuDe || []).length > 2 ? '<p class="ghi cam">Chưa có câu nào để đọc — tick chọn chủ đề, hoặc thêm câu.</p>'
      : '<p class="ghi cam">Chưa có câu nào để đọc — chọn chủ đề, hoặc thêm câu.</p>';
    else if (a.dangPhat) h = '<p class="ghi cam">Câu kế sau ' + gio(a.conLai) + ' nghe radio · ' + a.soDung + ' câu' + (a.xao ? ' · còn ' + a.conPhien + ' câu chưa nghe trong buổi này' : '') + '</p>';
    else h = '<p class="ghi cam">Bật radio lên là bắt đầu đếm — câu đầu sau ' + gio(a.conLai) + ' nghe.</p>';

    if (!a.docId && a.vuaChu) h += '<div class="the-vua"><div class="mo-nhan">' + IC.sang + 'Câu vừa rồi</div><div class="chu-vua">' + e(a.vuaChu) + '</div>'
      + '<div class="hang"><button class="nut nho dam" data-hd="asNgheLai">' + IC.lai + 'Nghe lại câu này</button></div></div>';
    if (x.dataset.k !== h) { x.dataset.k = h; x.innerHTML = h; }
  }

  function menuCau(id, l) {
    const ds = J(A.dsCau(+l));
    const x = (Array.isArray(ds) ? ds : []).find(y => y.id === id);
    if (!x) return;
    const cds = dsCD();

    const chuyen = cds.length <= 2 && (+l === 0 || +l === 1)
      ? { chu: 'Chuyển sang ' + TEN_AS[1 - l], lam: () => { bao(A.doiLoaiCau(id)); veAnhSang(); } }
      : { chu: 'Chuyển sang chủ đề khác…', lam: () => hop('Chuyển câu sang chủ đề', '', cds.filter(c => c.id !== +l).map(c => ({ chu: c.ten, lam: () => { bao(A.chuyenCau(id, c.id)); veAnhSang(); } }))) };
    const db = J(A.dongBo());
    const benKia = !x.goc && db.bat && db.coBenKia ? '' : '';
    const nuts = [
      { chu: 'Nghe câu này', ic: IC.phat, lam: () => { const r = A.ngheCau(id); if (r) bao(r); } },
      { chu: x.tat ? 'Bật lại câu này' : 'Tắt câu này (Gadio không đọc nữa)', lam: () => { bao(A.datTatCau(id, x.tat ? 0 : 1)); veAnhSang(); } },
      chuyen,
      { chu: 'Xoá câu', ic: IC.xoa, lam: () => {
        hop('Xoá câu này?', (x.chu.length > 160 ? x.chu.slice(0, 160) + '…' : x.chu) + (x.ghi ? ' — bản ghi âm xoá là mất hẳn.' : '') + benKia,
          [{ chu: 'Xoá', ic: IC.xoa, dam: true, lam: () => { bao(A.xoaCau(id)); veAnhSang(); } }]);
      } }
    ];
    hop('', x.giong + (x.ms ? ' · ' + gio(x.ms) : ''), nuts);
  }

  function dsCD(a) {
    const d = (a || J(A.anhSang())).chuDe;
    return (Array.isArray(d) && d.length ? d : [{ id: 0, ten: TEN_AS[0], bat: true, so: 0 }]).filter(x => x.id !== 1 || x.so > 0);
  }
  function tenCD(id, ds) {
    const x = (ds || dsCD()).find(y => y.id === id);
    return x ? x.ten : TEN_AS[0];
  }

  function hoiTen(tieuDe, giaTri, luu) {
    che.innerHTML = '<div class="hop"><h2>' + e(tieuDe) + '</h2>'
      + '<input id="oTen" class="o-so o-ten" type="text" maxlength="40" autocomplete="off" value="' + e(giaTri || '') + '" placeholder="Ví dụ: Lòng biết ơn">'
      + '<div class="hang" style="margin:8px 0"><button class="nut" data-thoi="1">Thôi</button><button class="nut dam" data-luu="1">Lưu</button></div></div>';
    che.classList.remove('an');
    const o = $('#oTen');
    setTimeout(() => { o.focus(); o.select(); }, 60);
    const xong = () => { if (luu(o.value)) { o.blur(); dongHop(); } };
    o.addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); xong(); } });
    che.onclick = ev => {
      const b = ev.target.closest('button');
      if (!b) return;
      if (b.dataset.luu) xong();
      else { o.blur(); dongHop(); }
    };
  }

  function themChuDe() {
    hoiTen('Thêm chủ đề mới', '', ten => {
      const r = J(A.themChuDe(ten));
      bao(r.bao);
      if (r.id >= 2) { veAnhSang(); return true; }
      return false;
    });
  }

  function menuChuDe(l) {
    const cd = dsCD().find(y => y.id === l);
    if (!cd) return;
    hop(cd.ten, cd.so + ' câu · chủ đề bạn tạo', [
      { chu: 'Đổi tên chủ đề', ic: IC.but, lam: () => hoiTen('Đổi tên chủ đề', cd.ten, ten => {
        const r = A.doiTenChuDe(cd.id, ten);
        bao(r);
        if (/^Đã đổi tên/.test(r)) { veAnhSang(); return true; }
        return false;
      }) },
      { chu: 'Xoá chủ đề', ic: IC.xoa, lam: () => xoaChuDe(cd) }
    ]);
  }

  function xoaChuDe(cd) {
    const xong = xoa => { bao(A.xoaChuDe(cd.id, xoa)); veAnhSang(); };
    const db = J(A.dongBo());
    const benKia = db.bat && db.coBenKia ? '' : '';
    if (!cd.so) {
      hop('Xoá chủ đề "' + cd.ten + '"?', 'Chủ đề đang trống.' + benKia, [{ chu: 'Xoá chủ đề', ic: IC.xoa, dam: true, lam: () => xong(0) }]);
      return;
    }
    hop('Xoá chủ đề "' + cd.ten + '"?', 'Chủ đề có ' + cd.so + ' câu.' + (cd.tuThem ? ' Xoá luôn thì ' + cd.tuThem + ' câu bạn tự thêm / ghi âm mất hẳn, không lấy lại được.' : '') + benKia, [
      { chu: 'Xoá chủ đề, chuyển ' + cd.so + ' câu về Ánh sáng Tâm', lam: () => xong(0) },
      { chu: 'Xoá chủ đề và cả ' + cd.so + ' câu', ic: IC.xoa, dam: true, lam: () => xong(1) }
    ]);
  }

  let loaiGhiCuoi = 0;
  function veGhiLoi() {
    const m = hienTai();
    const cds = dsCD();
    if (!cds.some(x => x.id === m.loai)) m.loai = 0;
    loaiGhiCuoi = m.loai;
    let h = dau('Ghi âm lời nhắc', nutLui, '');
    h += '<div class="trang">';
    h += muc('LƯU VÀO CHỦ ĐỀ');
    h += '<div class="chips">' + cds.map(x => '<button class="nut' + (m.loai === x.id ? ' chon' : '') + '" data-hd="ghiLoai" data-l="' + x.id + '">' + e(x.ten) + '</button>').join('') + '</div>';
    h += '<p class="ghi">Bấm nút đỏ rồi nói lời nhắc của bạn, nói xong bấm Dừng (dài tối đa 5 phút). Lúc ghi, radio tạm dừng để micro khỏi thu tiếng loa — rời màn này là radio phát lại.</p>';
    h += '<div id="khungGhi"></div>';
    h += '<p class="ghi">Khoảng lặng ở đầu và cuối bản ghi được cắt bớt. Lúc phát, bản ghi được chỉnh to ngang các câu khác và cũng có tiếng báo trước như mọi câu ánh sáng.</p>';
    man.innerHTML = h + '</div>';
    capGhiLoi(J(A.ghiLoi()));
  }

  function capGhiLoi(g) {
    const m = hienTai(), x = $('#khungGhi');
    if (!x) return;
    const k = g.tt + '|' + (g.nghe ? 1 : 0) + '|' + (g.tuChoi && !g.quyen ? 1 : 0) + '|' + (g.bao || '') + '|' + (g.dai || 0) + '|' + m.loai;
    if (x.dataset.k === k) {
      if (g.tt === 1) {
        const t = $('#gioGhi'), v = $('#mucAm');
        if (t) t.textContent = gio(g.ms);
        if (v) v.style.width = Math.round((g.muc || 0) * 100) + '%';
      }
      return;
    }
    x.dataset.k = k;

    if (m.dangLuu && g.tt !== 3) {
      m.dangLuu = false;
      if (/^Đã lưu/.test(g.bao || '')) m.chuGhi = '';
      bao(g.bao);
    }
    if (g.tt === 3) m.dangLuu = true;
    let h = '';
    if (g.tt === 3) {
      h = '<div class="khung-ghi"><div class="gio-ghi">' + gio(g.dai) + '</div><div class="ghi-phu">đang lưu vào ' + e(tenCD(m.loai)) + '…</div>'
        + '<div class="muc-am dang-luu"><i></i></div></div>';
    } else if (g.tt === 1) {
      h = '<div class="khung-ghi dang"><div class="gio-ghi" id="gioGhi">' + gio(g.ms) + '</div><div class="ghi-phu">đang ghi · tối đa ' + gio(g.toiDa) + '</div>'
        + '<div class="muc-am"><i id="mucAm" style="width:' + Math.round((g.muc || 0) * 100) + '%"></i></div>'
        + '<button class="nut-ghi dang" data-hd="ghiDung" aria-label="Dừng ghi">' + IC.dung + '</button><div class="nhan-ghi">Bấm để dừng</div></div>';
    } else if (g.tt === 2) {
      h = '<div class="khung-ghi"><div class="gio-ghi">' + gio(g.dai) + '</div><div class="ghi-phu">bản vừa ghi (đã cắt khoảng lặng) · chưa lưu</div>'
        + '<div class="hang">' + (g.nghe ? '<button class="nut" data-hd="ghiThoiNghe">' + IC.dung + 'Thôi nghe</button>' : '<button class="nut" data-hd="ghiNghe">' + IC.phat + 'Nghe lại</button>')
        + '<button class="nut" data-hd="ghiLai">' + IC.mic + 'Ghi lại</button></div></div>'
        + muc('CHỮ HIỆN LÊN LÚC PHÁT (KHÔNG BẮT BUỘC)')
        + '<div class="o-chu-ghi"><textarea id="oChuGhi" class="o-ghi" rows="3" placeholder="Gõ lời nhắc này nói gì. Để trống thì hiện: Lời nhắc ghi âm · ngày giờ">' + e(m.chuGhi || '') + '</textarea></div>'
        + '<div class="hang"><button class="nut dam to-rong" data-hd="ghiLuu">Lưu vào ' + e(tenCD(m.loai)) + '</button></div>'
        + '<div class="hang"><button class="nut nho" data-hd="ghiBo">' + IC.xoa + 'Bỏ bản ghi này</button></div>';
    } else {
      h = '<div class="khung-ghi"><button class="nut-ghi" data-hd="ghiBat" aria-label="Bắt đầu ghi âm">' + IC.mic + '</button><div class="nhan-ghi">Bấm để ghi âm</div></div>';
      if (g.tuChoi && !g.quyen) {
        h += '<div class="the-canh">App chưa được dùng micro. Mở cài đặt của app › Quyền › Micro › Cho phép, rồi quay lại bấm ghi.'
          + '<div class="hang"><button class="nut" data-hd="moQuyen">Mở cài đặt quyền</button></div></div>';
      }
    }
    if (g.bao && g.tt !== 1 && g.tt !== 3 && !/^Đã lưu/.test(g.bao)) h = '<p class="ghi cam">' + e(g.bao) + '</p>' + h;
    x.innerHTML = h;
    const o = $('#oChuGhi');
    if (o) o.addEventListener('input', () => { m.chuGhi = o.value; });
  }

  const XE_O = 44;
  function chuKhoang(t) { const m = Math.floor(t / 60), g = t % 60; return m === 0 ? g + ' giây' : g === 0 ? m + ' phút' : m + ' phút ' + g + ' giây'; }
  function hoiPhut() {
    const a = hienTai().as || {};
    const tong = a.khoangGiay || (a.phut || 5) * 60;
    const pm = Math.min(240, Math.floor(tong / 60)), gs = tong % 60;
    const cot = (id, n, ten, so) => {
      let r = '';
      for (let i = 0; i <= n; i++) r += '<div class="o-xe" data-v="' + i + '">' + (id === 'xeGiay' ? String(i).padStart(2, '0') : i) + '</div>';
      return '<div class="cot-xe"><div class="nhan-xe">' + ten + '</div><div class="khung-xe"><div class="cuon-xe" id="' + id + '" data-so="' + so + '">' + r
        + '</div><div class="vach-xe"></div></div></div>';
    };
    const h = '<div class="hop"><h2>Bao lâu một câu?</h2><p>Kéo ô phút và ô giây lên xuống (hay chạm vào số) — thời gian nghe radio giữa hai câu.</p>'
      + '<div class="banh-xe">' + cot('xePhut', 240, 'PHÚT', pm) + '<div class="hai-cham">:</div>' + cot('xeGiay', 59, 'GIÂY', gs) + '</div>'
      + '<p class="kq-xe" id="kqXe"></p>'
      + '<div class="hang" style="margin:8px 0"><button class="nut" data-thoi="1">Thôi</button><button class="nut dam" data-luu="1">Lưu</button></div></div>';
    che.innerHTML = h;
    che.classList.remove('an');
    const xp = $('#xePhut'), xg = $('#xeGiay'), kq = $('#kqXe');
    const so = el => Math.max(0, Math.min(el.children.length - 1, Math.round(el.scrollTop / XE_O)));
    const cap = () => {
      [xp, xg].forEach(el => {
        const v = so(el);
        if (+el.dataset.chon !== v) {
          const cu = el.querySelector('.o-xe.chon');
          if (cu) cu.classList.remove('chon');
          el.children[v].classList.add('chon');
          el.dataset.chon = v;
        }
      });
      const t = so(xp) * 60 + so(xg);
      kq.textContent = t < 10 ? 'Ít nhất 10 giây' : 'Cứ ' + chuKhoang(t) + ' nghe radio là một câu';
      kq.classList.toggle('cam', t < 10);
    };
    [xp, xg].forEach(el => {
      el.scrollTop = +el.dataset.so * XE_O;
      let cho = 0;
      el.addEventListener('scroll', () => { if (!cho) cho = requestAnimationFrame(() => { cho = 0; cap(); }); }, { passive: true });
      el.addEventListener('click', ev => {
        const o = ev.target.closest('.o-xe');
        if (o) el.scrollTo({ top: +o.dataset.v * XE_O, behavior: 'smooth' });
      });
    });
    requestAnimationFrame(() => { [xp, xg].forEach(el => { el.scrollTop = +el.dataset.so * XE_O; }); cap(); });
    cap();
    che.onclick = ev => {
      const b = ev.target.closest('button');
      if (!b) return;
      if (b.dataset.luu) {
        const t = so(xp) * 60 + so(xg);
        if (t < 10) { bao('Ít nhất 10 giây'); return; }
        dongHop();
        bao(A.datAnhSang('giay', t));
        veAnhSang();
      } else dongHop();
    };
  }

  function veThemCau() {
    const m = hienTai();
    const cds = dsCD();
    if (!cds.some(x => x.id === m.loai)) m.loai = 0;
    m.cds = cds;
    let h = dau('Thêm câu', nutLui, '');
    h += '<div class="trang">';
    h += '<div class="chips">' + cds.map(x => '<button class="nut' + (m.loai === x.id ? ' chon' : '') + '" data-hd="themLoai" data-l="' + x.id + '">' + e(x.ten) + '</button>').join('') + '</div>';
    h += '<p class="ghi">Dán câu vào ô dưới. Nhiều câu thì cách nhau MỘT DÒNG TRỐNG, ví dụ:</p><pre class="vi-du">câu 1\n\nCâu 2</pre>';

    h += '<p class="ghi">Thêm nhiều câu một lần cũng được, cả trăm câu: cứ dán hết vào, mỗi câu cách nhau một dòng trống. Xuống dòng mà không chừa dòng trống thì app hiểu là vẫn cùng một câu. Bấm \"Đọc + lưu\" là app đọc lần lượt từng câu; giữa chừng bấm Dừng thì câu nào lưu xong rồi vẫn còn.</p>';
    h += '<textarea id="oCau" class="o-ghi o-cau" rows="8" placeholder="Dán câu vào đây…">' + e(m.chu || '') + '</textarea>';
    h += '<p class="ghi cam" id="demCau"></p>';
    h += muc('GIỌNG ĐỌC — NGHE THỬ TRƯỚC KHI LƯU');
    h += '<div id="khungGiong"></div>';
    h += '<div id="viecCau"></div>';
    h += '<div class="hang"><button class="nut dam to-rong" data-hd="luuCau" id="nutLuuCau">Đọc + lưu</button></div>';
    h += '<p class="ghi">App đọc từng câu bằng giọng đã chọn rồi lưu thành tệp tiếng trong máy — về sau phát câu không cần máy đọc, không cần mạng. Câu đã có (trùng chữ) thì tự bỏ.</p>';
    man.innerHTML = h + '</div>';
    const o = $('#oCau');
    let hen = 0;
    o.addEventListener('input', () => { m.chu = o.value; clearTimeout(hen); hen = setTimeout(demCau, 250); });
    demCau();
    veKhungGiong();
  }

  function demCau() {
    const m = hienTai(), x = $('#demCau'), nut = $('#nutLuuCau');
    if (!x) return;
    const s = J(A.soatCau(m.chu || ''));
    const n = s.moi || 0;
    let t = n ? n + ' câu mới' : 'Chưa có câu nào';
    if (s.trung) t += ' · ' + s.trung + ' câu trùng (bỏ)';
    if (s.daiQua) t += ' · ' + s.daiQua + ' câu quá dài (bỏ)';
    x.textContent = t;
    m.cauDau = (s.cau || [])[0] || '';
    if (nut) nut.textContent = n ? 'Đọc + lưu ' + n + ' câu vào ' + tenCD(m.loai, m.cds) : 'Đọc + lưu';
  }

  function htmlGiong(g, tatCa) {
    let h = '';
    if (g.tt === 1 || g.tt === 0) return '<p class="ghi cam">Đang mở máy đọc chữ của máy…</p>';
    if (g.tt === 3) h += '<p class="ghi cam">' + e(g.loi || 'Máy đọc chữ không mở được') + '</p>';
    const mays = g.mays || [];
    if (!mays.length) {
      return h + '<p class="ghi cam">Máy chưa có máy đọc chữ nào. Cài một máy đọc có tiếng Việt (bấm nút dưới), rồi quay lại.</p>'
        + '<div class="hang"><button class="nut" data-hd="moGiong">Cách tải giọng tiếng Việt</button></div>';
    }
    h += '<p class="ghi">Máy đọc' + (mays.length > 1 ? ' (chạm để đổi)' : '') + ':</p><div class="chips">';
    mays.forEach(x => { h += '<button class="nut' + (x.goi === g.mayThat ? ' chon' : '') + '" data-hd="chonMay" data-goi="' + e(x.goi) + '">' + e(x.ten) + (x.macDinh ? ' (mặc định)' : '') + '</button>'; });
    h += '</div>';
    if (!g.soViet) {
      h += '<div class="the-canh"><b>' + e(g.tenMayThat) + ' chưa có giọng tiếng Việt.</b> Cài thêm một máy đọc có tiếng Việt '
        + '(giọng miền Nam: RHVoice "Vi Vu", hay SherpaTTS vivos), xong quay lại chọn nó ở trên.'
        + '<div class="hang"><button class="nut" data-hd="moGiong">Cách tải giọng tiếng Việt</button></div></div>';
    }
    const gs = g.giongs || [];
    h += '<div class="ds-giong">';
    h += dongGiong({ ten: '', nhan: 'Giọng tiếng Việt mặc định của máy đọc', chon: !g.coChon });
    gs.forEach(x => { h += dongGiong({ ten: x.ten, nhan: x.ten, mo: x.ngonNgu, mang: x.mang, chuaTai: x.chuaTai, chon: x.chon }); });
    h += '</div>';
    if (g.soKhac) h += '<div class="hang"><button class="nut nho" data-hd="tatCaGiong">' + (tatCa ? 'Chỉ hiện giọng tiếng Việt' : 'Hiện cả ' + g.soKhac + ' giọng tiếng khác') + '</button></div>';
    h += thanhPhanTram('toc', 'Tốc độ đọc', g.toc) + thanhPhanTram('cao', 'Cao độ', g.cao);
    h += '<div class="hang"><button class="nut" data-hd="ngheGiong" data-ten="' + e(g.giong || '') + '">' + IC.phat + 'Nghe thử</button><button class="nut" data-hd="thoiGiong">' + IC.dung + 'Thôi</button></div>';
    return h;
  }

  function dongGiong(x) {
    const nhan = [];
    if (x.mang) nhan.push('cần mạng');
    if (x.chuaTai) nhan.push('chưa tải dữ liệu');
    return '<div class="dong giong' + (x.chon ? ' chon' : '') + '" role="button" tabindex="0" data-hd="chonGiong" data-ten="' + e(x.ten) + '">'
      + '<span class="tick">' + (x.chon ? '✓' : '') + '</span><div class="giua"><div class="t1">' + e(x.nhan) + '</div>'
      + ((x.mo || nhan.length) ? '<div class="t2">' + e([x.mo].concat(nhan).filter(Boolean).join(' · ')) + '</div>' : '') + '</div>'
      + '<button class="sao-nut" data-hd="ngheGiong" data-ten="' + e(x.ten) + '" aria-label="Nghe thử">' + IC.phat + '</button></div>';
  }

  function thanhPhanTram(k, ten, v) {
    return '<div class="am"><div class="am-nhan"><span>' + ten + '</span><b data-pt="' + k + '">' + v + '%</b></div>'
      + '<div class="am-keo"><input type="range" min="50" max="200" step="5" value="' + v + '" data-gpt="' + k + '" style="--p:' + ((v - 50) / 1.5) + '%" aria-label="' + ten + '"></div></div>';
  }

  function veKhungGiong() {
    const m = hienTai(), x = $('#khungGiong');
    if (!x) return;
    const g = J(A.giong(!!m.tatCa));
    m.g = g;
    x.innerHTML = htmlGiong(g, !!m.tatCa);
    x.querySelectorAll('input[data-gpt]').forEach(r => {
      r.addEventListener('input', () => {
        const v = +r.value;
        r.style.setProperty('--p', ((v - 50) / 1.5) + '%');
        const b = x.querySelector('[data-pt="' + r.dataset.gpt + '"]');
        if (b) b.textContent = v + '%';
      });
      r.addEventListener('change', () => A.datGiong(r.dataset.gpt, +r.value));
    });
    capViec(g.viec || {});
  }

  function capViec(v) {
    const x = $('#viecCau');
    if (!x) return;
    let h = '';
    if (v.dang) h = '<div class="the-anh"><div class="mo-nhan">' + IC.loa + 'Đang đọc + lưu · ' + v.xong + '/' + v.tong + '</div><div class="chu-anh">' + e(v.bao) + '</div>'
      + '<div class="hang"><button class="nut nho" data-hd="huyLuu">Dừng</button></div></div>';
    else if (v.bao) h = '<p class="ghi cam">' + e(v.bao) + '</p>';
    if (x.dataset.k !== h) { x.dataset.k = h; x.innerHTML = h; }
    const nut = $('#nutLuuCau');
    if (nut) nut.disabled = !!v.dang;
  }

  function veGiong() {
    const m = hienTai();
    const g = J(A.giong(!!m.tatCa));
    m.g = g;
    let h = dau('Giọng đọc của máy', nutLui, '');
    h += '<div class="trang"><p class="ghi">Câu ánh sáng bạn tự thêm được đọc bằng MÁY ĐỌC CHỮ có sẵn trên điện thoại (Cài đặt › Hệ thống › Chuyển văn bản sang lời nói), '
      + 'rồi app lưu thành tệp tiếng. Chọn máy đọc + giọng, nghe thử ở đây.</p>';
    h += '<div id="khungGiong"></div>';
    h += '<div class="hang"><button class="nut" data-hd="caiDatGiong">Mở cài đặt Đọc văn bản của máy</button></div>';
    const mays = g.mays || [];
    if (mays.length) {
      h += muc('MÁY ĐỌC ĐÃ CÀI');
      mays.forEach(x => {
        h += '<div class="the-nguon"><div class="t1">' + e(x.ten) + (x.macDinh ? ' · mặc định của máy' : '') + (x.goi === g.mayThat ? ' · ĐANG DÙNG' : '') + '</div>'
          + '<div class="hang">' + (x.goi === g.mayThat ? '' : '<button class="nut nho" data-hd="chonMay" data-goi="' + e(x.goi) + '">Dùng máy đọc này</button>')
          + '<button class="nut nho" data-hd="taiGiong" data-goi="' + e(x.goi) + '">Tải thêm giọng</button>'
          + '<button class="nut nho" data-hd="moAppGiong" data-goi="' + e(x.goi) + '">Mở app</button></div></div>';
      });
    }
    h += muc('CÁCH TẢI GIỌNG TIẾNG VIỆT');
    h += '<p class="ghi">Muốn giọng NAM miền Nam đọc chậm rãi: thử RHVoice "Vi Vu" (giọng miền Nam) hoặc SherpaTTS (bộ vivos toàn người miền Nam, có cả giọng nam). '
      + 'Tải giọng xong thì đọc không cần mạng. Để tốc độ khoảng 85–90% cho bình thản.</p>';
    (g.nguon || []).forEach(x => {
      const dangDung = x.goi === g.mayThat;
      h += '<div class="the-nguon' + (x.daCai ? ' co' : '') + '"><div class="t1">' + e(x.ten) + (dangDung ? ' · ĐANG DÙNG' : x.daCai ? ' · ĐÃ CÀI' : '') + '</div>'
        + '<div class="t2">' + e(x.mo) + '</div><div class="t2 cach">' + e(x.cach) + '</div><div class="hang">'
        + (x.daCai ? (dangDung ? '' : '<button class="nut nho" data-hd="chonMay" data-goi="' + e(x.goi) + '">Dùng máy đọc này</button>')
          + '<button class="nut nho" data-hd="moAppGiong" data-goi="' + e(x.goi) + '">Mở app để tải giọng</button>'
          : '<button class="nut nho dam" data-hd="moNguon" data-i="' + x.i + '">Mở trang tải</button>') + '</div></div>';
    });
    h += '<p class="ghi">Trang tải mở bằng trình duyệt của máy. Cài xong quay lại app — danh sách máy đọc tự cập nhật.</p>';
    man.innerHTML = h + '</div>';
    veKhungGiong();
  }

  function htmlDsGhi(p) {
    const ds = p.dsGhi || [];
    if (!ds.length && !p.live) return '';
    let h = muc('BẢN GHI CỦA KÊNH NÀY · ' + ds.length);
    if (!ds.length) h += '<p class="trong">Chưa có bản ghi. Bấm "● Ghi âm" ở trên lúc đang nghe — ghi xong nghe lại được khi không có mạng.</p>';
    ds.forEach(x => {
      h += dong({ hd: 'phatGhi', data: { id: x.id }, huy: 'GHI', mau: '#C0392B', t1: 'Ghi lúc ' + x.luc, t2: x.dai + ' · ' + x.co + phuGhi(x),
        phai: x.dang ? 'ĐANG NGHE' : '', dang: x.dang,
        them: '<button class="sao-nut" data-hd="phatGhi" data-id="' + e(x.id) + '" aria-label="Nghe bản ghi">' + IC.phat + '</button>'
          + '<button class="sao-nut" data-hd="menuGhiAm" data-id="' + e(x.id) + '" aria-label="Tuỳ chọn">' + IC.menu + '</button>' });
    });
    return h + dongChatLuong();
  }

  const CL_TEN = ['Nguyên bản', 'Vừa', 'Tiết kiệm'];
  const CL_MO = ['Giữ đúng tiếng đài', 'Ghi xong tự nén AAC 96 kbps', 'Ghi xong tự nén AAC 48 kbps một kênh'];

  const phuGhi = x => (x.muc ? ' · ' + x.muc : '') + (x.nen ? ' · ' + x.nen : '') + (x.do ? ' · ' + x.do : '');
  function dongChatLuong() {
    const m = A.mucChatLuongGhi();
    if (A.nenHong()) return dong({ hd: 'chatLuongGhi', t1: 'Chất lượng bản ghi: ' + CL_TEN[0], t2: 'Máy này không nén được · giữ đúng tiếng đài' });
    return dong({ hd: 'chatLuongGhi', t1: 'Chất lượng bản ghi: ' + CL_TEN[m], t2: CL_MO[m] + ' · bấm để đổi' });
  }
  function hopChatLuong() {
    const c = J(A.chatLuongGhi());
    if (c.hong) {
      hop('Chất lượng bản ghi', 'Bộ nén tiếng có sẵn trong máy này bị lỗi nên app không nén bản ghi được. Bản ghi giữ đúng tiếng đài (khoảng 30–60 MB mỗi giờ).' + (c.trong ? ' Máy còn trống ' + c.trong + '.' : ''), []);
      return;
    }
    const m = +(c.muc || 0);
    const dau = i => (i === m ? '✓ ' : '');
    hop('Chất lượng bản ghi', (c.trong ? 'Máy còn trống ' + c.trong + '. ' : '') + 'Ghi xong máy tự nén ngầm, nghe lại vẫn tua được. Bản ghi vốn đã nhẹ hơn mức chọn thì giữ nguyên.', [
      { chu: dau(0) + 'Nguyên bản — giữ đúng tiếng đài (khoảng 30–60 MB mỗi giờ)', dam: m === 0, lam: () => datChatLuong(0) },
      { chu: dau(1) + 'Vừa — AAC 96 kbps (khoảng 43 MB mỗi giờ)', dam: m === 1, lam: () => datChatLuong(1) },
      { chu: dau(2) + 'Tiết kiệm — AAC 48 kbps, một kênh (khoảng 22 MB mỗi giờ)', dam: m === 2, lam: () => datChatLuong(2) }
    ]);
  }
  function datChatLuong(i) {
    bao(A.datChatLuongGhi(i));
    ve(false);
    if (i === 0) return;
    const c = J(A.chatLuongGhi());
    const n = +(c['cu' + i] || 0);
    if (n > 0) setTimeout(() => hop('Nén luôn ' + n + ' bản ghi cũ?', 'Đỡ chừng ' + c['bot' + i] + '. Bản gốc chỉ bị thay sau khi bản nén đã kiểm đủ thời lượng. Nén chạy ngầm, vẫn nghe bình thường.', [
      { chu: 'Nén luôn ' + n + ' bản ghi', dam: true, lam: () => bao(A.nenGhiCu()) }
    ]), 0);
  }

  function capNutGhi(p) {
    const n = $('#nutGhi');
    if (!n) return;
    const g = p.ghi;
    let k, html, lop;
    if (g && g.cuaKenhNay) {
      k = 'g' + g.ms + g.co;
      lop = 'nut ghi dang';
      html = '<i class="cham-do"></i>Dừng ghi · ' + gio(g.ms) + ' · ' + e(g.co);
    } else if (p.dangLuuGhi) {
      k = 'luu';
      lop = 'nut ghi';
      html = 'Đang lưu bản ghi…';
    } else {
      k = 'san';
      lop = 'nut ghi';
      html = '<i class="cham"></i>Ghi âm';
    }
    if (n.dataset.k === k) return;
    n.dataset.k = k;
    n.className = lop;
    n.dataset.hd = g && g.cuaKenhNay ? 'dungGhi' : 'batGhi';
    n.innerHTML = html;
  }

  const PHUT = 60000;
  function tgian(ms) {
    const p = Math.floor(ms / PHUT);
    if (p < 1) return 'dưới một phút';
    if (p < 60) return p + ' phút';
    const g = Math.floor(p / 60), le = p % 60;
    if (g >= 100) return g + ' giờ';
    return le ? g + ' giờ ' + le + ' phút' : g + ' giờ';
  }
  function gon(ms) {

    const p = Math.floor(ms / PHUT);
    if (p < 1) return ms > 0 ? "<1'" : "0'";
    if (p < 60) return p + "'";
    const le = p % 60;
    return Math.floor(p / 60) + 'g' + (le ? (le < 10 ? '0' : '') + le : '');
  }
  const soChu = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  function mauNgay(ms) {
    if (ms <= 0) return '';
    if (ms < 10 * PHUT) return 'l1';
    if (ms < 30 * PHUT) return 'l2';
    if (ms < 60 * PHUT) return 'l3';
    return 'l4';
  }
  function veThongKe() {
    const k = J(A.thongKe()), dv = J(A.dongVien());
    let h = dau('Khoảng đời đẹp nhất', nutLui);
    h += '<div class="trang">';
    h += '<p class="tk-ngay">' + e(k.homNayChu || '') + '</p>';

    const loi = dv.loi || [];
    if (loi.length) {
      h += '<div class="the-dv">';
      loi.filter(x => x.o === 'M').forEach(x => { h += '<div class="dv-tin">' + IC.sao + '<span>' + e(x.chu) + '</span></div>'; });
      loi.filter(x => x.o === 'C').forEach(x => { h += '<p class="dv-chinh">' + e(x.chu) + '</p>'; });
      loi.filter(x => x.o === 'S').forEach(x => { h += '<div class="dv-nhan">MỘT CON SỐ</div><p class="dv-phu">' + e(x.chu) + '</p>'; });
      loi.filter(x => x.o === 'T').forEach(x => { h += '<div class="dv-nhan">VIỆC NHỎ HÔM NAY</div><p class="dv-phu">' + e(x.chu) + '</p>'; });
      h += '</div>';
    }
    if (!k.co) {
      h += '<p class="ghi" style="text-align:center;margin-top:18px">Sổ này còn trống, không sao hết. Lúc nào nghe, app ghi lại giùm, chỉ tính lúc tiếng radio thật sự phát.</p>';
      h += veLoiCu(dv) + '</div>';
      man.innerHTML = h;
      return;
    }

    const o = (ten, ms) => '<div class="o"><div class="o-ten">' + ten + '</div><div class="o-so">' + e(ms > 0 ? tgian(ms) : '0 phút') + '</div></div>';
    h += '<div class="o4">' + o('HÔM NAY', k.homNay) + o('TUẦN NÀY', k.tuanNay) + o('THÁNG NÀY', k.thangNay) + o('TẤT CẢ', k.tong) + '</div>';

    h += '<div class="the-chuoi">';

    if (k.chuoi >= 1) h += '<div class="t1">' + k.chuoi + ' ngày liền có radio' + (k.chuoiCho ? ', tính tới hôm qua' : '') + '</div>';
    else h += '<div class="t1">Những ngày có radio</div>';
    h += '<div class="t2">' + soChu(k.soNgay) + ' ngày có radio · chuỗi dài nhất ' + k.chuoiDaiNhat + ' ngày · một ngày có radio là nghe từ 10 phút</div>';
    if (k.mocTruoc > 0) h += '<div class="t2">Đã qua mốc ' + soChu(k.mocTruoc) + ' giờ bên radio</div>';
    else if (k.mocKe <= 0) h += '<div class="t2">' + e(tgian(k.tong)) + ' bên radio</div>';
    h += '</div>';

    const bay = k.bayNgay || [], max7 = Math.max(1, ...bay);
    h += muc('7 NGÀY QUA · trung bình ' + tgian(bay.reduce((a, b) => a + b, 0) / 7) + ' mỗi ngày');
    h += '<div class="cot7">' + bay.map((ms, i) => '<div class="c' + (i === 6 ? ' nay' : '') + '"><span class="so">' + (ms > 0 ? e(gon(ms)) : '') + '</span>'
      + '<i style="height:' + (ms > 0 ? Math.max(4, Math.round(ms * 100 / max7)) : 0) + '%"></i><span class="thu">' + (i === 6 ? 'Nay' : e((k.thuBayNgay || [])[i] || '')) + '</span></div>').join('') + '</div>';

    const th = k.thang || [];
    let coNgay = 0;
    for (let i = 0; i < k.ngayHomNay; i++) if (th[i] >= 10 * PHUT) coNgay++;
    h += muc('THÁNG ' + k.thangHomNay + '/' + k.namHomNay + ' · ' + coNgay + ' ngày có radio');
    h += '<div class="lich">' + ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(t => '<b>' + t + '</b>').join('');
    for (let i = 0; i < k.thuDauThang; i++) h += '<span></span>';
    th.forEach((ms, i) => { h += '<span class="' + mauNgay(ms) + (i + 1 === k.ngayHomNay ? ' nay' : '') + (i + 1 > k.ngayHomNay ? ' sau' : '') + '">' + (i + 1) + '</span>'; });
    h += '</div><p class="ghi lich-chu"><span class="l1"></span> dưới 10 phút <span class="l2"></span> 10–30 <span class="l3"></span> 30–60 <span class="l4"></span> từ một giờ</p>';

    const tg = k.theoGio || [], max24 = Math.max(1, ...tg);
    h += muc(k.gioVang >= 0 ? 'GIỜ VÀNG · ' + k.gioVang + ' giờ, ' + k.buoiVang : 'GIỜ VÀNG');
    h += '<div class="gio24">' + tg.map((ms, g) => '<i class="' + (g === k.gioVang ? 'vang' : '') + '" style="height:' + (ms > 0 ? Math.max(3, Math.round(ms * 100 / max24)) : 0) + '%"></i>').join('') + '</div>';
    h += '<div class="gio24-nhan"><span>0</span><span>6</span><span>12</span><span>18</span><span>23</span></div>';
    if (k.gioVang >= 0) h += '<p class="ghi">Khung ' + k.gioVang + '–' + (k.gioVang + 1) + ' giờ (' + e(k.buoiVang) + ') là lúc hay mở radio nhất: tổng cộng ' + e(tgian(tg[k.gioVang])) + '.</p>';

    const top = k.top || [];
    if (top.length) {
      h += muc('BẠN ĐỒNG HÀNH · nghe nhiều nhất');
      const m0 = Math.max(1, top[0].ms);
      top.forEach((x, i) => {
        h += '<div class="top-dong"><div class="top-ten"><b>' + (i + 1) + '</b> ' + e(x.ten === '?' ? 'Không rõ tên' : x.ten) + '</div><div class="top-so">' + e(tgian(x.ms)) + '</div>'
          + '<div class="top-vach"><i style="width:' + Math.max(3, Math.round(x.ms * 100 / m0)) + '%"></i></div></div>';
      });
    }

    const pt = Math.round(k.trucTiep * 100 / Math.max(1, k.tong));
    h += muc('CÁCH NGHE');
    h += '<div class="chia"><i style="width:' + pt + '%"></i></div>';
    h += '<div class="chia-chu"><span>TRỰC TIẾP ' + e(tgian(k.trucTiep)) + ' · ' + pt + '%</span><span>NGHE LẠI ' + e(tgian(k.ngheLai)) + ' · ' + (k.ngheLai > 0 ? 100 - pt : 0) + '%</span></div>';

    h += muc('SỔ NGHE');
    const ds = ['Số buổi nghe: ' + soChu(k.soBuoi)];
    if (k.daiNhat && k.daiNhat.ms > 0) ds.push('Buổi dài nhất: ' + tgian(k.daiNhat.ms) + (k.daiNhat.ten ? ' với «' + k.daiNhat.ten + '»' : '') + ', ngày ' + k.daiNhat.ngay);
    ds.push('Tập nghe lại đã nghe trọn: ' + soChu(k.soTap));
    if (k.homQua > 0) ds.push('Hôm qua: ' + tgian(k.homQua));
    if (k.tuanTruoc > 0) ds.push('Tuần trước: ' + tgian(k.tuanTruoc));
    if (k.batDau) ds.push('Sổ bắt đầu ghi từ ' + k.batDau);
    h += '<div class="the-so">' + ds.map(x => '<div>' + e(x) + '</div>').join('') + '</div>';

    h += muc('LỜI NHẮN');
    h += '<div class="the-so"><div class="nhan-chinh">' + e(k.loiChinh || '') + '</div>' + (k.loiPhu || []).map(x => '<div>' + e(x) + '</div>').join('') + '</div>';
    h += veLoiCu(dv);
    h += '<p class="ghi" style="text-align:center;margin-top:18px">Sổ nghe nằm trong máy, chỉ tính lúc tiếng radio thật sự phát: tạm dừng, chờ nạp, mất sóng đều không tính.</p>';
    h += '</div>';
    man.innerHTML = h;
  }

  function veLoiCu(dv) {
    const cu = (dv.cu || []).filter(x => x.o === 'C' || x.o === 'M');
    if (!cu.length) return '';
    let h = '<div class="muc muc-gap" role="button" data-hd="loiCu"><span class="mui">▸</span> LỜI CÁC NGÀY TRƯỚC</div><div class="loi-cu an">';
    let ngay = '';
    cu.forEach(x => {
      if (x.ngay !== ngay) { ngay = x.ngay; h += '<div class="lc-ngay">' + e(x.ngay) + '</div>'; }
      h += '<p class="lc-chu' + (x.o === 'M' ? ' tin' : '') + '">' + e(x.chu) + '</p>';
    });
    return h + '</div>';
  }

  const TEN_MAN = { chinh: 'Màn đầu', dai: 'Một đài', show: 'Các tập', phat: 'Đang nghe', tim: 'Tìm đài', datai: 'Đã tải', nhatky: 'Nhật ký',
    ghichu: 'Ghi chú', thongke: 'Thống kê', on: 'Tiếng ồn song song', anhsang: 'Ánh sáng', themcau: 'Thêm câu', giong: 'Giọng đọc của máy', mo: 'Màn mở app' };
  function moBoSung() {
    const man = TEN_MAN[hienTai().ten] || hienTai().ten;
    const h = '<div class="hop"><h2>Bổ sung tính năng</h2><p>Ghi ý tính năng muốn thêm (đang ở: ' + e(man) + '). Lần sau sửa app sẽ đọc sổ này.</p>'
      + '<textarea id="oBoSung" class="o-ghi" rows="5" placeholder="Muốn app có thêm…"></textarea>'
      + '<div class="hang" style="margin:8px 0"><button class="nut" data-thoi="1">Thôi</button><button class="nut dam" data-luu="1">' + IC.but + 'Lưu</button></div>'
      + '<button class="nut giua-chu" data-gui="1">' + IC.gui + 'Gửi cả sổ (' + A.soBoSung() + ' ý)</button></div>';
    che.innerHTML = h;
    che.classList.remove('an');
    const o = $('#oBoSung');
    setTimeout(() => o.focus(), 60);
    che.onclick = ev => {
      const b = ev.target.closest('button');
      if (!b) return;
      if (b.dataset.luu) {
        if (!o.value.trim()) { bao('Chưa gõ gì'); return; }
        const kq = A.luuBoSung(man, o.value);
        bao(kq);
        if (!/^Đã/.test(kq)) return;
        o.blur();
        dongHop();
      } else if (b.dataset.gui) { A.guiBoSung(); }
      else { o.blur(); dongHop(); }
    };
  }
  (function giuTieuDe() {
    let hen = 0, x0 = 0, y0 = 0;
    document.addEventListener('pointerdown', ev => {
      const h1 = ev.target.closest('.dau h1');
      if (!h1) return;
      x0 = ev.clientX; y0 = ev.clientY;
      clearTimeout(hen);
      hen = setTimeout(() => { A.rung(); moBoSung(); }, 650);
    });
    const thoi = () => clearTimeout(hen);
    document.addEventListener('pointerup', thoi);
    document.addEventListener('pointercancel', thoi);
    document.addEventListener('pointermove', ev => { if (Math.abs(ev.clientX - x0) + Math.abs(ev.clientY - y0) > 12) thoi(); });
  })();

  function veNhatKy() {
    man.innerHTML = dau('Nhật ký', nutLui, '') + '<div class="trang"><div class="hang"><button class="nut dam" data-hd="guiNhatKy">Gửi nhật ký (chụp gửi khi lỗi)</button></div>'
      + '<pre class="nhat">' + e(A.nhatKy()) + '</pre></div>';
  }

  function bam(ev) {
    const b = ev.target.closest('[data-hd]');
    if (!b) return;
    const hd = b.dataset.hd, x = b.dataset;
    ev.stopPropagation();
    switch (hd) {
      case 'lui': lui(); break;
      case 'veChinh': veChinh(); break;
      case 'khong': break;
      case 'menuChinh':
        hop('Gadio', A.phienBan(), [
          { chu: 'Đã tải (nghe offline)', ic: IC.tai, lam: () => di('datai') },
          { chu: 'Chất lượng bản ghi: ' + CL_TEN[A.mucChatLuongGhi()], ic: IC.mic, lam: () => setTimeout(hopChatLuong, 0) },
          { chu: 'Tìm đài khắp thế giới', ic: IC.tim, lam: () => di('tim') },
          { chu: 'Tiếng ồn song song (trộn với radio)', ic: IC.song, lam: () => di('on') },
          { chu: 'Ánh sáng (câu xen giữa lúc nghe)', ic: IC.sang, lam: () => di('anhsang') },
          { chu: 'Giọng đọc của máy (tải giọng tiếng Việt)', ic: IC.loa, lam: () => di('giong') },
          { chu: 'Bổ sung tính năng…', ic: IC.but, lam: () => setTimeout(moBoSung, 0) },
          { chu: A.canAm() ? 'Cân âm lượng các đài: BẬT' : 'Cân âm lượng các đài: TẮT', lam: () => bao(A.daoCanAm()) },
          { chu: 'Nhật ký (gửi khi lỗi)', lam: () => di('nhatky') }
        ]);
        break;
      case 'moPhat': di('phat'); break;
      case 'moDai': di('dai', { d: +x.d }); break;
      case 'moTim': di('tim'); break;
      case 'moDaTai': di('datai'); break;
      case 'moShow': di('show', { s: +x.s }); break;
      case 'phatKenh': A.phatKenh(x.k); di('phat'); break;
      case 'phatTap': A.phatTap(hienTai().s, x.u); di('phat'); break;
      case 'taiThem': A.taiThemTap(hienTai().s); break;
      case 'taiLaiShow': A.taiLaiShow(hienTai().s); bao('Đang hỏi đài tập mới…'); break;
      case 'taiTap': bao(A.taiVeTap(hienTai().s, x.u)); veDsShow(); break;
      case 'lamMoiDai': A.lamMoiDai(hienTai().d); bao('Đang hỏi đài danh sách show…'); break;
      case 'yt': { const co = A.yeuThich(x.khoa) === '1'; bao(co ? 'Đã thêm vào Yêu thích — lên đầu danh sách' : 'Đã bỏ khỏi Yêu thích'); veDsDai(); break; }
      case 'ytShow': { const co = A.yeuThich(hienTai().khoa) === '1'; bao(co ? 'Đã thêm vào Yêu thích' : 'Đã bỏ khỏi Yêu thích'); veDsShow(); break; }
      case 'ytPhat': { const co = A.yeuThich(x.khoa) === '1'; bao(co ? 'Đã thêm vào Yêu thích' : 'Đã bỏ khỏi Yêu thích'); vePhat(true); break; }
      case 'daoDai': bao(A.daoDai(x.k)); veDsTim(); break;
      case 'daoDaiPhat': bao(A.daoDai(x.k)); vePhat(true); break;
      case 'menuTheGioi':
        hop('Đài thế giới', '', [
          { chu: 'Nghe đài này', ic: IC.phat, lam: () => { A.phatKenh(x.k); di('phat'); } },
          { chu: 'Đưa lên đầu nhóm Thế giới', lam: () => { A.lenDauDai(x.k); veChinhMan(); } },
          { chu: 'Bỏ đài này khỏi màn đầu', ic: IC.xoa, lam: () => { bao(A.daoDai(x.k)); veChinhMan(); } }
        ]);
        break;
      case 'batTat': A.batTat(); setTimeout(() => { veMini(); if (hienTai().ten === 'phat') vePhat(false); }, 150); break;
      case 'tua': A.tua(+x.ms); break;
      case 'tuDau': A.ngheLaiTuDau(); break;
      case 'dungHan':
        A.dungHan();
        veMini();
        lui();
        break;
      case 'henGio': moHenGio(); break;
      case 'moOn': di('on'); break;
      case 'moThu': di('thu'); break;
      case 'thuMo': di('thudoc'); break;
      case 'thuNghe': { const r = A.thuPhat(); if (r) bao(r); else if (hienTai().ten === 'thu') di('thudoc'); break; }
      case 'thuTuDau': { A.thuTuaToi(0); const r = A.thuPhat(); if (r) bao(r); else di('thudoc'); break; }
      case 'thuDung': A.thuTamDung(); veThu(); break;
      case 'thuBatTat': { const r = A.thuBatTat(); if (r) bao(r); capThu(); break; }
      case 'thuLui': A.thuTua(-15000); capThu(); break;
      case 'thuToi': A.thuTua(15000); capThu(); break;
      case 'thuCau': if (J(A.thu()).chay) { A.thuTuaToi(Math.max(0, +x.a - 150)); chamThuLuc = 0; capThu(); } break;
      case 'thuNen': chonNenThu(+x.l); break;
      case 'thuNenMenu': moNenThu(); break;
      case 'batOn': {
        const t = J(A.tron());
        bao(A.batOn(!t.bat));
        if (hienTai().ten === 'phat') vePhat(true);
        else if (hienTai().ten === 'on') veOn();
        veMini();
        break;
      }
      case 'chonOn': A.chonOn(+x.l, 0); veOn(); veMini(); break;
      case 'nhipOn': { const t = J(A.tron()); A.chonOn(t.loai === 7 || t.loai === 8 ? t.loai : 7, +x.hz); veOn(); veMini(); break; }
      case 'taiDangNghe': bao(A.taiVeDangNghe()); vePhat(true); break;
      case 'theLoai': { const o = $('#oTim'); if (o) o.blur(); A.timTheLoai(+x.i); break; }
      case 'timChu': timChu(); break;
      case 'mucTai': {
        const it = (hienTai().ds || []).find(y => y.u === x.u);
        if (it && it.tt === 2) { A.phatDaTai(x.u); di('phat'); } else menuTai(x.u);
        break;
      }
      case 'menuTai': menuTai(x.u); break;
      case 'xoaHet':
        hop('Xoá HẾT các tập đã tải?', 'Xoá mọi tệp trong máy (và hàng chờ tải). Không lấy lại được — muốn nghe offline thì phải tải lại.', [
          { chu: 'Xoá hết', ic: IC.xoa, dam: true, lam: () => { A.xoaHetTai(); bao('Đã xoá hết'); } }
        ]);
        break;
      case 'guiNhatKy': A.guiNhatKy(); break;
      case 'ghiMoi': soanGhiChu(null); break;
      case 'moGhiChu': di('ghichu'); break;
      case 'moThongKe': di('thongke'); break;
      case 'loiCu': { const l = $('.loi-cu'); if (l) { l.classList.toggle('an'); b.querySelector('.mui').textContent = l.classList.contains('an') ? '▸' : '▾'; } break; }
      case 'mucGhi': menuGhi(x.id); break;
      case 'guiGhiChu': A.guiGhiChu(); break;
      case 'vaoRadio': roiMo(); break;

      case 'moAnhSang': di('anhsang'); break;
      case 'asBat': { const a = J(A.anhSang()); bao(A.datAnhSang('bat', a.bat ? 0 : 1)); veAnhSang(); veMini(); break; }
      case 'asLoai': { const a = J(A.anhSang()); bao(A.datAnhSang(x.k, a[x.k] ? 0 : 1)); veAnhSang(); break; }
      case 'asTieng': {
        bao(A.chonTieng(x.t));
        man.querySelectorAll('[data-hd="asTieng"]').forEach(b => b.classList.toggle('chon', b.dataset.t === x.t));
        const a = J(A.anhSang()), ten = man.querySelector('[data-ten-tieng]');
        if (ten) ten.textContent = tenTiengBao(a);
        break;
      }
      case 'asDao': { const a = J(A.anhSang()); bao(A.datAnhSang(x.k, a[x.k] ? 0 : 1)); veAnhSang(); break; }
      case 'asPhut': bao(A.datAnhSang('phut', +x.p)); veAnhSang(); break;
      case 'asPhutKhac': hoiPhut(); break;
      case 'asNghe': { const r = A.ngheCau(''); if (r) bao(r); break; }
      case 'asDung': A.dungCau(); break;
      case 'asNgheLai': { anVua = ''; const r = A.ngheLaiCau(); if (r) bao(r); break; }
      case 'asAnVua': {
        const ta = $('#theAnh');
        if (ta && ta.dataset.k) { anVua = ta.dataset.k.slice(2); ta.innerHTML = ''; ta.dataset.k = ''; }
        break;
      }
      case 'mucCau': menuCau(x.id, +x.l); break;

      case 'gapCD': { const l = +x.l; MO_CD[l] = !MO_CD[l]; if (MO_CD[l]) cdVua = l; veAnhSang(); break; }
      case 'tatCau': bao(A.datTatCau(x.id, +x.tat)); veAnhSang(); break;
      case 'dbBat': { const db = J(A.dongBo()); bao(A.datDongBo(db.bat ? 0 : 1)); veAnhSang(); break; }
      case 'dbNgay': bao(A.dongBoNgay()); capDongBo(J(A.dongBo())); break;
      case 'hetCau': hienTai()['het' + x.l] = true; veAnhSang(); break;
      case 'layLaiGoc': bao(A.layLaiCauGoc()); veAnhSang(); break;
      case 'napGoi': A.chonGoiCau(); break;
      case 'themCau': di('themcau', { loai: +x.l }); break;

      case 'asChuDe': { const cd = dsCD().find(y => y.id === +x.id); if (cd) bao(A.batChuDe(cd.id, cd.bat ? 0 : 1)); veAnhSang(); break; }
      case 'themChuDe': themChuDe(); break;
      case 'menuChuDe': menuChuDe(+x.l); break;
      case 'ghiAm': di('ghiloi', { loai: +x.l }); break;
      case 'ghiLoai': {
        hienTai().loai = loaiGhiCuoi = +x.l;
        man.querySelectorAll('[data-hd="ghiLoai"]').forEach(b2 => b2.classList.toggle('chon', +b2.dataset.l === +x.l));
        capGhiLoi(J(A.ghiLoi()));
        break;
      }
      case 'ghiBat': { const r = A.batGhiLoi(); bao(r || 'Cho app dùng micro để ghi âm'); capGhiLoi(J(A.ghiLoi())); break; }
      case 'ghiDung': A.dungGhiLoi(); break;
      case 'ghiNghe': { const r = A.ngheLaiGhi(); if (r) bao(r); capGhiLoi(J(A.ghiLoi())); break; }
      case 'ghiThoiNghe': A.thoiNgheGhi(); break;
      case 'ghiLai':
        hop('Ghi lại từ đầu?', 'Bản vừa ghi (chưa lưu) sẽ bỏ.', [{ chu: 'Ghi lại', ic: IC.mic, dam: true, lam: () => {
          const r = A.batGhiLoi(); bao(r || 'Cho app dùng micro để ghi âm'); capGhiLoi(J(A.ghiLoi()));
        } }]);
        break;
      case 'ghiLuu': {
        const m = hienTai(), o = $('#oChuGhi');
        if (o) { m.chuGhi = o.value; o.blur(); }
        const r = A.luuGhiLoi(m.loai, m.chuGhi || '');
        if (r) bao(r);
        capGhiLoi(J(A.ghiLoi()));
        break;
      }
      case 'ghiBo': hop('Bỏ bản ghi này?', 'Bản ghi chưa lưu sẽ mất.', [{ chu: 'Bỏ bản ghi', ic: IC.xoa, dam: true, lam: () => A.boGhiLoi() }]); break;
      case 'moQuyen': A.moQuyenApp(); break;
      case 'themLoai': hienTai().loai = +x.l; document.querySelectorAll('[data-hd="themLoai"]').forEach(b2 => b2.classList.toggle('chon', +b2.dataset.l === +x.l)); demCau(); break;
      case 'luuCau': {
        const m = hienTai();
        const o = $('#oCau');
        if (o) { m.chu = o.value; o.blur(); }
        m.luuLuc = Date.now();
        m.daXong = null;
        bao(A.luuCau(m.loai, m.chu || ''));
        capViec((J(A.giong(!!m.tatCa)).viec) || {});
        break;
      }
      case 'huyLuu': A.huyLuuCau(); break;
      case 'moGiong': di('giong'); break;
      case 'chonMay': bao(A.chonMay(x.goi)); hienTai().g = null; veKhungGiong(); if (hienTai().ten === 'giong') veGiong(); break;
      case 'chonGiong': A.chonGiong(x.ten); { const r = A.ngheThuGiong(x.ten, hienTai().cauDau || ''); if (r && !/^Đang đọc/.test(r)) bao(r); } veKhungGiong(); break;
      case 'ngheGiong': { const r = A.ngheThuGiong(x.ten, hienTai().cauDau || ''); if (r && !/^Đang đọc/.test(r)) bao(r); break; }
      case 'thoiGiong': A.thoiGiong(); break;
      case 'tatCaGiong': hienTai().tatCa = !hienTai().tatCa; hienTai().g = null; veKhungGiong(); break;
      case 'caiDatGiong': A.moCaiDatGiong(); break;
      case 'taiGiong': A.taiDuLieuGiong(x.goi); break;
      case 'moAppGiong': A.moApp(x.goi); break;
      case 'moNguon': A.moNguonGiong(+x.i); break;

      case 'batGhi': bao(A.batGhi()); vePhat(false); veMini(); break;
      case 'dungGhi': bao(A.dungGhi()); vePhat(false); veMini(); break;
      case 'phatGhi': { const r = A.phatGhi(x.id); if (r) bao(r); else if (hienTai().ten !== 'phat') di('phat'); else setTimeout(() => vePhat(true), 150); break; }
      case 'veKenh': A.veKenhTrucTiep(x.k); setTimeout(() => vePhat(true), 150); break;
      case 'chatLuongGhi': hopChatLuong(); break;
      case 'menuGhiAm': {
        const ghi = (J(A.phat()).dsGhi || []).concat(hienTai().ghi || []);
        const g = ghi.find(y => y.id === x.id);
        const ten = g ? (g.ten ? g.ten + ' · ' : '') + 'ghi lúc ' + g.luc : 'Bản ghi';
        hop(ten, g ? g.dai + ' · ' + g.co : '', [
          { chu: 'Nghe bản ghi này', ic: IC.phat, lam: () => { const r = A.phatGhi(x.id); if (r) bao(r); else if (hienTai().ten !== 'phat') di('phat'); else setTimeout(() => vePhat(true), 150); } },
          { chu: 'Xoá bản ghi', ic: IC.xoa, lam: () => {
            hop('Xoá bản ghi này?', ten + ' — xoá là mất hẳn tệp trong máy.', [{ chu: 'Xoá', ic: IC.xoa, dam: true, lam: () => { bao(A.xoaGhi(x.id)); ve(false); } }]);
          } }
        ]);
        break;
      }
      case 'ngheMo': {
        const id = (hienTai().gc || {}).id;
        const l = A.ngheGhiChu(id);
        if (l) { bao(l); veChinh(); } else { stack = [{ ten: 'chinh' }]; di('phat'); }
        break;
      }
      default: break;
    }
  }
  man.addEventListener('click', bam);
  mini.addEventListener('click', bam);

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) { veMini(); if (hienTai().ten === 'phat') vePhat(false); if (hienTai().ten === 'on') thu(true, true); }
  });

  A.dongThu();
  const manDau = A.manDau();
  if (manDau === 'phat' || manDau === 'datai') stack = [{ ten: 'chinh' }, { ten: manDau }];
  else if (manDau !== 'chinh') {
    const gcMo = J(A.ghiChuNgauNhien());
    if (gcMo.id) stack = [{ ten: 'mo', gc: gcMo }];
  }
  ve(true);
  RB.chao();
})();
