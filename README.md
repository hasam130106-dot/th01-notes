# TH01 – ỨNG DỤNG GHI CHÚ ĐA MÀN HÌNH

## 1. Giới thiệu

**Tên ứng dụng:** TH01 Notes – Quản lý ghi chú

**Mô tả:** Ứng dụng được xây dựng bằng React Native và Expo, cho phép người dùng thêm, xem, chỉnh sửa và xóa ghi chú thông qua giao diện nhiều màn hình.

## 2. Chức năng của ứng dụng

| STT | Chức năng | Trạng thái |
|---|---|---|
| 1 | Hiển thị danh sách ghi chú | Hoàn thành |
| 2 | Thêm ghi chú mới | Hoàn thành |
| 3 | Xem chi tiết ghi chú | Hoàn thành |
| 4 | Chỉnh sửa ghi chú | Hoàn thành |
| 5 | Xóa ghi chú | Hoàn thành |
| 6 | Xác nhận trước khi xóa | Hoàn thành |
| 7 | Kiểm tra tiêu đề và nội dung bắt buộc | Hoàn thành |
| 8 | Lưu dữ liệu bằng AsyncStorage | Hoàn thành |
| 9 | Duy trì dữ liệu sau khi mở lại ứng dụng | Cần kiểm thử thực tế |

## 3. Công nghệ sử dụng

- React Native
- Expo SDK 54
- JavaScript
- React Hooks (`useState`, `useEffect`)
- React Navigation
- AsyncStorage
- Visual Studio Code

## 4. Cấu trúc thư mục

```text
th01-notes/
├── App.js
├── index.js
├── app.json
├── package.json
├── README.md
└── src/
    ├── screens/
    │   ├── NotesListScreen.js
    │   ├── NoteDetailScreen.js
    │   └── NoteFormScreen.js
    └── components/
        └── NoteCard.js
```

## 5. Cách cài đặt và chạy ứng dụng

### 5.1. Yêu cầu môi trường

- Node.js và npm.
- Visual Studio Code.
- Expo SDK 54.
- Trình duyệt Google Chrome (chạy Web).
- Expo Go (chạy trên điện thoại Android).

### 5.2. Cài đặt dự án

Mở Terminal trong Visual Studio Code, di chuyển đến thư mục dự án:

```bash
cd th01-notes
```

Cài đặt các thư viện:

```bash
npm install
```

Nếu chưa có đầy đủ thư viện, chạy:

```bash
npx expo install @react-native-async-storage/async-storage
npx expo install @react-navigation/native @react-navigation/native-stack
npx expo install react-native-screens react-native-safe-area-context
npx expo install react-dom react-native-web
```

### 5.3. Chạy ứng dụng trên trình duyệt Web

Sử dụng lệnh:

```bash
npx expo start --web
```

Sau khi chạy thành công, ứng dụng được mở trên trình duyệt tại:

```text
http://localhost:8081
```

### 5.4. Chạy ứng dụng trên điện thoại Android

- Cài đặt ứng dụng Expo Go trên điện thoại.
- Kết nối điện thoại và máy tính cùng mạng Wi-Fi.
- Mở Terminal và chạy:

```bash
npx expo start --lan
```

- Mở Expo Go và quét mã QR hiển thị trên Terminal.
- Chờ ứng dụng tải và hiển thị giao diện.

Nếu sử dụng Tunnel:

```bash
npx expo start --tunnel
```

Điện thoại cần có kết nối Internet để sử dụng Tunnel.

<img width="651" height="551" alt="Ảnh chụp màn hình 2026-12-25 132211" src="https://github.com/user-attachments/assets/3f2a6501-3dc7-4e28-89cf-d06b40b98092" />


### 5.5. Môi trường đã thử nghiệm

| Môi trường | Công cụ | Trạng thái |
|---|---|---|
| Windows | Visual Studio Code | Môi trường phát triển |
| Web | Google Chrome | Ghi kết quả sau khi chạy thử |
| Android | Expo Go | Ghi kết quả sau khi chạy thử |
| Backend | Không sử dụng | Không yêu cầu |


## 6. Hình ảnh giao diện ứng dụng

### 6.1. Màn hình danh sách ghi chú

Hiển thị danh sách các ghi chú đã tạo và nút thêm ghi chú mới.

<img width="1290" height="2796" alt="image" src="https://github.com/user-attachments/assets/027f1755-ebf4-4eeb-9c26-05e45a9d17ff" />


### 6.2. Màn hình thêm ghi chú

Người dùng nhập tiêu đề và nội dung ghi chú.

