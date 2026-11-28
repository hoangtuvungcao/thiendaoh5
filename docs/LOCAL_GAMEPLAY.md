# Hướng dẫn các hệ thống chơi trên máy chủ

Tài liệu mô tả luật chơi đang thực thi trong dự án. Tiến độ, hồi chiêu, vật phẩm tiêu hao và phần thưởng được máy chủ lưu; tải lại trang hoặc gửi lại thao tác không tạo thêm lượt hay quà. Ngày mới bắt đầu lúc **00:00 UTC+7**, tuần mới bắt đầu lúc **00:00 thứ Hai UTC+7**.

## PK và Đoạt Hồn

### Chọn chế độ PK

Chọn chế độ PK trên HUD trước khi đánh người chơi. PK ngoài hoạt động cần máy chủ bật PvP, cả hai nhân vật từ **Trúc Cơ I** trở lên và đang ở bản đồ cho phép giao chiến. Trấn an toàn, bản đồ hòa bình và Gia Viên bảo vệ người chơi.

| Chế độ | Mục tiêu có thể công kích |
| --- | --- |
| Hòa bình | Không chủ động đánh người chơi ngoài luật riêng của hoạt động. |
| Thiện ác | Người có màu PK tím/đỏ. |
| Tổ đội | Người ngoài tổ đội và đạo lữ. |
| Tông môn | Người ngoài tổ đội, đạo lữ và tông môn. |

Luận Kiếm áp dụng quan hệ đối thủ do phòng đấu xác định. Các kỹ năng hỗ trợ chỉ tác dụng lên người đủ quan hệ đồng minh; chọn chế độ PK ảnh hưởng việc xác định quan hệ này.

### Dùng Đoạt Hồn Phiên

1. Mua **Đoạt Hồn Phiên** tại Trân Bảo Các. Mở Túi đồ, chọn vật phẩm rồi bấm **Dùng**. Mỗi lần dùng tiêu hao một phiên và tạo hiệu lực tối đa **10 phút**.
2. Hạ một người chơi hợp lệ trong PK khi phiên còn hiệu lực. Máy chủ tạo dấu hồn tại đúng vị trí, bản đồ và tuyến người đó bị hạ; thời gian chờ là **30 giây**. Luận Kiếm và bản đồ bảo vệ không tạo dấu hồn.
3. Người vừa hạ đối thủ đến trong **4 ô** quanh dấu hồn, bấm biểu tượng Đoạt Hồn ở hàng hiệu ứng, chọn **Đoạt Hồn · 5 giây** và đứng yên tới hết vận công.
4. Bắt thành công tiêu hao hiệu lực phiên. Người bị bắt chuyển về Lạc Phong và bị giữ tối đa **2 phút**. Người dùng phiên tử trận cũng mất hiệu lực phiên.

Nếu không ai bắt trong 30 giây, hết thời gian giam hoặc được cứu, người bị giữ hồi sinh tại **Lạc Phong**, đầy khí huyết và nội lực. Thời hạn tiếp tục trôi khi mất kết nối.

### Chiêu Hồn cứu đồng đội

Người cứu phải còn sống và thuộc cùng tông môn hoặc cùng tổ đội đã được máy chủ xác nhận; không thể tự cứu mình. Có thể cứu cả dấu hồn đang chờ và dấu hồn đã bị giam.

Người bị giữ dùng **Gửi tọa độ tổ đội** hoặc **Gửi tọa độ tông môn** trong cửa sổ Đoạt Hồn. Người cứu đến **dấu hồn ở bản đồ, tuyến và phụ bản cũ**, đứng trong 4 ô rồi chọn **Chiêu Hồn · 10 giây**. Sau khi cứu thành công, người bị giữ hồi sinh tại Lạc Phong.

Di chuyển, đổi bản đồ, đổi phiên hoặc chịu sát thương từ người chơi làm ngắt vận công, gồm sát thương phản lại và sát thương theo thời gian có nguồn là người chơi. Quái đánh không ngắt vận công. Khi bị ngắt, phải bắt đầu lại trong thời hạn còn lại của dấu hồn.

## Đạo Vực

### Mở và nâng Đạo Vực

