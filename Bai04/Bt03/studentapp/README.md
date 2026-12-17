# BÀI 04 - BT03: ỨNG DỤNG QUẢN LÝ SINH VIÊN VỚI SQLITE (STUDENTAPP)

## 1. Thông tin bài tập
- **Môn học:** React Native
- **Bài thực hành:** Bài 04 - BT03 (Quản lý lớp học & sinh viên với expo-sqlite)
- **Tên ứng dụng:** StudentApp
- **Công nghệ:** React Native, Expo, SQLite
- **Ngôn ngữ:** JavaScript

## 2. Liên kết ứng dụng Expo
**Link ứng dụng Expo (StudentApp):** https://snack.expo.dev/@longnguyenthanh/studentapp

## 3. Mô tả chức năng
Ứng dụng **StudentApp** quản lý cơ sở dữ liệu quan hệ một–nhiều giữa **Lớp học (`classes`)** và **Sinh viên (`students`)** bằng `expo-sqlite`:

- **Cơ sở dữ liệu quan hệ 1–N tách riêng module (`database/studentDb.js`):**
  - Bảng `classes(id, name)`
  - Bảng `students(id, class_id, code, fullname, email, phone, score)` với khóa ngoại `FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE`.
  - Toàn bộ truy vấn SQL đều sử dụng tham số (`?`) chống SQL Injection.
- **Quản lý lớp học (`ClassManagerModal`):** Thêm, sửa, xóa (kèm xác nhận `Alert`) và hiển thị danh sách lớp học.
- **Quản lý sinh viên (`StudentFormModal` & `StudentItemCard`):** Thêm, sửa, xóa và hiển thị danh sách sinh viên bằng `FlatList`.
- **Tìm kiếm, lọc và sắp xếp:** Tìm kiếm sinh viên theo mã hoặc họ tên (`LIKE ?`), lọc theo từng lớp học, sắp xếp theo họ tên (`A→Z`, `Z→A`) hoặc theo điểm (`Cao→Thấp`, `Thấp→Cao`).
- **Thống kê theo từng lớp (`ClassStatsBar`):** Tính số lượng sinh viên (`COUNT`) và điểm trung bình (`AVG`) của từng lớp trực tiếp bằng câu lệnh SQL `LEFT JOIN ... GROUP BY`.
- **Kiểm tra dữ liệu đầu vào:** Không cho phép trùng mã sinh viên (`code`), không cho phép trùng tên lớp, kiểm tra định dạng email, số điện thoại (9–11 chữ số) và điểm hợp lệ (`0–10`).
- **Dữ liệu kiểm thử bền vững:** Tự động khởi tạo **3 lớp và 21 sinh viên** ở lần chạy đầu tiên; dữ liệu không bị mất khi đóng và mở lại ứng dụng.

## 4. Cách sử dụng API & Component

| API / Thành phần | Vai trò |
| :--- | :--- |
| `expo-sqlite` (`openDatabaseAsync`, `execAsync`, `runAsync`, `getAllAsync`, `getFirstAsync`) | Khởi tạo CSDL quan hệ 2 bảng `classes` – `students`, chạy truy vấn SQL có tham số `?` trên thiết bị Android/iOS (kèm cơ chế Web fallback trên trình duyệt) |
| `FlatList` | Hiển thị danh sách sinh viên hiệu năng cao |
| `Alert` (+ `window.alert`/`window.confirm` trên Web) | Cảnh báo dữ liệu không hợp lệ/trùng mã sinh viên và hộp thoại xác nhận trước khi xóa lớp hoặc xóa sinh viên |
| `database/studentDb.js` | Module xử lý cơ sở dữ liệu tách biệt hoàn toàn khỏi giao diện UI |
| `ClassStatsBar` | Component hiển thị thống kê số lượng sinh viên & điểm trung bình từng lớp, đồng thời dùng để lọc nhanh |
| `ClassManagerModal` | Component Modal quản lý thêm, sửa, xóa lớp học |
| `StudentItemCard` | Component thẻ hiển thị thông tin sinh viên (`code`, `class_name`, `score`, `fullname`, `email`, `phone`) |
| `StudentFormModal` | Component Modal thêm mới và chỉnh sửa thông tin sinh viên |

## 5. Các dòng code thực hiện thay đổi thành phần giao diện

### 5.1. Thiết kế 2 bảng quan hệ 1–N & khởi tạo dữ liệu mẫu (`database/studentDb.js`)
```javascript
await db.execAsync(`
  PRAGMA foreign_keys = ON;
  CREATE TABLE IF NOT EXISTS classes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE
  );
  CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    class_id INTEGER NOT NULL,
    code TEXT NOT NULL UNIQUE,
    fullname TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    score REAL NOT NULL,
    FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
  );
