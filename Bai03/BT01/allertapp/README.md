# BÀI 03 - BT01: ALERT APP

## 1. Thông tin bài tập

- **Môn học:** React Native
- **Bài thực hành:** Bài 03 - BT01
- **Tên ứng dụng:** AlertApp
- **Công nghệ:** React Native, Expo, React Native Web
- **Ngôn ngữ:** JavaScript

## 2. Link ứng dụng Expo

- **Link ứng dụng:** https://snack.expo.dev/@longnguyenthanh/allertapp

## 3. Mô tả chức năng

Ứng dụng được xây dựng bằng React Native (Expo), tương thích cả **Mobile và Web**, sử dụng **Form nhập liệu** kết hợp **Custom Modal** để quản lý thông tin và hiển thị hộp thoại xác nhận:

### 3.1. Nhập thông tin mới

- Cho phép người dùng nhập **Họ và tên** (bắt buộc `*`), **Số điện thoại**, và **Ghi chú thông tin**.
- Ô nhập liệu có hiệu ứng đổi màu viền khi đang focus (`focusedField`).

### 3.2. Lưu thông tin

- Kiểm tra dữ liệu đầu vào: nếu chưa nhập **Họ và tên**, ứng dụng mở Modal cảnh báo `"Thiếu thông tin"` và cập nhật trạng thái `LƯU Ý`.
- Nếu hợp lệ, ứng dụng mở Modal thông báo `"Lưu thông tin của ... thành công!"`.
- Khi nhấn **Đóng**, bản ghi mới (kèm thời gian lưu) được thêm vào danh sách **Dữ liệu đã lưu**, các ô nhập được làm trống và hộp **Kết quả thao tác** chuyển sang trạng thái `THÀNH CÔNG`.

### 3.3. Xóa dữ liệu

- Nếu chưa có dữ liệu đang nhập hoặc đã lưu, ứng dụng thông báo `"Hiện tại chưa có dữ liệu nào để xóa."`.
- Nếu có dữ liệu, ứng dụng hiển thị Modal xác nhận xóa với hai lựa chọn:
  - **Đồng ý xóa:** Xóa toàn bộ dữ liệu trong form và danh sách đã lưu, hiển thị trạng thái `ĐÃ XÓA`.
  - **Hủy bỏ:** Giữ nguyên dữ liệu và thông báo hủy thao tác xóa (`LƯU Ý`).

### 3.4. Thoát phiên làm việc

- Hiển thị Modal xác nhận thoát với hai lựa chọn:
  - **Kết thúc:** Xác nhận kết thúc phiên làm việc hiện tại.
  - **Ở lại:** Hủy thao tác thoát và tiếp tục sử dụng.
- Kết quả lựa chọn được cập nhật trực tiếp tại hộp **Kết quả thao tác**.

### 3.5. Hiển thị kết quả & Danh sách dữ liệu đã lưu

- Hộp **Kết quả thao tác** tự động thay đổi icon, màu viền và nhãn trạng thái (`CHỜ THAO TÁC`, `THÀNH CÔNG`, `ĐÃ XÓA`, `LƯU Ý`).
- Mục **Dữ liệu đã lưu** hiển thị tổng số bản ghi và chi tiết từng thông tin đã lưu (hoặc khung trống khi chưa có dữ liệu).

## 4. Các component & thư viện sử dụng

| Component / Hook | Chức năng |
|---|---|
| `View` | Tạo bố cục giao diện, thẻ form, danh sách và nền Modal |
| `Text` | Hiển thị tiêu đề, nhãn nhập liệu, trạng thái và nội dung |
| `TextInput` | Tạo các ô nhập Họ và tên, Số điện thoại, Ghi chú thông tin |
| `TouchableOpacity` | Tạo các nút bấm Lưu, Xóa, Thoát và nút thao tác trong Modal |
| `Modal` | Tạo hộp thoại thông báo & xác nhận tùy chỉnh (hỗ trợ cả Web & Mobile) |
| `ScrollView` | Hỗ trợ cuộn trang và căn giữa khung giao diện trên Web |
| `StatusBar` | Tùy chỉnh màu nền và kiểu chữ thanh trạng thái |
| `StyleSheet` | Định dạng giao diện |
| `Platform` | Tối ưu đổ bóng (`boxShadow` / `elevation`) và khung nhìn theo nền tảng |
| `Ionicons` | Hiển thị icon cho header, ô nhập liệu, nút bấm và Modal (`@expo/vector-icons`) |
| `useState` | Quản lý giá trị ô nhập, danh sách dữ liệu, trạng thái kết quả và Modal |

