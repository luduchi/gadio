#!/usr/bin/env python3
"""Vá app.js (giao diện chép nguyên từ bản Android) cho đúng với iPhone.
Chạy lại mỗi lần chép app.js mới từ mã nguồn:  python3 tools/va-app.py"""
import sys, pathlib

p = pathlib.Path(__file__).resolve().parent.parent / 'app.js'
s = p.read_text(encoding='utf-8')

VA = [
    # ▶ Radio: chữ giới thiệu ở màn ▶ Radio
    ("""Chỉ nghe tiếng: tắt màn hình vẫn nghe, hẹn giờ ngủ, câu ánh sáng, tiếng ồn song song dùng chung với radio. Video đang phát trực tiếp (live) chưa nghe được.""",
     """Trên iPhone bài phát bằng trình phát YouTube ngay trong Gadio (lần đầu có thể phải chạm vào khung video một lần). Hẹn giờ ngủ, câu ánh sáng, tiếng ồn song song dùng chung với radio. """
     """Tắt màn hình mà vẫn muốn nghe: mở Gadio bằng trình duyệt Brave và bật Brave › Cài đặt › Media › Background Audio. Vài bài chủ kênh không cho phát ngoài YouTube — Gadio tự qua bài kế."""),
    # Màn đang nghe: dòng chữ cuối
    ("""Phím bên hông: âm lượng chung của máy · khung Trộn âm: chỉnh riêng radio, tiếng ồn · tắt màn hình vẫn nghe tiếp · '""",
     """Phím bên hông: âm lượng chung của máy · khung Trộn âm: chỉnh riêng radio, tiếng ồn · ' + (p.ytBai ? 'tắt màn hình vẫn nghe khi mở bằng Brave có bật Background Audio · ' : 'tắt màn hình vẫn nghe tiếp · ')"""),
    # ▶ Radio không tải về máy được trên iPhone
    ("""if (!p.live && (p.uniq || p.ytBai)) h += '<button id="nutTai"></button>';""",
     """if (!p.live && p.uniq) h += '<button id="nutTai"></button>';"""),
]

loi = 0
for cu, moi in VA:
    if moi in s:
        continue
    n = s.count(cu)
    if n != 1:
        print('⚠ không vá được (thấy %d chỗ): %s…' % (n, cu[:70]))
        loi += 1
        continue
    s = s.replace(cu, moi)
p.write_text(s, encoding='utf-8')
print('app.js đã vá' + (' (%d chỗ không vá được)' % loi if loi else ''))
sys.exit(1 if loi else 0)