Đạo Vực mở từ **Đại Thừa I** (cấp 63). Vào **Tu Luyện → Đạo Vực → Ngũ Vực**, chọn hệ rồi bấm **Định hệ**. Lần đầu miễn phí. Đổi hệ sau đó tốn **1 Tẩy Vực Phù**, giữ nguyên Vực Cấp, bậc và phẩm các dòng Vực Văn.

Trong thẻ **Tế Vực**, dùng Vực Thạch và linh thạch để tăng Vực Cấp. Mỗi cấp tốn `4 + floor(Vực Cấp hiện tại / 4)` Vực Thạch; linh thạch hiển thị trước khi xác nhận. Tại Vực Cấp **18, 36, 54 và 72**, cần **Đột phá** bằng lần lượt **1, 2, 3 và 4 Đạo Vực Châu** để lên bậc tiếp theo. Có 5 bậc; sau bậc cuối vẫn có thể tăng Vực Cấp.

Vào **Vực Văn** để khắc các dòng chỉ số. Các ô mở ở Vực Cấp **1, 11, 21, …, 81**, tối đa 9 ô. Mỗi ngày được giảm 1 Vực Văn Thạch cho lần khắc đầu; không khóa dòng thì lần đó miễn phí. Khóa `n` dòng làm chi phí cơ bản thành `1 + n(n+1)/2` viên và phải chừa ít nhất một dòng để khắc. Sau khi khắc, chọn **Thay mới** hoặc **Giữ cũ** rồi mới khắc tiếp/đổi hệ. Sau 39 lượt liên tiếp không ra dòng Tiên, lượt kế tiếp được bảo đảm ít nhất một dòng Tiên ở phần không khóa.

### Dùng chiêu vực trong trận

Trong thẻ Tế Vực, bấm **Gắn lên thanh kỹ năng**, rồi bấm ô Đạo Vực khi giao chiến. Nếu thanh đầy, giao diện mở phần sắp thanh kỹ năng để chọn chỗ. Chiêu không tốn nội lực, hồi cơ bản **90 giây** và tạo vòng cố định tại chỗ thi triển, phát tác mỗi giây.

| Bậc | Bán kính | Thời gian |
| --- | --- | --- |
| 1 | 5 ô | 8 giây |
| 2 | 5,5 ô | 8,5 giây |
| 3 | 6 ô | 9 giây |
| 4 | 6,5 ô | 9,5 giây |
| 5 | 7 ô | 10 giây |

Số tầng của chiêu là **1 + floor(min(Vực Cấp, 90) / 10)**, từ 1 tới 10 tầng. Mỗi tầng tạo tác dụng sau:

| Hệ | Tác dụng trong vòng vực |
| --- | --- |
| Kim | Phe mình tăng 0,8 điểm phần trăm xuyên phá. |
| Mộc | Phe mình hồi 0,25% khí huyết tối đa mỗi giây. |
| Thủy | Địch giảm 3% tốc chạy và giảm 2 điểm phần trăm chỉ số giảm hồi chiêu. |
| Hỏa | Địch chịu thiêu đốt mỗi giây, hệ số 4% công kích của người thi triển. |
| Thổ | Phe mình giảm 1,2% sát thương phải nhận. |

Có **Song Linh Căn** thì chọn được hệ phụ khác hệ chính và trùng căn thứ hai đã mở: hệ chính nhận 60% số tầng, làm tròn lên; phần còn lại thuộc hệ phụ. Tổng số tầng giữ nguyên. Các hiệu ứng cùng loại từ nhiều vòng chỉ giữ mức mạnh nhất. Yêu Vương nhận nửa số tầng áp của Hỏa/Thủy, làm tròn lên. Khi người thi triển tử trận, rời bản đồ hoặc đổi phiên, vòng vực kết thúc.

### Chuỗi nhiệm vụ truyền thừa

Sau chính tuyến **Huyền Cơ Tử** ở Đại Thừa, gặp ông tại **Liệt Thiên Hoang Nguyên** để làm chuỗi Đạo Vực:

| Nhiệm vụ | Việc cần làm | Thưởng |
| --- | --- | --- |
| Đạo Có Hình | Nói chuyện với Huyền Cơ Tử. | Tu vi theo cảnh giới. |
| Định Hệ | Chọn một hệ Đạo Vực. | 12 Vực Thạch và tu vi theo cảnh giới. |
| Tế Vực Lần Đầu | Nâng tới Vực Cấp 3. | Tu vi theo cảnh giới. |
| Vực Mở Giữa Trận | Thi triển Đạo Vực một lần, rồi về gặp Huyền Cơ Tử. | Tu vi theo cảnh giới. |

