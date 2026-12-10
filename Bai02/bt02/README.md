# Bài nộp: LearningApp

## 1. Thông tin bài nộp
- **Tên bài nộp:** LearningApp
- **Link ứng dụng Expo Snack:** https://snack.expo.dev/@longnguyenthanh/bt02

---

## 2. Cấu trúc các Component đã tách
Trang Home được xây dựng từ **4 Component độc lập** và ghép lại trong `App`:
1. **`Header`**: Hiển thị lời chào, thông tin sinh viên (Avatar, Họ tên, MSSV, Ngành, Học kỳ) và 2 nút đổi giao diện (`Đầy đủ / Thu gọn`, `Sáng / Tối`).
2. **`StatCard`**: Thẻ thống kê số liệu khóa học (Tổng môn học, Đang học, Hoàn thành, Tổng tín chỉ).
3. **`CourseCard`**: Thẻ môn học hiển thị mã môn, tên môn, giảng viên, trạng thái, thanh tiến độ (`ProgressBar`) và hỗ trợ chạm để cập nhật trạng thái.
4. **`BottomMenu`**: Thanh menu điều hướng giả lập cố định ở cuối màn hình (`Trang chủ`, `Đang học`, `Hoàn thành`, `Hồ sơ`).

---

## 3. Code và hình ảnh sự thay đổi giao diện

### A. Giao diện mặc định (Chế độ Sáng - Bố cục Đầy đủ)
Ở trạng thái ban đầu (`isDark = false`, `isCompact = false`, `activeTab = 'home'`), các component hiển thị đầy đủ thông tin trên nền sáng:

```jsx
const [isDark, setIsDark] = useState(false);
const [isCompact, setIsCompact] = useState(false);
const [activeTab, setActiveTab] = useState('home');
```

![Giao diện mặc định LearningApp](./ảnh/anh1.png)

---

### B. Thay đổi giao diện các thành phần bên trong Component
- **Bên trong `CourseCard` & `StatCard`:** Khi người dùng chạm vào một thẻ môn học, `handleToggleDone` chuyển `done: true` và `progress: 100`, làm đổi màu viền trái, màu badge trạng thái sang xanh lá (`#10B981`), thanh tiến độ đầy 100%, đồng thời cập nhật lại giá trị trong `StatCard`.
- **Chế độ Thu gọn (`isCompact = true`):** Ẩn bớt các dòng mô tả phụ (`statSubtext`, `courseLecturer`) và thu nhỏ `padding` bên trong từng thẻ.

```jsx
// Cập nhật style & nội dung bên trong CourseCard theo props done và isCompact
const accent = course.done ? '#10B981' : '#4F46E5';

{!isCompact && (
  <Text style={styles.courseLecturer}>
    GV: {course.lecturer} • {course.credits} tín chỉ
  </Text>
)}
<View style={[styles.progressFill, { width: `${course.progress}%`, backgroundColor: accent }]} />
```

![Thay đổi thành phần bên trong Component](./ảnh/anh2.png)

![Thay đổi thành phần bên trong Component](./ảnh/anh3.png)

---

### C. Thay đổi đồng bộ giữa các Component & chuyển tab `BottomMenu`
- Khi bật **Dark Mode** (`isDark = true`), toàn bộ `Header`, `StatCard`, `CourseCard` và `BottomMenu` đồng loạt đổi sang bảng màu tối (`#0F172A`, `#1E293B`).
- Khi chọn tab trên `BottomMenu`, thanh chỉ báo phía trên tab đổi màu nổi bật và danh sách `CourseCard` tự lọc theo tab tương ứng.

```jsx
<BottomMenu activeTab={activeTab} onSelectTab={setActiveTab} isDark={isDark} />
```

![Dark Mode và chuyển tab BottomMenu](./ảnh/anh4.png)
