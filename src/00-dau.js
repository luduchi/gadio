'use strict';
/* Gadio cho iPhone — lớp App viết lại bằng JavaScript thay cho phần Java của bản Android.
   Giao diện (app.js) gọi window.App.xxx() đồng bộ và nhận chuỗi JSON / chuỗi thông báo,
   giống hệt cầu nối @JavascriptInterface trong MainActivity.java.
   Tệp này được ghép từ src/*.js bằng tools/ghep.sh — sửa trong src/, đừng sửa bridge.js. */
(function () {
  const PHIEN_BAN = '2.0 (iPhone)';
  const DS = window.GADIO_DS || { show: [], cau: [] };
  const JS = o => JSON.stringify(o);
  const now = () => Date.now();
  const doi = loai => { try { window.RB && RB.doi && RB.doi(loai); } catch (x) { log('doi ' + x); } };
  const bao = s => { try { window.RB && RB.bao && s && RB.bao(s); } catch (x) { } };
  const NHAT = [];
  function log(s) {
    const d = new Date();
    NHAT.push(hai(d.getDate()) + '/' + hai(d.getMonth() + 1) + ' ' + hai(d.getHours()) + ':' + hai(d.getMinutes()) + ':' + hai(d.getSeconds()) + '  ' + s);
    if (NHAT.length > 400) NHAT.shift();
  }
  window.addEventListener('error', ev => log('Lỗi: ' + ev.message + ' @' + (ev.lineno || '')));
  window.addEventListener('unhandledrejection', ev => log('Lỗi hứa: ' + (ev.reason && ev.reason.message || ev.reason)));
  function hai(n) { return (n < 10 ? '0' : '') + n; }
  const ngayKhoa = d => d.getFullYear() + '-' + hai(d.getMonth() + 1) + '-' + hai(d.getDate());
  const THU_TEN = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  const gioChu = d => hai(d.getHours()) + ':' + hai(d.getMinutes());
  // PhatNhac.gio
  function gio(ms) {
    const s = Math.max(0, Math.floor(ms / 1000));
    const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, g = s % 60;
    const mm = (m < 10 && h > 0 ? '0' : '') + m, gg = (g < 10 ? '0' : '') + g;
    return h > 0 ? h + ':' + mm + ':' + gg : mm + ':' + gg;
  }
  // Kho.ngayGio: dd/MM HH:mm
  function ngayGio(ms) {
    if (!ms || ms <= 0) return '';
    const d = new Date(ms);
    return hai(d.getDate()) + '/' + hai(d.getMonth() + 1) + ' ' + hai(d.getHours()) + ':' + hai(d.getMinutes());
  }
  // ngày đầy đủ dd/MM/yyyy HH:mm (GhiChu.ngay)
  function ngayDu(ms) {
    const d = new Date(ms);
    return hai(d.getDate()) + '/' + hai(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + hai(d.getHours()) + ':' + hai(d.getMinutes());
  }
  function tgian(ms) {
    const p = Math.floor(ms / 60000);
    if (p < 1) return 'dưới một phút';
    if (p < 60) return p + ' phút';
    const g = Math.floor(p / 60), le = p % 60;
    return le ? g + ' giờ ' + le + ' phút' : g + ' giờ';
  }
  function soChu(n) { return String(Math.abs(n | 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  // MainActivity.co — dung lượng
  function co(b) {
    if (b >= 1073741824) return (b / 1073741824).toFixed(1).replace('.', ',') + ' GB';
    if (b >= 1048576 && b < 10485760) return (b / 1048576).toFixed(1).replace('.', ',') + ' MB';
    if (b >= 1048576) return Math.floor(b / 1048576) + ' MB';
    return Math.max(0, Math.floor(b / 1024)) + ' KB';
  }
  // DsShow.boDau
  const boDau = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[đĐ]/g, 'd').toLowerCase();
  // AnhSang.chuan: chữ thường, chỉ giữ chữ và số
  const chuan = s => String(s || '').normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const ngau = (a, b) => a + Math.random() * (b - a);
  const ngauNguyen = n => Math.floor(Math.random() * n);

  /* ---------- Lưu trữ ---------- */
  const KHO = 'gadio2';
  let S = {};
  try { S = JSON.parse(localStorage.getItem(KHO) || 'null') || null; } catch (x) { S = null; }
  let CU = null; // dữ liệu bản iPhone 1.0, chuyển sang một lần
  if (!S) {
    S = {};
    try { CU = JSON.parse(localStorage.getItem('gadio1') || 'null'); } catch (x) { CU = null; }
  }
  const md = (k, v) => { if (S[k] === undefined) S[k] = v; return S[k]; };
  md('yt', {});            // YeuThich: khoá → lúc gắn sao
  md('daiChinh', null);    // DaiChinh: thứ tự các đài ở màn đầu
  md('daiThem', []);       // DaiChinh.TU_THEM
  md('theGioi', []);       // TheGioi.daThem: [{k, ten, mo, url[], huy, mau}]
  md('ghiChu', []); md('daChuyen', []); md('boSung', []);
  md('vt', {});            // Kho.viTri: uniq → [ms, hết?]
  md('tron', { bat: false, loai: 2, radio: 80, on: 40, anhSang: 80, nhip: 10 });
  md('as', null);          // cài đặt ánh sáng
  md('asSo', null);        // sổ ánh sáng
  md('thu', { ms: 0, loai: 13, giong: 90, nen: 35, xong: false });
  md('tk', { ngay: {}, gio: Array(24).fill(0), ten: {}, tt: 0, nl: 0, soBuoi: 0, soTap: 0, daiNhat: null, batDau: 0 });
  md('giong', { ten: '', toc: 90, cao: 100 });
  md('tai', []);
  md('canAm', false);
  md('cuoi', null);
  md('video', { luot: 0, am: 40 });
  md('note', { mo: 'gan', ganNhat: 0, ds: [] });
  md('canRao', { ds: [], ngay: [], daXoa: { chu: 0, ms: 0, xong: 0, kyLuc: 0 }, mucTieuCuoi: 500 });
  md('dvCu', []);
  let henLuu = 0;
  function luu() { clearTimeout(henLuu); henLuu = setTimeout(luuNgay, 300); }
  function luuNgay() {
    clearTimeout(henLuu);
    try { localStorage.setItem(KHO, JSON.stringify(S)); } catch (x) { log('Không lưu được: ' + x); bao('Bộ nhớ trình duyệt đầy — chưa lưu được'); }
  }
  window.addEventListener('pagehide', luuNgay);
  document.addEventListener('visibilitychange', () => { if (document.hidden) luuNgay(); });

  /* IndexedDB cho tệp tiếng / ảnh (bản ghi, chuông riêng, ảnh note, tập đã tải) */
  let dbP = null;
  function db() {
    if (!dbP) dbP = new Promise((ok, loi) => {
      const r = indexedDB.open('gadio', 1);
      r.onupgradeneeded = () => { r.result.createObjectStore('tep'); };
      r.onsuccess = () => ok(r.result);
      r.onerror = () => loi(r.error);
    });
    return dbP;
  }
  async function tepGhi(k, blob) { const d = await db(); return new Promise((ok, loi) => { const t = d.transaction('tep', 'readwrite'); t.objectStore('tep').put(blob, k); t.oncomplete = ok; t.onerror = () => loi(t.error); }); }
  async function tepDoc(k) { const d = await db(); return new Promise((ok, loi) => { const r = d.transaction('tep').objectStore('tep').get(k); r.onsuccess = () => ok(r.result); r.onerror = () => loi(r.error); }); }
  async function tepXoa(k) { const d = await db(); return new Promise(ok => { const t = d.transaction('tep', 'readwrite'); t.objectStore('tep').delete(k); t.oncomplete = ok; t.onerror = ok; }); }
  const URL_TEP = {};
  async function urlTep(k) {
    if (URL_TEP[k]) return URL_TEP[k];
    const b = await tepDoc(k);
    if (!b) return '';
    return (URL_TEP[k] = URL.createObjectURL(b));
  }
  function quenUrl(k) { if (URL_TEP[k]) { URL.revokeObjectURL(URL_TEP[k]); delete URL_TEP[k]; } }
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });

  function chiaSe(tieuDe, chu) {
    if (navigator.share) { navigator.share({ title: tieuDe, text: chu }).catch(() => { }); return; }
    if (navigator.clipboard) navigator.clipboard.writeText(chu).then(() => bao('Đã chép vào bộ nhớ tạm — dán vào tin nhắn để gửi')).catch(() => bao('Không chép được'));
  }
  // chọn tệp từ máy (thay cho ACTION_GET_CONTENT)
  function chonTep(nhan) {
    return new Promise(ok => {
      const i = document.createElement('input');
      i.type = 'file'; i.accept = nhan; i.style.display = 'none';
      document.body.appendChild(i);
      let xong = false;
      i.onchange = () => { xong = true; const f = i.files && i.files[0]; i.remove(); ok(f || null); };
      window.addEventListener('focus', () => setTimeout(() => { if (!xong) { i.remove(); ok(null); } }, 1500), { once: true });
      i.click();
    });
  }