Hai bước định hệ/nâng cấp tự hoàn thành khi đủ điều kiện. Bước cuối chỉ tính lần thi triển hợp lệ; các nhịp phát tác và bấm lại khi đang hồi không tạo thêm tiến độ.

## Vật phẩm hỗ trợ

Mở **Túi đồ → chọn vật phẩm → Dùng** khi nhân vật còn sống, đủ cảnh giới và vật phẩm không khóa. Thời gian còn lại hiện ở hàng hiệu ứng; bấm biểu tượng để xem tác dụng. Với các đan dược bên dưới, uống thêm cộng **thời gian**, giữ một mức hiệu lực.

| Vật phẩm | Cảnh giới tối thiểu | Thời gian mỗi viên | Tác dụng |
| --- | --- | --- | --- |
| Tụ Linh Đan | Luyện Khí I | 30 phút | Tu vi từ quái +25%. |
| Chiêu Tài Đan | Luyện Khí I | 30 phút | Linh thạch từ quái +30%, trừ Yêu Vương thế giới; quy tắc vật phẩm bên dưới. |
| Hộ Thân Đan | Luyện Khí IV | 30 phút | Khí huyết tối đa +10%; sát thương phải nhận −10%. |
| Liệt Hỏa Đan | Luyện Khí IV | 30 phút | Sát thương +12%; bạo kích +5 điểm phần trăm. |
| Tật Phong Đan | Trúc Cơ I | 10 phút | Tốc chạy +6%. |
| Tĩnh Tâm Đan | Kim Đan I | 15 phút | Kháng trạng thái +8 điểm phần trăm. |
| Hồi Xuân Đan | Kim Đan I | 15 phút | Trị liệu và lá chắn bản thân tạo +10%. |
| Thiết Cốt Đan | Kim Đan I | 15 phút | Kháng bạo kích +4 điểm phần trăm. |

**Tật Hành Phù** dùng từ Luyện Khí I, tăng 40% tốc chạy trong 60 giây. Mỗi lần dùng tiêu hao một phù và làm mới hiệu lực; không cộng thời gian theo số lượng chọn.

Chiêu Tài tăng **tương đối 15% xác suất rơi vật phẩm không phải trang bị**, tối đa 100%, trong bí cảnh, Trấn Yêu Tháp, Nhân Hoàng Cổ Lăng và bản đồ chiến trường. Ví dụ xác suất 20% thành 23%. Trang bị không nhận hệ số này; các hiệu ứng trùng và số tầng không nhân thêm thưởng. Hết hạn thì hệ số ngừng áp dụng.

## Nhiệm vụ ngày và lệnh tuần

Mở **Nhiệm vụ**, chọn nhiệm vụ để xem mục tiêu/phần thưởng rồi dùng **Tới gặp** hoặc **Đi trả nhiệm vụ**. Có thể tới bảng **Truy Nã** qua **Hoạt động → Năng động**; NPC nhận/trả là **Triệu Mãnh**. Hoàn thành **Học Võ Công** trong chính tuyến để mở nhóm Truy Nã.

Nhiệm vụ ngày làm lại từ 00:00 UTC+7. Các lệnh theo bản đồ còn phụ thuộc cảnh giới và chính tuyến đã mở; chọn lệnh đúng vùng đang tu luyện. Ví dụ **Truy Nã Yêu Thú** cần hạ 20 quái không thấp hơn mình quá 4 cấp; lệnh vùng có thể yêu cầu hạ quái, nộp nguyên liệu hoặc nói chuyện với NPC. Khi trả nhiệm vụ thu thập, vật phẩm phải còn trong túi hoặc kho tràn và không bị khóa; số lượng cần nộp được tiêu hao.

Mỗi tuần máy chủ chọn **3 lệnh khác nhau** từ nhóm lệnh tuần, cùng bộ lệnh cho mọi người. Phần lớn mở từ cấp 15, riêng lệnh Yêu Vương thế giới từ cấp 18, sau Học Võ Công. Mỗi lệnh nhận thưởng một lần trong tuần rồi làm mới vào thứ Hai.

