# BÀI 04 - BT02: ỨNG DỤNG SỔ TAY GHI CHÚ VỚI HỆ THỐNG TỆP (NOTEBOOKAPP)

## 1. Thông tin bài tập
- **Môn học:** React Native
- **Bài thực hành:** Bài 04 - BT02 (Lưu trữ dữ liệu ghi chú bằng tệp JSON với expo-file-system)
- **Tên ứng dụng:** NotebookApp
- **Công nghệ:** React Native, Expo
- **Ngôn ngữ:** JavaScript

## 2. Liên kết ứng dụng Expo
**Link ứng dụng Expo (NotebookApp):** https://snack.expo.dev/@longnguyenthanh/notebookapp

## 3. Mô tả chức năng
Ứng dụng **NotebookApp** quản lý danh sách ghi chú và lưu trữ trực tiếp thành tệp JSON trên thiết bị thông qua thư viện `expo-file-system`:

- **Thêm, sửa, xóa và tìm kiếm ghi chú:** Hỗ trợ đầy đủ thao tác thêm mới, chỉnh sửa qua Modal (`NoteFormModal`), xóa có xác nhận (`Alert`) và tìm kiếm theo mã, tiêu đề, nội dung hoặc danh mục.
- **Cấu trúc mỗi ghi chú đầy đủ:** Gồm Mã ghi chú (`id`), Tiêu đề (`title`), Nội dung (`content`), Danh mục (`category`) và Ngày cập nhật (`updatedAt`).
- **Hiển thị danh sách bằng `FlatList`:** Hiển thị danh sách ghi chú mượt mà thông qua `FlatList` kết hợp component `NoteItemCard`.
- **Hiển thị số lượng ghi chú theo từng danh mục (`CategoryStatsBar`):** Tính toán và hiển thị số lượng từng nhóm (`Học tập`, `Công việc`, `Cá nhân`, `Ý tưởng`), hỗ trợ lọc nhanh khi nhấn vào từng thẻ danh mục.
- **Lưu và đọc dữ liệu từ tệp `notes.json` (`expo-file-system`):** Nạp `expo-file-system` trên thiết bị di động (`File` / `Paths.document` và tương thích ngược API `documentDirectory`) để ghi danh sách vào `notes.json` và tự động đọc dữ liệu khi khởi động ứng dụng (kèm mô phỏng tệp bằng `localStorage` khi chạy trên trình duyệt Web).
- **Chức năng sao lưu và khôi phục dữ liệu:** Sao lưu toàn bộ ghi chú ra tệp `notes_backup.json` và khôi phục lại vào `notes.json` khi cần (kể cả sau khi xóa hết dữ liệu).
- **Xử lý trường hợp tệp không tồn tại hoặc dữ liệu không hợp lệ:** Kiểm tra sự tồn tại của tệp, bắt lỗi `JSON.parse()` và kiểm tra cấu trúc mảng (`validateNotesArray`) để hiển thị cảnh báo an toàn mà không làm sập ứng dụng.

## 4. Cách sử dụng API & Component

| API / Thành phần | Vai trò |
| :--- | :--- |
| `expo-file-system` | Đọc, ghi, kiểm tra tồn tại và xóa tệp `notes.json` và `notes_backup.json` trên thiết bị Android/iOS (hỗ trợ cả `File`/`Paths.document` và legacy API) |
| `FlatList` | Hiển thị danh sách ghi chú tối ưu qua `keyExtractor` và `ListEmptyComponent` |
| `Alert` (+ `window.alert`/`window.confirm` trên Web) | Cảnh báo lỗi tệp JSON, thông báo sao lưu/khôi phục và hộp thoại xác nhận trước khi xóa |
| `CategoryStatsBar` | Component hiển thị thống kê số lượng ghi chú theo từng danh mục và lọc danh sách |
| `NoteItemCard` | Component hiển thị thông tin từng ghi chú (`id`, `title`, `content`, `category`, `updatedAt`) cùng nút **Sửa** / **Xóa** |
| `NoteFormModal` | Component hộp thoại Modal phục vụ thêm mới và chỉnh sửa ghi chú |
| `notesFileStorage.js` | Module xử lý đọc/ghi JSON, kiểm tra tính hợp lệ dữ liệu, sao lưu, khôi phục và xử lý lỗi tệp |

## 5. Các dòng code thực hiện thay đổi thành phần giao diện

### 5.1. Đọc tệp `notes.json` khi khởi động & xử lý tệp không tồn tại / dữ liệu không hợp lệ
```javascript
// Trong utils/notesFileStorage.js
export const loadNotesFromFile = async () => {
  try {
    const exists = await fileExists(NOTES_FILENAME);
    if (!exists) {
      return {
        ok: true,
        status: 'NOT_FOUND',
        notes: [],
        message: 'Tệp notes.json chưa tồn tại. Hệ thống đã khởi tạo danh sách trống.',
      };
    }

    const rawContent = await readTextFile(NOTES_FILENAME);
    if (!rawContent || !rawContent.trim()) {
      return {
        ok: false,
        status: 'INVALID_DATA',
        notes: [],
        message: 'Tệp notes.json bị rỗng hoặc dữ liệu không hợp lệ.',
      };
    }

    const parsed = JSON.parse(rawContent);
    if (!validateNotesArray(parsed)) {
      return {
        ok: false,
        status: 'INVALID_DATA',
        notes: [],
        message: 'Cấu trúc dữ liệu trong notes.json không hợp lệ (sai định dạng mảng ghi chú).',
      };
    }

    return {
      ok: true,
      status: 'LOADED',
      notes: parsed,
      message: `Đã đọc thành công ${parsed.length} ghi chú từ tệp notes.json.`,
    };
  } catch (error) {
    return {
      ok: false,
      status: 'INVALID_DATA',
      notes: [],
      message: 'Không thể phân tích JSON trong tệp notes.json (dữ liệu bị hỏng hoặc không hợp lệ).',
    };
  }
};
```

