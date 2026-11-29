# Truyền Công hằng ngày — quy tắc cân bằng cục bộ

Nguồn giao diện public xác nhận đệ tử cùng tổ đội với sư phụ được thêm 10% tu vi khi hạ quái (`web/src/game/data/mentor.js`) và Truyền Công cần 30 quái cùng hạ (`ui.mentor.shopNote` trong `characterLabels.js`, bản Việt và Anh). Nguồn public không công bố lượng tu vi và Sư Đức của phần thưởng hằng ngày.

Máy chủ này dùng quy tắc cục bộ để chức năng có thể hoàn thành thật: mỗi cặp sư phụ–đệ tử, mỗi ngày Việt Nam (UTC+7), sau đúng 30 quái đủ điều kiện, đệ tử nhận thư có tổng lượng tu vi máy chủ đã cấp cho người hạ quái trong 30 lượt đó (đã tính thưởng và tỷ lệ máy chủ), còn sư phụ nhận thư có **1 Sư Đức**. Đây là cân bằng cục bộ, không phải tuyên bố khớp lượng thưởng máy chủ gốc. Tiêu đề và nội dung thư ghi rõ điều này.

Hai người phải còn quan hệ Sư Đồ đang học, sống, được xác thực trong cùng phòng/bản sao/tuyến và cùng danh sách tổ đội đối ứng. Bộ đếm hằng ngày yêu cầu cả hai thực sự có công gây sát thương được máy chủ xác nhận trên cùng con quái. Thưởng 10% chỉ yêu cầu cùng tổ đội và hiện diện hợp lệ; không yêu cầu sư phụ phải gây sát thương trong lượt đó.

Đòn đánh trực tiếp, sát thương theo thời gian và đường thưởng Pháp Tướng dùng chung quy tắc. Mỗi vòng đời quái có biên nhận từ phòng, định danh quái và thời điểm hồi sinh, nên xử lý lại cái chết không cộng lần nữa. Bộ đếm dừng ở 30; biên nhận trả thưởng lưu riêng khỏi thư và vẫn có hiệu lực khi xóa thư hoặc khởi động lại. Thư và biên nhận được lưu trong cùng giao dịch với lần hạ quái; gói thông báo chỉ phát sau khi lưu thành công. Quái mô phỏng, xe hộ tống và các luồng sự kiện có thưởng riêng không được tính qua đường thưởng quái thường.