| Lệnh tuần | Mục tiêu |
| --- | --- |
| Phá Cảnh Lệnh | Vượt bí cảnh 4 lần. |
| Trảm Vương Lệnh | Hạ 5 Yêu Vương đủ điều kiện tính công. |
| Trấn Tháp Lệnh | Vượt 10 tầng Trấn Yêu Tháp. |
| Thám Lăng Lệnh | Hoàn thành 2 lượt Nhân Hoàng Cổ Lăng, mỗi lượt đủ 10 phút. |
| Ngự Triều Lệnh | Đạt mốc Thú Triều 2 lần. |
| Tầm Bảo Lệnh | Đào Tàng Bảo Đồ 3 lần. |
| Luyện Đan Lệnh | Luyện đan 6 lần. |
| Rèn Binh Lệnh | Cường hóa trang bị 20 lần. |
| Thương Lộ Lệnh | Làm 10 bước Lệnh Thương Hội. |
| Thiên Hạ Lệnh | Tham gia hạ Yêu Vương thế giới 2 lần. |

Lệnh tuần thưởng tu vi theo hệ số **450 lượt quái** và linh thạch theo **0,1 giờ** thu nhập ở cấp tính thưởng của nhiệm vụ. Truy Nã ngày dùng hệ số thưởng riêng ghi trên thẻ nhiệm vụ. Máy chủ tính phần thưởng theo cấp, không có một lượng tu vi cố định cho mọi nhân vật.

Trả đủ **cả ba lệnh luân phiên được chọn trong cùng tuần** sẽ ghi một tuần hoàn thành. Đủ **4 tuần liên tiếp** nhận vĩnh viễn khung **Trấn Yêu**; đủ **8 tuần liên tiếp** nhận thêm nền **Trấn Yêu Tháp**, đúng các mốc ngoại quan trong dữ liệu client. Hai lệnh tuần thường không thay thế một trong ba lệnh luân phiên. Bỏ lỡ một tuần làm chuỗi tiếp theo bắt đầu lại từ một; ngoại quan đã nhận vẫn được giữ.

Chuỗi tuần, ngoại quan và phần thưởng nhiệm vụ được lưu cùng một giao dịch; nhận ngoại quan mới cũng tính lại chỉ số ngay. Gửi lại lệnh trả nhiệm vụ hoặc khởi động lại không tăng chuỗi hay cấp lại ngoại quan. Khi nâng cấp bản lưu đã trả đủ ba lệnh của tuần hiện tại, máy chủ bổ sung mốc tuần còn thiếu mà không phát lại thưởng nhiệm vụ; không truy lĩnh các bảng tuần cũ. Trường `quests.weekly` lưu tuần hoàn thành gần nhất, chuỗi hiện tại và kỷ lục; đây là cấu trúc lưu local, không phải xác nhận schema backend public.

Tiến độ hoạt động chỉ tăng sau hành động đã hoàn tất: luyện đan thành công, bí cảnh đã vượt, tầng tháp đã thắng, đào bảo đã xong… Việc mở cửa sổ hay vào rồi rời hoạt động không thay cho mục tiêu. Đổi ngày/tuần chỉ làm mới nhóm tương ứng; chính tuyến và điều kiện đã hoàn thành vẫn được giữ.

## Phúc Lợi, Năng động và sự kiện máy chủ

### Nhận quà hằng ngày

Vào **Phúc Lợi**, chọn từng thẻ rồi bấm **Nhận**, hoặc dùng **Nhận tất cả** cho các mốc đã đủ điều kiện:

- **Điểm danh:** một lần mỗi ngày; đếm số lần trong tháng. Rương thêm ở mốc 7, 14, 21 và 28 lần; sang tháng bắt đầu lịch mới.
- **Đăng nhập 7 ngày:** đếm ngày thực sự vào game, không cần liên tiếp. Đăng nhập lại trong cùng ngày không tăng số ngày.
- **Quà trực tuyến:** mốc 10, 30, 60, 120 và 240 phút mỗi ngày; có linh thạch, Tiên Ngọc khóa, đan dược và nguyên liệu theo thẻ thưởng.
- **Quà cảnh giới:** nhận một lần tại mỗi mốc cảnh giới; phần quà liên quan linh căn lấy theo căn của nhân vật.
- **Thẻ Đặc Quyền/Tiên Duyên:** cần quyền lợi tương ứng còn hiệu lực hoặc đã được máy chủ ghi nhận. Phần thưởng ngày nhận một lần mỗi ngày; các gói quà mốc nhận một lần.

