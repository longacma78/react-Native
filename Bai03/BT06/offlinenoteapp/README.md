# BÀI 03 - BT06: OFFLINE NOTE APP

## 1. Thông tin bài tập

- **Môn học:** React Native
- **Bài thực hành:** Bài 03 - BT06 (Xây dựng ứng dụng quản lý ghi chú Offline)
- **Tên ứng dụng:** OfflineNoteApp
- **Công nghệ:** React Native, Expo
- **Ngôn ngữ:** JavaScript

## 2. Link ứng dụng Expo

- **Link ứng dụng Expo (OfflineNoteApp):https://snack.expo.dev/@longnguyenthanh/offlinenoteapp

## 3. Mô tả chức năng

Ứng dụng **OfflineNoteApp** hỗ trợ quản lý ghi chú hoàn toàn offline bằng cách kết hợp 6 API của React Native & Expo:

1. **Thêm, sửa, xóa, tìm kiếm và phân loại ghi chú:** Hỗ trợ 4 nhóm (*Học tập*, *Công việc*, *Cá nhân*, *Ý tưởng*), lọc theo nhóm hoặc mục *Quan trọng*, tìm kiếm theo tiêu đề và nội dung.
2. **Tự động lưu nội dung đang soạn khi chuyển xuống background (`AppState` + `AsyncStorage`):** Ghi nhớ bản nháp đang nhập ngay khi người dùng rời ứng dụng.
3. **Khôi phục nội dung đang soạn & danh sách ghi chú khi mở lại ứng dụng (`AsyncStorage`):** Dữ liệu không bị mất khi đóng app.
4. **Sao chép & Dán nội dung từ Clipboard (`Clipboard`):** Sao chép nhanh từng ghi chú hoặc dán trực tiếp nội dung từ Clipboard vào ô soạn thảo.
5. **Thao tác vuốt (`PanResponder` + `Animated`):**
   - **Vuốt sang trái (`dx <= -75`):** Gọi hộp thoại xác nhận xóa ghi chú.
   - **Vuốt sang phải (`dx >= 75`):** Đánh dấu / bỏ đánh dấu ghi chú quan trọng (`⭐`).
6. **Hộp thoại xác nhận trước khi xóa (`Alert`):** Sử dụng `Alert.alert()` trên thiết bị di động (kèm `Modal` dự phòng trên trình duyệt Web).
7. **Ẩn bàn phím tự động (`Keyboard.dismiss()`):** Tự động thu gọn bàn phím sau khi lưu hoặc sao chép ghi chú.

## 4. Các API & Component sử dụng

| API / Component | Vai trò |
|---|---|
| `AsyncStorage` | Lưu bền vững danh sách ghi chú (`@offline_notes_list_v1`) và bản nháp (`@offline_notes_draft_v1`) |
| `AppState` | Lắng nghe khi app chuyển sang `background` / `inactive` để tự động lưu bản nháp |
| `Clipboard` (`expo-clipboard`) | `setStringAsync()` sao chép ghi chú và `getStringAsync()` dán vào ô nhập liệu |
| `Keyboard` | Gọi `Keyboard.dismiss()` ẩn bàn phím sau khi lưu hoặc sao chép |
| `PanResponder` & `Animated` | Xử lý cử chỉ vuốt sang trái để xóa và vuốt sang phải để đánh dấu quan trọng |
| `Alert` (+ `Modal` trên Web) | Hiển thị thông báo lỗi và hộp thoại xác nhận trước khi xóa ghi chú |
| `SwipeableNoteCard` | Component thẻ ghi chú riêng hỗ trợ thao tác vuốt, sửa, sao chép, xóa |

## 5. Các dòng code làm thay đổi giao diện component

### 5.1. Tự động lưu bản nháp khi chuyển app xuống background (`AppState`)