### 5.2. Hiển thị danh sách ghi chú bằng `FlatList` & thẻ `NoteItemCard`
```javascript
// Trong App.js
<FlatList
  data={filteredNotes}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <NoteItemCard
      note={item}
      onEdit={(note) => {
        setEditingNote(note);
        setModalVisible(true);
      }}
      onDelete={handleDeleteNote}
    />
  )}
  ListEmptyComponent={
    <View style={styles.emptyBox}>
      <Text style={styles.emptyText}>Không có ghi chú nào hiển thị.</Text>
    </View>
  }
/>
```

```javascript
// Trong components/NoteItemCard.js: hiển thị mã, danh mục, tiêu đề, nội dung và ngày cập nhật
<View style={styles.card}>
  <View style={styles.topRow}>
    <Text style={styles.codeBadge}>Mã: {note.id}</Text>
    <View style={[styles.catBadge, { backgroundColor: catStyle.bg }]}>
      <Text style={[styles.catText, { color: catStyle.text }]}>{note.category}</Text>
    </View>
  </View>
  <Text style={styles.title}>{note.title}</Text>
  <Text style={styles.content} numberOfLines={3}>{note.content}</Text>
  <Text style={styles.dateText}>🕒 Cập nhật: {formatDateTime(note.updatedAt)}</Text>
</View>
```

### 5.3. Hiển thị số lượng ghi chú theo từng danh mục (`CategoryStatsBar`)
```javascript
// Trong components/CategoryStatsBar.js
{items.map((cat) => {
  const isAll = cat === 'Tất cả';
  const count = isAll ? totalCount : categoryCounts[cat] || 0;
  const active = selectedCategory === cat;

  return (
    <TouchableOpacity
      key={cat}
      style={[styles.chip, active && styles.chipActive]}
      onPress={() => onSelectCategory(cat)}
    >
      <Text style={[styles.chipText, active && styles.chipTextActive]}>
        {cat} ({count})
      </Text>
    </TouchableOpacity>
  );
})}
```

### 5.4. Sao lưu & khôi phục dữ liệu với `expo-file-system`
```javascript
// Trong utils/notesFileStorage.js
export const backupNotesToFile = async (notes) => {
  const payload = {
    version: 1,
    backedUpAt: new Date().toISOString(),
    count: notes.length,
    notes,
  };
  await writeTextFile(BACKUP_FILENAME, JSON.stringify(payload, null, 2));
  return payload;
};

export const restoreNotesFromBackup = async () => {
  const exists = await fileExists(BACKUP_FILENAME);
  if (!exists) {
    return { ok: false, message: 'Không tìm thấy tệp sao lưu notes_backup.json trên thiết bị.' };
  }
  const rawBackup = await readTextFile(BACKUP_FILENAME);
  const parsed = JSON.parse(rawBackup);
  if (!parsed || !validateNotesArray(parsed.notes)) {
    return { ok: false, message: 'Dữ liệu trong tệp sao lưu notes_backup.json không hợp lệ.' };
  }
  await saveNotesToFile(parsed.notes);
  return {
    ok: true,
    notes: parsed.notes,
    message: `Đã khôi phục thành công ${parsed.notes.length} ghi chú từ bản sao lưu.`,
  };
};
```

## 6. Hình ảnh kết quả thay đổi giao diện
*(Chụp các ảnh màn hình minh họa lưu vào thư mục `ảnh` có tên `anh1.png` – `anh6.png`)*

### 6.1. Giao diện chính với 10 ghi chú, `FlatList` & thống kê số lượng theo từng danh mục (`CategoryStatsBar`)
![Danh sách 10 ghi chú và thống kê danh mục](ảnh/anh1.png)

### 6.2. Thêm mới / chỉnh sửa ghi chú với Modal (`NoteFormModal`)
![Thêm và sửa ghi chú](ảnh/anh2.png)

### 6.3. Tìm kiếm & lọc ghi chú theo danh mục
![Tìm kiếm và lọc danh mục](ảnh/anh3.png)

### 6.4. Sao lưu dữ liệu ra tệp `notes_backup.json` & xóa toàn bộ dữ liệu để kiểm thử
![Sao lưu dữ liệu ra tệp notes_backup.json](ảnh/anh4.0.png)

![Xóa toàn bộ dữ liệu để kiểm thử](ảnh/anh4.1.png)

### 6.5. Khôi phục thành công 10 ghi chú từ tệp sao lưu
![Xác nhận khôi phục dữ liệu từ bản sao lưu](ảnh/anh5.0.png)

![Khôi phục thành công 10 ghi chú](ảnh/anh5.1.png)

### 6.6. Xử lý trường hợp tệp `notes.json` không tồn tại hoặc dữ liệu JSON không hợp lệ
![Xử lý lỗi tệp JSON](ảnh/anh6.png)

## 7. Kết luận
Đã hoàn thành ứng dụng **NotebookApp** cho Bài 04 - BT02:

- Đáp ứng đầy đủ chức năng thêm, sửa, xóa, tìm kiếm ghi chú và hiển thị danh sách bằng `FlatList`.
- Lưu và đọc dữ liệu ghi chú từ tệp `notes.json` bằng `expo-file-system`, hiển thị số lượng ghi chú theo từng danh mục.
- Xây dựng hoàn chỉnh chức năng sao lưu (`notes_backup.json`), khôi phục dữ liệu và xử lý an toàn trường hợp tệp không tồn tại hoặc dữ liệu không hợp lệ (đã kiểm thử tạo 10 ghi chú, sao lưu, xóa dữ liệu và khôi phục thành công).