Tại **Hoạt động → Năng động**, làm các việc trong danh sách để tích điểm. Mỗi việc chạm đủ yêu cầu chỉ cộng điểm một lần trong ngày, đồng thời cho lượng **Chân Nguyên bằng 2 lần điểm của việc đó**. Bấm các rương ở mốc **20, 40, 60, 80 và 100 điểm** để nhận quà. **Nhận tất cả** nhận các mốc đã mở.

### Vòng Quay

Vào **Phúc Lợi → Vòng Quay** hoặc chọn **Quay** ở bảng Hoạt động. Đạt **40, 70 và 100 Năng động** lần lượt mở ba lượt miễn phí trong ngày. Bấm **Quay** khi còn lượt; lượt chưa dùng hết mất khi sang ngày mới, bộ đếm bảo đảm quà được giữ.

Phần thưởng gồm Tiên Ngọc khóa, Cường Hóa Thạch, Tái Tạo Tinh, Kinh Văn, Tụ Linh Đan, Thần Hóa Tinh, Hộ Phù Thạch, Hồng Mông Tinh và các hộp trang bị. Sau 59 lượt liên tiếp chưa ra Hộp Bộ Trang, lượt tiếp theo được bảo đảm hộp này. Mỗi lượt chỉ tiêu hao sau khi máy chủ lưu thành công kết quả và quà.

### Sự kiện theo lịch và góp điểm

Vào **Hoạt động → Sự kiện** để xem thời gian mở/đóng, mục tiêu, giới hạn tới hôm nay và từng mốc quà. Làm đúng nội dung trên thẻ; khi đủ, bấm **Nhận** hoặc **Nhận tất cả**. Các mốc **Tôn Quý** cần Lệnh Bài Tôn Quý đúng sự kiện. Tiến độ tuần/mùa tách theo đợt; quà một mốc không thể nhận lặp.

Sự kiện có thể dùng số lượt chơi, chỉ số nhân vật, ngày đăng nhập hoặc giao dịch đã ghi nhận để tính tiến độ. Một số sự kiện mở dần mức tiến độ theo ngày; khi thẻ báo đã đủ phần hôm nay, chờ ngày mới để tiếp tục tích. Hết giờ chơi còn **24 giờ nhận quà đã đạt**, theo cửa sổ thời gian của sự kiện.

Với sự kiện **góp điểm**, bảng hiện tổng điểm, số người đủ mức góp tối thiểu và điểm cá nhân của bạn. Mọi nhân vật đã có tiến độ trong máy chủ đều góp vào tổng, kể cả đang offline. Để nhận mốc có yêu cầu `N`, bạn phải đạt mức góp tối thiểu của sự kiện và tổng máy chủ phải đạt `N × max(số người đủ mức tối thiểu, 1)`. Quà góp điểm đủ điều kiện còn sót sau thời gian nhận của sự kiện cố định ngày được gửi vào **Hộp thư**, hạn thư 30 ngày.

### Bảng Tranh Bá và Phong Thần

Các bảng trong **Tranh Bá** và bảng hạng trên thẻ sự kiện tính nhân vật thuộc máy chủ hiện tại, gồm người đang offline. Bấm **Xem bảng** để xem người dẫn đầu và vị trí của mình; mốc tối thiểu, cách tính điểm và quà từng nhóm hạng hiện trên bảng. Bảng chuyên môn Luyện Đan/Luyện Khí dùng cùng hạng cho người bằng điểm. Các bảng khác dùng chỉ số phụ theo loại bảng và mã tài khoản để giữ thứ tự ổn định.

