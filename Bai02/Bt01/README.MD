# Bài nộp: MyApp_V2

## 1. Thông tin bài nộp
- **Tên bài nộp:** MyApp_V2
- **Link ứng dụng Expo Snack:** https://snack.expo.dev/@longnguyenthanh/myapp_v2

---

## 2. Cấu trúc các Component và sự thay đổi giao diện

Ứng dụng được xây dựng theo hướng tách Component độc lập và quản lý giao diện động bằng `State` và `Props`, gồm 4 thành phần chính:
1. `AppHeader`: Thanh tiêu đề, hiển thị tiến độ và công tắc chuyển đổi Dark/Light Mode.
2. `UserProfileCard`: Hiển thị avatar, thông tin người dùng, hỗ trợ sửa tên trực tiếp (`TextInput`), thanh tiến độ (`ProgressBar`) và ẩn/hiện thống kê theo chế độ bố cục.
3. `ThemeToolbar`: Bảng chọn màu chủ đạo (`Indigo`, `Emerald`, `Rose`, `Amber`) và chuyển đổi bố cục (`Đầy đủ` $\leftrightarrow$ `Thu gọn`).
4. `TaskCard`: Danh sách các thẻ bài học tương tác, chạm để đổi trạng thái hoàn thành.

---

### A. Giao diện mặc định (Light Mode - Màu Indigo - Bố cục Đầy đủ)
Ở trạng thái ban đầu, `App` truyền các props mặc định (`isDark = false`, `accentColor = '#4F46E5'`, `isCompact = false`) xuống các Component con.

```jsx
const [isDark, setIsDark] = useState(false);
const [accentColor, setAccentColor] = useState('#4F46E5');
const [isCompact, setIsCompact] = useState(false);
```

**Hình ảnh giao diện mặc định:**
![Giao diện mặc định](./ảnh/anh1.png)

---

### B. Thay đổi giao diện các thành phần bên trong Component
- **Trong `UserProfileCard`:** Khi bấm nút **Sửa**, thành phần `Text` chuyển thành `TextInput` để nhập tên mới; khi bật `isCompact`, phần thống kê 3 cột được ẩn đi và `padding`, `borderRadius` thu gọn lại.
- **Trong `TaskCard`:** Khi chạm vào thẻ, `handleToggleTask` cập nhật trạng thái `done`, làm thay đổi màu viền trái, đổi badge từ `Chưa xong` sang `Hoàn thành`, gạch ngang tiêu đề và tăng phần trăm thanh tiến độ.

```jsx
// Đổi Text sang TextInput khi chỉnh sửa và thu gọn padding/borderRadius
{isEditing ? (
  <TextInput value={userName} onChangeText={onChangeName} style={[styles.nameInput, { borderColor: accentColor }]} />
) : (
  <Text style={styles.userName}>{userName}</Text>
)}

// Cập nhật giao diện thành phần bên trong TaskCard theo trạng thái done
<Text style={[styles.taskTitle, { textDecorationLine: task.done ? 'line-through' : 'none' }]}>
  {task.title}
</Text>
```

**Hình ảnh sau khi chỉnh sửa thành phần bên trong Component & chuyển bố cục Thu gọn:**
![Thay đổi thành phần bên trong](./ảnh/anh2.png)

---

### C. Thay đổi giao diện đồng bộ giữa các Component (Dark Mode + Accent Color)
Khi người dùng bật `Switch` Dark Mode (`isDark = true`) và chọn màu chủ đạo mới ở `ThemeToolbar`, `State` tại component cha `App` thay đổi và truyền đồng loạt xuống `AppHeader`, `UserProfileCard`, `ThemeToolbar` và `TaskCard`, làm đổi màu nền (`#0F172A`), màu thẻ (`#1E293B`), màu chữ, nút bấm và thanh tiến độ trên toàn bộ ứng dụng.

```jsx
<AppHeader isDark={isDark} onToggleDark={() => setIsDark(!isDark)} accentColor={accentColor} ... />
<ThemeToolbar accentColor={accentColor} onSelectColor={setAccentColor} isDark={isDark} ... />
```

**Hình ảnh sau khi bật Dark Mode và đổi màu chủ đạo toàn ứng dụng:**
![Đổi Dark Mode toàn bộ component](./ảnh/anh3.png)
