# BÀI 03 - BT02: CLIPBOARD APP

## 1. Thông tin bài tập

- **Môn học:** React Native
- **Bài thực hành:** Bài 03 - BT02 (Sử dụng các API)
- **Tên ứng dụng:** ClipboardApp
- **Công nghệ:** React Native, Expo (`expo-clipboard`)
- **Ngôn ngữ:** JavaScript

## 2. Link ứng dụng Expo

- **Link ứng dụng Expo (ClipboardApp):https://snack.expo.dev/@longnguyenthanh/clipboardapp

## 3. Mô tả chức năng & API sử dụng

Ứng dụng sử dụng **Clipboard API** (`expo-clipboard`) kết hợp **Keyboard API** (`react-native`) để thực hiện các yêu cầu:

1. **Ô nhập nội dung văn bản (`TextInput`):** Cho phép nhập nhiều dòng, đổi viền xanh khi đang nhập và đổi viền đỏ cảnh báo nếu có lỗi chưa nhập liệu.
2. **Đếm số ký tự theo thời gian thực:** Tự động tính và hiển thị `inputText.length` ngay khi người dùng gõ.
3. **Nút Sao chép (`Clipboard.setStringAsync`):**
   - Kiểm tra nếu ô nhập trống (`!inputText.trim()`), hiển thị cảnh báo và không sao chép.
   - Nếu hợp lệ, sao chép nội dung vào Clipboard và gọi `Keyboard.dismiss()` để **tự động ẩn bàn phím**.
4. **Nút Dán (`Clipboard.getStringAsync`):** Đọc dữ liệu từ Clipboard và hiển thị vào khung **Nội dung được dán từ Clipboard** (nếu Clipboard trống sẽ thông báo cho người dùng).
5. **Nút Xóa:** Kiểm tra nếu cả ô nhập và vùng hiển thị đều trống thì cảnh báo; ngược lại sẽ xóa sạch dữ liệu và ẩn bàn phím.

## 4. Các component & API sử dụng

| Thành phần | Vai trò |
|---|---|
| `Clipboard` (`expo-clipboard`) | `setStringAsync()` để sao chép và `getStringAsync()` để dán nội dung |
| `Keyboard` | Gọi `Keyboard.dismiss()` tự động ẩn bàn phím sau khi sao chép |
| `TextInput` | Tạo ô nhập nội dung văn bản nhiều dòng |
| `TouchableOpacity` | Tạo các nút bấm **Sao chép**, **Dán**, **Xóa** và nút đóng Modal |
| `View`, `Text`, `ScrollView` | Bố cục giao diện, hiển thị số ký tự, trạng thái và nội dung được dán |
| `Modal` | Hiển thị hộp thoại thông báo / cảnh báo (hoạt động trên cả Mobile & Web) |
| `StatusBar`, `StyleSheet`, `Platform` | Tùy chỉnh thanh trạng thái, định dạng giao diện đa nền tảng |
| `Ionicons` | Hiển thị icon minh họa cho các nút và khung trạng thái |
| `useState` | Quản lý `inputText`, `pastedText`, `hasError`, `statusMessage`, `modal` |

## 5. Các dòng code làm thay đổi giao diện component

### 5.1. Đếm ký tự và đổi giao diện ô nhập liệu khi focus / lỗi

```javascript
<Text style={styles.charBadgeText}>{inputText.length} ký tự</Text>

<TextInput
  style={[
    styles.textInput,
    isFocused && styles.textInputFocused,
    hasError && styles.textInputError,
  ]}
  value={inputText}
  onChangeText={(text) => {
    setInputText(text);
    if (hasError && text.trim()) setHasError(false);
  }}
/>
```

### 5.2. Kiểm tra chưa nhập nội dung, sao chép vào Clipboard và ẩn bàn phím

```javascript
const handleCopy = async () => {
  if (!inputText.trim()) {
    setHasError(true);
    setStatusType('warning');
    setStatusMessage('Bạn chưa nhập nội dung! Vui lòng nhập văn bản trước khi sao chép.');
    showModal('Chưa nhập nội dung', 'Vui lòng nhập nội dung trước khi bấm Sao chép!', 'alert-circle', '#D97706');
    return;
  }

  await Clipboard.setStringAsync(inputText);
  Keyboard.dismiss(); // Tự động ẩn bàn phím
  setHasError(false);
  setStatusType('success');
  setStatusMessage(`Đã sao chép ${inputText.length} ký tự vào Clipboard và tự động ẩn bàn phím!`);
};
```

### 5.3. Lấy và hiển thị nội dung được dán từ Clipboard

```javascript
const handlePaste = async () => {
  const content = await Clipboard.getStringAsync();
  if (!content) {
    setStatusType('warning');
    setStatusMessage('Clipboard hiện đang trống, chưa có nội dung để dán!');
    return;
  }
  setPastedText(content);
  setStatusType('info');
  setStatusMessage(`Đã dán nội dung từ Clipboard (${content.length} ký tự)!`);
};
```

### 5.4. Xóa nội dung và cập nhật giao diện về trạng thái trống

```javascript
const handleClear = () => {
  if (!inputText && !pastedText) {
    setHasError(true);
    setStatusType('warning');
    setStatusMessage('Chưa có nội dung nào để xóa!');
    return;
  }
  Keyboard.dismiss();
  setInputText('');
  setPastedText('');
  setHasError(false);
  setStatusType('danger');
  setStatusMessage('Đã xóa toàn bộ nội dung đang nhập và nội dung đã dán!');
};
```

## 6. Hình ảnh kết quả thay đổi giao diện

*(Chụp 5 ảnh màn hình tương ứng và lưu trong thư mục `ảnh` với tên `anh1.png` – `anh5.png`)*

### 6.1. Giao diện ban đầu (chưa nhập nội dung)

![Giao diện chính](ảnh/anh1.png)

### 6.2. Kiểm tra cảnh báo khi người dùng chưa nhập nội dung

![Cảnh báo chưa nhập](ảnh/anh2.png)

### 6.3. Nhập văn bản (hiển thị số ký tự) & sao chép thành công (ẩn bàn phím)

![Sao chép thành công](ảnh/anh3.png)

### 6.4. Hiển thị nội dung được dán từ Clipboard

![Dán từ Clipboard](ảnh/anh4.png)

### 6.5. Giao diện sau khi nhấn nút Xóa

![Sau khi xóa](ảnh/anh5.png)

## 7. Kết luận

Đã hoàn thành ứng dụng **ClipboardApp** cho Bài 03 - BT02 với đầy đủ chức năng:
- Nhập văn bản và đếm số ký tự theo thời gian thực.
- Sao chép nội dung vào Clipboard và tự động ẩn bàn phím bằng `Keyboard.dismiss()`.
- Dán và hiển thị nội dung từ Clipboard.
- Xóa dữ liệu và kiểm tra đầy đủ các trường hợp chưa nhập nội dung.