## 5. Các dòng code quan trọng

### Quản lý trạng thái dữ liệu & kết quả

```javascript
const [hoTen, setHoTen] = useState('');
const [soDienThoai, setSoDienThoai] = useState('');
const [ghiChu, setGhiChu] = useState('');
const [danhSachLuu, setDanhSachLuu] = useState([]);
const [ketQua, setKetQua] = useState(
  'Hãy nhập thông tin ở trên rồi bấm "Lưu thông tin".'
);
const [trangThai, setTrangThai] = useState('idle');
```

### Kiểm tra dữ liệu & lưu thông tin

```javascript
if (!hoTen.trim()) {
  setModal({
    visible: true,
    title: 'Thiếu thông tin',
    message: 'Vui lòng nhập "Họ và tên" trước khi lưu!',
    icon: 'alert-circle',
    color: '#D97706',
    confirmText: 'Đã hiểu',
    cancelText: null,
    onConfirm: () => {
      setKetQua('Lưu thất bại: Bạn chưa nhập Họ và tên.');
      setTrangThai('warning');
      dongModal();
    },
  });
  return;
}
```

### Chức năng xóa toàn bộ dữ liệu

```javascript
setModal({
  visible: true,
  title: 'Xác nhận xóa',
  message: 'Bạn có chắc chắn muốn xóa toàn bộ thông tin đang nhập và dữ liệu đã lưu không?',
  icon: 'trash',
  color: '#DC2626',
  confirmText: 'Đồng ý xóa',
  cancelText: 'Hủy bỏ',
  onConfirm: () => {
    setHoTen('');
    setSoDienThoai('');
    setGhiChu('');
    setDanhSachLuu([]);
    setKetQua('Bạn đã xóa toàn bộ dữ liệu thành công!');
    setTrangThai('danger');
    dongModal();
  },
  onCancel: () => {
    setKetQua('Bạn đã hủy thao tác xóa dữ liệu.');
    setTrangThai('warning');
    dongModal();
  },
});
```

### Chức năng thoát phiên làm việc

```javascript
setModal({
  visible: true,
  title: 'Xác nhận thoát',
  message: 'Bạn có chắc chắn muốn kết thúc phiên làm việc hiện tại?',
  icon: 'log-out',
  color: '#475569',
  confirmText: 'Kết thúc',
  cancelText: 'Ở lại',
  onConfirm: () => {
    setKetQua('Bạn đã xác nhận kết thúc phiên làm việc!');
    setTrangThai('warning');
    dongModal();
  },
  onCancel: () => {
    setKetQua('Bạn đã hủy thao tác thoát.');
    setTrangThai('idle');
    dongModal();
  },
});
```

## 6. Hình ảnh kết quả

### 6.1. Giao diện chính & Form nhập thông tin

![Giao diện chính](ảnh/anh1.png)

### 6.2. Hộp thoại thông báo lưu thành công

![Thông báo lưu](ảnh/anh2.png)

### 6.3. Hộp thoại xác nhận xóa dữ liệu

![Xác nhận xóa](ảnh/anh3.png)

### 6.4. Hộp thoại xác nhận thoát phiên làm việc

![Xác nhận thoát](ảnh/anh4.png)

### 6.5. Kết quả thao tác & Danh sách dữ liệu đã lưu

![Kết quả thao tác](ảnh/anh5.png)

## 7. Kết luận

Đã hoàn thành ứng dụng **AlertApp** bằng React Native và Expo (hỗ trợ hiển thị chuẩn trên cả điện thoại và trình duyệt Web).

Ứng dụng đáp ứng đầy đủ các yêu cầu:
- Cung cấp form nhập thông tin (Họ tên, Số điện thoại, Ghi chú) và kiểm tra dữ liệu bắt buộc.
- Sử dụng Custom `Modal` trực quan thay thế `Alert.alert` để hoạt động mượt mà trên cả Mobile và Web.
- Thực hiện đầy đủ 3 chức năng: **Lưu thông tin**, **Xóa dữ liệu**, **Thoát phiên làm việc**.
- Cập nhật trạng thái kết quả theo màu sắc và lưu trữ, hiển thị danh sách thông tin đã nhập trên giao diện.
