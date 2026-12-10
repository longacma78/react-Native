# Bài tập 4: Xây dựng ứng dụng nhiều màn hình (`MultiScreenApp`)

- **Sinh viên thực hiện:** Nguyễn Thành Long
- **Tên bài nộp:** `MultiScreenApp`
- **Link ứng dụng từ Expo Snack:https://snack.expo.dev/@longnguyenthanh/multiscreenapp

---

## 1. Cấu trúc thư mục dự án
```text
Bt04/
├── App.js
├── package.json
├── Readme.md
├── ảnh/
│   ├── 1.png    # Giao diện Trang chủ (HomeScreen)
│   ├── 2.png    # Giao diện Danh sách (ListScreen)
│   ├── 3.png    # Giao diện Chi tiết (DetailScreen)
│   └── 4.png    # Giao diện Cá nhân (ProfileScreen)
└── screens/
    ├── HomeScreen.js
    ├── ListScreen.js
    ├── DetailScreen.js
    └── ProfileScreen.js
```

---

## 2. Mô tả các dòng code và sự thay đổi giao diện của các Component

### 2.1. Điều hướng trung tâm (`App.js`)
File `App.js` quản lý luồng chuyển màn hình kết hợp giữa **Tab Navigation** và **Stack Navigation**:
- **Tab Navigation (`activeTab`)**: Cho phép chuyển đổi giữa 3 tab ở thanh điều hướng phía dưới (`Trang chủ`, `Danh sách`, `Cá nhân`).
- **Stack Navigation (`stack`)**: Quản lý ngăn xếp các màn hình chi tiết. Khi người dùng chọn một mục, màn hình `Detail` được đẩy vào `stack`, đồng thời ẩn thanh Tab và hiện nút Back (`arrow-back`) trên thanh tiêu đề.

```javascript
const [activeTab, setActiveTab] = useState('HomeTab');
const [stack, setStack] = useState([]);

const navigation = {
  navigate: (screenName, params = {}) => {
    if (screenName === 'HomeTab' || screenName === 'ListTab' || screenName === 'ProfileTab') {
      setStack([]);
      setActiveTab(screenName);
    } else {
      setStack((prev) => [...prev, { name: screenName, params }]);
    }
  },
  goBack: () => {
    setStack((prev) => prev.slice(0, -1));
  },
};
```

---

### 2.2. Màn hình Trang chủ (`screens/HomeScreen.js`)
- Hiển thị banner giới thiệu `MultiScreenApp`, 3 ô thống kê nhanh (`Màn hình`, `Khóa học`, `Navigator`), thẻ **Mục nổi bật** và nút **Xem toàn bộ danh sách**.
- Khi bấm vào nút **"Xem toàn bộ danh sách"**, giao diện chuyển sang tab `ListTab`:
```javascript
<TouchableOpacity
  style={styles.primaryButton}
  onPress={() => navigation.navigate('ListTab')}
>
  <Ionicons name="list-outline" size={20} color="#FFFFFF" />
  <Text style={styles.primaryButtonText}>Xem toàn bộ danh sách</Text>
</TouchableOpacity>
```

**Hình ảnh giao diện Trang chủ (`HomeScreen`):**
![Giao diện Trang chủ](./ảnh/anh1.png)

---

### 2.3. Màn hình Danh sách (`screens/ListScreen.js`)
- Sử dụng component `FlatList` để hiển thị danh sách 5 khóa học từ mảng `DATA_LIST`.
- Mỗi phần tử là một thẻ `TouchableOpacity` gồm Icon (`Ionicons`), danh mục, tiêu đề, mô tả ngắn, thời lượng và cấp độ. Khi bấm vào 1 mục, dữ liệu `item` được truyền sang `DetailScreen`:
```javascript
<TouchableOpacity
  style={styles.card}
  activeOpacity={0.8}
  onPress={() => navigation.navigate('Detail', { item })}
>
```

**Hình ảnh giao diện Danh sách (`ListScreen`):**
![Giao diện Danh sách](./ảnh/anh2.png)

---

### 2.4. Màn hình Chi tiết (`screens/DetailScreen.js`)
- Nhận dữ liệu từ `route.params` (`const { item } = route.params;`), làm thay đổi toàn bộ giao diện hiển thị động theo đúng mục người dùng vừa chọn (màu sắc banner, icon, mô tả chi tiết và danh sách bài học).
- Có nút **Quay lại** ở cuối màn hình (và nút mũi tên Back trên Header) gọi `navigation.goBack()` để pop khỏi `stack` và trở về màn hình trước đó:
```javascript
<TouchableOpacity
  style={styles.backButton}
  onPress={() => navigation.goBack()}
>
  <Ionicons name="arrow-back" size={20} color="#FFFFFF" />
  <Text style={styles.backButtonText}>Quay lại</Text>
</TouchableOpacity>
```

**Hình ảnh giao diện Chi tiết (`DetailScreen`):**
![Giao diện Chi tiết](./ảnh/anh3.png)

---

### 2.5. Màn hình Cá nhân (`screens/ProfileScreen.js`)
- Màn hình bổ sung cho **Tab Navigation**, hiển thị ảnh đại diện icon, tên sinh viên, thông tin bài tập và nút **Về Trang chủ** (`navigation.navigate('HomeTab')`):
```javascript
<TouchableOpacity
  style={styles.button}
  onPress={() => navigation.navigate('HomeTab')}
>
  <Ionicons name="home-outline" size={18} color="#FFFFFF" />
  <Text style={styles.buttonText}>Về Trang chủ</Text>
</TouchableOpacity>
```

**Hình ảnh giao diện Cá nhân (`ProfileScreen`):**
![Giao diện Cá nhân](./ảnh/anh4.png)