Điểm hạng đến từ trạng thái hoặc hành động đã lưu: lực chiến, cảnh giới, Phi Kiếm, Linh Sủng, Đạo Vực, Linh Khí, Thần Thú, Đạo Quả, ngoại hình hoặc tiến độ sự kiện tương ứng. Bảng tiêu dùng khấu trừ Tiên Ngọc thu được từ bán hàng Thương Hội trong cửa sổ tính điểm; tiền bán hàng không tạo thêm điểm tiêu dùng hợp lệ. Bảng tông môn xếp theo kinh nghiệm tông; người nhận quà phải có ít nhất **24 giờ** trong tông tại giờ chốt.

Sau giờ kết thúc, máy chủ chốt bản ghi bảng và gửi quà đủ hạng vào **Hộp thư** một lần. Kết quả đã chốt giữ nguyên qua lần mở lại bảng và khởi động lại. Mở thư, bấm nhận phần thưởng trong vòng 30 ngày.

Vào **Tranh Bá → Phong Thần Bảng** để xem người đầu tiên vượt một mốc khi máy chủ lưu hành động đó. Mỗi cảnh giới từ Trúc Cơ có 3 vị trí; các mốc riêng như tầng tháp 50/100, Phi Kiếm 30/50, Quả Vị 50/100, Luyện Thể 90, Đại Chu Thiên 72 và Pháp Tướng mười sao có 1 vị trí. Nhân vật đã ở trên mốc trước khi cơ chế ghi nhận hoạt động không được tự xếp vào lịch sử.

Quà Phong Thần gửi qua thư: vị trí đầu nhận **500 Tiên Ngọc khóa, 100 Tranh Bá Lệnh Phù và Lệnh Bài Tiên Lộ Tiên Phong**; vị trí 2–3 nhận **300 Tiên Ngọc khóa, 60 Tranh Bá Lệnh Phù và cùng lệnh bài**. Người đầu đạt cảnh giới cuối nhận thêm **khung Phong Thần**. Bảng lưu người đạt và thời điểm; một nhân vật không chiếm lặp vị trí trong cùng mốc.

## Tàng Bảo Đồ Cao Cấp

Trong **Túi đồ**, dùng **Tàng Bảo Đồ Cao Cấp** hoặc ghép **5 Tàng Bảo Đồ thường** thành một bản cao cấp. Mỗi ngày mở được một bản cao cấp; bản thường có giới hạn 10 lượt đào mỗi ngày. Khi mở, máy chủ chọn bãi PK phù hợp cảnh giới và thông báo tọa độ, bản đồ, tuyến trên kênh thế giới.

Đến dấu kho báu, đứng trong **2,5 ô** rồi chọn **Đào**. Bản cao cấp gọi ra một **Yêu Vương bảo tàng** tại chỗ; đào chưa trao quà. Hạ Yêu Vương để chủ bản đồ nhận đúng **2.000 linh thạch**, kể cả người khác tung đòn kết liễu. Trận này không tiêu hao lượt Yêu Vương thông thường, không tăng bộ đếm hạ Yêu Vương và không rơi trang bị hay nguyên liệu riêng.

Yêu Vương và khí huyết còn lại được lưu qua mất kết nối hoặc khởi động lại máy chủ. Sau khi đổi tuyến, trở lại đúng bản đồ và tuyến đã công bố để đánh tiếp. Chỉ được mở bản đồ tiếp theo sau khi hạ Yêu Vương đang giữ rương. Phần thưởng được lưu cùng đòn kết liễu; gửi lại đòn đánh không nhận thêm linh thạch.

## Thú Triều

Mở **Hoạt động → Thú Triều** từ cấp 9. Sự kiện mở lúc **00:00, 06:00, 12:00, 18:00 UTC+7**, kéo dài **20 phút**, báo trước 5 phút. Chọn bãi săn công cộng có quái thường từ cấp 9; bản đồ an toàn, bí cảnh, tông môn và chiến trường không tính điểm. Mỗi khung luân phiên một biến thể, cùng lịch cho mọi người.