<img width="1290" height="2796" alt="image" src="https://github.com/user-attachments/assets/8c1db3b6-10ca-4fd7-a170-a95b1e9d5a12" />


### 6.3. Màn hình chi tiết ghi chú

Hiển thị đầy đủ tiêu đề và nội dung của ghi chú được chọn.

<img width="1290" height="2796" alt="image" src="https://github.com/user-attachments/assets/931c8b27-3a86-4eac-b474-f9f408946092" />


### 6.4. Màn hình chỉnh sửa ghi chú

Cho phép thay đổi tiêu đề và nội dung ghi chú đã tạo.

<img width="1290" height="2796" alt="image" src="https://github.com/user-attachments/assets/9bb41615-9c29-4d17-8c33-44c4047ae72b" />


### 6.5. Hộp thoại xác nhận xóa

Ứng dụng hiển thị thông báo xác nhận trước khi xóa ghi chú.

<img width="1290" height="2796" alt="image" src="https://github.com/user-attachments/assets/031a3fce-ff87-48fd-808f-665c549306d1" />


### 6.6. Kiểm tra dữ liệu bắt buộc

Ứng dụng thông báo khi người dùng chưa nhập tiêu đề hoặc nội dung.

<img width="1290" height="2796" alt="image" src="https://github.com/user-attachments/assets/8c742c8b-e636-4fb6-86c7-597cceb212da" />


## 7. Kiểm thử ứng dụng

| STT | Nội dung kiểm thử | Kết quả cần kiểm tra |
|---|---|---|
| 1 | Mở ứng dụng | Hiển thị danh sách ghi chú |
| 2 | Thêm ghi chú thứ nhất | Ghi chú xuất hiện trong danh sách |
| 3 | Thêm ghi chú thứ hai | Hai ghi chú được hiển thị riêng biệt |
| 4 | Chọn từng ghi chú | Hiển thị đúng nội dung tương ứng |
| 5 | Bỏ trống tiêu đề | Hiển thị thông báo yêu cầu nhập tiêu đề |
| 6 | Bỏ trống nội dung | Hiển thị thông báo yêu cầu nhập nội dung |
| 7 | Chỉnh sửa ghi chú | Nội dung được cập nhật |
| 8 | Xóa ghi chú và chọn Hủy | Ghi chú vẫn còn |
| 9 | Xóa ghi chú và xác nhận | Ghi chú bị xóa khỏi danh sách |
| 10 | Đóng và mở lại ứng dụng | Kiểm tra dữ liệu được lưu lại |

**Kết quả thực tế:** Cập nhật sau khi thực hiện từng trường hợp kiểm thử. Chỉ đánh dấu đạt khi đã chạy và xác nhận trên thiết bị hoặc trình duyệt.

## 8. Lưu trữ dữ liệu

Ứng dụng sử dụng thư viện AsyncStorage để lưu dữ liệu ghi chú cục bộ.

- Tên khóa lưu trữ: `TH01_NOTES`.
- Dữ liệu được chuyển thành JSON trước khi lưu.
- Khi khởi động ứng dụng, dữ liệu được đọc lại từ AsyncStorage.
- Không cần sử dụng máy chủ hoặc cơ sở dữ liệu trực tuyến.

## 9. Quá trình học tập và sử dụng AI

Trong quá trình thực hiện bài thực hành, em sử dụng PLAI để hỗ trợ:

- Phân tích yêu cầu và xác định ba màn hình chính.
- Đề xuất cấu trúc thư mục phù hợp.
- Hỗ trợ xây dựng các component và màn hình.
- Kiểm tra lỗi quản lý trạng thái và điều hướng.
- Rà soát các chức năng theo yêu cầu đề bài.

**Vấn đề gặp phải:** Ứng dụng không chạy được do thiếu thư viện AsyncStorage và React Navigation.

**Cách xử lý:** Em kiểm tra thông báo lỗi trong Terminal, cài đặt các thư viện cần thiết bằng lệnh `npx expo install`, sau đó khởi động lại Expo và kiểm tra ứng dụng.

Qua bài thực hành, em hiểu hơn cách sử dụng `useState`, `FlatList`, `TextInput`, React Navigation và AsyncStorage trong React Native.

## 10. Kết luận
Trong quá trình thực hiện bài thực hành TH01, em đã sử dụng PLAI để hỗ trợ tìm hiểu cách xây dựng ứng dụng React Native bằng Expo. Một vấn đề em gặp phải là ban đầu chưa biết cách tổ chức các component và kết nối chức năng giữa các màn hình trong ứng dụng quản lý ghi chú.

