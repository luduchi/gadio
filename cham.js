(function () {
  'use strict';
  if (window.ChamNham) return;

  const NGUONG_BAM = 10;
  const NGUONG_KEO = 8;
  const CUON_VUA = 200;

  const st = document.createElement('style');
  st.textContent = 'input[type=range]{pointer-events:none}'
    + '*:has(> input[type=range]){touch-action:pan-y}';
  (document.head || document.documentElement).appendChild(st);

  const bay = () => performance.now();
  let cuonLuc = -1e9;
  let ngon = null;
  let bamCuoi = null;

  addEventListener('scroll', () => {
    cuonLuc = bay();
    if (ngon) ngon.cuon = true;
  }, { capture: true, passive: true });

  addEventListener('pointerdown', ev => {
    if (ev.pointerType === 'mouse') { ngon = null; return; }
    ngon = { id: ev.pointerId, x0: ev.clientX, y0: ev.clientY, xa: false, cuon: bay() - cuonLuc < CUON_VUA };
    thanhBatDau(ev);
  }, { capture: true, passive: true });

  addEventListener('pointermove', ev => {
    if (!ngon || ev.pointerId !== ngon.id) return;
    if (Math.abs(ev.clientX - ngon.x0) > NGUONG_BAM || Math.abs(ev.clientY - ngon.y0) > NGUONG_BAM) ngon.xa = true;
    thanhDi(ev);
  }, { capture: true, passive: true });

  const tha = huy => ev => {
    if (!ngon || ev.pointerId !== ngon.id) return;

    if (!huy) thanhDi(ev);
    bamCuoi = { luc: bay(), ban: huy || ngon.xa || ngon.cuon };
    ngon = null;
    thanhTha();
  };
  addEventListener('pointerup', tha(false), { capture: true, passive: true });
  addEventListener('pointercancel', tha(true), { capture: true, passive: true });

  addEventListener('click', ev => {
    if (!ev.isTrusted || !bamCuoi || bay() - bamCuoi.luc > 1000) return;
    const ban = bamCuoi.ban;
    bamCuoi = null;
    if (!ban) return;
    ev.preventDefault();
    ev.stopImmediatePropagation();
  }, { capture: true });

  let keo = null;

  function thanhDuoiNgon(x, y) {
    let tot = null, kc = 1e9;
    document.querySelectorAll('input[type=range]').forEach(r => {
      if (r.disabled) return;
      const b = r.getBoundingClientRect();
      if (!b.width || x < b.left || x > b.right) return;
      const d = y < b.top ? b.top - y : y > b.bottom ? y - b.bottom : 0;
      if (d <= 14 && d < kc) { kc = d; tot = r; }
    });
    return tot;
  }

  function thanhBatDau(ev) {
    keo = null;
    const r = thanhDuoiNgon(ev.clientX, ev.clientY);
    if (!r) return;
    keo = { r, x0: ev.clientX, y0: ev.clientY, v0: +r.value, rong: r.getBoundingClientRect().width, dang: false, bo: false };
  }

  function thanhDi(ev) {
    if (!keo || keo.bo) return;
    const dx = ev.clientX - keo.x0, dy = ev.clientY - keo.y0;
    if (!keo.dang) {
      if (Math.abs(dy) > NGUONG_KEO && Math.abs(dy) >= Math.abs(dx)) { keo.bo = true; return; }
      if (Math.abs(dx) > NGUONG_KEO && Math.abs(dx) > Math.abs(dy) * 1.5) keo.dang = true;
      else return;
    }
    const r = keo.r, min = +r.min || 0, max = r.max === '' ? 100 : +r.max;
    const buoc = r.step === 'any' ? 0 : (+r.step || 1);
    let v = keo.v0 + dx / Math.max(1, keo.rong) * (max - min);
    if (buoc) v = min + Math.round((v - min) / buoc) * buoc;
    v = Math.max(min, Math.min(max, v));
    if (String(v) === r.value) return;
    r.value = String(v);
    r.dispatchEvent(new Event('input', { bubbles: true }));
  }

  function thanhTha() {
    const k = keo;
    keo = null;
    if (k && k.dang && +k.r.value !== k.v0) k.r.dispatchEvent(new Event('change', { bubbles: true }));
  }

  window.ChamNham = {

    daLuot() { return !ngon || ngon.xa || ngon.cuon; },
    dangKeoThanh() { return !!(keo && keo.dang); }
  };
})();
