'use strict';

(function () {
  const A = window.App;
  const $ = (s, r) => (r || document).querySelector(s);
  const man = $('#man'), mini = $('#mini'), che = $('#che'), baoEl = $('#bao');
  (function () {
    try {
      const d = document.createElement('div');
      d.style.cssText = 'display:flex;flex-direction:column;row-gap:1px;position:absolute;visibility:hidden';
      d.appendChild(document.createElement('div'));
      d.appendChild(document.createElement('div'));
      document.body.appendChild(d);
      const co = d.scrollHeight === 1;
      document.body.removeChild(d);
      if (!co) document.documentElement.classList.add('khong-gap');
    } catch (x) {   }
  })();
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
    keo: sv('<path d="M5 8h14M5 12h14M5 16h14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'),
    tim: sv('<circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M15 15l5 5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>'),
    lamMoi: sv('<path d="M19 8a8 8 0 1 0 1 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M20 3v5h-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'),
    xoa: sv('<path d="M5 7h14M10 7V4.5h4V7M7 7l1 13h8l1-13" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'),
    dau: sv('<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" fill="currentColor"/>'),
    but: sv('<path d="M4 20l1-4.5L15.5 5a2 2 0 0 1 2.8 0l.7.7a2 2 0 0 1 0 2.8L8.5 19z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M13.5 7l3.5 3.5" stroke="currentColor" stroke-width="2"/>'),
    gui: sv('<path d="M4 12l16-8-6 16-2.5-6.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'),
    song: sv('<path d="M2 12c2.5-5 4.5-5 7 0s4.5 5 7 0 4.5-5 6 0" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'),
    sang: sv('<circle cx="12" cy="12" r="4.2" fill="currentColor"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'),
    loa: sv('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'),
    tiep: sv('<path d="M4 6.5h11M4 11.5h11M4 16.5h6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M14.5 14v6.5l5.5-3.25z" fill="currentColor"/>'),

    saoLuu: sv('<path d="M4 13.5v5.2A1.3 1.3 0 0 0 5.3 20h13.4a1.3 1.3 0 0 0 1.3-1.3v-5.2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M12 15.5V4M7.3 8.6 12 4l4.7 4.6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'),
    mic: sv('<rect x="9" y="2.5" width="6" height="11.5" rx="3" fill="currentColor"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'),

    lichSu: sv('<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4.5v3.4h3.4M12 8v4.3l2.8 1.7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'),
    tep: sv('<path d="M6 3.5h8.5l3.5 3.5v13.5H6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M14 3.5V7.5h4" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M11.5 10.5v5.2a1.8 1.8 0 1 1-1.2-1.7M11.5 10.5l3 1" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'),
    pdf: sv('<path d="M6 3.5h8.5l3.5 3.5v13.5H6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 9.5v7M9.2 13.8 12 16.6l2.8-2.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'),
    khoa: sv('<rect x="5" y="10.5" width="14" height="10" rx="2.2" fill="currentColor"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" stroke-width="2.2"/>'),

    hThu: sv('<rect x="3" y="5.5" width="18" height="13" rx="2.4" fill="none" stroke="#fff" stroke-width="2"/><path d="M3.8 7.2 12 13l8.2-5.8" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>'),
    hNghe: sv('<path d="M4.5 15.5v-3.2a7.5 7.5 0 0 1 15 0v3.2" fill="none" stroke="#fff" stroke-width="2.1"/><rect x="3" y="13.6" width="5" height="7.2" rx="1.8" fill="#fff"/><rect x="16" y="13.6" width="5" height="7.2" rx="1.8" fill="#fff"/>'),
    hKyUc: sv('<rect x="3.5" y="4" width="17" height="16" rx="2.4" fill="none" stroke="#fff" stroke-width="2"/><path d="M7.2 4v16M16.8 4v16" stroke="#fff" stroke-width="1.5"/><path d="M12 15.6s-3-1.8-3-3.9c0-1.1.8-1.8 1.7-1.8.6 0 1.1.3 1.3.8.2-.5.7-.8 1.3-.8.9 0 1.7.7 1.7 1.8 0 2.1-3 3.9-3 3.9z" fill="#fff"/>'),
    hNote: sv('<path d="M6 3.5h8.8l3.7 3.7V20.5H6z" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><path d="M9 11.2h6.2M9 14.6h6.2M9 18h3.6" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>'),
    hSo: sv('<path d="M5 20v-6M10 20V9M15 20v-8M20 20V5" stroke="#fff" stroke-width="2.7" stroke-linecap="round"/>'),
    hMarcus: '<img class="marcus" src="marcus.png" alt="">'
  };

  const CO_VIDEO = !!(A.coVideo && A.coVideo()), CO_NOTE = !!(A.coNote && A.coNote());

  const CO_CANRAO = !!(A.coCanRao && A.coCanRao()), LA_GADIO = CO_VIDEO || CO_NOTE || CO_CANRAO, HONG = '#DB6B95';
  const CO_VN = !!(A.coVieNeu && A.coVieNeu());
  let henVN = 0;

  const CO_SL = !!(A.coSaoLuu && A.coSaoLuu());
  let henSL = 0;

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
    if (hienTai().ten === 'canraoViet' && crKhoa()) { nhacKhoaCanRao(); return true; }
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

    hienLai: () => { if (!$('#oGhi') && !$('#oNote') && !$('#oCanRao') && hienTai().ten !== 'video') ve(false); else if ($('#oNote')) capNote(); veMini(); if (hienTai().ten === 'on') thu(true, true); RB.chao(); },

    moNgauNhien: () => {
      const g = $('#oGhi') || $('#oNote') || $('#oCanRao') ? {} : J(A.ghiChuNgauNhien());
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
      henGiuTro(40);
    },
    doi: loai => doi(loai),
    bao: s => bao(s),
    catGhiXong: r => catGhiXong(r)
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

  function hinhTet(kieu) {
    const xoay = (ds, ve) => ds.map(r => ve(r)).join('');
    const nam = [0, 72, 144, 216, 288];
    const defs = '<defs>'
      + '<radialGradient id="tgMai" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="15"><stop offset="0" stop-color="#F59E0B"/>'
      + '<stop offset=".35" stop-color="#FFC21A"/><stop offset="1" stop-color="#FFE07A"/></radialGradient>'
      + '<radialGradient id="tgDao" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="15"><stop offset="0" stop-color="#D6336C"/>'
      + '<stop offset=".4" stop-color="#F48FB1"/><stop offset="1" stop-color="#FFE3EC"/></radialGradient>'
      + '<g id="tMai">' + xoay(nam, r => '<ellipse cx="0" cy="-7.6" rx="5.6" ry="7.8" fill="url(#tgMai)" stroke="#E0A100" stroke-width=".5" transform="rotate(' + r + ')"/>')
      + '<circle r="2.6" fill="#E07800"/><g stroke="#B45309" stroke-width=".55">'
      + xoay([0, 45, 90, 135, 180, 225, 270, 315], r => '<line x1="0" y1="0" x2="0" y2="-5.6" transform="rotate(' + r + ')"/>') + '</g><g fill="#7C2D12">'
      + xoay([0, 45, 90, 135, 180, 225, 270, 315], r => '<circle cx="0" cy="-5.8" r=".85" transform="rotate(' + r + ')"/>') + '</g></g>'
      + '<g id="tDao">' + xoay(nam, r => '<path d="M0 0C-7.5-3.5-8.6-13-3.4-15.2Q0-13.4 3.4-15.2C8.6-13 7.5-3.5 0 0Z" fill="url(#tgDao)" stroke="#E88AA8" stroke-width=".4" transform="rotate(' + r + ')"/>')
      + '<circle r="2.2" fill="#AD1457"/><g stroke="#C2185B" stroke-width=".5">'
      + xoay([20, 70, 120, 170, 220, 270, 320], r => '<line x1="0" y1="0" x2="0" y2="-6" transform="rotate(' + r + ')"/>') + '</g><g fill="#F9C74F">'
      + xoay([20, 70, 120, 170, 220, 270, 320], r => '<circle cx="0" cy="-6.2" r=".9" transform="rotate(' + r + ')"/>') + '</g></g>'
      + '<g id="tNuMai"><ellipse rx="3" ry="4.2" fill="#FFC61A" stroke="#D99A00" stroke-width=".4"/><path d="M-3 1.6Q0 6.5 3 1.6Z" fill="#5B7F1E"/></g>'
      + '<g id="tNuDao"><ellipse rx="3" ry="4.2" fill="#F06292" stroke="#D6336C" stroke-width=".4"/><path d="M-3 1.6Q0 6.5 3 1.6Z" fill="#5B7F1E"/></g>'
      + '<g id="tLa"><path d="M0 0C4-6 12-7.5 19-2.5C12 2.2 4 2.8 0 0Z" fill="#7CB342"/><path d="M1 0Q9-2.2 17-2.4" stroke="#558B2F" stroke-width=".5" fill="none"/></g>'
      + '</defs>';
    const canh = ds => ds.map(d => '<path d="' + d[0] + '" stroke="#4E342E" stroke-width="' + d[1] + '" fill="none" stroke-linecap="round"/>'
      + (d[1] > 3 ? '<path d="' + d[0] + '" stroke="#795548" stroke-width="' + (d[1] * .28).toFixed(1) + '" fill="none" stroke-linecap="round" transform="translate(-.6 -1)" opacity=".7"/>' : '')).join('');
    const dat = (id, ds) => ds.map(p => '<use href="#' + id + '" xlink:href="#' + id + '" transform="translate(' + p[0] + ' ' + p[1] + ') rotate(' + (p[3] || 0) + ') scale(' + (p[2] || 1) + ')"/>').join('');
    const canhRoi = 'M0 0C-3-2-3.6-7-1.4-8Q0-7 1.4-8C3.6-7 3-2 0 0Z';
    const mai = canh([['M-6 30C26 34 52 46 74 66', 6.5], ['M74 66C92 84 104 108 110 134', 4.2], ['M110 134C114 152 112 170 106 190', 2.6],
        ['M34 38C44 26 54 16 68 8', 2.8], ['M54 18C64 20 74 22 84 18', 1.6], ['M74 66C90 60 104 54 122 52', 2.4],
        ['M96 100C84 112 76 126 72 144', 2.2], ['M74 134C64 146 58 160 58 176', 1.5], ['M108 160C118 170 124 182 126 198', 1.6]])
      + dat('tNuMai', [[52, 46, 1, -20], [62, 120, .9, 30], [96, 170, .9, -10], [118, 150, .8, 40], [100, 36, .8, 10], [24, 30, .8, -30]])
      + dat('tMai', [[68, 8, 1.05, 10], [86, 18, .8, 40], [122, 52, 1.1, 20], [40, 34, .85, -10], [72, 144, 1, 30], [58, 176, .9, 60],
        [106, 190, .95, 15], [126, 198, .7, 50], [88, 94, .85, 5], [112, 122, .72, 70], [8, 32, .7, 25]])
      + '<g fill="#FFD447" opacity=".85"><ellipse cx="30" cy="112" rx="3.4" ry="5" transform="rotate(30 30 112)"/>'
      + '<ellipse cx="18" cy="214" rx="3" ry="4.4" transform="rotate(-40 18 214)"/><ellipse cx="96" cy="246" rx="2.8" ry="4" transform="rotate(60 96 246)"/></g>';
    const dao = canh([['M-6 22C22 30 46 40 66 60', 6], ['M66 60C84 78 94 100 100 126', 4], ['M100 126C104 146 100 164 92 184', 2.4],
        ['M26 30C36 16 48 8 62 4', 2.6], ['M66 60C84 52 100 50 118 54', 2.2], ['M100 52C108 42 116 36 126 34', 1.4],
        ['M90 92C76 104 68 118 66 136', 2], ['M100 150C112 158 120 170 122 184', 1.5]])
      + dat('tLa', [[70, 58, .9, -30], [98, 96, .8, 40], [60, 142, .8, 120], [104, 160, .75, 20], [40, 24, .8, -70], [114, 50, .8, -10], [92, 186, .7, 100]])
      + dat('tNuDao', [[88, 70, .9, 20], [56, 120, .9, -30], [108, 140, .8, 10], [110, 172, .8, 40], [20, 26, .8, 10]])
      + dat('tDao', [[62, 4, 1.05, 0], [44, 14, .8, 30], [118, 54, 1.05, 15], [126, 34, .75, 50], [80, 52, .72, 10], [66, 136, 1, 25],
        [122, 184, .9, 40], [92, 184, .85, 5], [96, 112, .78, 60], [32, 28, .7, 20]])
      + '<g fill="#F8A5C2" opacity=".85"><path d="' + canhRoi + '" transform="translate(30 104) rotate(40) scale(1.1)"/>'
      + '<path d="' + canhRoi + '" transform="translate(16 206) rotate(-30)"/><path d="' + canhRoi + '" transform="translate(88 240) rotate(70) scale(.9)"/></g>';
    const svg = (ben, ruot, coDefs) => '<svg class="tet-canh tet-' + ben + '" viewBox="0 0 150 260" aria-hidden="true" xmlns:xlink="http://www.w3.org/1999/xlink">'
      + (coDefs ? defs : '') + (ben === 'phai' ? '<g transform="translate(150 0) scale(-1 1)">' + ruot + '</g>' : ruot) + '</svg>';
    if (kieu === 'mai') return svg('trai', mai, true);
    if (kieu === 'dao') return svg('phai', dao, true);
    return svg('trai', mai, true) + svg('phai', dao, false);
  }

  RB.chao = () => {
    if (!A.manChao) return;
    const o = J(A.manChao());
    if (!o.cau) return;
    const c = dungChao();
    const tet = o.tet || '';
    if ((c.dataset.tet || '') !== tet) {
      c.dataset.tet = tet;
      const cu = c.querySelectorAll('.tet-canh');
      for (let i = 0; i < cu.length; i++) cu[i].parentNode.removeChild(cu[i]);
      if (tet) $('.chao-song', c).insertAdjacentHTML('afterend', hinhTet(tet));
      c.classList.toggle('tet', !!tet);
    }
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

  const huy = (chu, mau, ic) => chu || ic ? '<span class="huy' + (ic ? ' ic' : chu === '▶' ? ' play' : '') + '" style="background:' + e(LA_GADIO ? HONG : (mau || '#9C6A80')) + '">'
    + (ic || (chu === '▶' ? IC.phat : e(chu))) + '</span>' : '';
  function dong(o) {

    let d = '';
    for (const k in (o.data || {})) d += ' data-' + k + '="' + e(o.data[k]) + '"';
    let h = '<div class="dong' + (o.dang ? ' dang' : '') + (o.chon ? ' chon' : '') + (o.lop ? ' ' + o.lop : '') + '" role="button" tabindex="0" data-hd="' + o.hd + '"' + d + '>' + huy(o.huy, o.mau, LA_GADIO ? o.ic : '')
      + '<div class="giua"><div class="t1">' + e(o.t1) + '</div>' + (o.t2 ? '<div class="t2">' + e(o.t2) + '</div>' : '') + '</div>';
    if (o.phai) h += '<span class="phai' + (o.live ? ' live' : '') + '">' + e(o.phai) + '</span>';
    if (o.saoHd) h += '<button class="sao-nut" data-hd="' + o.saoHd + '"' + d + ' aria-label="Yêu thích">' + (o.sao ? IC.sao : IC.saoRong) + '</button>';
    if (o.them) h += o.them;
    return h + '</div>';
  }
  const boDau = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'd').toLowerCase();

  let dangGiong = false, dangGhiLoi = false;

  let sapXep = false, keoDai = null;
  function batDauKeo(tay, y) {
    const row = tay.closest('.dong'), ds = row && row.parentNode;
    if (!row || !ds || !ds.classList || !ds.classList.contains('ds-chinh')) return false;
    keoDai = { row, ds, y0: y, y, cuon: 0 };
    row.classList.add('dang-keo');
    if (navigator.vibrate) try { navigator.vibrate(12); } catch (x) {   }
    return true;
  }
  function doiCho() {

    const k = keoDai, row = k.row;
    for (let lan = 0; lan < 40; lan++) {
      const tam = row.offsetTop + (k.y - k.y0) + row.offsetHeight / 2;
      const sau = row.nextElementSibling, truoc = row.previousElementSibling;
      let t0 = -1;
      if (sau && tam > sau.offsetTop + sau.offsetHeight / 2) { t0 = row.offsetTop; k.ds.insertBefore(sau, row); }
      else if (truoc && tam < truoc.offsetTop + truoc.offsetHeight / 2) { t0 = row.offsetTop; k.ds.insertBefore(row, truoc); }
      if (t0 < 0) break;
      k.y0 += row.offsetTop - t0;
    }
    row.style.transform = 'translateY(' + (k.y - k.y0) + 'px)';
  }
  function diKeo(y) {
    if (!keoDai) return;
    keoDai.y = y;
    doiCho();

    const mep = 70, tren = y < mep + 40, duoi = y > innerHeight - mep;
    if ((tren || duoi) && !keoDai.cuon) keoDai.cuon = setInterval(() => {
      if (!keoDai) return;
      const truoc = window.scrollY, buoc = (keoDai.y < mep + 40 ? -9 : keoDai.y > innerHeight - mep ? 9 : 0);
      if (!buoc) { clearInterval(keoDai.cuon); keoDai.cuon = 0; return; }
      window.scrollBy(0, buoc);
      keoDai.y0 -= window.scrollY - truoc;
      doiCho();
    }, 16);
  }
  function thaKeo() {
    if (!keoDai) return;
    const k = keoDai;
    keoDai = null;
    if (k.cuon) clearInterval(k.cuon);
    k.row.style.transform = '';
    k.row.classList.remove('dang-keo');
    const thuTu = [];
    k.ds.querySelectorAll('.dong').forEach(r => { if (r.dataset.khoa) thuTu.push(r.dataset.khoa); });
    if (A.datThuTuDai(JSON.stringify(thuTu)) !== '1') bao('Chưa lưu được thứ tự — thử kéo lại giúp nha');
  }
  document.addEventListener('touchstart', ev => {
    const t = sapXep && ev.target.closest && ev.target.closest('.tay-nam');
    if (t && ev.touches.length === 1 && batDauKeo(t, ev.touches[0].clientY)) ev.preventDefault();
  }, { passive: false });
  document.addEventListener('touchmove', ev => { if (keoDai) { ev.preventDefault(); diKeo(ev.touches[0].clientY); } }, { passive: false });
  document.addEventListener('touchend', thaKeo);
  document.addEventListener('touchcancel', thaKeo);
  document.addEventListener('mousedown', ev => {
    const t = sapXep && ev.target.closest && ev.target.closest('.tay-nam');
    if (t && batDauKeo(t, ev.clientY)) ev.preventDefault();
  });
  document.addEventListener('mousemove', ev => { if (keoDai) diKeo(ev.clientY); });
  document.addEventListener('mouseup', thaKeo);
  function ve(moi, cuon) {
    const m = hienTai();

    if (noteMo && $('#oNote')) luuNoteNgay(true);
    if (m.ten !== 'note') {
      noteMo = null;
      clearInterval(henChon);
      if (dangGiongNote) { dangGiongNote = false; A.thoiGiong(); A.nhaGiong(); }
    }
    if (m.ten !== 'video') thoiVideo();

    if (crMo && $('#oCanRao')) luuCanRao(false);
    if (m.ten !== 'canraoViet') crMo = null;
    if (m.ten !== 'canraoViet' && m.ten !== 'canraoDoc') clearInterval(crHenChon);
    if (m.ten !== 'catghi') clearInterval(catGhiHen);
    if (m.ten !== 'chinh') sapXep = false;
    dongHop();
    clearInterval(henPhat);
    clearInterval(henThu);
    clearInterval(henVN);
    clearInterval(henSL);

    const imLang = laThu(m.ten) || m.ten === 'video';
    if (imLang && !dangThuMo) { dangThuMo = true; if (m.ten === 'video') A.moVideoNgan(); else A.moThu(); }
    else if (!imLang && dangThuMo) { dangThuMo = false; A.dongThu(); }
    if (m.ten === 'mo') veMo();
    else if (m.ten === 'video') veVideo();
    else if (m.ten === 'notes') veNotes();
    else if (m.ten === 'note') veNote();
    else if (m.ten === 'canrao') veCanRao();
    else if (m.ten === 'canraoDoc') veCanRaoDoc();
    else if (m.ten === 'canraoViet') veCanRaoViet();
    else if (m.ten === 'catghi') veCatGhi();
    else if (m.ten === 'thu') veThu();
    else if (m.ten === 'thudoc') veThuDoc();
    else if (m.ten === 'chinh') veChinhMan();
    else if (m.ten === 'dai') veDai(moi);
    else if (m.ten === 'show') veShow(moi);
    else if (m.ten === 'phat') vePhat(true);
    else if (m.ten === 'tim') veTim(moi);
    else if (m.ten === 'yt') veYt();
    else if (m.ten === 'ytds') veYtDs();
    else if (m.ten === 'ythang') veYtHang();
    else if (m.ten === 'datai') veDaTai();
    else if (m.ten === 'nhatky') veNhatKy();
    else if (m.ten === 'ghichu') veGhiChu();
    else if (m.ten === 'on') veOn();
    else if (m.ten === 'anhsang') veAnhSang();
    else if (m.ten === 'themcau') veThemCau();
    else if (m.ten === 'giong') veGiong();
    else if (m.ten === 'ghiloi') veGhiLoi();
    else if (m.ten === 'thongke') veThongKe();
    else if (m.ten === 'saoluu' && CO_SL) veSaoLuu();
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
      else if (m.ten === 'ytds') veDsYt();
      else if (m.ten === 'yt' && !(document.activeElement && document.activeElement.id === 'oYt')) { const y = window.scrollY; veYt(); window.scrollTo(0, y); }
      else if (m.ten === 'ythang') { const y = window.scrollY; veYtHang(); window.scrollTo(0, y); }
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
    else if (loai === 'yt') {
      if (m.ten === 'ytds') veDsYt();
    }
    else if (loai === 'anhsang') {
      if (m.ten === 'anhsang') capAnhSang(J(A.anhSang()));
      else if (m.ten === 'phat') vePhat(false);
      if (m.ten === 'anhsang' && $('.the-cau')) document.querySelectorAll('.the-cau').forEach(x => x.classList.toggle('dang', x.dataset.id === J(A.anhSang()).docId));
    } else if (loai === 'saoluu') {
      if (m.ten === 'saoluu') veSaoLuu();
    } else if (loai === 'note') {
      if (m.ten === 'note') capNote();
      else if (m.ten === 'notes') { const y = window.scrollY; veNotes(); window.scrollTo(0, y); }
      else if (m.ten === 'chinh') veChinhMan();
    } else if (loai === 'giong') {
      if (m.ten === 'note') { veGiongNote(); capNote(); }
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
    } else if (loai === 'vieneu') {
      if (m.ten === 'themcau') capVN();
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
    let h = dau('<b>GADIO</b> <span style="font-weight:600;font-size:16px;color:#8A3D5E">– Chốn thương mình</span>', '', '<button class="nut-dau" data-hd="menuChinh" aria-label="Thêm">' + IC.menu + '</button>');
    h += '<div class="trang">';

    if (LA_GADIO) h += '<div class="dau-gadio"></div>';
    else h += muc('MỘT LÁ THƯ');
    h += dong({ hd: 'moThu', huy: 'THƯ', ic: IC.hThu, mau: '#9B2C22', t1: 'Một Lá Thư', lop: 'dong-thu' });

    if (d.dangNghe) {
      if (!LA_GADIO) h += muc('ĐANG NGHE');
      h += dong({ hd: 'moPhat', huy: 'NGHE', ic: IC.hNghe, mau: '#D2453A', t1: d.dangNghe.ten, t2: d.dangNghe.mo, dang: true });
    }
    if (CO_VIDEO) {

      h += dong({ hd: 'moVideo', huy: 'VIDEO', ic: IC.hKyUc, mau: '#D9567F', t1: 'Good things take time', t2: 'Điều tốt đẹp nào cũng cần có thời gian', lop: 'dong-thu dong-video' });
    }
    if (CO_NOTE) {
      const dn = J(A.dsNote()), dsn = dn.ds || [], gn = dsn.find(y => y.id === dn.ganNhat);
      h += dong({ hd: 'moNoteNut', huy: 'NOTE', ic: IC.hNote, mau: '#C2477F', t1: 'Note thần kỳ',
        t2: dsn.length ? dsn.length + ' note' + (gn ? ' · gần nhất: ' + (gn.ten || TEN_MAC) : '') : 'Ghi gì cũng được — dòng nào muốn thì thành câu ánh sáng',
        phai: dsn.length ? String(dsn.length) : '' });
    }
    if (CO_CANRAO) {
      const dc = J(A.canRaoDs());
      h += dong({ hd: 'moCanRao', huy: 'VIẾT', ic: IC.hMarcus, mau: HONG, t1: 'Cạn ráo chữa lành',
        t2: dc.soCanRao ? dc.soCanRao + ' lần cạn ráo · ' + soChu(dc.tongChu) + ' chữ gõ tay' + (dc.kyLuc ? ' · kỷ lục ' + soChu(dc.kyLuc) + ' chữ' : '')
          : dc.tongChu ? soChu(dc.tongChu) + ' chữ gõ tay · viết tiếp cho cạn ráo nhen' : 'Viết một mạch cho cạn lòng — chữ gõ tay mới được tính' });
    }

    if (!LA_GADIO) h += muc('KHOẢNG ĐỜI ĐẸP NHẤT');
    h += dong({ hd: 'moThongKe', huy: 'SỔ', ic: IC.hSo, mau: '#7FA88A', t1: 'Thống kê nghe + lời của hôm nay',
      t2: d.tk || 'Nghe là app ghi lại — xem lại những giờ đẹp nhất ở đây' });

    h += '<div class="muc muc-nut"><span>CÁC ĐÀI</span><button class="nut" data-hd="' + (sapXep ? 'xongSapXep' : 'sapXep') + '">'
      + (sapXep ? 'Xong' : 'Sắp xếp') + '</button></div>';
    if (sapXep) h += '<div class="goi-y-keo">Giữ tay nắm ' + IC.keo + ' bên phải rồi kéo lên, kéo xuống. Xếp xong bấm Xong.</div>';
    h += '<div class="ds-chinh' + (sapXep ? ' sap-xep' : '') + '">';
    (d.chinh || []).forEach(x => {
      let o;
      if (x.yt) o = { hd: 'moYt', huy: x.huy, mau: x.mau, t1: x.ten, t2: x.mo, dang: x.dang, lop: 'kenh-chon' };
      else if (x.d !== undefined) o = { hd: 'moDai', data: { d: x.d }, huy: x.huy, mau: x.mau, t1: x.ten, t2: x.mo, phai: 'LIVE', live: true };
      else o = { hd: 'phatKenh', data: { k: x.k }, huy: x.huy, mau: x.mau, t1: x.ten, t2: x.mo, phai: 'LIVE', live: true, dang: x.dang, lop: 'kenh-chon' };
      o.data = Object.assign({}, o.data || {}, { khoa: x.khoa });
      if (sapXep) {
        o.hd = 'khong';
        o.phai = '';
        o.lop = (o.lop ? o.lop + ' ' : '') + 'keo-duoc';
        o.them = '<span class="tay-nam" aria-label="Giữ để kéo">' + IC.keo + '</span>';
      }
      h += dong(o);
    });
    h += '</div>';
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
    if (!CO_NOTE || soGhi) {
      h += muc('SỔ GHI CHÚ');
      h += dong({ hd: 'moGhiChu', huy: 'GHI', mau: '#C2185B', t1: 'Ghi chú khi nghe',
        t2: CO_NOTE ? soGhi + ' ghi chú cũ · bấm để xem, chuyển vào Note thần kỳ'
          : soGhi ? soGhi + ' ghi chú · bấm để xem, nghe lại đúng đoạn lúc ghi' : 'Đang nghe mà nảy ý: bấm "Ghi chú" ở màn đang nghe', phai: soGhi ? String(soGhi) : '' });
    }
    h += muc('NGHE OFFLINE (LÁI XE)');
    h += dong({ hd: 'moDaTai', huy: 'TẢI', mau: '#7FA88A', t1: 'Đã tải',
      t2: (d.taiXong || !d.taiYt ? (d.taiXong || 0) + ' tập' + (d.taiYt ? ' + ' + d.taiYt + ' bài' : '') : d.taiYt + ' bài')
        + ' nghe không cần mạng' + (d.soGhi ? ' · ' + d.soGhi + ' bản ghi radio' : '')
        + (d.taiCho ? ' · ' + d.taiCho + ' đang tải' : ''),
      phai: String((d.taiXong || 0) + (d.taiYt || 0) + (d.soGhi || 0)) });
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
      p.ytId, p.ytLuu, p.ytKe, p.ytTruoc, p.ytTuPhat, p.ytHang, p.anh,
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

    if (p.ytBai) h += '<div class="mat-do mat-yt">' + (p.anh ? '<img src="' + e(p.anh) + '" alt="">' : '') + '</div>';
    else h += '<div class="mat-do"><span class="so trai" id="soTrai"></span><span class="so phai" id="soPhai"></span>'
      + '<div class="vach-do">' + vach + '<div class="kim" id="kim"></div></div></div>';
    h += '<div class="dong-dai">' + huy(p.huy, p.mau) + '<div class="nho" id="nho"></div></div>';
    h += '<div class="nhan-phat" id="nhan"></div><div class="lon' + (p.ytBai ? ' yt' : '') + '" id="lon"></div><div class="phu" id="phu"></div>';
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
      if (p.ytBai) h += '<div class="hang"><button class="nut nho" data-hd="ytTruoc"' + (p.ytTruoc ? '' : ' disabled') + '>' + IC.lui30 + 'Bài trước</button>'
        + '<button class="nut nho" data-hd="tuDau">Nghe lại từ đầu</button>'
        + '<button class="nut nho" data-hd="ytKe"' + (p.ytKe ? '' : ' disabled') + '>Bài kế' + IC.toi30 + '</button></div>';
      else h += '<div class="hang"><button class="nut nho" data-hd="tua" data-ms="-300000">Lùi 5 phút</button>'
        + '<button class="nut nho" data-hd="tua" data-ms="300000">Tới 5 phút</button>'
        + '<button class="nut nho" data-hd="tuDau">Nghe lại từ đầu</button></div>';
    }

    h += '<div class="hang hai-nut"><button class="nut nut-ngu' + (p.coHen ? ' chon' : '') + '" data-hd="henGio" id="nutNgu">' + IC.hen + '<span id="chuNgu">' + e(chuNgu(p)) + '</span></button>'
      + '<button class="nut nut-lai' + (p.asVua || p.anhSang ? '' : ' an') + '" id="nutLai" data-hd="asNgheLai">' + IC.lai + '<span>Nghe lại câu ánh sáng</span></button></div>';
    h += '<div class="hang">' + (CO_NOTE ? '<button class="nut nho" data-hd="moNoteNut">' + IC.but + 'Note thần kỳ</button>'
      : '<button class="nut nho" data-hd="ghiMoi">' + IC.but + 'Ghi chú</button>');
    if (p.ytKhoa) h += '<button class="nut nho" data-hd="ytPhat" data-khoa="' + e(p.ytKhoa) + '">' + (p.yt ? IC.sao + 'Bỏ thích' : IC.saoRong + 'Yêu thích') + '</button>';
    if (p.ytBai) h += '<button class="nut nho" data-hd="ytLuuDang">' + (p.ytLuu ? IC.sao + 'Đã lưu' : IC.saoRong + 'Lưu bài này') + '</button>';
    h += '</div>';
    if (p.ytBai) {
      h += '<div class="hang">';
      if (p.ytHang > 1) h += '<button class="nut nho" data-hd="moYtHang">Hàng chờ · ' + p.ytHang + ' bài</button>';
      if (p.ytKenhId) h += '<button class="nut nho" data-hd="ytKenh" data-k="' + e(p.ytKenhId) + '" data-ten="' + e(p.kenh || '') + '">Kênh này</button>';
      h += '<button class="nut nho' + (p.ytTuPhat ? ' chon' : '') + '" data-hd="ytTuPhat">Tự phát bài kế: ' + (p.ytTuPhat ? 'BẬT' : 'TẮT') + '</button>';
      h += '</div>';
    }
    h += khoiTron(J(A.tron()), true);
    h += '<div class="hang">';
    if (!p.live && p.uniq) h += '<button id="nutTai"></button>';
    if (p.veKenh) h += '<button class="nut nho" data-hd="veKenh" data-k="' + e(p.veKenh) + '">' + IC.phat + 'Nghe trực tiếp kênh này</button>';
    h += '<button class="nut nho" data-hd="moAnhSang">' + IC.sang + 'Ánh sáng</button>';
    h += '<button class="nut nho" data-hd="dungHan">' + IC.dung + 'Dừng hẳn</button>';

    h += '</div>';
    h += '<p class="ghi giu-cho" id="keTiep" style="text-align:center"></p>';
    h += htmlDsGhi(p);
    h += '<p class="ghi" id="ghiChu" style="text-align:center"></p>';
    h += '<p class="ghi" style="text-align:center">Phím bên hông: âm lượng chung của máy · khung Trộn âm: chỉnh riêng radio, tiếng ồn · ' + (p.ytBai ? 'tắt màn hình vẫn nghe khi mở bằng Brave có bật Background Audio · ' : 'tắt màn hình vẫn nghe tiếp · ')
      + (p.ytBai ? (p.ytTuPhat ? 'hết bài thì qua bài kế trong hàng chờ' : 'hết bài là thôi') : 'hết tập là thôi') + '</p>';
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
    nt.innerHTML = IC.tai + (k === 'xong' ? 'Đã tải về máy' : k === 'chờ' ? 'Chờ tải' : k ? 'Đang tải ' + e(k) : 'Tải về (offline)');
  }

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

      const b = a;

      const k = b ? (a ? 'd|' : 'v|') + b.loai + '|' + b.chu : '';
      if (ta.dataset.k !== k) {
        ta.dataset.k = k;
        ta.innerHTML = b ? '<div class="the-anh"><div class="mo-nhan">' + IC.sang + e(b.loai) + '</div><div class="chu-anh">' + e(b.chu) + '</div></div>' : '';
      }
      if (b) vuaKhungAnh(ta);
    }
    const kt = $('#keTiep');
    if (kt) { const s = p.chay && !p.anhSang ? (p.keTiep || '') : ''; if (kt.textContent !== s) kt.textContent = s; }
    const nl = $('#nutLai');
    const coLai = !!(p.asVua || p.anhSang);
    if (nl && nl.classList.contains('an') === coLai) nl.classList.toggle('an', !coLai);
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

    const goNote = m.ten === 'note' && document.activeElement && /^(oNote|oTenNote)$/.test(document.activeElement.id);
    if (!p.co || m.ten === 'phat' || laThu(m.ten) || m.ten === 'video' || goNote || m.ten === 'canraoViet') { mini.classList.add('an'); return; }
    mini.classList.remove('an');
    if (mini.classList.contains('yt') !== !!p.ytBai) mini.classList.toggle('yt', !!p.ytBai);

    const t1 = p.ytBai ? (p.lon || p.kenh) : (p.kenh || p.lon);
    const t2 = [p.ytBai && p.kenh && p.kenh !== t1 ? p.kenh : '',p.ghi ? '● Đang ghi ' + gio(p.ghi.ms) : '', p.anhSang ? '☀ ' + p.anhSang.loai : '', p.live ? 'Trực tiếp' : '',
      p.lon && p.lon !== t1 && !p.ytBai ? p.lon : '', p.ttChu || '', p.on ? '+ ' + p.on : '', p.hen ? p.hen.replace('Hẹn giờ tắt ', '') : '']
      .filter(Boolean).join(' · ');
    mini.innerHTML = '<div class="giua" data-hd="moPhat"><div class="t1">' + e(t1) + '</div><div class="t2">' + e(t2) + '</div></div>'
      + '<button class="nut-tron nhat" data-hd="' + (CO_NOTE ? 'moNoteNut" aria-label="Note thần kỳ' : 'ghiMoi" aria-label="Ghi chú') + '">' + IC.but + '</button>'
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
    if (k === 'video') {
      const vd = $('#vid');
      if (vd) vd.volume = heSoAm(v);
      clearTimeout(henAmVid);
      henAmVid = setTimeout(() => A.datAmVideo(v), 500);
    } else if (k === 'thuGiong' || k === 'thuNen') A.thuAm(k === 'thuGiong' ? 'giong' : 'nen', v);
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

  const anhYt = (x, tron) => '<span class="anh-yt' + (tron ? ' tron' : '') + '">' + (x.anh ? '<img src="' + e(x.anh) + '" alt="" loading="lazy" decoding="async">' : '') + '</span>';
  function dongYt(x, hd, data, menu) {
    let d = '';
    for (const k in (data || {})) d += ' data-' + k + '="' + e(data[k]) + '"';
    const t2 = (x.t2 || '') + (x.do ? (x.t2 ? ' · ' : '') + 'đang nghe tới ' + x.do : '');
    let h = '<div class="dong dong-yt' + (x.dang ? ' dang' : '') + '" role="button" tabindex="0" data-hd="' + hd + '"' + d + '>' + anhYt(x, x.loai === 2)
      + '<div class="giua"><div class="t1">' + e(x.t1) + '</div>' + (t2 ? '<div class="t2">' + e(t2) + '</div>' : '') + '</div>';
    if (x.phai) h += '<span class="phai">' + e(x.phai) + '</span>';
    if (menu) h += '<button class="sao-nut" data-hd="' + menu + '"' + d + ' aria-label="Tuỳ chọn">' + IC.menu + '</button>';
    return h + '</div>';
  }
  const LOAI_YT = ['', 'Danh sách phát', 'Kênh'];
  function moMucYt(x) {
    if (x.loai === 1) di('ytds', { loai: 'ds', ma: x.id, tieu: x.t1 });
    else if (x.loai === 2) di('ytds', { loai: 'kenh', ma: x.id, tieu: x.t1 });
  }

  function veYt() {
    const o = J(A.ytChinh());
    const m = hienTai();
    let h = dau('▶ Radio', nutLui, '');
    h += '<div class="trang"><div class="tim-boc"><div class="o-tim"><input id="oYt" type="search" enterkeyhint="search" placeholder="Tên bài, ca sĩ, kênh — hay dán link video" autocomplete="off" value="'
      + e(m.q || '') + '"><button data-hd="ytTim">Tìm</button></div><div id="goiYt" class="goi-yt" hidden></div></div>';
    const p = J(A.phat());
    if (p.ytBai) {
      h += muc('ĐANG NGHE');
      h += dong({ hd: 'moPhat', huy: '▶', mau: '#C4302B', t1: p.lon || p.kenh || '▶ Radio', t2: p.lon ? p.kenh || '▶ Radio' : '', dang: true });
    }
    if (o.soHang > 1) h += dong({ hd: 'moYtHang', huy: 'CHỜ', mau: '#7FA88A', t1: 'Hàng chờ · ' + o.soHang + ' bài',
      t2: (o.nguonTen ? o.nguonTen + ' · ' : '') + 'đang ở bài ' + (o.viTri + 1) });
    h += '<div class="dong" role="button" tabindex="0" data-hd="ytTuPhat"><div class="giua"><div class="t1">Tự phát bài kế</div><div class="t2">'
      + (o.tuPhat ? 'Hết bài thì nghe tiếp bài kế trong danh sách (hẹn giờ ngủ vẫn tắt như thường)' : 'Đang tắt: hết bài là thôi')
      + '</div></div><span class="cong-tac' + (o.tuPhat ? ' bat' : '') + '" role="switch" aria-checked="' + (o.tuPhat ? 'true' : 'false') + '"><i></i></span></div>';
    const luu = o.luu || [];
    h += muc('ĐÃ LƯU' + (luu.length ? ' · ' + luu.length : ''), true);
    if (!luu.length) h += '<p class="ghi">Bấm ngôi sao "Lưu" ở bài đang nghe, ở kênh hay danh sách phát — mục đã lưu nằm ở đây.</p>';
    luu.forEach((x, i) => { h += dongYt(x, 'ytMucLuu', { i }, 'ytMenuLuu'); });
    const gd = o.ganDay || [];
    if (gd.length) {
      h += muc('NGHE GẦN ĐÂY');
      gd.forEach((x, i) => { h += dongYt(x, 'ytMucGan', { i }, 'ytMenuGan'); });
    }
    h += '<p class="ghi">Trên iPhone bài phát bằng trình phát YouTube ngay trong Gadio (lần đầu có thể phải chạm vào khung video một lần). Hẹn giờ ngủ, câu ánh sáng, tiếng ồn song song dùng chung với radio. Tắt màn hình mà vẫn muốn nghe: mở Gadio bằng trình duyệt Brave và bật Brave › Cài đặt › Media › Background Audio. Vài bài chủ kênh không cho phát ngoài YouTube — Gadio tự qua bài kế.</p>';
    h += '</div>';
    man.innerHTML = h;
    const oy = $('#oYt');
    oy.oninput = () => { m.q = oy.value; veGoiYt(); };
    oy.onkeydown = ev => { if (ev.key === 'Enter') { ev.preventDefault(); ytTim(oy.value); } };
    m.duLieu = o;

    const goi = $('#goiYt');
    goi.onmousedown = ev => ev.preventDefault();
    oy.onfocus = veGoiYt;
    oy.onblur = () => setTimeout(() => { const g = $('#goiYt'); if (g && document.activeElement !== $('#oYt')) g.hidden = true; }, 150);
  }

  function veGoiYt() {
    const g = $('#goiYt'), oy = $('#oYt'), m = hienTai();
    if (!g || !oy) return;
    const tu = boDau(oy.value).trim();
    const ds = ((m.duLieu || {}).tim || []).map((q, i) => ({ q, i })).filter(x => !tu || boDau(x.q).includes(tu) && boDau(x.q) !== tu).slice(0, 5);
    if (!ds.length || document.activeElement !== oy) { g.hidden = true; return; }
    g.innerHTML = ds.map(x => '<div class="goi-dong"><button class="goi-chu" data-hd="ytTimLai" data-i="' + x.i + '">' + IC.lichSu + '<span>' + e(x.q) + '</span></button>'
      + '<button class="goi-xoa" data-hd="ytXoaTim" data-i="' + x.i + '" aria-label="Xoá khỏi gợi ý">×</button></div>').join('');
    g.hidden = false;
  }

  function ytTim(q) {
    q = String(q || '').trim();
    if (!q) return;
    const o = $('#oYt');
    if (o) o.blur();
    const r = J(A.ytHieu(q));
    if (r.di === 'v') { if (A.ytPhatTuDong) A.ytPhatTuDong(r.ma); else A.ytPhatMot(r.ma); di('phat'); return; }
    if (!r.di) return;
    if (r.di === 'tim' && A.ytPhatTuDong) { let k = 0; try { k = +localStorage.ytLoc || 0; } catch (_) {} if (k > 0 && k < 4) r.ma += '\u001f' + k; }
    di('ytds', { loai: r.di, ma: r.ma, tieu: r.di === 'tim' ? q : '' });
  }
  const LOC_YT = ['Mọi độ dài', 'Dưới 4 phút', '4 – 20 phút', 'Trên 20 phút'];
  const chuYt = ma => String(ma || '').split('\u001f')[0];
  const locYt = ma => { const k = +(String(ma || '').split('\u001f')[1] || 0); return k > 0 && k < 4 ? k : 0; };

  function veYtDs() {
    const m = hienTai();
    A.ytHoi(m.loai, m.ma, false);
    const kenh = m.loai === 'kenh' || m.loai === 'kenhurl' || m.loai === 'dskenh';
    const coLuu = m.loai !== 'tim' && m.loai !== 'dskenh';
    let h = dau(e(m.tieu || (m.loai === 'tim' ? 'Tìm' : kenh ? 'Kênh' : 'Danh sách phát')), nutLui,
      coLuu ? '<button class="nut-dau" data-hd="ytLuuTrang" id="saoTrang" aria-label="Lưu">' + IC.saoRong + '</button>' : '')
      .replace('<h1>', '<h1 class="yt">');
    h += '<div class="trang">';
    if (kenh) {
      const ma = m.kenhId || m.ma;
      h += '<div class="chips chips-tab"><button class="nut' + (m.loai !== 'dskenh' ? ' chon' : '') + '" data-hd="ytTab" data-l="kenh" data-ma="' + e(ma) + '">Video mới</button>'
        + '<button class="nut' + (m.loai === 'dskenh' ? ' chon' : '') + '" data-hd="ytTab" data-l="dskenh" data-ma="' + e(ma) + '">Danh sách phát</button></div>';
    }
    if (m.loai === 'tim' && A.ytPhatTuDong) {
      const k = locYt(m.ma);
      h += '<div class="chips chips-loc">' + LOC_YT.map((t, i) => '<button class="nut' + (i === k ? ' chon' : '') + '" data-hd="ytLoc" data-k="' + i + '">' + t + '</button>').join('') + '</div>';
    }
    h += '<p class="ghi" id="ttYt"></p><div id="dsYt"></div><div id="themYt"></div></div>';
    man.innerHTML = h;
    veDsYt();
  }

  function veDsYt() {
    const m = hienTai();
    const ds = $('#dsYt');
    if (!ds) return;
    const o = J(A.ytTrang(m.loai, m.ma));
    if (o.kenhId) m.kenhId = o.kenhId;
    if (!m.tieu && o.tieuDe) { m.tieu = o.tieuDe; const h1 = $('.dau h1'); if (h1) h1.textContent = o.tieuDe; }
    const st = $('#saoTrang');
    if (st) st.innerHTML = o.luu ? IC.sao : IC.saoRong;
    const n = (o.ds || []).length;
    const baiDau = (o.ds || []).findIndex(x => x.loai === 0);
    const tt = $('#ttYt');
    let chu = '';
    if (o.loi) chu = o.loi;
    else if (o.dang && !n) chu = 'Đang tìm…';
    else if (!n && o.coTrang) chu = m.loai === 'tim' ? 'Không thấy gì cho "' + chuYt(m.ma) + '"' + (locYt(m.ma) ? ' (' + LOC_YT[locYt(m.ma)].toLowerCase() + ')' : '') + '.' : 'Chưa có bài nào ở đây.';
    else if (n) chu = (m.loai === 'tim' ? (A.ytPhatTuDong ? 'Bấm bài nào nghe đúng bài đó — nghe hết tự qua danh sách phát tự động hợp gu.'
      : 'Bấm một bài là nghe — nghe hết thì tự qua bài kế trong danh sách này.')
      : 'Bấm một bài là nghe từ bài đó tới cuối danh sách.');
    if (tt) { tt.textContent = chu; tt.className = 'ghi' + (o.loi ? ' cam' : ''); }
    let h = '';
    if (baiDau >= 0 && m.loai !== 'tim' && m.loai !== 'dskenh') h += '<div class="hang"><button class="nut" data-hd="ytPhatTrang" data-i="' + baiDau + '">' + IC.phat + 'Nghe từ bài đầu</button></div>';
    (o.ds || []).forEach((x, i) => {
      h += x.loai === 0 ? dongYt(x, 'ytPhatTrang', { i }, 'ytMenuTrang') : dongYt(x, 'ytMoTrang', { i }, 'ytMenuTrang');
    });
    ds.innerHTML = h;
    m.duLieu = o;
    const th = $('#themYt');
    if (th) th.innerHTML = o.loi ? '<div class="hang"><button class="nut" data-hd="ytThuLai">' + IC.lamMoi + 'Thử lại</button></div>'
      : o.coThem ? '<div class="hang"><button class="nut" data-hd="ytThem"' + (o.dang ? ' disabled' : '') + '>' + (o.dang ? 'Đang tải thêm…' : 'Tải thêm') + '</button></div>' : '';
  }

  function veYtHang() {
    const o = J(A.ytHang());
    let h = dau('Hàng chờ', nutLui, '');
    h += '<div class="trang">';
    h += '<p class="ghi">' + e((o.nguonTen ? o.nguonTen + ' · ' : '') + (o.ds || []).length + ' bài · ' + (o.tuPhat ? 'hết bài tự qua bài kế' : 'tự phát bài kế đang tắt')) + '</p>';
    (o.ds || []).forEach((x, i) => {
      const y = Object.assign({}, x);
      if (i === o.viTri) y.dang = true;
      h += dongYt(y, 'ytPhatHang', { i }, A.ytPhatTiep ? 'ytMenuHang' : '');
    });
    h += '</div>';
    man.innerHTML = h;
    hienTai().duLieu = o;
    const d = document.querySelector('.dong-yt.dang');
    if (d && hienTai().cuon == null) d.scrollIntoView({ block: 'center' });
  }

  function menuYt(x, laGanDay, xoaGan) {
    const nuts = [];
    if (x.loai === 0) nuts.push({ chu: 'Nghe bài này', ic: IC.phat, lam: () => {
      const m = hienTai();
      if (A.ytPhatTuDong && m.ten === 'ytds' && m.loai === 'tim') A.ytPhatTuDong(x.id); else A.ytPhatMot(x.id);
      di('phat');
    } });
    if (x.loai === 0 && A.ytPhatTiep) nuts.push({ chu: 'Phát tiếp theo', ic: IC.tiep, lam: () => bao(A.ytPhatTiep(x.id, x.t1 || '')) });
    else nuts.push({ chu: 'Mở ' + LOAI_YT[x.loai].toLowerCase(), ic: IC.phat, lam: () => moMucYt(x) });
    nuts.push({ chu: x.luu ? 'Bỏ lưu' : 'Lưu', ic: x.luu ? IC.sao : IC.saoRong, lam: laGanDay });
    if (x.loai === 0 && x.kenhId) nuts.push({ chu: 'Mở kênh' + (x.kenh ? ' ' + x.kenh : ''), lam: () => di('ytds', { loai: 'kenh', ma: x.kenhId, tieu: x.kenh || '' }) });
    if (xoaGan) nuts.push({ chu: 'Xoá khỏi Nghe gần đây', ic: IC.xoa, lam: xoaGan });
    hop(x.t1, LOAI_YT[x.loai] || '', nuts);
  }

  function veDaTai() {
    const o = J(A.daTai());
    const ds = o.ds || [];
    let h = dau('Đã tải', nutLui, ds.length ? '<button class="nut-dau" data-hd="xoaHet" aria-label="Xoá hết">' + IC.xoa + '</button>' : '');
    h += '<div class="trang"><p class="ghi">' + e(o.noi || '') + '</p>';
    if (!o.wifi && ds.some(x => x.tt === 0)) h += '<p class="ghi cam">Đang không ở Wi-Fi — tập chờ tải sẽ tự tải khi vào Wi-Fi (khỏi tốn 4G).</p>';
    const yt = o.yt || [];
    if (!ds.length && !(o.ghi || []).length && !yt.length) h += '<p class="trong">Chưa tải tập nào. Mở một show, bấm nút tải bên cạnh tập muốn nghe offline (lúc lái xe, không cần mạng). App chỉ tải khi có Wi-Fi. Mỗi tập VOH khoảng 30 phút ≈ 28 MB — nghe xong nhớ xoá cho đỡ đầy máy.'
      + (A.coYt && A.coYt() ? ' Đang nghe ▶ Radio thì bấm "Tải về (offline)" ở màn đang nghe — tải liền bằng mạng đang có, mỗi giờ nhạc ≈ 58 MB.' : '') + '</p>';
    ds.forEach(x => {
      h += dong({ hd: 'mucTai', data: { u: x.u }, huy: x.huy, mau: x.mau, t1: x.t, t2: x.mo, phai: x.phai,
        them: '<button class="sao-nut" data-hd="menuTai" data-u="' + e(x.u) + '" aria-label="Tuỳ chọn">' + IC.menu + '</button>' });
    });

    if (yt.length) {
      h += muc('▶ RADIO · ' + yt.length + ' bài');
      yt.forEach(x => { h += dongYt(Object.assign({}, x, { phai: x.tt === 2 ? 'OFFLINE' : (x.phai || '') }), 'ytTaiMuc', { id: x.id }, 'ytTaiMenu'); });
    }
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
    hienTai().yt = yt;
  }

  function menuYtTai(id) {
    const x = (hienTai().yt || []).find(y => y.id === id);
    if (!x) return;
    const nuts = [];
    if (x.tt === 2) nuts.push({ chu: 'Nghe bài này', ic: IC.phat, lam: () => { A.phatYtTai(id); di('phat'); } });
    if (x.tt === 0 || x.tt === 1) nuts.push({ chu: 'Tạm dừng tải', ic: IC.tam, lam: () => A.dungYtTai(id) });
    if (x.tt === 3 || x.tt === 4) nuts.push({ chu: 'Tải tiếp', ic: IC.tai, lam: () => A.taiTiepYt(id) });
    nuts.push({ chu: 'Xoá tệp này', ic: IC.xoa, lam: () => { A.xoaYtTai(id); bao('Đã xoá'); } });
    hop(x.t1, x.t2, nuts);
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

  const VID = 'video-ngan/good-things-take-time';
  let vidNhe = false, vidCho = 0, henAmVid = 0;
  const heSoAm = v => v <= 0 ? 0 : Math.min(1, Math.pow(10, -(100 - v) * 0.24 / 20));
  const HOA = (x, y, r, xoay) => {
    let h = '<g transform="translate(' + x + ' ' + y + ') rotate(' + (xoay || 0) + ')">';
    for (let i = 0; i < 5; i++) h += '<ellipse cx="0" cy="' + (-r * 0.55) + '" rx="' + (r * 0.42) + '" ry="' + (r * 0.58) + '" transform="rotate(' + (i * 72) + ')" fill="#F7B6CC" stroke="#E88AAE" stroke-width=".8"/>';
    return h + '<circle r="' + (r * 0.24) + '" fill="#FFE3A8"/><circle r="' + (r * 0.11) + '" fill="#E8A13A"/></g>';
  };
  const LA = (x, y, xoay) => '<path transform="translate(' + x + ' ' + y + ') rotate(' + xoay + ')" d="M0 0c6-7 17-8 24-2-7 7-18 8-24 2z" fill="#B9D3B0" stroke="#93B58A" stroke-width=".8"/>';
  const CANH_HOA = '<svg class="thiep-hoa trai" viewBox="0 0 120 90" aria-hidden="true">'
    + '<path d="M4 6c26 8 46 24 60 52" fill="none" stroke="#C9A3B2" stroke-width="1.4" stroke-linecap="round"/>'
    + LA(30, 22, 40) + LA(46, 40, -20) + LA(16, 10, 70) + HOA(22, 18, 13, 10) + HOA(52, 44, 10, 30) + HOA(66, 64, 7, 0) + '</svg>';
  const CANH_HOA_2 = CANH_HOA.replace('thiep-hoa trai', 'thiep-hoa phai');

  const chuLuotVid = n => n > 0 ? 'Bạn đã xem cảm hứng này <b>' + n + ' lần</b>,<br>mảng ký ức đang dần được khắc sâu.'
    : 'Xem trọn cảm hứng này một lần,<br>mảng ký ức sẽ bắt đầu được khắc sâu.';
  const TIM = '<svg class="thiep-tim" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z" fill="#E88AAE"/></svg>';

  function veVideo() {
    const am = A.amVideo();
    let h = dau('Mảng ký ức', nutLui, '');
    h += '<div class="trang thiep-trang"><article class="thiep">' + CANH_HOA + CANH_HOA_2
      + '<div class="thiep-gui" aria-hidden="true">' + TIM + TIM + TIM + '</div>'
      + '<h2 class="thiep-tua">Good things take time</h2>'
      + '<div class="thiep-vach"><i></i>' + TIM + '<i></i></div>'
      + '<p class="thiep-dich">Điều tốt đẹp nào<br>cũng cần có thời gian.</p>'
      + '<div class="khung-vid"><div class="vid-o"><video id="vid" playsinline webkit-playsinline preload="auto" poster="' + VID + '.jpg"></video>'
      + '<button class="vid-phat" data-hd="vidBatTat" aria-label="Phát">' + IC.phat + '</button></div>'

      + '</div>'
      + '<p class="thiep-loi">Cứ thong thả nha bạn.<br>Nước cứ chảy đều,<br>ly nào rồi cũng trong veo.</p>'

      + '<div class="thiep-chan"><p class="thiep-tem">' + TIM + '<span id="vidLuot">' + chuLuotVid(A.luotVideo()) + '</span></p></div>'
      + '</article>'
      + '<div class="tron">' + thanhAm('video', 'Âm lượng video', am, false) + '</div>'
      + '<p class="ghi" style="text-align:center;margin-top:12px">Đang ở màn này thì radio, Ánh sáng và tiếng ồn tạm im.</p>'
      + '</div>';
    man.innerHTML = h;
    coVid(true);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (hienTai().ten === 'video') coVid(true); });
    ganTron(man);
    ganVideo(am);
  }

  function coVid(cuon) {
    const k = $('.khung-vid'), l = $('.thiep-loi');
    if (!k || !l) return;
    const cao = window.innerHeight, y0 = window.scrollY || window.pageYOffset || 0;
    const duoi = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--duoi')) || 0;
    const dh = $('.dau'), hd = dh ? dh.getBoundingClientRect().bottom : 0;
    const vb = cao - duoi - 12;
    const tren = k.getBoundingClientRect().top + y0;
    let hv = vb - tren - 20, xuong = 0;
    if (hv < (vb - hd) * 0.5) {
      hv = vb - hd - 28;
      xuong = Math.max(0, Math.ceil(tren - hd - 8));
    }
    k.style.maxWidth = Math.round(Math.max(120, hv) * 9 / 16 + 20) + 'px';
    const day = k.getBoundingClientRect().bottom + y0;
    l.style.marginTop = Math.max(22, Math.ceil(cao + xuong - day + 24)) + 'px';
    if (cuon && xuong) setTimeout(() => { if (hienTai().ten === 'video' && (window.scrollY || window.pageYOffset || 0) < 5) window.scrollTo(0, xuong); }, 0);
  }
  window.addEventListener('resize', () => { if (hienTai().ten === 'video') coVid(false); });

  function laOGo(o) {
    if (!o) return false;
    if (o.tagName === 'TEXTAREA') return true;
    if (o.tagName === 'INPUT') return /^(text|search|url|email|number|tel|password)$/.test(o.type || 'text');
    return !!o.isContentEditable;
  }

  function troO(o) {
    const r = o.getBoundingClientRect();
    if (o.tagName === 'INPUT') return { day: r.bottom, dong: r.height };
    if (o.isContentEditable) {
      const s = window.getSelection();
      if (!s || !s.rangeCount) return { day: r.bottom, dong: 24 };
      const g = s.getRangeAt(0).cloneRange();
      g.collapse(false);
      let k = g.getClientRects()[0];
      if (!k) { const n = g.endContainer.nodeType === 1 ? g.endContainer : g.endContainer.parentElement; k = n ? n.getBoundingClientRect() : r; }
      return { day: Math.min(k.bottom, r.bottom), dong: Math.max(18, k.height || 24) };
    }
    const cs = getComputedStyle(o), m = document.createElement('div');
    ['boxSizing', 'width', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'borderTopWidth', 'borderRightWidth', 'borderBottomWidth',
      'borderLeftWidth', 'borderStyle', 'fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'letterSpacing', 'lineHeight', 'textTransform',
      'wordSpacing', 'textIndent', 'tabSize'].forEach(k => { m.style[k] = cs[k]; });
    m.style.position = 'absolute'; m.style.visibility = 'hidden'; m.style.left = '-9999px'; m.style.top = '0';
    m.style.whiteSpace = 'pre-wrap'; m.style.overflowWrap = 'break-word'; m.style.wordBreak = cs.wordBreak; m.style.height = 'auto';
    const vt = o.selectionEnd == null ? o.value.length : o.selectionEnd;
    m.textContent = o.value.slice(0, vt);
    const sp = document.createElement('span');
    sp.textContent = o.value.slice(vt, vt + 1) || '.';
    m.appendChild(sp);
    document.body.appendChild(m);
    const y = sp.offsetTop + sp.offsetHeight, dong = sp.offsetHeight || 24;
    document.body.removeChild(m);
    return { day: Math.min(r.top + (parseFloat(cs.borderTopWidth) || 0) + y - o.scrollTop, r.bottom), dong };
  }
  var henTro = 0;
  function giuTro() {
    henTro = 0;
    const o = document.activeElement;
    if (!laOGo(o)) return;
    const duoi = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--duoi')) || 0;
    let day = window.innerHeight - duoi - 12;
    if (mini && !mini.classList.contains('an') && mini.offsetHeight) day = Math.min(day, mini.getBoundingClientRect().top - 8);
    if (o.getBoundingClientRect().bottom <= day) return;
    const t = troO(o);
    if (t.day > day) window.scrollBy(0, Math.ceil(t.day - day + t.dong * 0.5));
  }
  function henGiuTro(ms) {
    if (henTro) clearTimeout(henTro);
    henTro = setTimeout(giuTro, ms || 0);
  }
  document.addEventListener('input', ev => { if (laOGo(ev.target)) henGiuTro(0); });
  document.addEventListener('focusin', ev => { if (laOGo(ev.target)) henGiuTro(350); });
  window.addEventListener('resize', () => henGiuTro(60));

  function ganVideo(am) {
    const v = $('#vid'), nut = $('.vid-phat');
    if (!v) return;
    vidNhe = !!A.videoNhe();
    v.volume = heSoAm(am);

    const capNut = () => nut.classList.toggle('dang-chay', !v.paused || v.ended);
    ['play', 'playing', 'pause', 'ended'].forEach(x => v.addEventListener(x, capNut));
    v.addEventListener('playing', () => clearTimeout(vidCho));
    v.addEventListener('error', () => doiBanNhe(v, 'lỗi ' + (v.error ? v.error.code : '?')));
    v.addEventListener('click', batTatVid);
    let daDem = false;
    v.addEventListener('ended', () => {
      if (daDem || $('#vid') !== v) return;
      daDem = true;
      const o = $('#vidLuot');
      if (o) o.innerHTML = chuLuotVid(A.demVideo());
    });
    v.src = VID + (vidNhe ? '-may-cu' : '') + '.mp4';
    capNut();
    batTatVid();
  }

  function batTatVid() {
    const v = $('#vid');
    if (!v) return;
    if (!v.paused || v.ended) return;
    const p = v.play();
    if (p && p.catch) p.catch(x => A.nhatKyVideo('chưa phát được: ' + x));
    canhVid(v);
  }

  function canhVid(v) {
    clearTimeout(vidCho);
    const t0 = v.currentTime || 0;
    vidCho = setTimeout(() => {
      if ($('#vid') !== v || v.paused || v.ended) return;
      if ((v.currentTime || 0) <= t0 + 0.05 && v.readyState < 3) doiBanNhe(v, 'đứng hình sau 7 giây');
    }, 7000);
  }

  function doiBanNhe(v, lyDo) {
    if ($('#vid') !== v) return;
    A.nhatKyVideo((vidNhe ? 'bản nhẹ' : 'bản gốc') + ' — ' + lyDo);
    if (vidNhe) { bao('Máy này chưa phát được video này'); return; }
    vidNhe = true;
    const t = v.currentTime || 0, chay = !v.paused;
    const ve2 = () => {
      v.removeEventListener('loadedmetadata', ve2);
      if (t) try { v.currentTime = t; } catch (x) {   }
    };
    v.addEventListener('loadedmetadata', ve2);
    v.src = VID + '-may-cu.mp4';
    v.load();
    if (chay) { const p = v.play(); if (p && p.catch) p.catch(() => {   }); canhVid(v); }
  }

  function thoiVideo() {
    clearTimeout(vidCho);
    const v = $('#vid');
    if (!v) return;
    try { v.pause(); v.removeAttribute('src'); v.load(); } catch (x) {   }
  }

  let noteMo = null, henLuuNote = 0, henChon = 0, chonNote = '', dangGiongNote = false;
  const TEN_MAC = 'Note chưa đặt tên';

  function luuNoteNgay(dongBo) {
    clearTimeout(henLuuNote);
    henLuuNote = 0;
    const t = $('#oTenNote'), o = $('#oNote');
    if (!noteMo || !o) return;
    const soan = o.isContentEditable;
    const r = soan && A.luuNote2 ? A.luuNote2(noteMo, t ? t.value : '', chuTuNote(o), sachNote(o, false))
      : A.luuNote(noteMo, t ? t.value : '', soan ? chuTuNote(o) : o.value);
    if (r && r !== '1') bao(r);
    else if (r === '1' && !dongBo) { const su = $('#suaNote'), n = J(A.note(noteMo)); if (su && n.sua) su.textContent = 'Sửa lúc ' + n.sua + ' · app tự lưu khi gõ'; }
    if (dongBo) A.dongBoNote(noteMo);
  }

  function moNoteThanKy() {
    if (hienTai().ten === 'note' || hienTai().ten === 'notes') return;
    const d = J(A.dsNote()), ds = d.ds || [];
    const gan = d.mo !== 'chu' && ds.some(x => x.id === d.ganNhat) ? d.ganNhat : '';
    hienTai().cuon = window.scrollY;
    stack.push({ ten: 'notes', cuon: 0 });
    if (gan) stack.push({ ten: 'note', id: gan });
    ve(true);
  }

  function veNotes() {
    const d = J(A.dsNote()), ds = d.ds || [];
    let h = dau('Note thần kỳ', nutLui, '');
    h += '<div class="trang">';
    if (d.napDuoc === false) h += '<p class="ghi cam">Sổ note trong máy đọc không được — app để nguyên tệp, không ghi đè lên.</p>';
    h += '<div class="hang"><button class="nut dam" data-hd="noteMoi">' + IC.but + 'Note mới</button></div>';
    if (d.chuaChuyen > 0) {
      h += '<div class="the-chuyen"><b>' + d.chuaChuyen + ' ghi chú cũ</b> trong sổ Ghi chú khi nghe. Chuyển hết vào note “Ghi chú khi nghe” để '
        + 'viết tiếp, làm ánh sáng ở đây — sổ cũ vẫn giữ nguyên.<div class="hang"><button class="nut" data-hd="chuyenGhiCu">Chuyển vào Note thần kỳ</button></div></div>';
    }
    if (!ds.length) h += '<p class="trong">Chưa có note nào. Bấm “Note mới”, đặt tên rồi ghi gì cũng được — dòng nào muốn thì thành câu ánh sáng.</p>';
    ds.forEach(x => {
      const nhan = x.as >= 0 ? IC.sang + e(x.tenAs || 'Ánh sáng') + ' · ' + x.soCau + ' câu' : x.soCau ? IC.sang + x.soCau + ' đoạn thành ánh sáng' : '';
      h += '<div class="the-note" role="button" tabindex="0" data-hd="moNote" data-id="' + e(x.id) + '">'
        + '<div class="ten-note">' + e(x.ten || TEN_MAC) + '</div>'
        + '<div class="dau-note"><b>' + e(x.sua) + '</b>' + e(x.dau || 'Chưa có chữ') + '</div>'
        + (nhan ? '<span class="nhan-note">' + nhan + '</span>' : '') + '</div>';
    });
    h += muc('BẤM NOTE THẦN KỲ THÌ MỞ');
    h += '<div class="chips"><button class="nut' + (d.mo !== 'chu' ? ' chon' : '') + '" data-hd="noteKieuMo" data-m="gan">Note gần nhất</button>'
      + '<button class="nut' + (d.mo === 'chu' ? ' chon' : '') + '" data-hd="noteKieuMo" data-m="chu">Trang các note</button></div>'
      + '<p class="ghi">Dùng cho mục Note thần kỳ ở màn đầu và nút Note thần kỳ ở màn đang nghe.</p>';
    man.innerHTML = h + '</div>';
  }

  function htmlAsNote(n) {
    if (n.as === -2) {
      return '<div class="hoi-as"><div class="hoi-tua">' + IC.sang + 'Biến note này thành ánh sáng?</div>'
        + '<p><b>Có:</b> mỗi dòng bạn ghi tự thành một câu ánh sáng, máy đọc bằng giọng bạn chọn.<br><b>Không:</b> note ghi bình thường — '
        + 'muốn đoạn nào thành ánh sáng thì bôi chọn đoạn đó.</p>'
        + '<div class="hang"><button class="nut dam" data-hd="asNoteCo">Có, chọn chủ đề</button><button class="nut" data-hd="asNoteKhong">Không</button></div></div>';
    }
    if (n.as >= 0) {
      return '<div class="as-note"><div class="as-dau">' + IC.sang + '<span>Ánh sáng · <b>' + e(n.tenAs || '') + '</b></span></div>'
        + '<div class="as-tt" id="asTt">' + e(ttNote(n)) + '</div>'
        + '<div class="hang"><button class="nut nho' + (hienTai().moGiong ? ' chon' : '') + '" data-hd="giongNote">' + IC.loa + 'Giọng đọc</button>'
        + '<button class="nut nho" data-hd="doiAsNote">Đổi chủ đề…</button></div>'
        + '<div id="khungGiongNote"></div></div>';
    }
    return '<div class="as-note thuong"><div class="as-tt">' + IC.sang + '<span>Bôi chọn chữ trong note để biến riêng đoạn đó thành ánh sáng'
      + (n.soDoan ? ' · đã làm ' + n.soDoan + ' đoạn' : '') + '.</span></div>'
      + '<div class="hang"><button class="nut nho" data-hd="asNoteCo">Làm cả note thành ánh sáng</button></div></div>';
  }

  function ttNote(n) {
    const v = n.viec || {};
    if (n.dang && v.dang) return 'Đang đọc + lưu câu · ' + (v.xong || 0) + '/' + (v.tong || 0);
    if (n.bao) return n.bao;
    if (!n.soDong) return 'Mỗi dòng bạn ghi là một câu ánh sáng.';
    return n.soCau + '/' + n.soDong + ' dòng đã thành câu ánh sáng' + (n.soCau < n.soDong ? ' · gõ xong chạm ra ngoài là dòng mới tự thành câu' : '');
  }

  function veNote() {
    const m = hienTai(), n = J(A.note(m.id));
    if (!n.id) { stack.pop(); bao('Không thấy note này'); ve(true); return; }
    A.moNote(n.id);
    noteMo = n.id;
    m.n = n;
    let h = dau('Note thần kỳ', nutLui, '<button class="nut-dau" data-hd="noteMenu" aria-label="Thêm">' + IC.menu + '</button>');
    h += '<div id="thanhChon" class="thanh-chon an"><button class="nut dam" data-hd="lamDoan">' + IC.sang + 'Biến đoạn đã chọn thành ánh sáng</button></div>';
    h += '<div class="trang note-trang">';
    h += '<input id="oTenNote" class="o-ten-note" type="text" maxlength="80" autocomplete="off" placeholder="Tên note" value="' + e(n.ten) + '">';
    h += '<div id="khungAs">' + htmlAsNote(n) + '</div>';
    h += thanhNote();
    h += '<div id="oNote" class="o-note soan" contenteditable="true" spellcheck="false" data-ph="' + (n.as >= 0 ? 'Mỗi dòng là một câu ánh sáng…' : 'Ghi gì cũng được…') + '">'
      + htmlNote(n) + '</div>';
    h += '<p class="ghi" id="suaNote" style="text-align:center">Sửa lúc ' + e(n.sua) + ' · app tự lưu khi gõ</p>';
    man.innerHTML = h + '</div>';
    const t = $('#oTenNote'), o = $('#oNote');
    const henLuu = () => { clearTimeout(henLuuNote); henLuuNote = setTimeout(() => luuNoteNgay(false), 600); };
    t.addEventListener('input', henLuu);
    t.addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); o.focus(); } });
    t.addEventListener('blur', () => { luuNoteNgay(false); setTimeout(veMini, 50); });
    t.addEventListener('focus', veMini);
    ganSoan(o, henLuu);
    $('#thanhNote').addEventListener('mousedown', ev => ev.preventDefault());
    o.addEventListener('focus', veMini);
    o.addEventListener('blur', () => { luuNoteNgay(true); setTimeout(capNote, 300); setTimeout(veMini, 50); });
    if (nhanGhiVe(o)) luuNoteNgay(false);
    if (m.boCat) {
      m.boCat = false;
      const g = J(A.ghiLoi());
      if (g.note && g.tt === 2) A.boGhiLoi();
    }
    const nutChon = $('#thanhChon .nut');
    nutChon.addEventListener('mousedown', ev => ev.preventDefault());
    clearInterval(henChon);
    henChon = setInterval(() => {
      const bar = $('#thanhChon'), o2 = $('#oNote');
      if (!bar || !o2) { clearInterval(henChon); return; }
      const nn = hienTai().n || {};
      const sel = window.getSelection();
      const chu = nn.as < 0 && sel && sel.rangeCount && !sel.isCollapsed && o2.contains(sel.anchorNode) ? sel.toString() : '';
      if (chu.trim()) chonNote = chu;
      const hien = !!chu.trim();
      if (bar.classList.contains('an') === hien) bar.classList.toggle('an', !hien);
    }, 250);
    if (m.moGiong) veGiongNote();
    if (m.moi) { m.moi = false; setTimeout(() => { const x = $('#oTenNote'); if (x) x.focus(); }, 80); }
  }

  const MA_GHI_NOTE = /^a[0-9a-z]{4,24}\.(m4a|wav)$/, MA_ANH_NOTE = /^h[0-9a-z]{4,24}\.jpg$/;
  const svN = d => '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>';
  const ICN = {
    tieuDe: svN('<text x="12" y="17.5" text-anchor="middle" font-size="15" font-weight="800" fill="currentColor" font-family="Georgia,serif">Aa</text>'),
    dam: svN('<text x="12" y="17.5" text-anchor="middle" font-size="16" font-weight="900" fill="currentColor">B</text>'),
    nghieng: svN('<text x="12" y="17.5" text-anchor="middle" font-size="16" font-style="italic" font-weight="700" fill="currentColor" font-family="Georgia,serif">I</text>'),
    gach: svN('<text x="12" y="16.5" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor">U</text><path d="M7 20h10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'),
    ds: svN('<circle cx="5" cy="7" r="1.8" fill="currentColor"/><circle cx="5" cy="12" r="1.8" fill="currentColor"/><circle cx="5" cy="17" r="1.8" fill="currentColor"/>'
      + '<path d="M10 7h10M10 12h10M10 17h10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'),
    tick: svN('<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 12.3l2.7 2.7L16.2 9.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'),
    anh: svN('<rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="8.5" cy="10" r="1.8" fill="currentColor"/>'
      + '<path d="M4 17.5l5-5 3.5 3.5 2.5-2.5 5 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'),
    moc: svN('<path d="M4 14v-2a8 8 0 0 1 16 0v2" fill="none" stroke="currentColor" stroke-width="2"/><rect x="3" y="13" width="4.5" height="7" rx="1.8" fill="currentColor"/>'
      + '<rect x="16.5" y="13" width="4.5" height="7" rx="1.8" fill="currentColor"/>')
  };
  let chonNoteR = null;

  function thanhNote() {
    const nut = (hd, ic, nhan) => '<button class="nut-soan" data-hd="' + hd + '" aria-label="' + nhan + '">' + ic + '</button>';
    return '<div id="thanhNote" class="thanh-note">' + nut('nTieuDe', ICN.tieuDe, 'Tiêu đề') + nut('nDam', ICN.dam, 'Chữ đậm')
      + nut('nNghieng', ICN.nghieng, 'Chữ nghiêng') + nut('nGach', ICN.gach, 'Gạch dưới') + nut('nDs', ICN.ds, 'Gạch đầu dòng')
      + nut('nTick', ICN.tick, 'Danh sách tick') + nut('nAnh', ICN.anh, 'Chèn ảnh')
      + (A.ghiChoNote ? nut('nGhi', IC.mic, 'Ghi âm vào note') : '') + nut('nMoc', ICN.moc, 'Chèn chỗ đang nghe') + '</div>';
  }

  function htmlNote(n) {
    if (n.html) {
      const t = document.createElement('div');
      t.innerHTML = n.html;
      const h = sachNote(t, true);
      if (h) return h;
    }
    const ds = String(n.chu || '').split('\n');
    return ds.map(l => l ? '<div>' + e(l) + '</div>' : '<div><br></div>').join('') || '<div><br></div>';
  }

  function khoiGhi(ma, ms) {
    const luc = parseInt(ma.slice(1, ma.indexOf('.')), 36);
    const d = isNaN(luc) ? '' : (() => { const x = new Date(luc); return x.getDate() + '/' + (x.getMonth() + 1) + ' ' + x.getHours() + ':' + ('0' + x.getMinutes()).slice(-2); })();
    return '<button class="gn-nut" data-gn="phat" aria-label="Nghe bản ghi">' + IC.phat + '</button>'
      + '<span class="gn-chu"><b>Ghi âm</b><i>' + gio(ms) + (d ? ' · ' + d : '') + '</i></span>'
      + '<button class="gn-nut nhe" data-gn="menu" aria-label="Thêm">' + IC.menu + '</button>';
  }

  function sachNote(goc, hien) {
    const con = x => { let r = ''; for (let i = 0; i < x.childNodes.length; i++) r += nut(x.childNodes[i]); return r; };
    const nut = c => {
      if (c.nodeType === 3) return e(c.nodeValue);
      if (c.nodeType !== 1) return '';
      const t = c.tagName.toUpperCase(), cl = c.classList;
      if (cl.contains('ghi-note')) {
        const ma = c.getAttribute('data-ghi') || '';
        if (!MA_GHI_NOTE.test(ma)) return '';
        const ms = Math.max(0, parseInt(c.getAttribute('data-ms'), 10) || 0);
        return '<div class="ghi-note" contenteditable="false" data-ghi="' + ma + '" data-ms="' + ms + '">' + (hien ? khoiGhi(ma, ms) : '') + '</div>';
      }
      if (cl.contains('anh-note')) {
        const ma = c.getAttribute('data-anh') || '';
        return MA_ANH_NOTE.test(ma) ? '<div class="anh-note" contenteditable="false" data-anh="' + ma + '"><img src="note-tep/' + ma + '" alt=""></div>' : '';
      }
      if (cl.contains('ghi-cho')) return '<div class="ghi-cho" contenteditable="false"></div>';
      if (cl.contains('moc')) {
        const d = c.getAttribute('data-moc') || '', chu = c.textContent.trim();
        return d && chu ? '<span class="moc" contenteditable="false" data-moc="' + e(d) + '">' + (hien ? ICN.moc : '') + e(chu) + '</span>' : '';
      }
      switch (t) {
        case 'B': case 'STRONG': return '<b>' + con(c) + '</b>';
        case 'I': case 'EM': return '<i>' + con(c) + '</i>';
        case 'U': return '<u>' + con(c) + '</u>';
        case 'BR': return '<br>';
        case 'H1': case 'H2': case 'H3': case 'H4': case 'H5': case 'H6': return '<h2>' + (con(c) || '<br>') + '</h2>';
        case 'UL': case 'OL': return '<' + t.toLowerCase() + '>' + con(c) + '</' + t.toLowerCase() + '>';
        case 'LI': return '<li>' + (con(c) || '<br>') + '</li>';
        case 'DIV': case 'P': case 'BLOCKQUOTE': case 'SECTION': case 'ARTICLE': {
          if (coKhoiCon(c)) return phang(c);
          const ruot = con(c) || '<br>';
          return cl.contains('tk') ? '<div class="tk" data-x="' + (c.getAttribute('data-x') === '1' ? 1 : 0) + '">' + ruot + '</div>' : '<div>' + ruot + '</div>';
        }
        case 'SVG': case 'STYLE': case 'SCRIPT': case 'IMG': case 'BUTTON': case 'INPUT': case 'TEXTAREA': case 'SELECT': case 'IFRAME': case 'VIDEO': case 'AUDIO': case 'OBJECT':
          return '';
        default: return con(c);
      }
    };
    const laKhoi = x => x.nodeType === 1 && (/^(DIV|P|H[1-6]|UL|OL|LI|BLOCKQUOTE|SECTION|ARTICLE)$/.test(x.tagName.toUpperCase()));
    const coKhoiCon = x => { for (let i = 0; i < x.childNodes.length; i++) if (laKhoi(x.childNodes[i])) return true; return false; };
    const phang = x => {
      let r = '', le = '';
      const day = () => { if (le.replace(/<br>/g, '').trim()) r += '<div>' + le + '</div>'; le = ''; };
      for (let i = 0; i < x.childNodes.length; i++) {
        const y = x.childNodes[i];
        if (laKhoi(y)) { day(); r += nut(y); } else le += nut(y);
      }
      day();
      return r;
    };
    return con(goc);
  }

  function chuTuNote(goc) {
    const dong = [];
    let cur = '';
    const day = () => { dong.push(cur); cur = ''; };
    const di = n => {
      if (n.nodeType === 3) { cur += n.nodeValue.replace(/[\r\n]+/g, ' '); return; }
      if (n.nodeType !== 1) return;
      const t = n.tagName.toUpperCase(), cl = n.classList;
      if (cl.contains('ghi-note') || cl.contains('anh-note') || cl.contains('ghi-cho') || cl.contains('moc') || t === 'SVG' || t === 'BUTTON') return;
      if (t === 'BR') { day(); return; }
      const khoi = /^(DIV|P|H[1-6]|LI|UL|OL|BLOCKQUOTE|SECTION|ARTICLE)$/.test(t);
      if (khoi && cur) day();
      for (let i = 0; i < n.childNodes.length; i++) di(n.childNodes[i]);
      if (khoi && cur) day();
    };
    for (let i = 0; i < goc.childNodes.length; i++) di(goc.childNodes[i]);
    if (cur) day();
    while (dong.length && !dong[dong.length - 1].trim()) dong.pop();
    return dong.map(s => s.replace(/ /g, ' ').replace(/\s+$/, '')).join('\n');
  }

  function khoiCua(o, x) {
    if (!x || !o.contains(x) || x === o) return null;
    let con = null;
    for (let y = x; y && y !== o; y = y.parentNode) {
      if (y.nodeType === 1 && /^(DIV|P|H[1-6]|LI|UL|OL|BLOCKQUOTE)$/.test(y.tagName)) return y;
      con = y;
    }
    return con;
  }
  const boLop = k => { k.classList.remove('tk'); k.removeAttribute('data-x'); if (!k.className) k.removeAttribute('class'); };
  const KHOI_TRONG = /^(UL|OL|DIV|P|H[1-6]|BLOCKQUOTE)$/;

  function phangSong(o) {
    const sel = window.getSelection();
    const r = sel && sel.rangeCount && o.contains(sel.anchorNode) ? sel.getRangeAt(0) : null;
    const sc = r ? r.startContainer : null, so = r ? r.startOffset : 0, ec = r ? r.endContainer : null, eo = r ? r.endOffset : 0;
    let doi = false;
    for (let vong = 0; vong < 3; vong++) {
      const ds = [];
      for (let i = 0; i < o.children.length; i++) {
        const c = o.children[i];
        if (!/^(DIV|P)$/.test(c.tagName) || c.classList.contains('ghi-note') || c.classList.contains('anh-note') || c.classList.contains('ghi-cho')) continue;
        for (let j = 0; j < c.children.length; j++) if (KHOI_TRONG.test(c.children[j].tagName)) { ds.push(c); break; }
      }
      if (!ds.length) break;
      ds.forEach(c => {
        let le = null;
        while (c.firstChild) {
          const y = c.firstChild;
          if (y.nodeType === 1 && KHOI_TRONG.test(y.tagName)) { le = null; o.insertBefore(y, c); }
          else if (!le && ((y.nodeType === 1 && y.tagName === 'BR') || (y.nodeType === 3 && !y.nodeValue.trim()))) c.removeChild(y);
          else { if (!le) { le = document.createElement('div'); o.insertBefore(le, c); } le.appendChild(y); }
        }
        o.removeChild(c);
      });
      doi = true;
    }
    if (doi && sc && o.contains(sc) && o.contains(ec)) {
      try {
        const g = document.createRange();
        g.setStart(sc, so);
        g.setEnd(ec, eo);
        sel.removeAllRanges();
        sel.addRange(g);
      } catch (x) {   }
    }
    return doi;
  }

  function vungChonNote(o) {
    const sel = window.getSelection();
    if (sel && sel.rangeCount && o.contains(sel.anchorNode)) return sel.getRangeAt(0);
    return chonNoteR && o.contains(chonNoteR.startContainer) ? chonNoteR : null;
  }

  function chenKhoi(o, el) {
    const r = vungChonNote(o);
    let k = r ? khoiCua(o, r.startContainer) : null;
    if (k && k.tagName === 'LI') k = k.parentNode;
    const rong = k && k.nodeType === 1 && !k.textContent.trim() && !k.querySelector('.ghi-note,.anh-note,.ghi-cho,.moc') && !/^(UL|OL)$/.test(k.tagName);
    if (k && rong) k.parentNode.replaceChild(el, k);
    else if (k) k.parentNode.insertBefore(el, k.nextSibling);
    else o.appendChild(el);
    if (!el.nextSibling || (el.nextSibling.classList && el.nextSibling.classList.contains('ghi-note'))) {
      const d = document.createElement('div');
      d.innerHTML = '<br>';
      el.parentNode.insertBefore(d, el.nextSibling);
    }
    capRongNote(o);
  }

  function capRongNote(o) {
    o.classList.toggle('rong', !chuTuNote(o).trim() && !o.querySelector('.ghi-note,.anh-note,.moc'));
  }

  function ganSoan(o, henLuu) {
    capRongNote(o);
    capNutGhiNote();

    let vuaEnter = false;
    o.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.keyCode === 13) vuaEnter = true; });
    o.addEventListener('beforeinput', ev => { if (ev.inputType === 'insertParagraph') vuaEnter = true; });
    o.addEventListener('input', ev => {
      const enter = vuaEnter || (ev && ev.inputType === 'insertParagraph');
      vuaEnter = false;
      if (enter) phangSong(o);
      if (enter) {
        const sel = window.getSelection(), k = sel && sel.rangeCount ? khoiCua(o, sel.anchorNode) : null;
        if (k && k.nodeType === 1 && k.classList.contains('tk')) {
          k.setAttribute('data-x', '0');
          const truoc = k.previousElementSibling;
          if (truoc && truoc.classList.contains('tk') && !truoc.textContent.trim() && !k.textContent.trim()) {
            truoc.parentNode.removeChild(truoc);
            boLop(k);
          }
        }
      }
      capRongNote(o);
      henLuu();
    });
    o.addEventListener('paste', ev => {
      const cd = ev.clipboardData || window.clipboardData;
      if (!cd) return;
      ev.preventDefault();
      document.execCommand('insertText', false, cd.getData('text/plain') || cd.getData('Text') || '');
    });
    o.addEventListener('drop', ev => ev.preventDefault());

    const trongVong = ev => {
      const k = ev.target && ev.target.closest ? ev.target.closest('.tk') : null;
      if (!k || !o.contains(k)) return null;
      return ev.clientX - k.getBoundingClientRect().left < 32 ? k : null;
    };
    o.addEventListener('mousedown', ev => { if (trongVong(ev)) ev.preventDefault(); });
    o.addEventListener('click', ev => {
      const k = trongVong(ev);
      if (k) {
        ev.preventDefault();
        k.setAttribute('data-x', k.getAttribute('data-x') === '1' ? '0' : '1');
        henLuu();
        return;
      }
      const g = ev.target.closest('[data-gn]');
      if (g) {
        ev.preventDefault();
        const kh = g.closest('.ghi-note'), ma = kh ? kh.getAttribute('data-ghi') : '';
        if (!ma) return;
        if (g.dataset.gn === 'phat') {
          if (A.dangNgheGhiNote() === ma) A.thoiNgheGhiNote();
          else { const r = A.ngheGhiNote(ma); if (r) bao(r); }
          capNutGhiNote();
        } else menuGhiNote(o, kh, ma);
        return;
      }
      const a = ev.target.closest('.anh-note');
      if (a && o.contains(a)) { menuAnhNote(o, a); return; }
      const m = ev.target.closest('.moc');
      if (m && o.contains(m)) {
        const r = A.ngheMoc(m.getAttribute('data-moc') || '');
        bao(r || 'Đang mở lại chỗ này…');
      }
    });
    document.addEventListener('selectionchange', luuChonNote);
  }

  function luuChonNote() {
    const o = $('#oNote');
    if (!o || !o.isContentEditable) { document.removeEventListener('selectionchange', luuChonNote); return; }
    const sel = window.getSelection();
    if (sel && sel.rangeCount && o.contains(sel.anchorNode)) chonNoteR = sel.getRangeAt(0).cloneRange();
    const tn = $('#thanhNote');
    if (tn && sel && o.contains(sel.anchorNode)) {
      const bat = (hd, co) => { const b = tn.querySelector('[data-hd="' + hd + '"]'); if (b) b.classList.toggle('bat', co); };
      try {
        bat('nDam', document.queryCommandState('bold'));
        bat('nNghieng', document.queryCommandState('italic'));
        bat('nGach', document.queryCommandState('underline'));
        bat('nDs', document.queryCommandState('insertUnorderedList'));
        bat('nTieuDe', /h2/i.test(document.queryCommandValue('formatBlock') || ''));
        const k = khoiCua(o, sel.anchorNode);
        bat('nTick', !!(k && k.nodeType === 1 && k.classList.contains('tk')));
      } catch (x) {   }
    }
  }

  function capNutGhiNote() {
    const o = $('#oNote');
    if (!o || !A.dangNgheGhiNote) return;
    const d = A.dangNgheGhiNote();
    const ds = o.querySelectorAll('.ghi-note');
    for (let i = 0; i < ds.length; i++) {
      const dang = ds[i].getAttribute('data-ghi') === d, b = ds[i].querySelector('[data-gn="phat"]');
      ds[i].classList.toggle('dang', dang);
      if (b && b.dataset.dang !== String(dang)) { b.dataset.dang = String(dang); b.innerHTML = dang ? IC.dung : IC.phat; }
    }
  }

  function lenhNote(hd) {
    const o = $('#oNote');
    if (!o) return;
    const r = vungChonNote(o);
    if (hd === 'nAnh') { if (r) chonNoteR = r.cloneRange(); A.chonAnhNote(); return; }
    if (hd === 'nGhi') {
      if (r) chonNoteR = r.cloneRange();
      const cho = document.createElement('div');
      cho.className = 'ghi-cho';
      cho.setAttribute('contenteditable', 'false');
      const cu = o.querySelectorAll('.ghi-cho');
      for (let i = 0; i < cu.length; i++) cu[i].parentNode.removeChild(cu[i]);
      chenKhoi(o, cho);
      luuNoteNgay(false);
      di('ghiloi', { note: noteMo });
      return;
    }
    if (hd === 'nMoc') {
      const m = J(A.mocDangNghe());
      if (!m.d) { bao(m.bao || 'Chưa nghe gì'); return; }
      dungChon(o, r);
      document.execCommand('insertHTML', false, '<span class="moc" contenteditable="false" data-moc="' + e(m.d) + '">' + ICN.moc + e(m.nhan) + '</span>&nbsp;');
      capRongNote(o);
      luuNoteNgay(false);
      return;
    }
    dungChon(o, r);

    const viTri = /^(nDs|nTieuDe|nTick)$/.test(hd) ? viTriTrongDong(o) : -1;
    if (hd === 'nDs' || hd === 'nTieuDe') {
      const s0 = window.getSelection(), k0 = s0 && s0.rangeCount ? khoiCua(o, s0.anchorNode) : null;
      if (k0 && k0.nodeType === 1 && k0.classList.contains('tk')) boLop(k0);
    }
    if (hd === 'nDam') document.execCommand('bold');
    else if (hd === 'nNghieng') document.execCommand('italic');
    else if (hd === 'nGach') document.execCommand('underline');
    else if (hd === 'nDs') document.execCommand('insertUnorderedList');
    else if (hd === 'nTieuDe') document.execCommand('formatBlock', false, /h2/i.test(document.queryCommandValue('formatBlock') || '') ? 'div' : 'h2');
    else if (hd === 'nTick') {
      const sel = window.getSelection();
      let k = sel && sel.rangeCount ? khoiCua(o, sel.anchorNode) : null;
      if (k && (k.nodeType !== 1 || /^(H[1-6]|UL|OL|LI|P)$/.test(k.tagName))) {
        const ds = k.nodeType === 1 && k.tagName === 'LI' ? k.parentNode : k;
        if (ds.nodeType === 1 && /^(UL|OL)$/.test(ds.tagName)) document.execCommand(ds.tagName === 'UL' ? 'insertUnorderedList' : 'insertOrderedList');
        document.execCommand('formatBlock', false, 'div');
        k = khoiCua(o, sel.anchorNode);
      }
      if (!k) {
        const cuoi = o.lastElementChild;
        if (cuoi && cuoi.tagName === 'DIV' && !cuoi.className && !cuoi.textContent.trim() && !cuoi.querySelector('img,.moc')) k = cuoi;
        else {
          k = document.createElement('div');
          k.innerHTML = '<br>';
          o.appendChild(k);
        }
        const g = document.createRange();
        g.setStart(k, 0);
        g.collapse(true);
        sel.removeAllRanges();
        sel.addRange(g);
      }
      if (k.nodeType === 1 && k.classList.contains('tk')) boLop(k);
      else if (k.nodeType === 1) { k.classList.add('tk'); k.setAttribute('data-x', '0'); }
    }
    phangSong(o);
    if (viTri >= 0) datViTriDong(o, viTri);
    luuChonNote();
    capRongNote(o);
    luuNoteNgay(false);
  }

  function viTriTrongDong(o) {
    const s = window.getSelection();
    if (!s || !s.rangeCount || !s.isCollapsed || !o.contains(s.anchorNode)) return -1;
    const k = khoiCua(o, s.anchorNode);
    if (!k || k.nodeType !== 1) return -1;
    try {
      const r = document.createRange();
      r.setStart(k, 0);
      r.setEnd(s.anchorNode, s.anchorOffset);
      return r.toString().length;
    } catch (x) { return -1; }
  }

  function datViTriDong(o, n) {
    const s = window.getSelection();
    if (!s || !s.rangeCount || !s.isCollapsed || !o.contains(s.anchorNode)) return;
    const k = khoiCua(o, s.anchorNode);
    if (!k || k.nodeType !== 1) return;
    const w = document.createTreeWalker(k, NodeFilter.SHOW_TEXT, null, false);
    let t, con = n;
    while ((t = w.nextNode())) {
      if (con <= t.nodeValue.length) {
        const r = document.createRange();
        r.setStart(t, con);
        r.collapse(true);
        s.removeAllRanges();
        s.addRange(r);
        return;
      }
      con -= t.nodeValue.length;
    }
  }

  function dungChon(o, r) {
    if (document.activeElement !== o) o.focus();
    const sel = window.getSelection();
    if (r && sel && !(sel.rangeCount && o.contains(sel.anchorNode))) { sel.removeAllRanges(); sel.addRange(r); }
  }

  function nhanGhiVe(o) {
    const v = A.layGhiNote ? A.layGhiNote() : '';
    let doi = false;
    if (v) {
      const p = v.split('|'), ma = p[0], ms = +p[1] || 0, cu = p[2] || '';
      if (MA_GHI_NOTE.test(ma)) {
        const k = cu ? o.querySelector('.ghi-note[data-ghi="' + cu + '"]') : o.querySelector('.ghi-cho');
        const moi = document.createElement('div');
        moi.className = 'ghi-note';
        moi.setAttribute('contenteditable', 'false');
        moi.setAttribute('data-ghi', ma);
        moi.setAttribute('data-ms', String(ms));
        moi.innerHTML = khoiGhi(ma, ms);
        if (k) k.parentNode.replaceChild(moi, k);
        else chenKhoi(o, moi);
        if (cu && cu !== ma) A.xoaTepNote(cu);
        doi = true;
      }
    }
    const cho = o.querySelectorAll('.ghi-cho');
    for (let i = 0; i < cho.length; i++) { cho[i].parentNode.removeChild(cho[i]); doi = true; }
    if (doi) { capRongNote(o); capNutGhiNote(); }
    return doi;
  }

  function menuGhiNote(o, kh, ma) {
    const m = { id: noteMo };
    const nuts = [];
    if (A.ghiChoNote) nuts.push({ chu: 'Cắt đầu cắt đuôi', ic: IC.but, lam: () => { luuNoteNgay(false); hienTai().boCat = true; di('ghiloi', { note: m.id, sua: ma }); } });
    nuts.push({ chu: 'Biến thành câu ánh sáng', ic: IC.sang, lam: () => setTimeout(() => chonChuDeNote('Biến bản ghi thành ánh sáng',
      'Bản ghi này phát như một câu ánh sáng của chủ đề bạn chọn. Bản trong note vẫn giữ nguyên.', -9, cd => {
        const r = J(A.ghiNoteThanhAs(m.id, ma, cd));
        bao(r.bao);
        const t = traoTT();
        if (r.id && t.bat && t.ten) {
          setTimeout(() => hop('Hiện luôn câu này trong ' + t.ten + '?', 'Bên đó câu nằm trong chủ đề “Từ ' + (t.minh || '') + '”.', [
            { chu: 'Có, hiện trong ' + t.ten, dam: true, lam: () => bao(A.datTraoMuc('loinhac', r.id, true)) },
            { chu: 'Không', lam: () => { if (A.traoMuc('loinhac', r.id) === '1') A.datTraoMuc('loinhac', r.id, false); } }
          ]), 350);
        }
      }), 0) });
    nuts.push({ chu: 'Xoá bản ghi', ic: IC.xoa, lam: () => setTimeout(() => hop('Xoá bản ghi này?', 'Xoá là mất hẳn tiếng đã ghi.' + xoaTrao('note', ma), [
      { chu: 'Xoá bản ghi', ic: IC.xoa, dam: true, lam: () => {
        if (A.traoMuc && A.traoMuc('note', ma) === '1') A.datTraoMuc('note', ma, false);
        A.xoaTepNote(ma);
        if (kh.parentNode) kh.parentNode.removeChild(kh);
        capRongNote(o);
        luuNoteNgay(false);
      } }]), 0) });
    hop('Bản ghi âm · ' + gio(+kh.getAttribute('data-ms') || 0), '', nuts);
  }

  function menuAnhNote(o, a) {
    const ma = a.getAttribute('data-anh') || '';
    hop('Ảnh trong note', '', [{ chu: 'Xoá ảnh này', ic: IC.xoa, dam: true, lam: () => {
      A.xoaTepNote(ma);
      if (a.parentNode) a.parentNode.removeChild(a);
      capRongNote(o);
      luuNoteNgay(false);
    } }]);
  }

  RB.anhNote = r => {
    if (r === '-') return;
    const o = $('#oNote');
    if (!r) { bao('Chưa chèn được ảnh này'); return; }
    const ma = r.split('|')[0];
    if (!o || !MA_ANH_NOTE.test(ma)) return;
    const a = document.createElement('div');
    a.className = 'anh-note';
    a.setAttribute('contenteditable', 'false');
    a.setAttribute('data-anh', ma);
    a.innerHTML = '<img src="note-tep/' + ma + '" alt="">';
    chenKhoi(o, a);
    luuNoteNgay(false);
  };

  function capNote() {
    const m = hienTai();
    if (m.ten !== 'note') return;
    const n = J(A.note(m.id));
    if (!n.id) return;
    const cu = m.n || {};
    m.n = Object.assign({}, cu, { as: n.as, tenAs: n.tenAs, bao: n.bao, dang: n.dang, viec: n.viec, soDong: n.soDong, soCau: n.soCau, soDoan: n.soDoan, chuDe: n.chuDe });
    if (n.as !== cu.as || n.tenAs !== cu.tenAs) { const k = $('#khungAs'); if (k) { k.innerHTML = htmlAsNote(m.n); if (m.moGiong) veGiongNote(true); } return; }
    const tt = $('#asTt');
    if (tt) { const s = n.as >= 0 ? ttNote(n) : ''; if (s && tt.textContent !== s) tt.textContent = s; }
    const su = $('#suaNote');
    if (su && n.sua) su.textContent = 'Sửa lúc ' + n.sua + ' · app tự lưu khi gõ';
    capNutGhiNote();
  }

  function veGiongNote(ep) {
    const m = hienTai(), x = $('#khungGiongNote');
    if (!x) return;
    if (!m.moGiong) { x.innerHTML = ''; x.dataset.k = ''; return; }
    dangGiongNote = true;
    const g = J(A.giong(!!m.tatCa)), n = J(A.note(m.id));
    const k = [g.tt, g.mayThat, (g.giongs || []).length, n.giong, !!m.tatCa].join('|');
    if (!ep && x.dataset.k === k) return;
    x.dataset.k = k;
    m.ng = { giong: n.giong || '', toc: n.toc || 100, cao: n.cao || 100 };
    let h = '';
    if (g.tt === 1 || g.tt === 0) h = '<p class="ghi cam">Đang mở máy đọc chữ của máy…</p>';
    else if (!(g.mays || []).length) h = '<p class="ghi cam">Máy chưa có máy đọc chữ nào — vào Ánh sáng › Giọng đọc của máy để cài.</p>';
    else {
      if (g.tt === 3) h += '<p class="ghi cam">' + e(g.loi || 'Máy đọc chữ không mở được') + '</p>';
      h += '<div class="ds-giong">';
      const doi = s => s.replace('data-hd="chonGiong"', 'data-hd="chonGiongNote"').replace(/<button class="sao-nut"[\s\S]*?<\/button>/, '');
      h += doi(dongGiong({ ten: '', nhan: 'Giọng tiếng Việt mặc định của máy đọc', chon: !m.ng.giong }));
      (g.giongs || []).forEach(y => { h += doi(dongGiong({ ten: y.ten, nhan: y.ten, mo: y.ngonNgu, mang: y.mang, chuaTai: y.chuaTai, chon: y.ten === m.ng.giong })); });
      h += '</div>';
      if (g.soKhac) h += '<div class="hang"><button class="nut nho" data-hd="tatCaGiongNote">' + (m.tatCa ? 'Chỉ hiện giọng tiếng Việt' : 'Hiện cả ' + g.soKhac + ' giọng tiếng khác') + '</button></div>';
      h += thanhPhanTram('toc', 'Tốc độ đọc', m.ng.toc).replace('data-gpt=', 'data-npt=') + thanhPhanTram('cao', 'Cao độ', m.ng.cao).replace('data-gpt=', 'data-npt=');
      h += '<div class="hang"><button class="nut nho" data-hd="ngheNote">' + IC.phat + 'Nghe thử</button><button class="nut nho" data-hd="thoiGiong">' + IC.dung + 'Thôi</button></div>';
      h += '<div class="hang"><button class="nut nho" data-hd="docLaiNote">' + IC.lai + 'Đọc lại cả note bằng giọng này</button></div>';
      h += '<p class="ghi">Đổi giọng thì dòng mới đọc bằng giọng mới; câu đã làm giữ giọng cũ — muốn đổi hết thì bấm “Đọc lại cả note”.</p>';
    }
    x.innerHTML = h;
    x.querySelectorAll('input[data-npt]').forEach(r => {
      r.addEventListener('input', () => {
        const v = +r.value;
        r.style.setProperty('--p', ((v - 50) / 1.5) + '%');
        const b = x.querySelector('[data-pt="' + r.dataset.npt + '"]');
        if (b) b.textContent = v + '%';
      });
      r.addEventListener('change', () => {
        m.ng[r.dataset.npt] = +r.value;
        const kq = A.datGiongNote(m.id, m.ng.giong, m.ng.toc, m.ng.cao);
        if (kq !== '1') bao(kq);
      });
    });
  }

  function cauThuNote() {
    const o = $('#oNote');
    const d = ((o ? (o.isContentEditable ? chuTuNote(o) : o.value) : '').split('\n').find(s => s.trim()) || '').trim();
    return d ? (d.length > 160 ? d.slice(0, 160) : d) : 'Điều tốt đẹp nào cũng cần có thời gian.';
  }

  function chonChuDeNote(tieuDe, loiDan, hienTaiCd, lam) {
    const nuts = dsCD().map(c => ({ chu: c.ten + (c.id === hienTaiCd ? ' (đang dùng)' : c.bat === false ? ' (đang tắt)' : ''), ic: IC.sang, lam: () => lam(c.id) }));
    nuts.push({ chu: 'Tạo chủ đề mới…', ic: IC.but, lam: () => setTimeout(() => hoiTen('Chủ đề mới', '', ten => {
      const r = J(A.themChuDe(ten));
      bao(r.bao);
      if (r.id >= 2) { lam(r.id); return true; }
      return false;
    }), 0) });
    hop(tieuDe, loiDan, nuts);
  }

  function datAsNote(cd, giu) {
    const m = hienTai();
    luuNoteNgay(false);
    const r = A.datAsNote(m.id, cd, giu ? 1 : 0);
    if (r) bao(r);
    if (cd < 0) m.moGiong = false;
    ve(false);
  }

  function menuAsNote() {
    const m = hienTai(), n = m.n || {};
    const nuts = [];
    if (n.as >= 0) {
      nuts.push({ chu: 'Đổi chủ đề ánh sáng', ic: IC.sang, lam: () => setTimeout(() => chonChuDeNote('Đổi chủ đề', 'Câu của note chuyển sang chủ đề mới.', n.as, cd => { if (cd !== n.as) datAsNote(cd, true); }), 0) });
      nuts.push({ chu: 'Thôi làm ánh sáng, giữ câu đã làm', lam: () => datAsNote(-1, true) });
      if (n.soCau) nuts.push({ chu: 'Thôi làm ánh sáng, bỏ ' + n.soCau + ' câu của note', ic: IC.xoa, lam: () => setTimeout(() =>
        hop('Bỏ ' + n.soCau + ' câu ánh sáng của note?', 'Note vẫn còn nguyên chữ; chỉ các câu ánh sáng đã làm từ note bị xoá.',
          [{ chu: 'Bỏ các câu', ic: IC.xoa, dam: true, lam: () => datAsNote(-1, false) }]), 0) });
    }
    hop('Ánh sáng của note', '', nuts);
  }

  function lamDoanNote() {
    const m = hienTai(), chu = chonNote.trim();
    if (!chu) { bao('Bôi chọn một đoạn chữ trước nha'); return; }
    const o = $('#oNote'); if (o) o.blur();
    chonChuDeNote('Biến đoạn này thành ánh sáng', chu.length > 140 ? chu.slice(0, 140) + '…' : chu, -9, cd => {
      luuNoteNgay(false);
      bao(A.lamAnhSangDoan(m.id, chu, cd));
      const bar = $('#thanhChon');
      if (bar) bar.classList.add('an');
      setTimeout(capNote, 400);
    });
  }

  function xoaNoteHoi() {
    const m = hienTai(), n = m.n || {};
    const xoa = xoaCau => {
      const kq = A.xoaNote(m.id, xoaCau ? 1 : 0);
      bao(kq);
      if (/^Đã xoá/.test(kq)) { noteMo = null; lui(); }
    };
    const so = (n.soCau || 0) + (n.soDoan || 0);
    const nuts = [{ chu: so ? 'Xoá note, giữ các câu ánh sáng' : 'Xoá note', ic: IC.xoa, dam: true, lam: () => xoa(false) }];
    if (so) nuts.push({ chu: 'Xoá note và ' + so + ' câu ánh sáng của note', ic: IC.xoa, lam: () => xoa(true) });
    hop('Xoá note “' + (n.ten || TEN_MAC) + '”?', 'Xoá là mất hẳn chữ trong note.', nuts);
  }

  const TheoDoiGo = (function () {
    function demTu(s) {
      const t = String(s || '').trim();
      return t ? t.split(/\s+/).length : 0;
    }
    function chuanHoa(s) {
      return String(s || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
    }
    const LOAI_DAN = { insertFromPaste: 1, insertFromDrop: 1, insertFromYank: 1, insertFromPasteAsQuotation: 1 };
    const TRAN_LICH_SU = 300;
    function T() { this.batDau(''); }
    T.prototype.batDau = function (chu) {
      chu = chuanHoa(chu);
      this.chu = chu;
      this.doan = chu.length ? [[0, chu.length]] : [];
      this.lichSu = [{ chu: chu, doan: this.saoDoan() }];
      this.viTri = 0;
      this.catCuoi = null;
      this.cho = null;
    };
    T.prototype.saoDoan = function () { return this.doan.map(d => [d[0], d[1]]); };
    T.prototype.doanTrong = function (a, b) {
      return this.doan.filter(d => d[1] > a && d[0] < b).map(d => [Math.max(d[0], a), Math.min(d[1], b)]);
    };
    T.khacBiet = function (truoc, sau) {
      let i = 0;
      const nMin = Math.min(truoc.length, sau.length);
      while (i < nMin && truoc.charCodeAt(i) === sau.charCodeAt(i)) i++;
      let j = truoc.length, k = sau.length;
      while (j > i && k > i && truoc.charCodeAt(j - 1) === sau.charCodeAt(k - 1)) { j--; k--; }
      return { i: i, j: j, k: k };
    };
    T.dinhViTheoCaret = function (truoc, sau, kb, chon) {
      if (chon === null || chon === undefined) return kb;
      const dau = typeof chon === 'number' ? chon : chon.dau;
      const cuoi = typeof chon === 'number' ? chon : chon.cuoi;
      const len = kb.k - kb.i, dl = kb.j - kb.i;
      const ungVien = len > 0 ? [cuoi - len, dau] : [dau];
      for (let n = 0; n < ungVien.length; n++) {
        const p = ungVien[n];
        if (typeof p !== 'number' || p < 0 || p === kb.i) continue;
        if (p + dl > truoc.length || p + len > sau.length) continue;
        if (truoc.slice(0, p) === sau.slice(0, p) && truoc.slice(p + dl) === sau.slice(p + len)) return { i: p, j: p + dl, k: p + len };
      }
      return kb;
    };
    T.prototype.apDungSua = function (i, j, k) {
      const delta = k - j, moi = [];
      for (let n = 0; n < this.doan.length; n++) {
        const a = this.doan[n][0], b = this.doan[n][1];
        if (b <= i) { moi.push([a, b]); continue; }
        if (a >= j) { moi.push([a + delta, b + delta]); continue; }
        if (a < i) moi.push([a, i]);
        if (b > j) moi.push([k, b + delta]);
      }
      this.doan = moi;
    };
    T.prototype.themDoan = function (a, b) {
      if (b <= a) return;
      this.doan.push([a, b]);
      this.doan.sort((x, y) => x[0] - y[0]);
      const g = [];
      for (let n = 0; n < this.doan.length; n++) {
        const d = this.doan[n], cuoi = g[g.length - 1];
        if (cuoi && d[0] <= cuoi[1]) cuoi[1] = Math.max(cuoi[1], d[1]);
        else g.push([d[0], d[1]]);
      }
      this.doan = g;
    };
    T.prototype.ghiCat = function (chuChon, viTriChon) {
      chuChon = chuanHoa(chuChon);
      if (!chuChon.length) { this.catCuoi = null; return; }
      const td = this.doanTrong(viTriChon, viTriChon + chuChon.length).map(d => [d[0] - viTriChon, d[1] - viTriChon]);
      this.catCuoi = { chu: chuChon, doan: td };
    };
    T.prototype.sapDan = function (chuDan) { this.cho = { chu: chuanHoa(chuDan) }; };

    T.prototype.nhanSuKien = function (sau, loai, chon) {
      sau = chuanHoa(sau);
      const truoc = this.chu;
      loai = loai || '';
      this.soDanVua = 0;
      if (sau === truoc) { this.cho = null; return 'khong'; }
      if (loai === 'historyUndo' || loai === 'historyRedo') {
        const buoc = loai === 'historyUndo' ? -1 : 1;
        for (let m = this.viTri + buoc; m >= 0 && m < this.lichSu.length; m += buoc) {
          if (this.lichSu[m].chu === sau) {
            this.viTri = m;
            this.chu = sau;
            this.doan = this.lichSu[m].doan.map(d => [d[0], d[1]]);
            this.cho = null;
            return 'lui';
          }
        }
      }
      const kb = T.dinhViTheoCaret(truoc, sau, T.khacBiet(truoc, sau), chon);
      this.apDungSua(kb.i, kb.j, kb.k);
      this.chu = sau;
      let ketQua = 'go';
      let laDan = !!LOAI_DAN[loai] || (!loai && !!this.cho);
      const chen = sau.slice(kb.i, kb.k);
      if (!laDan && chen.length && !/^(history|delete)/.test(loai) && loai !== 'insertReplacementText' && demTu(chen) >= 4) laDan = true;
      if (laDan) {
        const cho = this.cho;
        this.cho = null;
        const p = kb.i, q = kb.k;
        const chuDan = cho && LOAI_DAN[loai] ? cho.chu : chen;
        if (this.catCuoi && chuDan.length && chuDan === this.catCuoi.chu) {
          for (let t = 0; t < this.catCuoi.doan.length; t++) this.themDoan(p + this.catCuoi.doan[t][0], p + this.catCuoi.doan[t][1]);
          this.catCuoi = null;
          ketQua = 'chuyen';
        } else if (demTu(chuDan) <= 1) {
          ketQua = 'go';
        } else {
          this.themDoan(p, q);
          this.soDanVua = demTu(chen);
          ketQua = 'dan';
        }
      } else this.cho = null;
      this.lichSu.length = this.viTri + 1;
      this.lichSu.push({ chu: sau, doan: this.saoDoan() });
      if (this.lichSu.length > TRAN_LICH_SU) this.lichSu.shift();
      this.viTri = this.lichSu.length - 1;
      return ketQua;
    };
    T.prototype.soTuGo = function () {
      const chu = this.chu, manh = [];
      let dau = 0;
      for (let n = 0; n < this.doan.length; n++) {
        const a = this.doan[n][0], b = this.doan[n][1];
        if (a > dau) manh.push(chu.slice(dau, a));
        dau = b;
      }
      if (dau < chu.length) manh.push(chu.slice(dau));
      return demTu(manh.join(' '));
    };
    T.demTu = demTu;
    return T;
  })();

  const THU_CR = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  const hai = n => String(n).padStart(2, '0');
  const ngayISO = d => d.getFullYear() + '-' + hai(d.getMonth() + 1) + '-' + hai(d.getDate());
  const gioPhut = ms => { const d = new Date(ms); return hai(d.getHours()) + ':' + hai(d.getMinutes()); };
  function tenNgay(ms) {
    const d = new Date(ms), nay = new Date();
    const dau = x => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
    const cach = Math.round((dau(nay) - dau(d)) / 86400000);
    const ngay = d.getDate() + '/' + (d.getMonth() + 1) + (d.getFullYear() !== nay.getFullYear() ? '/' + d.getFullYear() : '');
    return (cach === 0 ? 'Hôm nay · ' : cach === 1 ? 'Hôm qua · ' : '') + THU_CR[d.getDay()] + ' ' + ngay;
  }
  const ngayDai = ms => { const d = new Date(ms); return THU_CR[d.getDay()] + ', ' + d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear(); };
  const phutChu = ms => { const p = Math.max(1, Math.round(ms / 60000)); return p < 60 ? p + ' phút' : Math.floor(p / 60) + ' giờ' + (p % 60 ? ' ' + (p % 60) + ' phút' : ''); };

  const CR_LOI = {
    dau: ['Cứ gõ đi, chữ xấu chữ đẹp gì cũng được, miễn nó ra khỏi lòng.', 'Chưa cần hay, chỉ cần thật.',
      'Đang nghĩ gì thì gõ đúng cái đó, kể cả câu "không biết viết gì".', 'Chỉ mình đọc thôi. Viết thả ga đi.',
      'Mấy chữ đầu lúc nào cũng khó nhất, qua rồi là trôi.', 'Đừng sửa, đừng xoá, cứ đi tới.',
      'Cái gì nặng nhất trong lòng, gõ nó ra trước.', 'Gõ sai chính tả cũng kệ, lòng nhẹ là được.'],
    giua: ['Đang vô nhịp rồi đó, giữ tay đừng dừng.', 'Viết tới đây là lòng đã nhẹ hơn lúc mới mở app rồi.',
      'Chữ đang chảy, cứ để nó chảy.', 'Cái gì còn kẹt, gọi đúng tên nó ra.', 'Nhớ tới đâu gõ tới đó, khỏi cần đúng thứ tự.',
      'Có câu nào vừa làm mình khựng lại không? Viết thêm về nó.', 'Đang hay lắm, đừng ngừng giữa chừng.',
      'Thở một hơi rồi gõ tiếp, tay đang nóng.'],
    cuoi: ['Sắp cạn ráo rồi, dốc nốt mấy chữ cuối.', 'Còn chút xíu thôi, gõ cho đã tay.', 'Ráng thêm vài câu, xong là nhẹ tênh.',
      'Đoạn cuối này viết cho chính mình nghe, cứ nói thẳng.', 'Gần tới đích rồi, đừng giữ lại gì hết.',
      'Câu nào còn nằm trong lòng thì đổ nốt ra đây.'],
    tuDo: ['Viết tự do: thích dừng lúc nào thì dừng.', 'Cứ để chữ dẫn đường.', 'Không có đích, chỉ có mình với trang giấy.',
      'Gõ chậm cũng được, miễn đừng giấu chữ nào.', 'Mỗi chữ gõ ra là một chữ bớt nằm trong lòng.']
  };
  const CR_MOC = {
    10: ['Mở hàng rồi! Phần khó nhất là bắt đầu, xong rồi đó.', 'Khởi động xong! Tay bắt đầu quen phím rồi.'],
    25: ['Một phần tư chặng đường. Tay bắt đầu nóng rồi.', 'Được một phần tư rồi! Cứ giữ nhịp này.'],
    50: ['Nửa đường! Lòng đã nhẹ đi một nửa.', 'Một nửa rồi đó! Giờ dừng là uổng lắm.'],
    75: ['Ba phần tư rồi! Đoạn này thường là đoạn thật nhất.', 'Còn một phần tư thôi, sắp cạn ráo tới nơi.'],
    90: ['Chỉ còn một hơi nữa thôi!', 'Chín phần mười rồi, dốc nốt đi!']
  };
  const CR_MUC = [100, 250, 500, 750, 1000, 1500];
  const CR_GOI = ['Đang có gì trong lòng thì cứ đổ hết ra đây. Chỉ mình đọc thôi.', 'Hôm nay có chuyện gì làm mình bận lòng?',
    'Viết như đang kể cho một người bạn thân nghe.', 'Bắt đầu bằng: "Thật ra mình đang…"', 'Gõ đi, đúng sai không quan trọng.'];
  const bocLoi = a => a[Math.floor(Math.random() * a.length)];

  let crMo = null, crHenLuu = 0, crHenChon = 0, crChon = '';

  function moCanRao() { di('canrao'); }

  function veCanRao() {
    const d = J(A.canRaoDs()), ds = (d.ds || []).slice().sort((p, q) => q.tao - p.tao);
    let h = dau('Cạn ráo chữa lành', nutLui, ds.length ? '<button class="nut-dau" data-hd="crPdfMenu" aria-label="Xuất PDF">' + IC.pdf + '</button>' : '');
    h += '<div class="trang">';
    if (d.napDuoc === false) h += '<p class="ghi cam">Sổ Cạn ráo trong máy đọc không được — app để nguyên tệp, không ghi đè lên.</p>';
    const dangViet = ds.find(x => !x.xong && x.mucTieu > 0);
    if (dangViet) {
      h += '<div class="the-cr-dang" role="button" tabindex="0" data-hd="crVietTiep" data-id="' + e(dangViet.id) + '"><div class="t1">Bài đang viết · còn '
        + soChu(Math.max(0, dangViet.mucTieu - dangViet.goTay)) + ' chữ nữa là cạn ráo</div><div class="t2">' + e(tenNgay(dangViet.tao)) + ' · '
        + soChu(dangViet.goTay) + '/' + soChu(dangViet.mucTieu) + ' chữ</div><div class="cr-vach nho"><i style="width:'
        + Math.min(100, Math.round(dangViet.goTay * 100 / Math.max(1, dangViet.mucTieu))) + '%"></i></div></div>';
    }
    h += '<div class="hang"><button class="nut dam to-rong" data-hd="crMoi">' + IC.but + 'Cạn ráo hôm nay</button></div>';
    if (d.tongChu > 0 || ds.length) {
      const nhip = d.tongMs > 20000 ? Math.round(d.tongChu / (d.tongMs / 60000)) : 0;
      const o = (ten, so) => '<div class="o"><div class="cr-o-ten">' + ten + '</div><div class="cr-o-so">' + e(so) + '</div></div>';
      h += '<div class="o4 cr-o4">' + o('CHỮ TỰ GÕ', soChu(d.tongChu)) + o('LẦN CẠN RÁO', soChu(d.soCanRao)) + o('NGÀY CÓ VIẾT', soChu(d.soNgay))
        + o('KỶ LỤC MỘT BÀI', soChu(d.kyLuc) + ' chữ') + o('THỜI GIAN VIẾT', d.tongMs > 0 ? phutChu(d.tongMs) : '0 phút')
        + o('NHỊP TAY', nhip ? nhip + ' chữ/phút' : '—') + '</div>';
      const trang = Math.round(d.tongChu / 280);
      if (trang >= 1) h += '<p class="ghi cr-vui">Đã cạn ráo chừng ' + soChu(trang) + ' trang sách khổ nhỏ — toàn chữ tự tay gõ.</p>';
    } else {
      h += '<p class="trong">Chọn số chữ muốn viết rồi cứ thế gõ cho cạn lòng. Chỉ chữ tự gõ mới được tính, chưa đủ số thì chưa ra — '
        + 'mà đủ rồi là nhẹ tênh.</p>';
    }
    let thang = '', ngay = '';
    ds.forEach(x => {
      const t = new Date(x.tao), kt = t.getFullYear() + '-' + t.getMonth();
      if (kt !== thang) {
        thang = kt;
        ngay = '';
        const cung = ds.filter(y => { const u = new Date(y.tao); return u.getFullYear() === t.getFullYear() && u.getMonth() === t.getMonth(); });
        const chu = cung.reduce((a, y) => a + (y.goTay || 0), 0);
        h += '<div class="muc muc-nut"><span>THÁNG ' + (t.getMonth() + 1) + '/' + t.getFullYear() + ' · ' + cung.length + ' bài · ' + soChu(chu) + ' chữ</span>'
          + '<button class="nut" data-hd="crPdfThang" data-y="' + t.getFullYear() + '" data-m="' + t.getMonth() + '">' + IC.pdf + 'PDF</button></div>';
      }
      const kn = ngayISO(t);
      if (kn !== ngay) { ngay = kn; h += '<div class="cr-ngay">' + e(tenNgay(x.tao)) + '</div>'; }
      const nhan = x.xong ? '<span class="nhan-cr xong">Cạn ráo</span>' : x.mucTieu > 0 ? '<span class="nhan-cr">đang viết · ' + soChu(x.goTay) + '/' + soChu(x.mucTieu) + '</span>'
        : '<span class="nhan-cr">tự do</span>';
      h += '<div class="the-note the-cr" role="button" tabindex="0" data-hd="crMoBai" data-id="' + e(x.id) + '">'
        + '<div class="dau-note"><b>' + gioPhut(x.tao) + '</b>' + soChu(x.goTay) + ' chữ tự gõ' + (x.phut > 60000 ? ' · ' + phutChu(x.phut) : '') + nhan + '</div>'
        + '<div class="cr-xem">' + e(x.dau || 'Chưa có chữ') + '</div></div>';
    });
    if (ds.length) h += '<p class="ghi" style="text-align:center;margin-top:14px">Bài viết chỉ nằm trong máy này. Bôi chọn đoạn nào trong bài cũng biến được thành câu ánh sáng.</p>';
    man.innerHTML = h + '</div>';
  }

  function hoiMucTieu() {
    const d = J(A.canRaoDs()), cu = d.mucTieuCuoi === undefined ? 500 : +d.mucTieuCuoi, coBai = (d.ds || []).length > 0 || d.tongChu > 0;
    const lt = n => coBai && n === cu ? ' (lần trước)' : '';
    const nuts = CR_MUC.map(n => ({ chu: soChu(n) + ' chữ' + lt(n), dam: n === cu, lam: () => batDauCanRao(n) }));
    nuts.push({ chu: 'Số khác…' + (coBai && cu > 0 && CR_MUC.indexOf(cu) < 0 ? ' (lần trước ' + soChu(cu) + ')' : ''), ic: IC.but, lam: () => setTimeout(() => hoiSoChu(cu > 0 ? cu : 500), 0) });
    nuts.push({ chu: 'Viết tự do — không đặt số' + lt(0), dam: cu === 0, lam: () => batDauCanRao(0) });
    hop('Hôm nay cạn ráo bao nhiêu chữ?', 'Chỉ chữ tự gõ mới được tính. Chưa đủ số thì chưa ra được — cứ viết.', nuts);
  }
  function hoiSoChu(giaTri) {
    che.innerHTML = '<div class="hop"><h2>Số chữ muốn viết</h2>'
      + '<input id="oSoCr" class="o-so" type="number" inputmode="numeric" min="10" max="20000" value="' + e(giaTri) + '">'
      + '<div class="hang" style="margin:8px 0"><button class="nut" data-thoi="1">Thôi</button><button class="nut dam" data-luu="1">Bắt đầu viết</button></div></div>';
    che.classList.remove('an');
    const o = $('#oSoCr');
    setTimeout(() => { o.focus(); o.select(); }, 60);
    const xong = () => {
      const n = Math.round(+o.value);
      if (!(n >= 10 && n <= 20000)) { bao('Chọn từ 10 tới 20.000 chữ nha'); return; }
      o.blur();
      dongHop();
      batDauCanRao(n);
    };
    o.addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); xong(); } });
    che.onclick = ev => {
      const b = ev.target.closest('button');
      if (!b) return;
      if (b.dataset.luu) xong();
      else { o.blur(); dongHop(); }
    };
  }
  function batDauCanRao(muc) {
    const id = A.canRaoTao(muc);
    if (!id) { bao('Sổ Cạn ráo chưa đọc được — chưa tạo được bài mới'); return; }
    di('canraoViet', { id: id, moi: true });
  }

  function veCanRaoDoc() {
    const m = hienTai(), b = J(A.canRaoMo(m.id));
    if (!b.id) { stack.pop(); bao('Không thấy bài này'); ve(true); return; }
    m.b = b;
    let h = dau('Cạn ráo chữa lành', nutLui, '<button class="nut-dau" data-hd="crMenuBai" aria-label="Thêm">' + IC.menu + '</button>');
    h += '<div id="thanhChonCr" class="thanh-chon an"><button class="nut dam" data-hd="crLamAs">' + IC.sang + 'Biến đoạn đã chọn thành ánh sáng</button></div>';
    h += '<div class="trang">';
    h += '<div class="cr-doc-dau"><div class="t1">' + e(tenNgay(b.tao)) + ' · ' + gioPhut(b.tao) + '</div><div class="t2">' + soChu(b.goTay) + ' chữ tự gõ'
      + (b.phut > 60000 ? ' · ' + phutChu(b.phut) : '') + (b.xong ? ' · Cạn ráo' : b.mucTieu > 0 ? ' · mục tiêu ' + soChu(b.mucTieu) + ' chữ' : ' · viết tự do') + '</div></div>';
    h += '<div id="docCanRao" class="cr-doc">' + (b.chu ? e(b.chu) : '<span class="trong">Chưa có chữ.</span>') + '</div>';
    h += '<p class="ghi cr-goi-y">' + IC.sang + 'Bôi chọn đoạn nào là biến được đoạn đó thành câu ánh sáng.</p>';
    h += '<div class="hang"><button class="nut dam to-rong" data-hd="crVietTiep" data-id="' + e(b.id) + '">' + IC.but + 'Viết tiếp</button></div>';
    man.innerHTML = h + '</div>';
    henChonCanRao();
  }

  function henChonCanRao() {
    clearInterval(crHenChon);
    const nb = $('#thanhChonCr .nut');
    if (nb) nb.addEventListener('mousedown', ev => ev.preventDefault());
    crHenChon = setInterval(() => {
      const bar = $('#thanhChonCr');
      if (!bar) { clearInterval(crHenChon); return; }
      let chu = '';
      const o = $('#oCanRao');
      if (o && document.activeElement === o && o.selectionEnd > o.selectionStart) chu = o.value.slice(o.selectionStart, o.selectionEnd);
      else {
        const s = window.getSelection && window.getSelection(), k = $('#docCanRao');
        if (s && k && s.rangeCount && !s.isCollapsed && k.contains(s.anchorNode)) chu = String(s);
      }
      if (chu.trim()) crChon = chu;
      const hien = !!chu.trim();
      if (bar.classList.contains('an') === hien) bar.classList.toggle('an', !hien);
    }, 250);
  }
  function lamAsCanRao() {
    const chu = crChon.trim().replace(/\r\n?/g, '\n').replace(/\n(?:[ \t ]*\n)+/g, '\n');
    if (!chu) { bao('Bôi chọn một đoạn chữ trước nha'); return; }
    const o = $('#oCanRao'); if (o) o.blur();
    chonChuDeNote('Biến đoạn này thành ánh sáng', chu.length > 140 ? chu.slice(0, 140) + '…' : chu, -9, cd => {
      bao(A.canRaoAnhSang(chu, cd));
      const bar = $('#thanhChonCr');
      if (bar) bar.classList.add('an');
      if (window.getSelection) try { window.getSelection().removeAllRanges(); } catch (x) {   }
    });
  }

  function menuBaiCanRao() {
    const m = hienTai(), b = m.b || {};
    hop(tenNgay(b.tao) + ' · ' + gioPhut(b.tao), soChu(b.goTay) + ' chữ tự gõ', [
      { chu: 'Xuất PDF bài này', ic: IC.pdf, lam: () => inPdfBai([b], 'Cạn ráo chữa lành – ' + ngayISO(new Date(b.tao)), ngayDai(b.tao)) },
      { chu: 'Xoá bài này', ic: IC.xoa, lam: () => setTimeout(() => hop('Xoá bài này?', 'Xoá là mất hẳn chữ trong bài. Số chữ, thời gian, kỷ lục đã viết vẫn giữ trong thống kê.',
        [{ chu: 'Xoá bài', ic: IC.xoa, dam: true, lam: () => { A.canRaoXoa(b.id); bao('Đã xoá bài'); lui(); } }]), 0) }
    ]);
  }

  function crKhoa() {
    const c = crMo;
    return !!c && c.mucTieu > 0 && !c.xong && crGoTay() < c.mucTieu;
  }
  const crGoTay = () => crMo ? crMo.goTruoc + crMo.td.soTuGo() : 0;

  function veCanRaoViet() {
    const m = hienTai(), b = J(A.canRaoMo(m.id));
    if (!b.id) { stack.pop(); bao('Không thấy bài này'); ve(true); return; }
    const d = J(A.canRaoDs()), ds = d.ds || [];
    const td = new TheoDoiGo();
    td.batDau(b.chu || '');

    let kl = 0, maxDs = 0;
    ds.forEach(x => { maxDs = Math.max(maxDs, x.goTay || 0); if (x.id !== b.id) kl = Math.max(kl, x.goTay || 0); });
    if ((d.kyLuc || 0) > maxDs) kl = Math.max(kl, d.kyLuc);
    const homNay = ngayISO(new Date());
    const chuHomNay = ds.filter(x => x.id !== b.id && ngayISO(new Date(x.tao)) === homNay).reduce((a, x) => a + (x.goTay || 0), 0);
    crMo = { id: b.id, td, goTruoc: b.goTay || 0, danTruoc: b.dan || 0, danPhien: 0, msTruoc: b.phut || 0, msPhien: 0, luc: 0,
      mucTieu: b.mucTieu || 0, xong: !!b.xong, tao: b.tao, kyLuc: kl, daBaoKyLuc: kl <= 0 || (b.goTay || 0) > kl, chuHomNay,
      soLanXong: d.soCanRao || 0, soNgay: d.soNgay || 0, tongChu: d.tongChu || 0, mocDaBao: {}, loiLuc: 0, loi: '', doi: false };
    const c = crMo;
    const pt = c.mucTieu > 0 ? crGoTay() * 100 / c.mucTieu : 0;
    [10, 25, 50, 75, 90].forEach(p => { if (pt >= p) c.mocDaBao[p] = true; });
    let h = dau('Cạn ráo chữa lành', '<button class="nut-dau" data-hd="lui" id="crNutLui" aria-label="Quay lại">' + IC.lui + '</button>', '');
    h += '<div class="cr-thanh"><div class="cr-so"><b id="crSo">0</b><span id="crMuc"></span><span id="crCon" class="cr-con"></span></div>'
      + '<div class="cr-vach" id="crVachK"><i id="crVach"></i></div><div class="cr-loi" id="crLoi"></div></div>';
    h += '<div id="crMoc" class="cr-moc an"></div>';
    h += '<div id="thanhChonCr" class="thanh-chon an"><button class="nut dam" data-hd="crLamAs">' + IC.sang + 'Biến đoạn đã chọn thành ánh sáng</button></div>';
    h += '<div class="trang cr-trang"><textarea id="oCanRao" class="o-canrao" placeholder="' + e(bocLoi(CR_GOI)) + '">' + e(b.chu || '') + '</textarea>';
    h += '<p class="ghi" id="crTt" style="text-align:center">App tự lưu khi gõ · bôi chọn đoạn nào cũng biến được thành câu ánh sáng</p></div>';
    man.innerHTML = h;
    const o = $('#oCanRao');
    const cao = () => { o.style.height = 'auto'; o.style.height = Math.max(o.scrollHeight + 2, innerHeight * 0.55) + 'px'; };
    o.addEventListener('paste', ev => {
      let s = '';
      try { s = (ev.clipboardData || window.clipboardData).getData('text'); } catch (x) { s = ''; }
      c.td.sapDan(s);
    });
    o.addEventListener('drop', ev => {
      let s = '';
      try { s = ev.dataTransfer.getData('text'); } catch (x) { s = ''; }
      c.td.sapDan(s);
    });
    o.addEventListener('cut', () => c.td.ghiCat(o.value.slice(o.selectionStart, o.selectionEnd), o.selectionStart));
    o.addEventListener('dragstart', () => c.td.ghiCat(o.value.slice(o.selectionStart, o.selectionEnd), o.selectionStart));
    o.addEventListener('input', ev => {
      const kq = c.td.nhanSuKien(o.value, ev.inputType || '', { dau: o.selectionStart, cuoi: o.selectionEnd });
      if (kq === 'dan') { c.danPhien += c.td.soDanVua || 0; nhacDan(); }
      const nay = Date.now();
      if (c.luc && nay - c.luc < 60000) c.msPhien += nay - c.luc;
      c.luc = nay;
      c.doi = true;
      cao();
      capCanRao(true);
      clearTimeout(crHenLuu);
      crHenLuu = setTimeout(() => luuCanRao(false), 1200);
    });
    o.addEventListener('blur', () => { luuCanRao(false); });
    cao();
    capCanRao(false);
    henChonCanRao();
    if (m.moi) { m.moi = false; setTimeout(() => { const x = $('#oCanRao'); if (x) x.focus(); }, 120); }
  }

  function capCanRao(dangGo) {
    const c = crMo;
    if (!c) return;
    const n = crGoTay(), so = $('#crSo');
    if (!so) return;
    so.textContent = soChu(n);
    const nhip = c.msPhien > 30000 ? Math.round(c.td.soTuGo() / (c.msPhien / 60000)) : 0;
    if (c.mucTieu > 0) {
      const pt = Math.min(100, n * 100 / c.mucTieu);
      $('#crMuc').textContent = ' / ' + soChu(c.mucTieu) + ' chữ';
      $('#crCon').textContent = c.xong || n >= c.mucTieu ? 'Cạn ráo ✓' : 'còn ' + soChu(c.mucTieu - n);
      $('#crVach').style.width = pt.toFixed(1) + '%';
      $('#crVachK').classList.toggle('xong', c.xong || n >= c.mucTieu);
      if (dangGo) [10, 25, 50, 75, 90].forEach(p => { if (pt >= p && !c.mocDaBao[p]) { c.mocDaBao[p] = true; hienMoc(bocLoi(CR_MOC[p]), p + '%'); } });
    } else {
      $('#crMuc').textContent = ' chữ tự gõ';
      $('#crCon').textContent = nhip ? nhip + ' chữ/phút' : 'viết tự do';
      $('#crVach').style.width = ((n % 100) || (n ? 100 : 0)) + '%';
      if (dangGo && n > 0 && n % 100 === 0 && !c.mocDaBao[n]) { c.mocDaBao[n] = true; hienMoc('Thêm trăm chữ nữa rồi! Đã ' + soChu(n) + ' chữ tự gõ.', soChu(n)); }
    }
    if (dangGo && !c.daBaoKyLuc && n > c.kyLuc) { c.daBaoKyLuc = true; hienMoc('Vượt kỷ lục cũ ' + soChu(c.kyLuc) + ' chữ! Bài này đang là bài dài nhất.', 'Kỷ lục'); }

    const chang = c.mucTieu <= 0 ? 'tuDo' : n * 100 / c.mucTieu < 25 ? 'dau' : n * 100 / c.mucTieu < 75 ? 'giua' : 'cuoi';
    const moc = Math.floor(n / 40), du = c.xong || (c.mucTieu > 0 && n >= c.mucTieu);
    if (!c.loi || c.loiChang !== chang || c.loiLuc !== moc || c.loiDu !== du) {
      c.loiChang = chang;
      c.loiLuc = moc;
      c.loiDu = du;
      if (!(c.xong || (c.mucTieu > 0 && n >= c.mucTieu))) c.loi = bocLoi(CR_LOI[chang]);
      else c.loi = 'Cạn ráo rồi! Viết thêm cũng được, chữ nào cũng được tính.';
      const l = $('#crLoi');
      if (l) l.textContent = c.loi + (c.chuHomNay > 0 ? '  ·  Hôm nay ' + soChu(c.chuHomNay + c.td.soTuGo()) + ' chữ' : '');
    }
    const nl = $('#crNutLui');
    if (nl) { const k = crKhoa(); if (nl.dataset.k !== String(k)) { nl.dataset.k = String(k); nl.innerHTML = k ? IC.khoa : IC.lui; nl.setAttribute('aria-label', k ? 'Chưa đủ chữ' : 'Quay lại'); } }
    if (dangGo && c.mucTieu > 0 && !c.xong && n >= c.mucTieu) { c.xong = true; c.choMung = true; luuCanRao(true); }
    if (dangGo && c.choMung) { clearTimeout(c.henMung); c.henMung = setTimeout(() => { if (crMo === c && $('#oCanRao')) { c.choMung = false; luuCanRao(true); mungCanRao(); } }, 1400); }
  }

  let henMoc = 0;
  function hienMoc(chu, nhan) {
    const x = $('#crMoc');
    if (!x) return;
    x.innerHTML = '<b>' + e(nhan) + '</b><span>' + e(chu) + '</span>';
    x.classList.remove('an');
    x.classList.remove('vao');
    void x.offsetWidth;
    x.classList.add('vao');
    if (navigator.vibrate) try { navigator.vibrate(18); } catch (y) {   }
    clearTimeout(henMoc);
    henMoc = setTimeout(() => x.classList.add('an'), 3800);
  }
  let daNhacDan = 0;
  function nhacDan() {
    if (Date.now() - daNhacDan < 8000) return;
    daNhacDan = Date.now();
    bao('Chữ dán vào không tính — chỉ chữ tự gõ mới được đếm');
  }

  function luuCanRao(ep) {
    const c = crMo, o = $('#oCanRao');
    clearTimeout(crHenLuu);
    crHenLuu = 0;
    if (!c || !o || (!c.doi && !ep)) return;
    c.doi = false;
    const r = A.canRaoLuu(c.id, o.value, crGoTay(), c.danTruoc + c.danPhien, c.msTruoc + c.msPhien, c.mucTieu, !!c.xong, ngayISO(new Date()));
    if (r) bao(r);
    const tt = $('#crTt');
    if (tt && !r) tt.textContent = 'Đã lưu lúc ' + gioPhut(Date.now()) + ' · bôi chọn đoạn nào cũng biến được thành câu ánh sáng';
  }

  function mungCanRao() {
    const c = crMo, n = crGoTay();
    const o = $('#oCanRao'); if (o) o.blur();
    const nhip = c.msPhien > 30000 ? Math.round(c.td.soTuGo() / (c.msPhien / 60000)) : 0;
    const dong2 = [soChu(n) + ' chữ tự gõ', c.msTruoc + c.msPhien > 60000 ? phutChu(c.msTruoc + c.msPhien) : '', nhip ? nhip + ' chữ/phút' : ''].filter(Boolean).join(' · ');
    const dong3 = 'Lần cạn ráo thứ ' + soChu(c.soLanXong + 1) + (c.soNgay ? ' · đã viết ' + soChu(c.soNgay) + ' ngày' : '');
    const kl = c.kyLuc > 0 && n > c.kyLuc ? '<div class="mung-kl">Kỷ lục mới! Hơn bài dài nhất trước đó ' + soChu(n - c.kyLuc) + ' chữ.</div>' : '';
    const tong = c.tongChu - c.goTruoc + n;
    che.innerHTML = '<div class="hop mung-cr"><div class="mung-mat"><img src="marcus.png" alt=""></div><h2>Cạn ráo!</h2>'
      + '<p class="mung-loi">' + e(bocLoi(['Hôm nay đã đổ hết ra rồi. Đứng dậy vươn vai, uống ly nước, nhẹ lòng nha.',
        'Đủ chữ rồi đó. Những gì nặng nhất giờ nằm trên trang giấy, không còn nằm trong ngực nữa.',
        'Xong một mạch! Đọc lại hay không tuỳ mình, viết ra là đã chữa lành một chút rồi.',
        'Cạn ráo thiệt rồi. Lòng nhẹ được bao nhiêu thì cứ tận hưởng bấy nhiêu.'])) + '</p>'
      + '<div class="mung-so">' + e(dong2) + '</div><div class="mung-phu">' + e(dong3) + '</div>' + kl
      + '<div class="mung-phu">Tổng cộng đã cạn ráo ' + soChu(tong) + ' chữ tự gõ.</div>'
      + '<div class="hang" style="margin:12px 0 4px"><button class="nut" data-mung="viet">Viết thêm</button><button class="nut dam" data-mung="cat">Cất bài</button></div></div>';
    che.classList.remove('an');
    if (navigator.vibrate) try { navigator.vibrate([20, 60, 30]); } catch (y) {   }
    che.onclick = ev => {
      const b = ev.target.closest('[data-mung]');
      if (!b && ev.target !== che) return;
      dongHop();
      if (b && b.dataset.mung === 'cat') lui();
      else setTimeout(() => { const x = $('#oCanRao'); if (x) x.focus(); }, 80);
    };
  }

  function nhacKhoaCanRao() {
    const c = crMo, con = c.mucTieu - crGoTay();
    const o = $('#oCanRao'); if (o) o.blur();
    luuCanRao(true);
    che.innerHTML = '<div class="hop"><h2>Còn ' + soChu(con) + ' chữ nữa là cạn ráo</h2><p>' + e(bocLoi(CR_LOI[con * 100 / c.mucTieu > 75 ? 'dau' : con * 100 / c.mucTieu > 25 ? 'giua' : 'cuoi']))
      + ' Chưa đủ số chữ thì chưa ra nha.</p>'
      + '<button class="nut dam" data-khoa="viet" style="width:100%;margin:8px 0">' + IC.but + 'Viết tiếp</button>'
      + '<button class="nut nut-giu" data-khoa="giu" style="width:100%;margin:8px 0"><i class="giu-vach"></i><span>Có việc gấp? Giữ 3 giây để cất bài, lát viết tiếp</span></button></div>';
    che.classList.remove('an');
    const giu = $('.nut-giu', che);
    let hen = 0;
    const tha = () => { clearTimeout(hen); giu.classList.remove('dang'); };
    const bam = ev => {
      ev.preventDefault();
      giu.classList.add('dang');
      clearTimeout(hen);
      hen = setTimeout(() => { giu.classList.remove('dang'); dongHop(); roiCanRao(); }, 3000);
    };
    giu.addEventListener('touchstart', bam, { passive: false });
    giu.addEventListener('mousedown', bam);
    ['touchend', 'touchcancel', 'mouseup', 'mouseleave'].forEach(k => giu.addEventListener(k, tha));
    che.onclick = ev => {
      const b = ev.target.closest('[data-khoa]');
      if (b && b.dataset.khoa === 'giu') return;
      if (!b && ev.target !== che) return;
      dongHop();
      setTimeout(() => { const x = $('#oCanRao'); if (x) x.focus(); }, 80);
    };
  }

  function roiCanRao() {
    luuCanRao(true);
    crMo = null;
    stack.pop();
    ve(true, hienTai().cuon || 0);
  }

  function inPdfKhoang(tu, den, tieuPhu, tenTep) {
    let ds = [];
    try { ds = JSON.parse(A.canRaoKhoang(tu, den) || '[]'); } catch (x) { ds = []; }
    if (!ds.length) { bao('Khoảng này chưa có bài nào'); return; }
    inPdfBai(ds, tenTep, tieuPhu);
  }
  function inPdfBai(ds, tenTep, tieuPhu) {
    if (crMo) luuCanRao(true);
    const tong = ds.reduce((a, x) => a + (x.goTay || 0), 0);
    const soNgay = new Set(ds.map(x => ngayISO(new Date(x.tao)))).size;
    const doan = s => e(s).split('\n').map(x => x.trim() ? '<p>' + x + '</p>' : '<p class="trong">&nbsp;</p>').join('');
    let h = '<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>' + e(tenTep) + '</title><style>'
      + "@font-face{font-family:'Lora';font-weight:400 700;src:url(/fonts/Lora-400_700-vietnamese.woff2) format('woff2');unicode-range:U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB}"
      + "@font-face{font-family:'Lora';font-weight:400 700;src:url(/fonts/Lora-400_700-latin-ext.woff2) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}"
      + "@font-face{font-family:'Lora';font-weight:400 700;src:url(/fonts/Lora-400_700-latin.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2212,U+FEFF,U+FFFD}"
      + '@page{size:A5;margin:16mm 14mm 18mm}'
      + "body{font-family:'Lora','Noto Serif',serif;color:#2E1F26;font-size:11.5pt;line-height:1.65;margin:0}"
      + '.bia{height:150mm;display:flex;flex-direction:column;justify-content:center;text-align:center;page-break-after:always}'
      + '.bia h1{font-size:26pt;margin:0 0 6mm;color:#8A2D55;letter-spacing:.5px}.bia .phu{font-size:14pt;margin-bottom:10mm}'
      + '.bia .so{font-size:11pt;color:#6E5560}.bia .vach{width:30mm;height:1px;background:#C98AA6;margin:8mm auto}'
      + 'h2{font-size:13pt;color:#8A2D55;margin:9mm 0 1mm;border-bottom:.6pt solid #E3BFD0;padding-bottom:1mm;page-break-after:avoid}'
      + '.meta{font-size:9pt;color:#7D6670;margin:3mm 0 2mm;page-break-after:avoid}p{margin:0 0 1.2mm;text-align:justify;orphans:2;widows:2}p.trong{margin:0}'
      + '.bai{margin-bottom:5mm}.het{text-align:center;color:#B08A9C;margin-top:10mm;font-size:10pt}'
      + '</style></head><body>';
    h += '<div class="bia"><h1>Cạn ráo chữa lành</h1><div class="phu">' + e(tieuPhu) + '</div><div class="vach"></div><div class="so">'
      + ds.length + ' bài · ' + soChu(tong) + ' chữ tự gõ · ' + soNgay + ' ngày có viết</div></div>';
    let ngay = '';
    ds.forEach(x => {
      const kn = ngayISO(new Date(x.tao));
      if (kn !== ngay) { ngay = kn; h += '<h2>' + e(ngayDai(x.tao)) + '</h2>'; }
      h += '<div class="bai"><div class="meta">' + gioPhut(x.tao) + ' · ' + soChu(x.goTay) + ' chữ tự gõ' + (x.phut > 60000 ? ' · ' + phutChu(x.phut) : '')
        + (x.xong ? ' · Cạn ráo' : '') + '</div>' + doan(x.chu || '') + '</div>';
    });
    h += '<div class="het">❦</div></body></html>';
    const r = A.canRaoIn(h, tenTep);
    if (r) bao(r);
    else bao('Đang mở hộp thoại in — chọn "Lưu dưới dạng PDF"');
  }
  function menuPdf() {
    const nay = new Date(), y = nay.getFullYear(), mth = nay.getMonth();
    const d = J(A.canRaoDs()), ds = d.ds || [];
    const nams = Array.from(new Set(ds.map(x => new Date(x.tao).getFullYear()))).sort((a, b) => b - a);
    const nuts = [{ chu: 'Tháng này (' + (mth + 1) + '/' + y + ')', ic: IC.pdf, lam: () => pdfThang(y, mth) }];
    const tt = new Date(y, mth - 1, 1);
    nuts.push({ chu: 'Tháng trước (' + (tt.getMonth() + 1) + '/' + tt.getFullYear() + ')', ic: IC.pdf, lam: () => pdfThang(tt.getFullYear(), tt.getMonth()) });
    nams.forEach(n => nuts.push({ chu: 'Cả năm ' + n, ic: IC.pdf, lam: () => inPdfKhoang(new Date(n, 0, 1).getTime(), new Date(n + 1, 0, 1).getTime(), 'Năm ' + n, 'Cạn ráo chữa lành – năm ' + n) }));
    nuts.push({ chu: 'Chọn khoảng ngày…', ic: IC.but, lam: () => setTimeout(hoiKhoangNgay, 0) });
    hop('Xuất PDF', 'Gom các bài theo khoảng thời gian, mỗi ngày một mục. Hộp thoại in của máy hiện ra — chọn "Lưu dưới dạng PDF".', nuts);
  }
  function pdfThang(y, mth) {
    inPdfKhoang(new Date(y, mth, 1).getTime(), new Date(y, mth + 1, 1).getTime(), 'Tháng ' + (mth + 1) + '/' + y, 'Cạn ráo chữa lành – tháng ' + (mth + 1) + '-' + y);
  }
  function hoiKhoangNgay() {
    const nay = new Date(), dau1 = new Date(nay.getFullYear(), nay.getMonth(), 1);
    che.innerHTML = '<div class="hop"><h2>Chọn khoảng ngày</h2>'
      + '<label class="cr-nhan">Từ ngày</label><input id="crTu" class="o-so" type="date" value="' + ngayISO(dau1) + '">'
      + '<label class="cr-nhan">Đến hết ngày</label><input id="crDen" class="o-so" type="date" value="' + ngayISO(nay) + '">'
      + '<div class="hang" style="margin:8px 0"><button class="nut" data-thoi="1">Thôi</button><button class="nut dam" data-luu="1">' + IC.pdf + 'Xuất PDF</button></div></div>';
    che.classList.remove('an');
    che.onclick = ev => {
      const b = ev.target.closest('button');
      if (!b) return;
      if (!b.dataset.luu) { dongHop(); return; }
      const a = ($('#crTu').value || '').split('-').map(Number), z = ($('#crDen').value || '').split('-').map(Number);
      if (a.length !== 3 || z.length !== 3 || !a[0] || !z[0]) { bao('Chọn đủ hai ngày nha'); return; }
      let tu = new Date(a[0], a[1] - 1, a[2]), den = new Date(z[0], z[1] - 1, z[2] + 1);
      if (den <= tu) { const t = tu; tu = new Date(z[0], z[1] - 1, z[2]); den = new Date(t.getFullYear(), t.getMonth(), t.getDate() + 1); }
      dongHop();
      const f = x => x.getDate() + '/' + (x.getMonth() + 1) + '/' + x.getFullYear();
      const cuoi = new Date(den.getTime() - 86400000);
      inPdfKhoang(tu.getTime(), den.getTime(), 'Từ ' + f(tu) + ' đến ' + f(cuoi), 'Cạn ráo chữa lành – ' + ngayISO(tu) + ' đến ' + ngayISO(cuoi));
    };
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
    if (CO_NOTE && m.ds.length) {
      const cc = J(A.dsNote()).chuaChuyen || 0;
      h += cc ? '<div class="the-chuyen">Ghi chú giờ viết ở <b>Note thần kỳ</b>. Chuyển ' + cc + ' ghi chú này vào note “Ghi chú khi nghe” '
        + '(kèm ngày, đang nghe gì) — sổ cũ vẫn giữ nguyên.<div class="hang"><button class="nut dam" data-hd="chuyenGhiCu">Chuyển vào Note thần kỳ</button></div></div>'
        : '<p class="ghi cam">Đã chuyển hết vào Note thần kỳ (note “Ghi chú khi nghe”) · sổ cũ vẫn giữ nguyên ở đây.</p>';
    }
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

  function traoTT() { return A.traoGhi ? J(A.traoGhi()) : {}; }
  function tickTrao(loai, t2, chu) {
    const t = traoTT();
    if (!t.bat) return '';
    return oTick('traoNho', !!(t.nho || {})[loai], (chu || 'Hiện bản ghi này trong ') + t.ten, t2 || '', { l: loai });
  }

  function menuTrao(nguon, id) {
    const t = traoTT();
    if (!t.bat) return [];
    const dang = A.traoMuc(nguon, id) === '1';
    return [{ chu: (dang ? 'Thôi hiện trong ' : 'Hiện trong ') + t.ten, ic: IC.tep, lam: () => {
      if (!dang) { bao(A.datTraoMuc(nguon, id, true)); return; }
      hop('Thôi hiện trong ' + t.ten + '?', 'Lần tới mở ' + t.ten + ', bản bên đó tự xoá. Bản ở đây vẫn còn nguyên.',
        [{ chu: 'Thôi hiện', dam: true, lam: () => bao(A.datTraoMuc(nguon, id, false)) }]);
    } }];
  }

  function xoaTrao(nguon, id) {
    const t = traoTT();
    if (!t.ten) return '';
    if (A.traoMuc(nguon, id) === '1') return ' Bản bên ' + t.ten + ' cũng xoá theo.';
    if (nguon === 'loinhac' && A.nhanTuBenKia(id) === '1') return ' Câu này nhận từ ' + t.ten + ' — xoá ở đây thì bên đó thôi gửi qua, bản bên đó vẫn còn.';
    return '';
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
    if (gl.tt === 2 && gl.cho) h += '<div class="the-canh">Có một chuông riêng (' + gio(gl.dai) + ') chưa lưu.<div class="hang"><button class="nut" data-hd="chuongRieng">' + IC.mic + 'Mở để lưu</button></div></div>';
    else if (gl.tt === 2) h += '<div class="the-canh">Có một bản ghi âm (' + gio(gl.dai) + ') chưa lưu.<div class="hang"><button class="nut" data-hd="ghiAm" data-l="' + loaiGhiCuoi + '">' + IC.mic + 'Mở để lưu</button></div></div>';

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
    h += oTick('asDao', a.xao, 'Xáo trộn ngẫu nhiên', a.xao ? (a.congBang ? 'Ngẫu nhiên mà công bằng: câu nào cũng tới lượt, đủ một vòng mới lặp lại; câu ít được đọc thì được ưu tiên, các chủ đề rải đều'
      : 'Câu nào ra câu nấy — trong một buổi nghe không lặp câu')
      : coRieng ? 'Đang TẮT: đọc theo thứ tự, các chủ đề xen kẽ, nhớ chỗ đang đọc' : 'Đang TẮT: đọc theo thứ tự, nhớ chỗ đang đọc', { k: 'xao' });
    const tenTieng = tenTiengBao(a);
    h += oTick('asDao', a.chuong, 'Chuông định tâm trước câu', a.chuong
      ? (!a.tieng || a.tieng === 'chuong' ? 'Chuông reo, 2 giây sau mới vào câu — kịp định tâm' : a.tieng === 'rieng' ? 'Chuông riêng của bạn reo, chuông dứt mới vào câu — kịp định tâm'
        : 'Tiếng ' + tenTieng + ' báo trước, 2 giây sau mới vào câu — kịp định tâm')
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

        + '<span class="mui">' + (mo ? '▾' : '▸') + '</span><span class="ten-cd">' + e(l < 2 ? TEN_AS[l] : cd.ten)
        + (a.xao && cd.nghe != null && cd.so ? '<small class="vong-cd">vòng này đã đọc ' + cd.nghe + '/' + Math.max(cd.nghe, cd.so - (cd.tat || 0)) + '</small>' : '') + '</span>'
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
          + '<div class="nguon-ghi">' + (x.ghi ? IC.mic : '') + e(x.giong + (x.ms ? ' · ' + gio(x.ms) : '') + (x.tat ? ' · đang tắt' : '')
            + (x.luot != null ? ' · ' + (x.luot ? 'đã đọc ' + x.luot + ' lần' : 'chưa đọc lần nào') : '')) + '</div></div>';
      });
      if (arr.length > 20 && !hetDs) h += '<div class="hang"><button class="nut nho" data-hd="hetCau" data-l="' + l + '">Xem hết ' + arr.length + ' câu</button></div>';
      h += '</div>';
    });

    const db = a.dongBo || {};
    if (a.gocXoa) h += '<div class="hang"><button class="nut nho" data-hd="layLaiGoc">Lấy lại ' + a.gocXoa + ' câu có sẵn đã xoá</button></div>';

    const soGoi = A.soCauGoi ? A.soCauGoi() : 0;
    h += '<div class="hang"><button class="nut nho" data-hd="napGoi">' + IC.sang + 'Nạp gói câu (.zip)…</button></div>'
      + '<p class="ghi">Có gói câu mới (tệp .zip) thì bấm nút trên rồi chọn tệp, hoặc mở tệp gói bằng Gadio — câu vào liền, khỏi cài lại app. '
      + 'Câu trùng mã thì bản trong gói mới thay bản cũ, tệp tiếng cũ bị xoá. Gói có ghi chủ đề thì câu tự vào đúng chủ đề đó (chưa có thì app tạo), khỏi chuyển tay từng câu.' + (soGoi ? ' Đang có ' + soGoi + ' câu từ gói đã nạp.' : '') + '</p>';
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
    if (a.tieng === 'rieng') return 'Chuông riêng';
    const x = (a.dsTieng || []).find(t => t[0] === a.tieng);
    return x ? x[1] : 'Chuông tỉnh thức';
  }

  function chipTieng(a) {
    let h = '<div class="muc-con">TIẾNG BÁO TRƯỚC CÂU · đang chọn: <b data-ten-tieng="1">' + e(tenTiengBao(a)) + '</b></div><div class="chips tieng">';
    ((a.coRieng ? [['rieng', 'Chuông riêng']] : []).concat(a.dsTieng || [])).forEach(([ma, ten]) => {
      h += '<button class="nut' + (ma === (a.tieng || 'chuong') ? ' chon' : '') + (ma === 'rieng' ? ' nut-rieng' : '') + '" data-hd="asTieng" data-t="' + e(ma) + '">' + e(ten) + '</button>';
    });
    h += '</div><p class="ghi">Chạm một tiếng để chọn và nghe thử ngay. Tiếng ' + (A.moChuongRieng ? 'có sẵn ' : '') + 'nào cũng đã cân cho to bằng nhau và ngắn gọn (dưới 4 giây).</p>';
    if (A.moChuongRieng) {
      h += '<div class="the-rieng"><div class="t1">' + IC.mic + 'Chuông riêng của bạn</div><div class="t2">'
        + (a.coRieng ? 'Đã có chuông riêng, dài ' + String(Math.round((a.riengMs || 0) / 100) / 10).replace('.', ',') + ' giây. Sửa để cắt lại hay thay tiếng khác.'
          : 'Ghi âm hay chọn tệp một tiếng làm bạn định tâm — tiếng cười của người thương, tiếng mưa, một câu tự nhủ…')
        + '</div><div class="hang"><button class="nut" data-hd="chuongRieng">' + (a.coRieng ? IC.but + 'Sửa chuông' : IC.mic + 'Tạo chuông riêng') + '</button>'
        + (a.coRieng ? '<button class="nut" data-hd="xoaChuongRieng">' + IC.xoa + 'Xoá</button>' : '') + '</div></div>';
    }
    return h;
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

    const nhanVe = !!(A.nhanTuBenKia && A.nhanTuBenKia(id) === '1') || / · từ /.test(x.giong || '');
    const nuts = [
      { chu: 'Nghe câu này', ic: IC.phat, lam: () => { const r = A.ngheCau(id); if (r) bao(r); } },
      { chu: x.tat ? 'Bật lại câu này' : 'Tắt câu này (Gadio không đọc nữa)', lam: () => { bao(A.datTatCau(id, x.tat ? 0 : 1)); veAnhSang(); } },
      chuyen,
      ...(!x.goc && !nhanVe && x.giong !== 'Gói dữ liệu' ? menuTrao('loinhac', id) : []),
      { chu: 'Xoá câu', ic: IC.xoa, lam: () => {
        hop('Xoá câu này?', (x.chu.length > 160 ? x.chu.slice(0, 160) + '…' : x.chu) + (x.ghi && !nhanVe ? ' — bản ghi âm xoá là mất hẳn.' : '') + benKia + xoaTrao('loinhac', id),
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
    if (m.note) {
      if (!m.daCho) {
        m.daCho = true;
        const r = A.ghiChoNote ? A.ghiChoNote(m.sua || '') : 'Bản này chưa ghi âm trong note được';
        if (r) { bao(r); setTimeout(() => { if (hienTai() === m) lui(); }, 50); return; }
      }
      let c = dau(m.sua ? 'Cắt bản ghi' : 'Ghi âm vào note', nutLui, '') + '<div class="trang">';
      c += '<p class="ghi">' + (m.sua ? 'Lưu xong, bản trong note thay bằng bản đã cắt; bấm “Thôi, giữ bản cũ” thì bản cũ còn nguyên.'
        : 'Bấm nút đỏ rồi nói, nói xong bấm Dừng (dài tối đa 5 phút). Lúc ghi, radio tạm dừng để micro khỏi thu tiếng loa. Ghi xong cắt đầu cắt đuôi được, rồi bản ghi nằm ngay chỗ con trỏ trong note.') + '</p>';
      man.innerHTML = c + '<div id="khungGhi"></div></div>';
      capGhiLoi(J(A.ghiLoi()));
      return;
    }
    if (A.ghiCho) A.ghiCho(!!m.chuong);
    if (m.chuong) {
      let c = dau('Chuông riêng', nutLui, '') + '<div class="trang">';
      c += '<p class="ghi">Ghi âm hay chọn tệp một tiếng ngắn làm bạn định tâm — tiếng cười của người thương, tiếng mưa, một câu tự nhủ… Chuông riêng reo trước mỗi câu ánh sáng, chuông dứt thì câu vào. Dài tối đa 15 giây.</p>';
      man.innerHTML = c + '<div id="khungGhi"></div></div>';
      capGhiLoi(J(A.ghiLoi()));
      return;
    }
    const cds = dsCD();
    if (!cds.some(x => x.id === m.loai)) m.loai = 0;
    loaiGhiCuoi = m.loai;
    let h = dau('Ghi âm lời nhắc', nutLui, '');
    h += '<div class="trang">';
    h += muc('LƯU VÀO CHỦ ĐỀ');
    h += '<div class="chips">' + cds.map(x => '<button class="nut' + (m.loai === x.id ? ' chon' : '') + '" data-hd="ghiLoai" data-l="' + x.id + '">' + e(x.ten) + '</button>').join('') + '</div>';
    h += '<p class="ghi">Bấm nút đỏ rồi nói lời nhắc của bạn, nói xong bấm Dừng (dài tối đa 5 phút). Lúc ghi, radio tạm dừng để micro khỏi thu tiếng loa — rời màn này là radio phát lại.</p>';
    h += '<div id="khungGhi"></div>';
    h += '<p class="ghi">Khoảng lặng ở đầu và cuối bản ghi được cắt bớt' + (A.ghiSong ? ', rồi bạn kéo hai mép để cắt thêm cho gọn' : '') + '. Lúc phát, bản ghi được chỉnh to ngang các câu khác và cũng có tiếng báo trước như mọi câu ánh sáng.</p>';
    man.innerHTML = h + '</div>';
    capGhiLoi(J(A.ghiLoi()));
  }

  function capGhiLoi(g) {
    const m = hienTai(), x = $('#khungGhi');
    if (!x) return;
    const k = g.tt + '|' + (g.nghe ? 1 : 0) + '|' + (g.tuChoi && !g.quyen ? 1 : 0) + '|' + (g.bao || '') + '|' + (g.dai || 0) + '|' + m.loai + '|' + (g.cho ? 1 : 0) + '|' + (g.docTep ? 1 : 0) + '|' + (g.chon || 0);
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
      if ((m.chuong || m.note) && /^Đã lưu/.test(g.bao || '')) { setTimeout(() => { if (hienTai() === m) lui(); }, 400); return; }
    }
    if (g.tt === 3) m.dangLuu = true;
    let h = '';
    if (g.tt === 3 && g.docTep) {
      h = '<div class="khung-ghi"><div class="ghi-phu">đang đọc tệp…</div><div class="muc-am dang-luu"><i></i></div></div>';
    } else if (g.tt === 3) {
      h = '<div class="khung-ghi"><div class="gio-ghi">' + gio(g.chon || g.dai) + '</div><div class="ghi-phu">đang lưu ' + (m.chuong ? 'chuông riêng' : m.note ? 'vào note' : 'vào ' + e(tenCD(m.loai))) + '…</div>'
        + '<div class="muc-am dang-luu"><i></i></div></div>';
    } else if (g.tt === 1) {
      h = '<div class="khung-ghi dang"><div class="gio-ghi" id="gioGhi">' + gio(g.ms) + '</div><div class="ghi-phu">đang ghi · tối đa ' + gio(g.toiDa) + '</div>'
        + '<div class="muc-am"><i id="mucAm" style="width:' + Math.round((g.muc || 0) * 100) + '%"></i></div>'
        + '<button class="nut-ghi dang" data-hd="ghiDung" aria-label="Dừng ghi">' + IC.dung + '</button><div class="nhan-ghi">Bấm để dừng</div></div>';
    } else if (g.tt === 2 && A.ghiSong) {
      const dai = g.chon || g.dai, qua = m.chuong && dai > 15000;
      h = '<div class="khung-ghi sua"><div class="gio-ghi" id="gioChon">' + gio(dai) + '</div><div class="ghi-phu">' + (m.chuong ? 'chuông riêng' : m.sua ? 'bản ghi trong note' : 'bản vừa ghi') + ' · chưa lưu</div>'
        + khungCat()
        + '<div class="hang">' + (g.nghe ? '<button class="nut" data-hd="ghiThoiNghe">' + IC.dung + 'Thôi nghe</button>' : '<button class="nut" data-hd="ghiNghe">' + IC.phat + 'Nghe đoạn đã chọn</button>') + '</div>'
        + (m.sua ? '</div>' : '<div class="hang"><button class="nut" data-hd="ghiLai">' + IC.mic + 'Ghi lại</button><button class="nut" data-hd="ghiChonTep">' + IC.tep + 'Chọn tệp khác</button></div></div>')
        + (qua ? '<p class="ghi cam">Chuông dài tối đa 15 giây — đang chọn ' + gio(dai) + ', kéo mép cho ngắn lại.</p>' : '');
      if (m.note) {
        h += '<div class="hang"><button class="nut dam to-rong" data-hd="ghiLuu">' + (m.sua ? 'Lưu bản đã cắt' : 'Chèn vào note') + '</button></div>'
          + '<div class="hang"><button class="nut nho" data-hd="ghiBo">' + IC.xoa + (m.sua ? 'Thôi, giữ bản cũ' : 'Bỏ bản này') + '</button></div>';
      } else if (m.chuong) {
        h += '<div class="hang"><button class="nut dam to-rong" data-hd="ghiLuu"' + (qua ? ' disabled' : '') + '>Lưu làm chuông riêng</button></div>'
          + '<div class="hang"><button class="nut nho" data-hd="ghiBo">' + IC.xoa + 'Bỏ bản này</button></div>';
      } else {
        h += muc('CHỮ HIỆN LÊN LÚC PHÁT (KHÔNG BẮT BUỘC)')
          + '<div class="o-chu-ghi"><textarea id="oChuGhi" class="o-ghi" rows="3" placeholder="Gõ lời nhắc này nói gì. Để trống thì hiện: Lời nhắc ghi âm · ngày giờ">' + e(m.chuGhi || '') + '</textarea></div>'
          + tickTrao('cau', 'Bên đó câu nằm trong chủ đề “Từ ' + (traoTT().minh || '') + '”.')
          + '<div class="hang"><button class="nut dam to-rong" data-hd="ghiLuu">Lưu vào ' + e(tenCD(m.loai)) + '</button></div>'
          + '<div class="hang"><button class="nut nho" data-hd="ghiBo">' + IC.xoa + 'Bỏ bản ghi này</button></div>';
      }
    } else if (g.tt === 2) {
      h = '<div class="khung-ghi"><div class="gio-ghi">' + gio(g.dai) + '</div><div class="ghi-phu">bản vừa ghi (đã cắt khoảng lặng) · chưa lưu</div>'
        + '<div class="hang">' + (g.nghe ? '<button class="nut" data-hd="ghiThoiNghe">' + IC.dung + 'Thôi nghe</button>' : '<button class="nut" data-hd="ghiNghe">' + IC.phat + 'Nghe lại</button>')
        + '<button class="nut" data-hd="ghiLai">' + IC.mic + 'Ghi lại</button></div></div>'
        + muc('CHỮ HIỆN LÊN LÚC PHÁT (KHÔNG BẮT BUỘC)')
        + '<div class="o-chu-ghi"><textarea id="oChuGhi" class="o-ghi" rows="3" placeholder="Gõ lời nhắc này nói gì. Để trống thì hiện: Lời nhắc ghi âm · ngày giờ">' + e(m.chuGhi || '') + '</textarea></div>'
        + '<div class="hang"><button class="nut dam to-rong" data-hd="ghiLuu">Lưu vào ' + e(tenCD(m.loai)) + '</button></div>'
        + '<div class="hang"><button class="nut nho" data-hd="ghiBo">' + IC.xoa + 'Bỏ bản ghi này</button></div>';
    } else {
      h = '<div class="khung-ghi"><button class="nut-ghi" data-hd="ghiBat" aria-label="Bắt đầu ghi âm">' + IC.mic + '</button><div class="nhan-ghi">Bấm để ghi âm</div>'
        + (A.ghiChonTep ? '<div class="hang"><button class="nut" data-hd="ghiChonTep">' + IC.tep + 'Hoặc chọn tệp có sẵn</button></div>' : '') + '</div>';
      if (g.tuChoi && !g.quyen) {
        h += '<div class="the-canh">App chưa được dùng micro. Mở cài đặt của app › Quyền › Micro › Cho phép, rồi quay lại bấm ghi.'
          + '<div class="hang"><button class="nut" data-hd="moQuyen">Mở cài đặt quyền</button></div></div>';
      }
    }
    if (g.bao && g.tt !== 1 && g.tt !== 3 && !/^Đã lưu/.test(g.bao)) h = '<p class="ghi cam">' + e(g.bao) + '</p>' + h;
    x.innerHTML = h;
    const o = $('#oChuGhi');
    if (o) o.addEventListener('input', () => { m.chuGhi = o.value; });
    if ($('#catGhi')) ganCat(g);
  }

  function khungCat() {
    return '<div class="cat-ghi" id="catGhi"><div class="cat-song" id="catSong"></div><div class="cat-mo" id="moDau"></div><div class="cat-mo" id="moCuoi"></div>'
      + '<div class="cat-mep" id="mepDau"><i></i><b></b></div><div class="cat-mep" id="mepCuoi"><i></i><b></b></div><div class="cat-vach" id="vachNghe"></div></div>'
      + '<div class="cat-so"><span id="soDau"></span><span id="soCuoi"></span></div>'
      + '<div class="cat-nhich"><span>Đầu</span><button class="nut" data-hd="catNhich" data-m="d" data-d="-100" aria-label="Đầu sớm hơn 0,1 giây">−0,1s</button><button class="nut" data-hd="catNhich" data-m="d" data-d="100" aria-label="Đầu trễ hơn 0,1 giây">+0,1s</button>'
      + '<span>Cuối</span><button class="nut" data-hd="catNhich" data-m="c" data-d="-100" aria-label="Cuối sớm hơn 0,1 giây">−0,1s</button><button class="nut" data-hd="catNhich" data-m="c" data-d="100" aria-label="Cuối trễ hơn 0,1 giây">+0,1s</button></div>'
      + '<p class="ghi">Kéo hai mép trái phải để bỏ tiếng thừa ở đầu và cuối, rồi bấm Nghe thử.</p>';
  }
  const giayCat = ms => { const s = Math.max(0, ms) / 1000; return s < 60 ? s.toFixed(1).replace('.', ',') + 's' : gio(ms); };
  let catHen = 0;

  function keoMep(k, c, gan, ve, xong) {
    let keo = null;
    k.onpointerdown = ev => {
      const r = k.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width * c.ms;
      keo = { id: ev.pointerId, x0: ev.clientX, y0: ev.clientY, mep: Math.abs(x - c.dau) <= Math.abs(x - c.cuoi) ? 'dau' : 'cuoi', dang: false, d0: c.dau, c0: c.cuoi };
    };
    k.onpointermove = ev => {
      if (!keo || ev.pointerId !== keo.id) return;
      const dx = ev.clientX - keo.x0, dy = ev.clientY - keo.y0;
      if (!keo.dang) {
        if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { keo = null; return; }
        if (Math.abs(dx) < 6) return;
        keo.dang = true;
        try { k.setPointerCapture(ev.pointerId); } catch (_) {}
        k.classList.add('dang-keo');
      }
      const r = k.getBoundingClientRect(), x = Math.max(0, Math.min(c.ms, (ev.clientX - r.left) / r.width * c.ms));
      if (keo.mep === 'dau') c.dau = Math.round(Math.min(x, c.cuoi - gan));
      else c.cuoi = Math.round(Math.max(x, c.dau + gan));
      ve();
    };
    const tha = huy => ev => {
      if (!keo || ev.pointerId !== keo.id) return;
      const k2 = keo;
      keo = null;
      k.classList.remove('dang-keo');
      if (!k2.dang) return;
      if (huy) { c.dau = k2.d0; c.cuoi = k2.c0; ve(); return; }
      xong();
    };
    k.onpointerup = tha(false);
    k.onpointercancel = tha(true);
  }

  let catGhiHen = 0;
  function veCatGhi() {
    const m = hienTai();
    if (!m.c) m.c = { dau: 0, cuoi: m.ms || 0, ms: m.ms || 0 };
    const c = m.c;
    let h = dau('Cắt bản ghi', nutLui, '') + '<div class="trang">';
    h += '<p class="ghi">' + e(m.tieu || 'Bản ghi radio') + ' · ' + gio(c.ms) + '</p>';
    h += '<div class="cat-ghi cat-radio" id="catGhi"><div class="cat-ray"></div><div class="cat-mo" id="moDau"></div><div class="cat-mo" id="moCuoi"></div>'
      + '<div class="cat-mep" id="mepDau"><i></i><b></b></div><div class="cat-mep" id="mepCuoi"><i></i><b></b></div><div class="cat-vach" id="vachNghe"></div></div>'
      + '<div class="cat-so"><span id="soDau"></span><b id="soGiu"></b><span id="soCuoi"></span></div>';
    const nhich = (ten, mm) => '<div class="cat-nhich"><span>' + ten + '</span>' + [-5000, -1000, 1000, 5000].map(d =>
      '<button class="nut" data-hd="catGhiNhich" data-m="' + mm + '" data-d="' + d + '">' + (d > 0 ? '+' : '−') + Math.abs(d / 1000) + 's</button>').join('') + '</div>';
    h += nhich('Đầu', 'd') + nhich('Cuối', 'c');
    h += '<p class="ghi">Kéo hai mép trái phải, hoặc vừa nghe vừa bấm "Đặt mép tại đây". Phần nằm ngoài hai mép sẽ bỏ.</p>';
    h += '<div class="hang"><button class="nut" data-hd="catGhiNghe" data-k="dau">' + IC.phat + 'Nghe từ đầu</button><button class="nut" data-hd="catGhiNghe" data-k="cuoi">' + IC.phat + 'Nghe 5 giây cuối</button></div>';
    h += '<div class="hang"><button class="nut" data-hd="catGhiDat" data-k="dau" id="datDau" disabled>Đặt mép đầu tại đây</button><button class="nut" data-hd="catGhiDat" data-k="cuoi" id="datCuoi" disabled>Đặt mép cuối tại đây</button></div>';
    h += '<div class="hang"><button class="nut dam to-rong" data-hd="catGhiLuu" id="catLuu">' + IC.but + 'Lưu bản đã cắt</button></div>';
    man.innerHTML = h + '</div>';
    const k = $('#catGhi');
    const ve2 = () => {
      const a = c.ms ? c.dau / c.ms * 100 : 0, b = c.ms ? c.cuoi / c.ms * 100 : 100;
      $('#moDau').style.width = a + '%';
      $('#moCuoi').style.left = b + '%';
      $('#moCuoi').style.width = (100 - b) + '%';
      $('#mepDau').style.left = a + '%';
      $('#mepCuoi').style.left = b + '%';
      $('#soDau').textContent = 'Đầu ' + gio(c.dau);
      $('#soGiu').textContent = 'Giữ ' + gio(c.cuoi - c.dau);
      $('#soCuoi').textContent = 'Cuối ' + gio(c.cuoi);
    };
    m.ve2 = ve2;
    ve2();
    keoMep(k, c, 1000, ve2, () => {});
    clearInterval(catGhiHen);
    const theo = () => {
      if (hienTai() !== m || !$('#vachNghe')) return;
      const p = J(A.phat()), v = $('#vachNghe'), day = p.banGhi === m.id && p.tong > 0;
      v.style.display = day ? 'block' : 'none';
      if (day) v.style.left = Math.min(100, p.vt / c.ms * 100) + '%';
      m.vt = day ? p.vt : -1;
      $('#datDau').disabled = $('#datCuoi').disabled = !day;
      if (day && m.dungCuoi && p.vt >= c.cuoi) { m.dungCuoi = false; A.ngheGhiDung(); }
    };
    theo();
    catGhiHen = setInterval(theo, 300);
  }

  function catGhiXong(r) {
    const m = hienTai();
    bao(r);
    if (m.ten === 'catghi') {
      m.dangCat = false;
      const b = $('#catLuu');
      if (b) { b.disabled = false; b.innerHTML = IC.but + 'Lưu bản đã cắt'; }
      if (/^Đã cắt/.test(r)) lui();
    }
  }

  function ganCat(g) {
    const k = $('#catGhi'), m = hienTai();
    const cot = Math.max(40, Math.min(240, Math.round(k.clientWidth / 4)));
    const s = J(A.ghiSong(cot));
    if (!s.ms) return;
    $('#catSong').innerHTML = (s.s || []).map(v => '<i style="height:' + Math.max(3, v) + '%"></i>').join('');
    const c = { dau: s.dau, cuoi: s.cuoi, ms: s.ms };
    m.cat = c;
    const ve = () => {
      const a = c.dau / c.ms * 100, b = c.cuoi / c.ms * 100;
      $('#moDau').style.width = a + '%';
      $('#moCuoi').style.left = b + '%';
      $('#moCuoi').style.width = (100 - b) + '%';
      $('#mepDau').style.left = a + '%';
      $('#mepCuoi').style.left = b + '%';
      $('#soDau').textContent = 'Đầu ' + giayCat(c.dau);
      $('#soCuoi').textContent = 'Cuối ' + giayCat(c.cuoi) + ' / ' + giayCat(c.ms);
      const gc = $('#gioChon');
      if (gc) gc.textContent = gio(c.cuoi - c.dau);
    };
    ve();
    keoMep(k, c, 300, ve, () => A.ghiCat(c.dau, c.cuoi));

    cancelAnimationFrame(catHen);
    const v = $('#vachNghe');
    if (g.nghe) {
      const t0 = performance.now(), dai = c.cuoi - c.dau;
      const chay = () => {
        const t = performance.now() - t0;
        if (!$('#vachNghe') || t > dai + 300) { if (v) v.style.display = 'none'; return; }
        v.style.display = 'block';
        v.style.left = Math.min(c.cuoi, c.dau + t) / c.ms * 100 + '%';
        catHen = requestAnimationFrame(chay);
      };
      chay();
    } else v.style.display = 'none';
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
    if (CO_VN) h += '<div id="khungVN"></div>';
    h += '<div id="khungGiong"></div>';
    h += '<div id="viecCau"></div>';
    h += tickTrao('cau', 'Bên đó câu nằm trong chủ đề “Từ ' + (traoTT().minh || '') + '”.', 'Hiện các câu này trong ');
    h += '<div class="hang"><button class="nut dam to-rong" data-hd="luuCau" id="nutLuuCau">Đọc + lưu</button></div>';
    h += '<p class="ghi" id="ghiLuuCau">App đọc từng câu bằng giọng đã chọn rồi lưu thành tệp tiếng trong máy — về sau phát câu không cần máy đọc, không cần mạng. Câu đã có (trùng chữ) thì tự bỏ.</p>';
    if (CO_VN) h += '<div id="dsVN"></div>';
    man.innerHTML = h + '</div>';
    const o = $('#oCau');
    let hen = 0;
    o.addEventListener('input', () => { m.chu = o.value; clearTimeout(hen); hen = setTimeout(demCau, 250); });
    if (CO_VN) { m.vnS = ''; capVN(); henVN = setInterval(capVN, 1000); }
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
    if (nut) nut.textContent = vnDangDung() ? (n ? 'VieNeu đọc ' + n + ' câu' : 'VieNeu đọc câu') : n ? 'Đọc + lưu ' + n + ' câu vào ' + tenCD(m.loai, m.cds) : 'Đọc + lưu';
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

    return '<div class="am' + (LA_GADIO ? ' am-le' : '') + '"><div class="am-nhan"><span>' + ten + '</span><b data-pt="' + k + '">' + v + '%</b></div>'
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

  const so1 = x => (Math.round(x * 10) / 10).toFixed(1).replace('.', ',');
  function vnDangDung() {
    const v = hienTai().vn;
    return !!(CO_VN && v && v.hop && v.bat && v.san && v.dungVN);
  }
  function capVN() {
    const m = hienTai();
    if (!CO_VN || m.ten !== 'themcau' || !$('#khungVN')) return;
    const s = A.vieNeu();
    if (s === m.vnS) return;
    m.vnS = s;
    const v = J(s);
    const truoc = vnDangDung();
    m.vn = v;
    datHtml($('#khungVN'), htmlVN(v));
    veDsVN(v);
    const g = $('#khungGiong'), dung = vnDangDung();
    if (g) g.hidden = dung;
    const gl = $('#ghiLuuCau');
    if (gl) gl.hidden = dung;
    if (truoc !== dung) demCau();
  }

  function datHtml(x, h) {
    if (x && x.dataset.k !== h) { x.dataset.k = h; x.innerHTML = h; }
  }
  function htmlVN(v) {
    if (!v || !v.co) return '';

    if (!v.hop) return '';
    let h = '<div class="the-vn">';
    h += '<div class="dong" role="button" tabindex="0" data-hd="vnBat"><div class="giua"><div class="t1">VieNeu — 14 giọng người đọc thật</div><div class="t2">'
      + (v.chep >= 0 ? 'Đang chuẩn bị…' : v.bat ? 'Đang bật · có sẵn trong app, không cần mạng' : 'Đang tắt · có sẵn trong app, bật lên là dùng')
      + '</div></div><span class="cong-tac' + (v.bat ? ' bat' : '') + '" role="switch" aria-checked="' + (v.bat ? 'true' : 'false') + '"><i></i></span></div>';
    if (v.chep >= 0) {
      h += '<p class="ghi">Đang chép bộ giọng ra bộ nhớ máy… ' + v.chep + '%</p><div class="vn-thanh"><i style="width:' + v.chep + '%"></i></div>';
    } else if (!v.bat) {
      if (v.loiChep) h += '<p class="ghi cam">' + e(v.loiChep) + '</p>';
      h += '<p class="ghi">Đang tắt thì app đọc bằng máy đọc của điện thoại như trước giờ. Bật lên: chép bộ giọng vào máy (chừng 310 MB); tắt là xoá, câu đã lưu vẫn còn.</p>';
    } else if (v.san) {
      h += '<div class="chips"><button class="nut' + (v.dungVN ? ' chon' : '') + '" data-hd="vnDung" data-vn="1">Đọc bằng VieNeu</button>'
        + '<button class="nut' + (!v.dungVN ? ' chon' : '') + '" data-hd="vnDung" data-vn="0">Máy đọc của điện thoại</button></div>';
      if (v.dungVN) {
        h += htmlThuMay(v);
        h += '<p class="ghi">Chọn giọng — chạm ▶ để nghe thử:</p><div class="ds-giong">';
        (v.giongs || []).forEach(g => {
          const chon = g.ma === v.giong, dang = v.nghe === 'mau:' + g.ma;
          h += '<div class="dong giong' + (chon ? ' chon' : '') + '" role="button" tabindex="0" data-hd="vnGiong" data-ma="' + e(g.ma) + '">'
            + '<span class="tick">' + (chon ? '✓' : '') + '</span><div class="giua"><div class="t1">' + e(g.ten) + '</div><div class="t2">' + e(g.mo) + '</div></div>'
            + (dang ? '<button class="sao-nut" data-hd="vnThoi" aria-label="Thôi">' + IC.dung + '</button>'
              : '<button class="sao-nut" data-hd="vnNghe" data-k="mau:' + e(g.ma) + '" aria-label="Nghe thử">' + IC.phat + '</button>') + '</div>';
        });
        h += '</div><p class="ghi">Bấm nút dưới: VieNeu đọc NGẦM từng câu — tắt màn hình vẫn chạy, máy vẫn dùng bình thường (máy bận thì VieNeu nhường, đọc chậm lại). '
          + 'Câu nào đọc xong hiện ngay bên dưới: nghe lại, hay thì Lưu, vấp chữ thì Đọc lại.</p>';
      }
    }
    return h + '</div>';
  }
  function vnBoHet() {
    A.vnDungDoc();
    ((hienTai().vn || {}).ds || []).forEach(x => A.vnBo(x.id));
  }
  function htmlThuMay(v) {
    const t = v.thu || null;
    let h = '<div class="hang"><button class="nut" data-hd="vnThuMay"' + (t && t.dang ? ' disabled' : '') + '>Thử máy</button>';
    if (t && !t.dang && !t.loi && t.ms) h += v.nghe === 'thu' ? '<button class="nut" data-hd="vnThoi">' + IC.dung + 'Thôi</button>'
      : '<button class="nut" data-hd="vnNghe" data-k="thu">' + IC.phat + 'Nghe câu thử</button>';
    h += '</div>';
    if (t && t.dang) h += '<p class="ghi cam">' + (t.nap ? 'Đang mở máy đọc…' : 'Đang đọc câu mẫu…' + (t.pt ? ' ' + t.pt + '%' : '')) + '</p>';
    else if (t && t.loi) h += '<p class="ghi cam">Thử máy hỏng: ' + e(t.loi) + '</p>';
    else if (t && t.ms) {
      const giay = t.ms / 1000, doc = t.msDoc / 1000, r = doc / Math.max(0.1, giay);
      let kl;
      if (r <= 1.2) kl = '<b>Máy mạnh</b> — đọc nhanh cỡ người nói. Hợp VieNeu.';
      else if (r <= 3) kl = '<b>Máy hợp</b> — đọc chậm hơn người nói chừng ' + so1(r) + ' lần: dán câu rồi để chạy ngầm là được.';
      else if (r <= 8) kl = '<b>Máy hơi yếu</b> — câu dài 10 giây mất chừng ' + Math.round(r * 10) + ' giây. Vẫn dùng được nếu chịu chờ.';
      else kl = '<b>Máy yếu cho VieNeu</b> — câu dài 10 giây mất chừng ' + Math.round(r * 10) + ' giây. Nên dùng máy đọc của điện thoại.';
      h += '<p class="ghi">Câu mẫu dài ' + so1(giay) + ' giây · máy đọc mất ' + so1(doc) + ' giây'
        + (t.msNap ? ' (mở máy đọc lần đầu thêm ' + so1(t.msNap / 1000) + ' giây)' : '') + '.<br>' + kl + '</p>';
    } else h += '<p class="ghi">Thử máy: VieNeu đọc một câu mẫu, báo mất mấy giây — biết máy mình hợp tới đâu.</p>';
    return h;
  }
  function ttVN(x) {
    if (x.tt === 'cho') return (x.docLai ? 'Chờ đọc lại' : 'Chờ đọc') + ' · giọng ' + e(x.giongMoi || '') + (x.coTieng ? ' · bản cũ vẫn nghe được' : '');
    if (x.tt === 'dang') return (x.docLai ? 'Đang đọc lại' : 'Đang đọc') + (x.pt != null ? '… ' + x.pt + '%' : '…') + (x.coTieng ? ' · bản cũ vẫn nghe được' : '');
    if (x.tt === 'hong') return '<span class="cam">Hỏng: ' + e(x.loi || '') + '</span>';
    return e(x.tenGiong || '') + ' · ' + so1((x.ms || 0) / 1000) + ' giây · vào ' + e(x.tenLoai || '');
  }
  function htmlCauVN(v, x) {
    let h = '<div class="the-vn-cau' + (v.nghe === x.id ? ' dang' : '') + '" data-id="' + e(x.id) + '"><div class="chu">' + e(x.chu) + '</div><div class="t2">' + ttVN(x) + '</div><div class="hang">';
    if (x.coTieng) h += v.nghe === x.id ? '<button class="nut nho" data-hd="vnThoi">' + IC.dung + 'Thôi</button>'
      : '<button class="nut nho" data-hd="vnNghe" data-k="' + e(x.id) + '">' + IC.phat + 'Nghe</button>';
    if (x.tt === 'xong' || x.tt === 'hong') h += '<button class="nut nho" data-hd="vnDocLai" data-id="' + e(x.id) + '">↻ Đọc lại</button>';
    if (x.tt === 'xong') h += '<button class="nut nho dam" data-hd="vnLuu" data-id="' + e(x.id) + '">✓ Lưu</button>';
    return h + '<button class="nut nho" data-hd="vnBo" data-id="' + e(x.id) + '">✕ Bỏ</button></div></div>';
  }
  function veDsVN(v) {
    const d = $('#dsVN');
    if (!d) return;
    const ds = (v && v.ds) || [], l = (v && v.luu) || {};
    if (!ds.length && !l.bao && !l.dang) { datHtml(d, ''); d.dataset.ids = ''; return; }
    let dau = muc('CÂU VIENEU ĐỌC · ' + ds.length);
    if (v.soCho) dau += '<div class="the-anh"><div class="mo-nhan">' + IC.loa + (v.napMay ? 'Đang mở máy đọc…' : 'Đang đọc ngầm · còn ' + v.soCho + ' câu') + '</div>'
      + '<div class="ghi-vn">Tắt màn hình vẫn chạy. Máy bận việc khác thì VieNeu nhường, đọc chậm lại.</div>'
      + '<div class="hang"><button class="nut nho" data-hd="vnDungDoc">Dừng đọc</button></div></div>';
    if (l.dang) dau += '<p class="ghi cam">Đang lưu ' + l.xong + '/' + l.tong + '…</p>';
    else if (l.bao) dau += '<p class="ghi cam">' + e(l.bao) + '</p>';
    const cuoi = v.soXong > 1 && !l.dang ? '<div class="hang"><button class="nut dam to-rong" data-hd="vnLuu" data-id="">Lưu hết ' + v.soXong + ' câu đã đọc</button></div>' : '';
    const ids = ds.map(x => x.id).join(',');
    if (d.dataset.ids !== ids || !$('#vnDau')) {
      d.dataset.ids = ids;
      d.dataset.k = '';
      d.innerHTML = '<div id="vnDau"></div><div id="vnDs">' + ds.map(x => htmlCauVN(v, x)).join('') + '</div><div id="vnCuoi"></div>';
    } else {

      const the = d.querySelectorAll('.the-vn-cau');
      ds.forEach((x, i) => {
        const h = htmlCauVN(v, x);
        if (the[i] && the[i].dataset.k !== h) {
          const t = document.createElement('div');
          t.innerHTML = h;
          const moi = t.firstChild;
          moi.dataset.k = h;
          the[i].replaceWith(moi);
        }
      });
    }
    datHtml($('#vnDau'), dau);
    datHtml($('#vnCuoi'), cuoi);
    d.querySelectorAll('.the-vn-cau').forEach((t, i) => { if (!t.dataset.k && ds[i]) t.dataset.k = htmlCauVN(v, ds[i]); });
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

  const VIEC_SL = { sao: 'Đang sao lưu', gui: 'Đang làm bản sao lưu để gửi', khoi: 'Đang khôi phục', luu: 'Đang chép ghi âm ra bộ nhớ máy', tu: 'Đang tự sao lưu' };
  const coChuSL = b => b < 1048576 ? Math.max(1, Math.round(b / 1024)) + ' KB' : b < 1073741824 ? (b / 1048576).toFixed(1).replace('.', ',') + ' MB'
    : (b / 1073741824).toFixed(2).replace('.', ',') + ' GB';
  function veSaoLuu() {
    const m = hienTai(), t = J(A.saoLuuTin());
    if (m.ghiDai === undefined) { m.ghiDai = true; m.taiVe = false; }
    let h = dau('Sao lưu · chuyển máy', nutLui, '') + '<div class="trang">';
    if (m.kq && m.kq.chu) {
      h += m.kq.ok ? '<div class="the-nguon co"><div class="t1">Đã khôi phục xong</div><div class="t2">' + (m.kq.ngay ? 'Bản sao lưu ngày ' + e(m.kq.ngay) + ': ' : '')
          + e(m.kq.chu) + '</div></div>'
        : '<div class="the-rieng"><div class="t1">Khôi phục chưa xong</div><div class="t2">' + e(m.kq.chu) + '</div></div>';
    }
    if (m.loi) h += '<div class="the-rieng"><div class="t1">Chưa xong</div><div class="t2">' + e(m.loi) + '</div></div>';
    else if (m.xong) h += '<div class="the-nguon co"><div class="t2 cach">' + e(m.xong).replace(/\n/g, '<br>') + '</div></div>';
    h += '<div id="slTien"></div>';
    if (t.choGui) h += '<div class="hang"><button class="nut dam" data-hd="slGuiNgay">' + IC.gui + 'Lưu / gửi tệp vừa làm</button></div>';
    h += '<p class="ghi">Gói câu ánh sáng, chủ đề, note, Cạn ráo, link ▶ Radio, đài đã thêm, lịch sử nghe… vào MỘT tệp. Máy hỏng hay đổi máy: '
      + 'cài Gadio rồi bấm Khôi phục — dữ liệu được gộp vào, không mất, không trùng.</p>';
    h += muc('SAO LƯU');
    h += '<div class="the-nguon"><div class="t1">Lần gần nhất</div><div class="t2">' + e(t.cuoi || 'Chưa sao lưu lần nào') + '</div></div>';
    if (t.ghiDai > 0) h += oTick('slGhiDai', m.ghiDai, 'Kèm bản ghi đài (' + t.ghiDaiChu + ')', 'Bỏ tick thì tệp nhẹ, gửi Zalo dễ hơn');
    if (t.taiVe > 0) h += oTick('slTaiVe', m.taiVe, 'Kèm bài đã tải nghe offline (' + t.taiVeChu + ')', 'Không kèm cũng được — máy mới tải lại');
    const co = (t.conLai || 0) + (m.ghiDai ? t.ghiDai || 0 : 0) + (m.taiVe ? t.taiVe || 0 : 0);
    h += '<p class="ghi">Tệp khoảng ' + coChuSL(co) + '</p>';
    h += '<div class="hang"><button class="nut dam" data-hd="slNgay">' + IC.saoLuu + 'Sao lưu vào máy</button></div>';
    h += '<div class="hang"><button class="nut" data-hd="slGui">' + IC.gui + 'Gửi đi…</button><button class="nut" data-hd="slChon">Lưu vào chỗ khác…</button></div>';
    h += '<p class="ghi">“Sao lưu vào máy” tải tệp .zip về <b>' + e(t.noiSao || '') + '</b> — xoá dữ liệu Safari vẫn còn tệp. Nên sao lưu thỉnh thoảng, nhất là trước khi đổi máy. '
      + 'Đổi máy: “Gửi đi” qua Zalo, Gmail, Drive… rồi trên máy mới mở Gadio, vào đây bấm Khôi phục và chọn tệp đó.</p>';
    if (t.coTu !== false) {
    h += muc('TỰ SAO LƯU');
    h += oTick('slTu', !!t.tu, 'Tự sao lưu ' + (t.ky === 1 ? 'mỗi ngày' : 'mỗi tuần'),
      'Lúc bạn rời app, tới hạn thì app tự làm một bản (không kèm bản ghi đài), giữ 3 bản mới nhất ở ' + (t.noiSao || ''));
    if (t.tu) {
      h += '<div class="hang"><button class="nut nho' + (t.ky === 1 ? ' dam' : '') + '" data-hd="slKy" data-k="1">Mỗi ngày</button>'
        + '<button class="nut nho' + (t.ky !== 1 ? ' dam' : '') + '" data-hd="slKy" data-k="7">Mỗi tuần</button></div>';
      if (t.cuoiTu) h += '<p class="ghi">Lần tự sao lưu gần nhất: ' + e(t.cuoiTu) + '</p>';
      if (t.loiTu) h += '<p class="ghi cam">Lần tự sao lưu trước chưa được: ' + e(t.loiTu) + '</p>';
    }
    } // hết mục tự sao lưu (iPhone ẩn)
    h += muc('KHÔI PHỤC · CHUYỂN MÁY');
    const dsSL = J(A.saoLuuDs());
    if (Array.isArray(dsSL) && dsSL.length) {
      h += '<p class="ghi">Bản sao lưu trong máy — chạm để khôi phục:</p>';
      dsSL.forEach(b => { h += dong({ hd: 'slKhoiTu', data: { ma: b.ma }, t1: b.ten, t2: [b.ngay, b.co].filter(Boolean).join(' · ') }); });
    } else if (t.canQuyen) {
      h += '<div class="hang"><button class="nut nho" data-hd="slTimQuyen">Tìm bản sao lưu trong máy</button></div>';
    }
    h += '<div class="hang"><button class="nut' + (Array.isArray(dsSL) && dsSL.length ? '' : ' dam') + '" data-hd="slKhoi">' + IC.lamMoi + 'Khôi phục từ tệp sao lưu…</button></div>';
    h += '<p class="ghi">Gộp vào dữ liệu đang có: cái chưa có thì thêm, có rồi thì giữ — không xoá gì, không trùng. Khôi phục xong app tự mở lại.</p>';
    if (t.coTu !== false) {
    h += muc('GHI ÂM LƯU RIÊNG');
    h += oTick('slRieng', !!t.luuRieng, 'Chép ghi âm ra bộ nhớ máy',
      'Bản ghi đài, câu ánh sáng ghi giọng mình, ghi âm trong note có thêm một bản ở ' + (t.noiGhi || '') + ' — mở bằng app Tệp, gỡ app vẫn còn.');
    if (t.luuRieng) {
      h += '<p class="ghi">Đã chép ' + (t.riengDa || 0) + ' tệp (' + e(t.riengCo || '0 KB') + ')'
        + (t.riengCho ? ' · còn ' + t.riengCho + ' tệp chờ (app tự chép lúc bạn rời app)' : '') + '</p>';
      if (t.riengCho) h += '<div class="hang"><button class="nut nho" data-hd="slChepRieng">Chép ngay</button></div>';
      h += '<p class="ghi">Muốn app nhẹ bớt: chép ra rồi xoá bớt bản ghi cũ trong app — bản ở ngoài vẫn còn.</p>';
    }
    } // hết mục ghi âm lưu riêng (iPhone ẩn)
    h += '</div>';
    man.innerHTML = h;
    capSL();
    clearInterval(henSL);
    henSL = setInterval(capSL, 400);
  }
  function banSL() {
    const s = J(A.saoLuuTT());
    if (s.viec && !s.xong) { bao((VIEC_SL[s.viec] || 'Đang làm') + ' — chờ chút'); return true; }
    const m = hienTai();
    m.kq = null; m.loi = ''; m.xong = '';
    return false;
  }
  function capSL() {
    const x = $('#slTien');
    if (!x || hienTai().ten !== 'saoluu') return;
    const s = J(A.saoLuuTT()), m = hienTai();
    if (!s.viec) { if (x.innerHTML) x.innerHTML = ''; return; }
    if (!s.xong) {
      const pt = s.pt || 0;
      x.innerHTML = '<div class="the-nguon"><div class="t1">' + e(VIEC_SL[s.viec] || 'Đang làm') + '… ' + pt + '%</div><div class="vach-tien"><i style="width:' + pt + '%"></i></div>'
        + (s.viec === 'khoi' ? '<div class="t2">Đừng tắt app — xong app tự mở lại.</div>' : '') + '</div>';
      return;
    }
    if (s.viec === 'khoi' && !s.loi) {
      x.innerHTML = '<div class="the-nguon co"><div class="t1">Đang mở lại app để gộp dữ liệu…</div></div>';
      return;
    }
    A.saoLuuDaXem();
    if (s.viec === 'gui' && !s.loi) A.saoLuuMoGui();
    if (s.viec !== 'tu') { m.loi = s.loi || ''; m.xong = s.loi ? '' : s.viec === 'gui' ? '' : s.kq || ''; }
    const y = window.scrollY;
    veSaoLuu();
    window.scrollTo(0, s.viec === 'tu' ? y : 0);
  }
  RB.khoiHoi = o => {
    if (o.moiHon) { hop('Bản sao lưu từ Gadio đời mới hơn', 'Cập nhật Gadio trên máy này lên bản mới nhất rồi khôi phục lại.', []); return; }
    hop('Khôi phục bản sao lưu này?', (o.ngay ? 'Bản ngày ' + o.ngay + ': ' : '') + (o.tomTat || '') + (o.co ? ' · tệp ' + o.co : '') + '. '
      + 'Dữ liệu đang có trên máy giữ nguyên, chỉ thêm cái chưa có. Xong app tự mở lại.', [
      { chu: 'Khôi phục', dam: true, lam: () => {
        if (banSL()) return;
        const r = A.khoiPhucLam();
        if (r) bao(r);
        else { window.scrollTo(0, 0); capSL(); }
      } }
    ]);
  };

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

          ...(A.gopMono && A.gopMono() >= 0 ? [{ chu: 'Gộp một kênh (nghe trên xe): ' + (A.gopMono() ? 'BẬT' : 'TẮT'), lam: () => bao(A.daoGopMono()) }] : []),
          ...(CO_SL ? [{ chu: 'Sao lưu · chuyển máy', ic: IC.saoLuu, lam: () => di('saoluu') }] : []),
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
      case 'sapXep': sapXep = true; veChinhMan(); break;
      case 'xongSapXep': sapXep = false; bao('Đã lưu thứ tự các đài'); veChinhMan(); break;
      case 'yt': { const co = A.yeuThich(x.khoa) === '1'; bao(co ? 'Đã thêm vào Yêu thích — lên đầu danh sách' : 'Đã bỏ khỏi Yêu thích'); veDsDai(); break; }
      case 'ytShow': { const co = A.yeuThich(hienTai().khoa) === '1'; bao(co ? 'Đã thêm vào Yêu thích' : 'Đã bỏ khỏi Yêu thích'); veDsShow(); break; }
      case 'ytPhat': {
        const co = A.yeuThich(x.khoa) === '1';

        bao(x.khoa.charAt(0) === 'k' ? (co ? 'Đã gắn sao — kênh nằm trong nhóm Các đài ở màn đầu' : 'Đã bỏ sao — kênh rời nhóm Các đài')
          : (co ? 'Đã thêm vào Yêu thích' : 'Đã bỏ khỏi Yêu thích'));
        vePhat(true);
        break;
      }
      case 'daoDai': bao(A.daoDai(x.k)); veDsTim(); break;
      case 'daoDaiPhat': bao(A.daoDai(x.k)); vePhat(true); break;
      case 'menuTheGioi':
        hop('Đài thế giới', '', [
          { chu: 'Nghe đài này', ic: IC.phat, lam: () => { A.phatKenh(x.k); di('phat'); } },
          { chu: 'Gắn sao — đưa vào nhóm Các đài', ic: IC.sao, lam: () => { A.yeuThich('k' + x.k); bao('Đã gắn sao — đài nằm trong nhóm Các đài'); veChinhMan(); } },
          { chu: 'Đưa lên đầu nhóm Thế giới', lam: () => { A.lenDauDai(x.k); veChinhMan(); } },
          { chu: 'Bỏ đài này khỏi màn đầu', ic: IC.xoa, lam: () => { bao(A.daoDai(x.k)); veChinhMan(); } }
        ]);
        break;
      case 'batTat': A.batTat(); setTimeout(() => { veMini(); if (hienTai().ten === 'phat') vePhat(false); }, 150); break;
      case 'tua': A.tua(+x.ms); break;

      case 'moYt': di('yt'); break;
      case 'ytTim': { const o = $('#oYt'); ytTim(o ? o.value : ''); break; }
      case 'ytTimLai': { const m = hienTai(), q = ((m.duLieu || {}).tim || [])[+x.i]; if (q) { m.q = q; ytTim(q); } break; }
      case 'ytXoaTim': {
        const m = hienTai(), q = ((m.duLieu || {}).tim || [])[+x.i];
        if (q) { A.ytXoaTim(q); m.duLieu.tim = J(A.ytChinh()).tim || []; veGoiYt(); }
        break;
      }
      case 'ytLoc': {
        const m = hienTai(), k = +x.k || 0;
        if (k === locYt(m.ma)) break;
        m.ma = chuYt(m.ma) + (k ? '\u001f' + k : '');
        try { localStorage.ytLoc = String(k); } catch (_) {}
        window.scrollTo(0, 0);
        veYtDs();
        break;
      }
      case 'moYtHang': di('ythang'); break;
      case 'ytTuPhat': {
        const bat = A.ytTuPhat();
        bao(bat ? 'Tự phát bài kế: BẬT — hết bài nghe tiếp bài kế' : 'Tự phát bài kế: TẮT — hết bài là thôi');
        if (hienTai().ten === 'phat') vePhat(true); else ve(false);
        break;
      }
      case 'ytMucLuu': case 'ytMucGan': {
        const d = hienTai().duLieu || {}, it = ((hd === 'ytMucLuu' ? d.luu : d.ganDay) || [])[+x.i];
        if (!it) break;
        if (it.loai === 0) { A.ytPhatMot(it.id); di('phat'); } else moMucYt(it);
        break;
      }
      case 'ytMenuLuu': case 'ytMenuGan': {
        const gan = hd === 'ytMenuGan', d = hienTai().duLieu || {}, it = ((gan ? d.ganDay : d.luu) || [])[+x.i];
        if (!it) break;
        menuYt(it, () => { bao(A.ytLuu(gan ? 'gan' : 'luu', '', +x.i) === '1' ? 'Đã lưu' : 'Đã bỏ lưu'); veYt(); },
          gan ? () => { A.ytXoaGanDay(it.id); veYt(); } : null);
        break;
      }
      case 'ytPhatTrang': { const m = hienTai(); if (A.ytPhatTrang(m.loai, m.ma, +x.i) === '1') di('phat'); break; }
      case 'ytMoTrang': { const it = ((hienTai().duLieu || {}).ds || [])[+x.i]; if (it) moMucYt(it); break; }
      case 'ytMenuHang': {
        const d = hienTai().duLieu || {}, it = (d.ds || [])[+x.i];
        if (!it) break;
        const nuts = [{ chu: 'Nghe bài này', ic: IC.phat, lam: () => { A.ytPhatHang(+x.i); if (stack.length > 1 && stack[stack.length - 2].ten === 'phat') lui(); else di('phat'); } }];
        if (+x.i !== d.viTri) nuts.push({ chu: 'Phát tiếp theo', ic: IC.tiep, lam: () => { bao(A.ytPhatTiep(it.id, it.t1 || '')); veYtHang(); } });
        hop(it.t1, '', nuts);
        break;
      }
      case 'ytMenuTrang': {
        const m = hienTai(), it = ((m.duLieu || {}).ds || [])[+x.i];
        if (!it) break;
        menuYt(it, () => { bao(A.ytLuu(m.loai, m.ma, +x.i) === '1' ? 'Đã lưu — nằm ở mục Đã lưu của ▶ Radio' : 'Đã bỏ lưu'); veDsYt(); });
        break;
      }
      case 'ytLuuTrang': { const m = hienTai(); const r = A.ytLuu(m.loai, m.ma, -1); if (r) bao(r === '1' ? 'Đã lưu — nằm ở mục Đã lưu của ▶ Radio' : 'Đã bỏ lưu'); veDsYt(); break; }
      case 'ytTab': { const m = hienTai(); if (m.loai === x.l) break; m.loai = x.l; m.ma = x.ma; veYtDs(); break; }
      case 'ytThem': { const m = hienTai(); A.ytHoi(m.loai, m.ma, true); veDsYt(); break; }
      case 'ytThuLai': { const m = hienTai(); A.ytHoi(m.loai, m.ma, false); veDsYt(); break; }
      case 'ytPhatHang': {
        A.ytPhatHang(+x.i);
        if (stack.length > 1 && stack[stack.length - 2].ten === 'phat') lui(); else di('phat');
        break;
      }
      case 'ytKe': case 'ytTruoc': if (!A.ytChuyen(hd === 'ytKe')) bao(hd === 'ytKe' ? 'Hết hàng chờ rồi' : 'Đang ở bài đầu hàng chờ'); break;
      case 'ytLuuDang': { const r = A.ytLuu('dang', '', 0); if (r) bao(r === '1' ? 'Đã lưu — nằm ở mục Đã lưu của ▶ Radio' : 'Đã bỏ lưu'); vePhat(true); break; }
      case 'ytKenh': di('ytds', { loai: 'kenh', ma: x.k, tieu: x.ten || '' }); break;
      case 'tuDau': A.ngheLaiTuDau(); break;
      case 'dungHan':
        A.dungHan();
        veMini();
        lui();
        break;
      case 'henGio': moHenGio(); break;
      case 'moOn': di('on'); break;
      case 'moThu': di('thu'); break;

      case 'moVideo': di('video', {}); break;
      case 'vidBatTat': batTatVid(); break;
      case 'moNoteNut': moNoteThanKy(); break;

      case 'moCanRao': moCanRao(); break;
      case 'crMoi': hoiMucTieu(); break;
      case 'crVietTiep': di('canraoViet', { id: x.id, moi: true }); break;
      case 'crMoBai': di('canraoDoc', { id: x.id }); break;
      case 'crMenuBai': menuBaiCanRao(); break;
      case 'crLamAs': lamAsCanRao(); break;
      case 'crPdfMenu': menuPdf(); break;
      case 'crPdfThang': pdfThang(+x.y, +x.m); break;
      case 'nTieuDe': case 'nDam': case 'nNghieng': case 'nGach': case 'nDs': case 'nTick': case 'nAnh': case 'nGhi': case 'nMoc':
        lenhNote(hd); break;
      case 'noteMoi': {
        const id = A.taoNote('');
        if (!id || id === '0') { bao('Chưa tạo được note — sổ note trong máy đọc không được'); break; }
        di('note', { id, moi: true });
        break;
      }
      case 'moNote': di('note', { id: x.id }); break;
      case 'noteKieuMo': { A.datMoNote(x.m); const y = window.scrollY; veNotes(); window.scrollTo(0, y); break; }
      case 'chuyenGhiCu': {
        const r = A.chuyenGhiChuCu();
        bao(r);
        if (!/^Đã chuyển/.test(r)) break;
        const gn = J(A.dsNote()).ganNhat;
        hienTai().cuon = window.scrollY;
        if (hienTai().ten !== 'notes') stack.push({ ten: 'notes', cuon: 0 });
        if (gn) stack.push({ ten: 'note', id: gn });
        ve(true);
        break;
      }
      case 'noteMenu': {
        const n = hienTai().n || {};
        const nuts = [];
        if (n.as >= 0) nuts.push({ chu: 'Ánh sáng của note…', ic: IC.sang, lam: () => setTimeout(menuAsNote, 0) });
        else nuts.push({ chu: 'Làm cả note thành ánh sáng', ic: IC.sang, lam: () => setTimeout(() => chonChuDeNote('Biến note thành ánh sáng',
          'Chọn chủ đề — mỗi dòng trong note sẽ thành một câu ánh sáng của chủ đề đó.', -9, cd => datAsNote(cd, true)), 0) });
        nuts.push({ chu: 'Xoá note', ic: IC.xoa, lam: () => setTimeout(xoaNoteHoi, 0) });
        hop(n.ten || TEN_MAC, 'Sửa lúc ' + (n.sua || ''), nuts);
        break;
      }
      case 'asNoteCo': chonChuDeNote('Biến note thành ánh sáng', 'Chọn chủ đề — mỗi dòng trong note sẽ thành một câu ánh sáng của chủ đề đó.', -9, cd => datAsNote(cd, true)); break;
      case 'asNoteKhong': datAsNote(-1, true); break;
      case 'doiAsNote': menuAsNote(); break;
      case 'giongNote': {
        const m = hienTai();
        m.moGiong = !m.moGiong;
        b.classList.toggle('chon', m.moGiong);
        if (!m.moGiong) A.thoiGiong();
        veGiongNote(true);
        break;
      }
      case 'chonGiongNote': {
        const m = hienTai();
        m.ng = Object.assign({ toc: 100, cao: 100 }, m.ng || {}, { giong: x.ten || '' });
        const kq = A.datGiongNote(m.id, m.ng.giong, m.ng.toc, m.ng.cao);
        if (kq !== '1') bao(kq);
        const r = A.ngheThuNote(m.id, cauThuNote());
        if (r && !/^Đang đọc/.test(r)) bao(r);
        veGiongNote(true);
        break;
      }
      case 'ngheNote': { const r = A.ngheThuNote(hienTai().id, cauThuNote()); if (r && !/^Đang đọc/.test(r)) bao(r); break; }
      case 'docLaiNote': luuNoteNgay(false); bao(A.docLaiNote(hienTai().id)); setTimeout(capNote, 300); break;
      case 'tatCaGiongNote': { const m = hienTai(); m.tatCa = !m.tatCa; veGiongNote(true); break; }
      case 'lamDoan': lamDoanNote(); break;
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
      case 'ytTaiMuc': {
        const it = (hienTai().yt || []).find(y => y.id === x.id);
        if (it && it.tt === 2) { A.phatYtTai(x.id); di('phat'); } else menuYtTai(x.id);
        break;
      }
      case 'ytTaiMenu': menuYtTai(x.id); break;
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
      case 'asNgheLai': { const r = A.ngheLaiCau(); if (r) bao(r); break; }
      case 'mucCau': menuCau(x.id, +x.l); break;

      case 'gapCD': { const l = +x.l; MO_CD[l] = !MO_CD[l]; if (MO_CD[l]) cdVua = l; veAnhSang(); break; }
      case 'tatCau': bao(A.datTatCau(x.id, +x.tat)); veAnhSang(); break;

      case 'slGhiDai': case 'slTaiVe': {
        const m = hienTai();
        if (hd === 'slGhiDai') m.ghiDai = !m.ghiDai; else m.taiVe = !m.taiVe;
        const y = window.scrollY; veSaoLuu(); window.scrollTo(0, y);
        break;
      }
      case 'slNgay': if (!banSL()) { A.saoLuuNgay(!!hienTai().ghiDai, !!hienTai().taiVe); window.scrollTo(0, 0); setTimeout(capSL, 150); } break;
      case 'slGui': if (!banSL()) { A.saoLuuGui(!!hienTai().ghiDai, !!hienTai().taiVe); window.scrollTo(0, 0); setTimeout(capSL, 150); } break;
      case 'slGuiNgay': A.saoLuuMoGui(); break;
      case 'slChon': if (!banSL()) A.saoLuuChon(!!hienTai().ghiDai, !!hienTai().taiVe); break;
      case 'slKhoi': if (!banSL()) A.khoiPhucChon(); break;
      case 'slKhoiTu': if (!banSL()) A.khoiPhucTu(x.ma); break;
      case 'slTimQuyen': A.saoLuuXinQuyen(); break;
      case 'slTu': {
        const t = J(A.saoLuuTin());
        A.tuSaoLuu(!t.tu, t.ky || 7);
        bao(!t.tu ? 'Đã bật tự sao lưu ' + ((t.ky || 7) === 1 ? 'mỗi ngày' : 'mỗi tuần') : 'Đã tắt tự sao lưu');
        const y = window.scrollY; veSaoLuu(); window.scrollTo(0, y);
        break;
      }
      case 'slKy': { A.tuSaoLuu(true, +x.k); const y = window.scrollY; veSaoLuu(); window.scrollTo(0, y); break; }
      case 'slRieng': {
        const t = J(A.saoLuuTin());
        if (!t.luuRieng && banSL()) break;
        A.luuRieng(!t.luuRieng);
        if (t.luuRieng) bao('Đã tắt — ghi âm mới không chép ra nữa (bản đã chép vẫn còn)');
        const y = window.scrollY; veSaoLuu(); window.scrollTo(0, y);
        break;
      }
      case 'slChepRieng': if (!banSL()) { A.chepRiengNgay(); window.scrollTo(0, 0); setTimeout(capSL, 150); } break;
      case 'traoNho': {
        const v = !b.classList.contains('co');
        A.datNhoTrao(x.l, v);
        b.classList.toggle('co', v);
        b.setAttribute('aria-checked', v ? 'true' : 'false');
        const tk = b.querySelector('.tick');
        if (tk) tk.textContent = v ? '✓' : '';
        break;
      }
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
      case 'ghiChonTep': A.ghiChonTep(); break;
      case 'catGhiNhich': {
        const m = hienTai(), c = m.c, d = +x.d;
        if (!c) break;
        if (x.m === 'd') c.dau = Math.max(0, Math.min(c.cuoi - 1000, c.dau + d));
        else c.cuoi = Math.min(c.ms, Math.max(c.dau + 1000, c.cuoi + d));
        m.ve2();
        break;
      }
      case 'catGhiNghe': {
        const m = hienTai(), c = m.c;
        const tu = x.k === 'dau' ? c.dau : Math.max(c.dau, c.cuoi - 5000);
        m.dungCuoi = true;
        const r = A.ngheGhiTu(m.id, tu);
        if (r) bao(r);
        break;
      }
      case 'catGhiDat': {
        const m = hienTai(), c = m.c;
        if (!(m.vt >= 0)) break;
        if (x.k === 'dau') c.dau = Math.max(0, Math.min(c.cuoi - 1000, m.vt));
        else c.cuoi = Math.min(c.ms, Math.max(c.dau + 1000, m.vt));
        m.ve2();
        bao(x.k === 'dau' ? 'Mép đầu: ' + gio(c.dau) : 'Mép cuối: ' + gio(c.cuoi));
        break;
      }
      case 'catGhiLuu': {
        const m = hienTai(), c = m.c;
        if (m.dangCat) break;
        if (c.dau <= 0 && c.cuoi >= c.ms) { bao('Chưa kéo mép nào — bản ghi giữ nguyên'); break; }
        hop('Cắt bản ghi này?', 'Giữ ' + gio(c.cuoi - c.dau) + ' (từ ' + gio(c.dau) + ' tới ' + gio(c.cuoi) + '). Phần ngoài hai mép bỏ hẳn.', [{ chu: 'Cắt và lưu', ic: IC.but, dam: true, lam: () => {
          m.dangCat = true;
          const b = $('#catLuu');
          if (b) { b.disabled = true; b.textContent = 'Đang cắt…'; }
          A.catGhiRadio(m.id, c.dau, c.cuoi);
        } }]);
        break;
      }
      case 'catNhich': {
        const c = hienTai().cat;
        if (!c) break;
        const d = +x.d;
        if (x.m === 'd') c.dau = Math.max(0, Math.min(c.cuoi - 300, c.dau + d));
        else c.cuoi = Math.min(c.ms, Math.max(c.dau + 300, c.cuoi + d));
        A.ghiCat(c.dau, c.cuoi);
        break;
      }
      case 'chuongRieng': {
        const g = J(A.ghiLoi()), a = hienTai().as || {};
        const mo = () => {
          A.ghiCho(true);
          if (!(g.tt === 2 && g.cho)) { if (a.coRieng) A.moChuongRieng(); else if (J(A.ghiLoi()).tt === 2) A.boGhiLoi(); }
          di('ghiloi', { chuong: true });
        };
        if (g.tt === 2 && !g.cho) hop('Bỏ bản ghi lời nhắc chưa lưu?', 'Làm chuông riêng thì bản ghi lời nhắc đang chờ lưu sẽ bỏ.', [{ chu: 'Bỏ và làm chuông', ic: IC.xoa, dam: true, lam: mo }]);
        else mo();
        break;
      }
      case 'xoaChuongRieng':
        hop('Xoá chuông riêng?', 'Chuông riêng sẽ mất. Câu ánh sáng trở lại báo bằng Chuông tỉnh thức.', [{ chu: 'Xoá chuông riêng', ic: IC.xoa, dam: true, lam: () => { bao(A.xoaChuongRieng()); veAnhSang(); } }]);
        break;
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
        const r = A.luuGhiLoi(m.loai || 0, m.chuGhi || '');
        if (r) bao(r);
        capGhiLoi(J(A.ghiLoi()));
        break;
      }
      case 'ghiBo': hop('Bỏ bản ghi này?', 'Bản ghi chưa lưu sẽ mất.', [{ chu: 'Bỏ bản ghi', ic: IC.xoa, dam: true, lam: () => { A.boGhiLoi(); if (hienTai().chuong || hienTai().note) lui(); } }]); break;
      case 'moQuyen': A.moQuyenApp(); break;
      case 'themLoai': hienTai().loai = +x.l; document.querySelectorAll('[data-hd="themLoai"]').forEach(b2 => b2.classList.toggle('chon', +b2.dataset.l === +x.l)); demCau(); break;
      case 'luuCau': {
        const m = hienTai();
        const o = $('#oCau');
        if (o) { m.chu = o.value; o.blur(); }
        if (vnDangDung()) {
          const r = A.vnThem(m.loai, m.chu || '');
          bao(r);
          if (/^Đã xếp/.test(r)) { m.chu = ''; if (o) o.value = ''; demCau(); }
          m.vnS = ''; capVN();
          break;
        }
        m.luuLuc = Date.now();
        m.daXong = null;
        bao(A.luuCau(m.loai, m.chu || ''));
        capViec((J(A.giong(!!m.tatCa)).viec) || {});
        break;
      }
      case 'huyLuu': A.huyLuuCau(); break;
      case 'vnBat': {
        const v = hienTai().vn || {};
        if (v.bat && (v.soCho || v.soXong)) {
          hop('Tắt VieNeu?', 'Còn ' + ((v.soCho || 0) + (v.soXong || 0)) + ' câu VieNeu chưa lưu — tắt là bỏ luôn những câu này. Câu đã lưu vẫn còn nguyên.',
            [{ chu: 'Tắt VieNeu', dam: true, lam: () => { vnBoHet(); bao(A.vnBat(false)); hienTai().vnS = ''; capVN(); } }]);
        } else { bao(A.vnBat(!v.bat)); hienTai().vnS = ''; capVN(); }
        break;
      }
      case 'vnDung': A.vnDung(x.vn === '1'); hienTai().vnS = ''; capVN(); demCau(); break;
      case 'vnGiong': A.vnGiong(x.ma); { const r = A.vnNghe('mau:' + x.ma); if (r) bao(r); } hienTai().vnS = ''; capVN(); break;
      case 'vnNghe': { const r = A.vnNghe(x.k); if (r) bao(r); hienTai().vnS = ''; capVN(); break; }
      case 'vnThoi': A.vnThoi(); hienTai().vnS = ''; capVN(); break;
      case 'vnThuMay': bao(A.vnThuMay()); hienTai().vnS = ''; capVN(); break;
      case 'vnDocLai': bao(A.vnDocLai(x.id)); hienTai().vnS = ''; capVN(); break;
      case 'vnLuu': bao(A.vnLuu(x.id || '')); hienTai().vnS = ''; capVN(); break;
      case 'vnBo': A.vnBo(x.id); hienTai().vnS = ''; capVN(); break;
      case 'vnDungDoc': A.vnDungDoc(); bao('Đã dừng — câu đọc xong rồi vẫn còn để lưu'); hienTai().vnS = ''; capVN(); break;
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
          ...(A.catGhiRadio && g && g.ms > 2000 ? [{ chu: 'Cắt đầu cắt đuôi', ic: IC.but, lam: () => di('catghi', { id: x.id, ms: g.ms, tieu: ten }) }] : []),
          { chu: 'Xoá bản ghi', ic: IC.xoa, lam: () => {
            hop('Xoá bản ghi này?', ten + ' — xoá là mất hẳn tệp trong máy.' + xoaTrao('dai', x.id), [{ chu: 'Xoá', ic: IC.xoa, dam: true, lam: () => { bao(A.xoaGhi(x.id)); ve(false); } }]);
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
    if (document.hidden) {
      const vd = $('#vid');
      if (vd) { if (!vd.paused) vd.pause(); if (!vd.ended) try { vd.currentTime = 0; } catch (x) {   } }
      if (noteMo && $('#oNote')) luuNoteNgay(true);
      if (crMo && $('#oCanRao')) luuCanRao(true);
    }
    if (!document.hidden) { veMini(); if (hienTai().ten === 'phat') vePhat(false); if (hienTai().ten === 'on') thu(true, true); }
  });

  A.dongThu();
  const manDau = A.manDau();
  const kqKhoi = CO_SL ? J(A.baoKhoiPhuc()) : {};
  if (kqKhoi.chu || (manDau === 'saoluu' && CO_SL)) stack = [{ ten: 'chinh' }, { ten: 'saoluu', kq: kqKhoi }];
  else if (manDau === 'phat' || manDau === 'datai' || (manDau === 'themcau' && CO_VN)) stack = [{ ten: 'chinh' }, { ten: manDau }];
  else if (manDau !== 'chinh') {
    const gcMo = J(A.ghiChuNgauNhien());
    if (gcMo.id) stack = [{ ten: 'mo', gc: gcMo }];
  }
  ve(true);
  RB.chao();
})();
