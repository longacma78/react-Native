# BÀI 03 - BT04: PROFILE APP

## 1. Thông tin bài tập

- **Môn học:** React Native
- **Bài thực hành:** Bài 03 - BT04 (Sử dụng các API)
- **Tên ứng dụng:** ProfileApp
- **Công nghệ:** React Native, Expo, `@react-native-async-storage/async-storage`
- **Ngôn ngữ:** JavaScript

## 2. Link ứng dụng Expo

- **Link ứng dụng Expo (ProfileApp):https://snack.expo.dev/@longnguyenthanh/profileapp
## 3. Mô tả chức năng

Ứng dụng **ProfileApp** quản lý hồ sơ sinh viên và lưu trữ bền vững trên thiết bị bằng **AsyncStorage API**:

1. **Form nhập thông tin hồ sơ:** Gồm 5 trường: **Mã sinh viên** (`*`), **Họ và tên** (`*`), **Lớp** (`*`), **Email** (`*`) và **Sở thích**.
2. **Kiểm tra dữ liệu bắt buộc trước khi lưu:** Báo lỗi chi tiết ngay bên dưới từng ô còn trống hoặc sai định dạng Email (viền đỏ + thông báo).
3. **Lưu thông tin bằng `AsyncStorage.setItem()`:** Lưu đối tượng hồ sơ dưới dạng JSON theo khóa `@student_profile_data`.
4. **Tự động đọc & hiển thị khi mở lại ứng dụng (`useEffect` + `AsyncStorage.getItem()`):** Khi khởi động lại ứng dụng, dữ liệu tự động được tải về, hiển thị trên thẻ **Hồ sơ đã lưu** và điền sẵn lên form.
5. **Cập nhật hồ sơ:** Khi đã có dữ liệu, nút **Lưu hồ sơ** tự động chuyển thành **Cập nhật hồ sơ** để ghi đè thông tin mới.
6. **Xóa hồ sơ kèm hộp thoại xác nhận:** Hiển thị `Modal` xác nhận (*"Đồng ý xóa"* / *"Hủy bỏ"*) trước khi gọi `AsyncStorage.removeItem()`.

## 4. Các component & API sử dụng

| Thành phần | Vai trò |
|---|---|
| `AsyncStorage` | API lưu (`setItem`), đọc (`getItem`) và xóa (`removeItem`) dữ liệu hồ sơ |
| `useEffect`, `useState` | Tự động đọc dữ liệu khi mở app và quản lý trạng thái form, lỗi, Modal |
| `TextInput` | Tạo 5 ô nhập liệu (Mã SV, Họ tên, Lớp, Email, Sở thích) |
| `TouchableOpacity` | Tạo nút **Lưu / Cập nhật hồ sơ**, **Xóa hồ sơ** và nút trong Modal |
| `Modal` | Tạo hộp thoại thông báo & hộp thoại xác nhận trước khi xóa |
| `ActivityIndicator` | Hiển thị biểu tượng đang tải khi đọc dữ liệu từ `AsyncStorage` |
| `View`, `Text`, `ScrollView`, `Keyboard` | Bố cục thẻ hồ sơ, hiển thị thông báo lỗi và tự ẩn bàn phím |
| `Ionicons` | Hiển thị icon cho các trường nhập liệu, nút bấm và thẻ hồ sơ |

## 5. Các dòng code làm thay đổi giao diện component

### 5.1. Tự động đọc hồ sơ từ `AsyncStorage` khi mở lại ứng dụng

```javascript
useEffect(() => {
  const loadProfile = async () => {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    if (jsonValue !== null) {
      const data = JSON.parse(jsonValue);
      setSavedProfile(data);
      setMaSV(data.maSV || '');
      setHoTen(data.hoTen || '');
      setLop(data.lop || '');
      setEmail(data.email || '');
      setSoThich(data.soThich === 'Chưa cập nhật' ? '' : data.soThich || '');
      setStatusType('info');
      setStatusMessage('Đã tự động đọc và khôi phục hồ sơ từ AsyncStorage!');
    }
    setIsLoading(false);
  };
  loadProfile();
}, []);
```

### 5.2. Kiểm tra dữ liệu bắt buộc và đổi viền đỏ báo lỗi

```javascript
const validateForm = () => {
  const newErrors = {};
  if (!maSV.trim()) newErrors.maSV = 'Vui lòng nhập mã sinh viên.';
  if (!hoTen.trim()) newErrors.hoTen = 'Vui lòng nhập họ và tên.';
  if (!lop.trim()) newErrors.lop = 'Vui lòng nhập lớp.';
  if (!email.trim()) {
    newErrors.email = 'Vui lòng nhập email.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    newErrors.email = 'Email không đúng định dạng.';
  }
  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};
```

### 5.3. Lưu / Cập nhật hồ sơ và tự động đổi tên nút trên giao diện

```javascript
await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(profileData));
setSavedProfile(profileData);
setStatusType('success');

// Nút tự đổi từ "Lưu hồ sơ" sang "Cập nhật hồ sơ" khi savedProfile !== null
<Text style={styles.actionBtnText}>
  {savedProfile ? 'Cập nhật hồ sơ' : 'Lưu hồ sơ'}
</Text>
```

### 5.4. Hộp thoại xác nhận và xóa dữ liệu khỏi `AsyncStorage`

```javascript
const executeDelete = async () => {
  await AsyncStorage.removeItem(STORAGE_KEY);
  setSavedProfile(null);
  setMaSV('');
  setHoTen('');
  setLop('');
  setEmail('');
  setSoThich('');
  setStatusType('danger');
  setStatusMessage('Đã xóa hoàn toàn hồ sơ khỏi AsyncStorage!');
  closeModal();
};
```

## 6. Hình ảnh kết quả thay đổi giao diện

*(Chụp 5 ảnh màn hình minh họa lưu trong thư mục `ảnh` với tên `anh1.png` – `anh5.png`)*

### 6.1. Giao diện chính & kiểm tra dữ liệu bắt buộc khi bỏ trống

![Kiểm tra dữ liệu bắt buộc](ảnh/anh1.png)

### 6.2. Nhập đầy đủ thông tin và lưu thành công vào AsyncStorage

![Lưu hồ sơ thành công](ảnh/anh2.png)

### 6.3. Tự động đọc và hiển thị lại hồ sơ khi tải lại / mở lại ứng dụng

![Tự động đọc khi mở lại](ảnh/anh3.png)

### 6.4. Chỉnh sửa và cập nhật hồ sơ sinh viên

![Cập nhật hồ sơ](ảnh/anh4.png)

### 6.5. Hộp thoại xác nhận xóa và giao diện sau khi xóa hồ sơ

![Xác nhận xóa hồ sơ](ảnh/anh5.png)

## 7. Kết luận

Đã hoàn thành ứng dụng **ProfileApp** cho Bài 03 - BT04:
- Thiết kế form nhập đầy đủ 5 trường (Mã sinh viên, Họ tên, Lớp, Email, Sở thích) kèm kiểm tra dữ liệu bắt buộc và định dạng Email.
- Lưu trữ, tự động khôi phục khi mở lại ứng dụng, cập nhật và xóa dữ liệu an toàn bằng `AsyncStorage`.
- Hiển thị hộp thoại xác nhận trước khi xóa và cập nhật trực quan thẻ hồ sơ sinh viên trên giao diện.