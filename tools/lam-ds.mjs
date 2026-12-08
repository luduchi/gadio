// Tạo data/ds.js từ các tệp danh sách show và câu ánh sáng của bản Android.
// Chạy: node tools/lam-ds.mjs
import fs from 'node:fs';
import path from 'node:path';

const goc = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const doc = f => fs.readFileSync(path.join(goc, f), 'utf8');

function docShow(f, nguon) {
  return doc(f).split('\n').filter(l => l && !l.startsWith('#')).map(l => {
    const c = l.split('\t');
    const trang = c[5] || '';
    const ng = nguon === 'vov' && trang.startsWith('vovplus:') ? 'vovplus' : nguon;
    const o = { d: +c[0], s: +c[1], nhom: c[2], ten: c[3], guid: c[4] || '', trang, nguon: ng };
    o.id = nguon === 'voh' ? c[4] : (trang || c[4]);
    return o;
  });
}

const show = [
  ...docShow('data/show-voh.txt', 'voh'),
  ...docShow('data/show-vov.txt', 'vov'),
  ...docShow('data/show-ngoai.txt', 'rss')
];

const cau = doc('assets/anhsang/cau.txt').split('\n').filter(l => l && !l.startsWith('#')).map(l => {
  const c = l.split('\t');
  return { id: c[0], ms: +c[1], chu: c[2] };
});

const ra = 'window.GADIO_DS=' + JSON.stringify({ show, cau }) + ';\n';
fs.writeFileSync(path.join(goc, 'data/ds.js'), ra);
fs.writeFileSync(path.join(goc, 'data/show.json'), JSON.stringify(show));
console.log('show', show.length, 'cau', cau.length, 'bytes', ra.length);
