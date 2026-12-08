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
    # Sao lưu: nút lưu / gửi tệp vừa làm (iPhone cần người bấm mới mở được bảng gửi)
    ("""    h += '<div id="slTien"></div>';\n""",
     """    h += '<div id="slTien"></div>';\n    if (t.choGui) h += '<div class="hang"><button class="nut dam" data-hd="slGuiNgay">' + IC.gui + 'Lưu / gửi tệp vừa làm</button></div>';\n"""),
    ("""      case 'slChon': if (!banSL())""", """      case 'slGuiNgay': A.saoLuuMoGui(); break;\n      case 'slChon': if (!banSL())"""),
    # Sao lưu: trang web không tự sao lưu, không chép ghi âm ra ngoài được — ẩn hai mục đó
    ("""    h += muc('TỰ SAO LƯU');""", """    if (t.coTu !== false) {\n    h += muc('TỰ SAO LƯU');"""),
    ("""    h += muc('KHÔI PHỤC · CHUYỂN MÁY');""", """    } // hết mục tự sao lưu (iPhone ẩn)\n    h += muc('KHÔI PHỤC · CHUYỂN MÁY');"""),
    ("""    h += muc('GHI ÂM LƯU RIÊNG');""", """    if (t.coTu !== false) {\n    h += muc('GHI ÂM LƯU RIÊNG');"""),
    ("""      h += '<p class="ghi">Muốn app nhẹ bớt: chép ra rồi xoá bớt bản ghi cũ trong app — bản ở ngoài vẫn còn.</p>';\n    }\n""",
     """      h += '<p class="ghi">Muốn app nhẹ bớt: chép ra rồi xoá bớt bản ghi cũ trong app — bản ở ngoài vẫn còn.</p>';\n    }\n    } // hết mục ghi âm lưu riêng (iPhone ẩn)\n"""),
    ("""    h += '<p class="ghi">“Sao lưu vào máy” cất tệp ở <b>' + e(t.noiSao || '') + '</b> — gỡ app vẫn còn. Đổi máy: “Gửi đi” qua Zalo, Gmail, Drive… '
      + 'rồi trên máy mới mở tệp đó bằng Gadio (hoặc vào đây bấm Khôi phục).</p>';""",
     """    h += '<p class="ghi">“Sao lưu vào máy” tải tệp .zip về <b>' + e(t.noiSao || '') + '</b> — xoá dữ liệu Safari vẫn còn tệp. Nên sao lưu thỉnh thoảng, nhất là trước khi đổi máy. '
      + 'Đổi máy: “Gửi đi” qua Zalo, Gmail, Drive… rồi trên máy mới mở Gadio, vào đây bấm Khôi phục và chọn tệp đó.</p>';"""),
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