```javascript
useEffect(() => {
  const subscription = AppState.addEventListener('change', async (nextAppState) => {
    if (nextAppState === 'background' || nextAppState === 'inactive') {
      await AsyncStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draftRef.current));
    } else if (
      (appStateRef.current === 'background' || appStateRef.current === 'inactive') &&
      nextAppState === 'active'
    ) {
      if (draftRef.current.title || draftRef.current.content) {
        setStatusType('info');
        setStatusMessage(`Đã tự động lưu bản nháp khi xuống background lúc ${formatTimeNow()}.`);
      }
    }
    appStateRef.current = nextAppState;
  });
  return () => subscription.remove();
}, []);
```

### 5.2. Khôi phục ghi chú & bản nháp khi mở lại ứng dụng (`AsyncStorage`)

```javascript
const [savedNotesJson, savedDraftJson] = await Promise.all([
  AsyncStorage.getItem(NOTES_STORAGE_KEY),
  AsyncStorage.getItem(DRAFT_STORAGE_KEY),
]);
if (savedNotesJson) setNotes(JSON.parse(savedNotesJson));
if (savedDraftJson) {
  const draft = JSON.parse(savedDraftJson);
  setTitle(draft.title || '');
  setContent(draft.content || '');
  setCategory(draft.category || 'Học tập');
}
```

### 5.3. Vuốt trái xóa, vuốt phải đánh dấu quan trọng (`PanResponder`)

```javascript
onPanResponderMove: (_, gs) => {
  const clampedX = Math.max(-130, Math.min(130, gs.dx));
  translateX.setValue(clampedX);
},
onPanResponderRelease: (_, gs) => {
  if (gs.dx <= -75) {
    resetPosition();
    latestRef.current.onRequestDelete(latestRef.current.note);
  } else if (gs.dx >= 75) {
    resetPosition();
    latestRef.current.onToggleImportant(latestRef.current.note.id);
  } else {
    resetPosition();
  }
}
```

### 5.4. Hộp thoại xác nhận trước khi xóa (`Alert`)

```javascript
Alert.alert(
  'Xác nhận xóa ghi chú',
  `Bạn có chắc chắn muốn xóa ghi chú "${note.title}" không?`,
  [
    { text: 'Hủy bỏ', style: 'cancel' },
    {
      text: 'Đồng ý xóa',
      style: 'destructive',
      onPress: () => deleteNoteById(note.id, note.title),
    },
  ]
);
```

## 6. Hình ảnh kết quả thay đổi giao diện

*(Chụp 6 ảnh màn hình minh họa lưu vào thư mục `ảnh` với tên `anh1.png` – `anh6.png`)*

### 6.1. Giao diện chính & soạn ghi chú theo phân loại

![Giao diện chính](ảnh/anh1.png)

### 6.2. Tự động lưu khi xuống background & khôi phục khi mở lại ứng dụng

![Tự động lưu và khôi phục](ảnh/anh2.png)

### 6.3. Tìm kiếm và lọc ghi chú theo danh mục / quan trọng

![Tìm kiếm và lọc](ảnh/anh3.png)

### 6.4. Sao chép & dán nội dung từ Clipboard

![Clipboard](ảnh/anh4.png)

### 6.5. Vuốt sang phải đánh dấu quan trọng

![Vuốt phải đánh dấu quan trọng](ảnh/anh5.png)

### 6.6. Vuốt sang trái & hiển thị hộp thoại xác nhận trước khi xóa

![Vuốt trái xác nhận xóa](ảnh/anh6.png)

## 7. Kết luận

Đã hoàn thành ứng dụng **OfflineNoteApp** cho Bài 03 - BT06:
- Đáp ứng đầy đủ CRUD (thêm, sửa, xóa, tìm kiếm, phân loại ghi chú) và lưu trữ bền vững Offline bằng `AsyncStorage`.
- Tự động lưu và khôi phục bản nháp thông qua `AppState`, sao chép/dán bằng `Clipboard`, ẩn bàn phím với `Keyboard`.
- Hỗ trợ cử chỉ vuốt trái/phải mượt mà bằng `PanResponder` kết hợp `Animated` và hộp thoại xác nhận xóa bằng `Alert`.