| Nội dung | Điều kiện và điểm |
| --- | --- |
| Hạ quái tại bãi | Quái thường **+1**; quái thấp hơn người chơi quá 8 cấp không tính. Tinh anh chỉ tính ở đợt Triều Yêu Vương, **+3**. |
| Thú Vương | Xuất hiện sau 15 phút ở bãi đang có người. Khi hạ được, mỗi người thực sự gây ít nhất **2% máu tối đa** nhận **+10**; đòn kết liễu không thay cho điều kiện góp sức. |
| Thú Vương Đào Tẩu | Thú Vương xuất hiện sau **8 phút**, chạy tránh người chơi. Cả bãi có **2 phút** để hạ; người góp đủ 2% nhận **+15**. Hết hạn nó thoát và không cho điểm. |
| Hộ Linh Trận | Từ phút thứ nhất, mỗi phút hiện một **Trận Nhãn** tồn tại **40 giây**. Đứng trong vòng vàng bán kính 3 ô, giữ liên tục **10 giây** để tịnh hoá; người đã giữ vòng ít nhất **3 giây** nhận **+5**. |
| Triều Yêu Vương | Tinh anh cho 3 điểm; Thú Vương dùng loại Yêu Vương của bãi nếu có. |

Máy chủ đo vị trí người còn sống để tính thời gian giữ Trận Nhãn. Mất kết nối, thay phiên đăng nhập, chết hoặc khoảng gián đoạn mô phỏng quá một giây không tự tích thêm thời gian. Khi vòng không còn người giữ liên tục, thanh tịnh hoá bắt đầu lại. Thẻ hoạt động và vòng trên bản đồ hiện tiến độ/thời hạn do máy chủ xác nhận; có thể bấm **Tới** để tới Trận Nhãn hoặc Thú Vương đang hoạt động trên kênh hiện tại.

Đạt **20/60/120 điểm**, mỗi mốc nhận một thư thưởng riêng và lần lượt **3/6/10 Yêu Lệnh**, cùng vật phẩm của mốc. Đạt mốc đầu trong một khung tính một lượt tiến độ Thú Triều cho lệnh tuần. Kết thúc khung, **ba hạng đầu** nhận thêm **5/3/2 Yêu Lệnh** qua thư, kể cả đã offline. Bảng xếp theo điểm, rồi cấp cao hơn, rồi mã tài khoản để chốt thứ tự ổn định. Điểm và quà đã cấp giữ nguyên khi đăng nhập lại hoặc khởi động lại máy chủ; mở lại thư không tạo lượt thưởng mới.

Lịch, điểm, ngưỡng 2%, thông số Trận Nhãn/Đào Tẩu và Yêu Lệnh top 3 được đối chiếu với [activityDrops.v2.js](../web/src/game/data/activityDrops.v2.js). Bản local tạo Thú Vương riêng cho mỗi bãi/kênh: ưu tiên tinh anh, riêng Triều Yêu Vương ưu tiên boss tại bãi; máu bằng máu loại gốc nhân `2 + 2,5 × max(1, số người đủ điều kiện lúc xuất hiện)`. Không cộng thêm đồ rơi quái thường vào thưởng Thú Vương sự kiện. Đây là luật backend local đã được kiểm thử, không xác nhận toàn bộ backend public dùng cùng cơ chế lưu trữ, chọn quái hay cân bằng.

## Tra cứu luật và triển khai

Luật chi tiết của các hệ thống bổ sung nằm tại [Chính Tà Chi Chiến](local-war-rules.md), [Bí Khố Hoàng Lăng](local-hoang-lang-secret.md) và [bảng xếp hạng máy chủ](local-rankings.md). Các tài liệu này phân biệt hợp đồng client public với chính sách server local; kết quả kiểm thử được ghi riêng trong [báo cáo xác minh](VERIFICATION.md).

Các bảng vật phẩm, nhiệm vụ, mốc thưởng và lịch sự kiện nằm trong [database.sql](../database.sql). Luật thực thi được tổ chức tại [Soul](../src/systems/soul.rs), [PvP](../src/systems/pvp.rs), [Đạo Vực](../src/systems/dao_vuc.rs), [tiến trình tu luyện](../src/systems/progression.rs), [nhiệm vụ](../src/systems/quest_progress.rs), [vật phẩm hỗ trợ](../src/systems/item_buffs.rs), [Phúc Lợi/sự kiện](../src/systems/liveops.rs), [bảng hạng](../src/systems/liveops_ranks.rs), [Phong Thần](../src/systems/liveops_firsts.rs) và [Tàng Bảo Đồ](../src/systems/treasure_hunt.rs).

Hướng dẫn cấu hình máy chủ, Docker, PostgreSQL và ngân sách VPS nằm trong [DEPLOYMENT.md](DEPLOYMENT.md).