`);
```

### 5.2. Truy vấn SQL có tham số để tìm kiếm, lọc theo lớp & sắp xếp (`database/studentDb.js`)
```javascript
const sql = `
  SELECT s.*, c.name AS class_name
  FROM students s
  INNER JOIN classes c ON s.class_id = c.id
  ${whereClause}
  ${orderClause}
`;
return await db.getAllAsync(sql, params);
```

### 5.3. Thống kê số lượng sinh viên & điểm trung bình từng lớp (`ClassStatsBar` + SQL `GROUP BY`)
```javascript
// Trong database/studentDb.js
return await db.getAllAsync(`
  SELECT
    c.id,
    c.name,
    COUNT(s.id) AS studentCount,
    ROUND(COALESCE(AVG(s.score), 0), 2) AS avgScore
  FROM classes c
  LEFT JOIN students s ON c.id = s.class_id
  GROUP BY c.id, c.name
  ORDER BY c.id ASC
`);
```

```javascript
// Trong components/ClassStatsBar.js: hiển thị thẻ thống kê & chọn lọc theo lớp
{classes.map((cls) => {
  const active = selectedClassId === cls.id;
  return (
    <TouchableOpacity
      key={cls.id}
      style={[styles.card, active && styles.cardActive]}
      onPress={() => onSelectClass(cls.id)}
    >
      <Text style={[styles.className, active && styles.textActive]}>{cls.name}</Text>
      <Text style={[styles.metaText, active && styles.metaActive]}>
        {cls.studentCount} SV • ĐTB: {Number(cls.avgScore).toFixed(2)}
      </Text>
    </TouchableOpacity>
  );
})}
```

### 5.4. Kiểm tra đầu vào, chặn trùng mã sinh viên & hiển thị thông báo (`StudentFormModal` + `App.js`)
```javascript
// Trong database/studentDb.js
const existing = await db.getFirstAsync(
  'SELECT id FROM students WHERE UPPER(code) = UPPER(?)',
  [code]
);
if (existing) {
  return {
    ok: false,
    message: `Mã sinh viên "${code}" đã tồn tại! Không được phép trùng mã.`,
  };
}

await db.runAsync(
  'INSERT INTO students (class_id, code, fullname, email, phone, score) VALUES (?, ?, ?, ?, ?, ?)',
  [class_id, code, fullname, email, phone, score]
);
```

### 6.1. Giao diện chính với 3 lớp, 21 sinh viên & thống kê số lượng + điểm trung bình từng lớp
![Giao diện chính và thống kê lớp](ảnh/anh1.png)

### 6.2. Quản lý thêm, sửa, xóa lớp học (`ClassManagerModal`)
![Quản lý lớp học](ảnh/anh2.png)

### 6.3. Thêm mới / chỉnh sửa sinh viên (`StudentFormModal`) & kiểm tra trùng mã sinh viên
![Thêm sửa và kiểm tra trùng mã sinh viên](ảnh/anh3.png)

### 6.4. Tìm kiếm sinh viên theo mã hoặc họ tên & lọc theo lớp học
![Tìm kiếm và lọc theo lớp](ảnh/anh4.png)

### 6.5. Sắp xếp danh sách sinh viên theo họ tên hoặc điểm
![Sắp xếp theo họ tên và điểm](ảnh/anh5.png)

### 6.6. Khởi động lại ứng dụng — toàn bộ dữ liệu lớp học & sinh viên vẫn được giữ nguyên
![Giữ nguyên dữ liệu sau khi khởi động lại](ảnh/anh6.png)

## 7. Kết luận
Đã hoàn thành ứng dụng **StudentApp** cho Bài 04 - BT03:

- Thiết kế chuẩn cơ sở dữ liệu quan hệ 1–N gồm 2 bảng `classes` và `students` bằng `expo-sqlite`, tách riêng hoàn toàn module xử lý CSDL khỏi giao diện.
- Đáp ứng đầy đủ CRUD lớp học và sinh viên, tìm kiếm theo mã/họ tên, lọc theo lớp, sắp xếp theo tên/điểm, thống kê số lượng và điểm trung bình từng lớp bằng truy vấn SQL có tham số (`?`).
- Kiểm tra dữ liệu đầu vào chặt chẽ (không cho phép trùng mã sinh viên) và kiểm thử thành công với 3 lớp, 21 sinh viên được bảo toàn khi khởi động lại ứng dụng.