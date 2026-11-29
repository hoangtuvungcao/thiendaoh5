# Đăng nhập và liên kết Gamota

Gamota xác thực tài khoản; SePay tiếp tục xử lý nạp tiền. Bật Gamota không thay đổi gói nạp, đơn SePay, số dư, webhook hoặc tài khoản ngân hàng nhận tiền. Không bật thanh toán qua SDK Gamota trong lần tích hợp này.

## Cấu hình

Lấy bộ thông tin SDK do Gamota cấp cho chính game này, điền các biến trong `.env.example`, rồi khởi động lại server:

```dotenv
GAMOTA_ENABLED=true
GAMOTA_API_KEY=
GAMOTA_REF_CODE=
GAMOTA_GAME_ID=
GAMOTA_GOOGLE_CLIENT_ID=
GAMOTA_GTM_ID=
```

Các giá trị trống phải được thay bằng thông tin thật. Thiếu một trong năm trường SDK thì Gamota vẫn tắt, kể cả khi đặt `GAMOTA_ENABLED=true`. Không dùng cấu hình mẫu hoặc thông tin của game khác. Compose đã chuyển các biến này vào container game. Khi chạy binary trực tiếp, truyền chúng vào môi trường tiến trình server.

`GET /api/gamota` cho biết trạng thái thực tế. Khi đã cấu hình đủ, API cung cấp các trường SDK công khai `gmoApiKey`, `gmoRefCode`, `gameId`, `googleClientId`, `gtmId`; không đặt secret dành riêng cho backend vào những trường này. `pay:false` giữ SePay là luồng nạp tiền, `only:[]` giữ lựa chọn tài khoản thường, và `linkGift:false` tắt lời hứa/quà liên kết chưa được triển khai.

## Đăng nhập và liên kết

- Người chơi mới chọn đăng nhập Gamota; server xác minh trước khi tạo tài khoản game.
- Người đã có nhân vật đăng nhập bằng tài khoản hiện tại, rồi dùng mục tài khoản trong Cài đặt để liên kết Gamota. Liên kết giữ nguyên ID tài khoản, nhân vật và ví hiện tại.
- Một ID Gamota chỉ được gắn với một tài khoản game. Gắn lại cùng cặp tài khoản là thao tác lặp an toàn; gắn sang tài khoản khác trả lỗi xung đột. Không tự gộp hoặc di chuyển nhân vật.
- Sau khi liên kết, đăng nhập Gamota sẽ vào đúng tài khoản đã liên kết. Tài khoản thường vẫn có thể dùng mật khẩu cũ. Tài khoản được tạo hoàn toàn qua Gamota không có mật khẩu đăng nhập cục bộ dành cho người dùng.

Các endpoint là `GET/POST /api/gamota`, `POST /api/gamota/link` và `POST /api/gamota/linkGift`. Endpoint liên kết yêu cầu cả phiên game đang có hiệu lực lẫn bằng chứng Gamota. Endpoint quà hiện trả lỗi chưa hỗ trợ và không cấp tiền/vật phẩm.

## Xác minh và lưu trữ

Client dùng SDK chính thức được ghim ở phiên bản `6.2.17`. Backend gọi trực tiếp `https://api-v2.gamota.com/game/get_info` bằng `access_token`, là endpoint `getUserInfo` mà chính phiên bản SDK này sử dụng. Backend yêu cầu `error_code:0`, đọc `data.user_id` từ phản hồi của Gamota và đối chiếu chính xác với ID được gửi lên. Không xác thực bằng `verifyToken`, tên/email hoặc `loginType` do trình duyệt tự khai.

Yêu cầu xác minh có giới hạn thời gian/kích thước phản hồi và không theo chuyển hướng. Access token Gamota chỉ được dùng cho lần xác minh, không lưu vào database, không đưa vào thông báo lỗi. Phiên game tiếp tục dùng token riêng của server; đăng nhập mới vô hiệu hóa phiên cũ theo cơ chế hiện có.

Liên kết nằm trong PostgreSQL ở các trường `h5.accounts.gamota_user_id`, `gamota_real`; ID Gamota có ràng buộc duy nhất. Nâng cấp schema bổ sung cột và chỉ mục, không thay ID tài khoản hiện tại. Lưu thành công mới công bố phiên hoặc trạng thái liên kết.

API người dùng chứng minh chủ thể tài khoản Gamota. Lần tích hợp này không tuyên bố chứng nhận ràng buộc token theo ứng dụng, trạng thái xác minh điện thoại hay điều kiện nhận quà của nhà phát hành; `gamotaReal` giữ `false` khi chưa có hợp đồng xác minh những điều kiện đó. Không suy diễn trạng thái thật từ email, tên hoặc callback phía client.

## Kiểm tra trước khi mở cho người chơi

Chạy test Gamota, auth, PostgreSQL round-trip và SePay trên dữ liệu tạm. Sau khi điền cấu hình thật, kiểm tra trên môi trường staging: tài khoản thường vẫn đăng nhập được; SDK Gamota đăng nhập được; liên kết rồi đăng xuất/đăng nhập lại giữ đúng nhân vật; tài khoản Gamota đã thuộc người khác bị từ chối; checkout vẫn đi qua SePay. Các test mock upstream không thay thế lượt thử với bộ cấu hình Gamota thật.

Nguồn SDK chính thức:

- <https://github.com/gamota-tech/sdk-webjs-release/blob/v6.2.17/dist/docs/integration/web.md>
- <https://github.com/gamota-tech/sdk-webjs-release/blob/v6.2.17/dist/docs/integration/api.md>
- <https://github.com/gamota-tech/sdk-webjs-release/blob/v6.2.17/dist/gmogame-sdk-ui.js>
