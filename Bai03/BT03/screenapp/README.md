# BÀI 03 - BT03: SCREEN APP

## 1. Thông tin bài tập

- **Môn học:** React Native
- **Bài thực hành:** Bài 03 - BT03 (Sử dụng các API)
- **Tên ứng dụng:** ScreenApp
- **Công nghệ:** React Native, Expo (`useWindowDimensions` API)
- **Ngôn ngữ:** JavaScript

## 2. Link ứng dụng Expo

- **Link ứng dụng Expo (ScreenApp):https://snack.expo.dev/@longnguyenthanh/screenapp

## 3. Mô tả chức năng

Ứng dụng sử dụng API **`useWindowDimensions`** trong React Native để theo dõi kích thước vùng hiển thị theo thời gian thực và tự động thay đổi bố cục lưới sản phẩm:

1. **Hiển thị kích thước vùng hiển thị:** Cập nhật liên tục **Chiều rộng (`width`)** và **Chiều cao (`height`)** theo đơn vị `px`.
2. **Xác định chế độ màn hình:**
   - Khi `width > height`: Hiển thị trạng thái **Chế độ ngang (Landscape)**.
   - Khi `width <= height`: Hiển thị trạng thái **Chế độ dọc (Portrait)**.
3. **Danh sách 6 thẻ sản phẩm tách thành Component riêng:** Mỗi thẻ sản phẩm được xây dựng trong file `components/ProductCard.js` và truyền dữ liệu qua `props`.
4. **Chia cột Responsive tự động:**
   - `width < 520`: Hiển thị **1 cột** (màn hình hẹp / điện thoại dọc).
   - `520 <= width < 860`: Hiển thị **2 cột** (màn hình vừa / điện thoại ngang).
   - `width >= 860`: Hiển thị **3 cột** (màn hình rộng / máy tính bảng / trình duyệt Web).
5. **Tự động cập nhật khi thay đổi kích thước cửa sổ hoặc xoay màn hình.**

## 4. Các component & API sử dụng

| Thành phần | Vai trò |
|---|---|
| `useWindowDimensions` | API lắng nghe và trả về `width`, `height` tự động khi thay đổi kích thước |
| `ProductCard` | Component riêng (`components/ProductCard.js`) hiển thị từng thẻ sản phẩm |
| `FlatList` | Hiển thị danh sách 6 sản phẩm dạng lưới (`numColumns` thay đổi động qua `key`) |
| `View`, `Text` | Tạo bố cục thẻ thông số vùng hiển thị, header và nhãn trạng thái |
| `StatusBar`, `StyleSheet`, `Platform` | Tùy chỉnh thanh trạng thái và định dạng giao diện đa nền tảng |
| `Ionicons` | Hiển thị icon cho các thẻ sản phẩm và trạng thái ngang/dọc |

## 5. Các dòng code làm thay đổi giao diện component

### 5.1. Lắng nghe kích thước màn hình & xác định chế độ ngang/dọc, số cột

```javascript
const { width, height } = useWindowDimensions();

const isLandscape = width > height;

let numColumns = 1;
let layoutLabel = '1 cột (Màn hình hẹp)';
if (width >= 860) {
  numColumns = 3;
  layoutLabel = '3 cột (Màn hình rộng)';
} else if (width >= 520) {
  numColumns = 2;
  layoutLabel = '2 cột (Màn hình vừa)';
}
```

### 5.2. Cập nhật giao diện thông số & badge chế độ ngang/dọc

```javascript
<View
  style={[
    styles.orientationBadge,
    { backgroundColor: isLandscape ? '#DCFCE7' : '#DBEAFE' },
  ]}
>
  <Text style={{ color: isLandscape ? '#15803D' : '#1D4ED8' }}>
    {isLandscape ? 'Chế độ ngang (Landscape)' : 'Chế độ dọc (Portrait)'}
  </Text>
</View>
```

### 5.3. Tự động cập nhật số cột của `FlatList` và gọi Component `ProductCard`

```javascript
<FlatList
  key={`grid-${numColumns}`}
  data={PRODUCTS}
  keyExtractor={(item) => item.id}
  numColumns={numColumns}
  renderItem={({ item }) => (
    <View style={numColumns === 1 ? styles.colSingle : styles.colMulti}>
      <ProductCard product={item} />
    </View>
  )}
/>
```

## 6. Hình ảnh kết quả thay đổi giao diện

*(Chụp ảnh màn hình ở 3 kích thước: 1 cột dọc, 2 cột vừa/ngang, 3 cột rộng rồi lưu vào thư mục `ảnh`)*

### 6.1. Giao diện chế độ dọc - 1 cột (vùng hiển thị hẹp)

![Giao diện 1 cột](ảnh/anh1.png)

### 6.2. Giao diện chế độ ngang / màn hình vừa - 2 cột

![Giao diện 2 cột](ảnh/anh2.png)

### 6.3. Giao diện màn hình rộng - 3 cột

![Giao diện 3 cột](ảnh/anh3.png)

## 7. Kết luận

Đã hoàn thành ứng dụng **ScreenApp** cho Bài 03 - BT03:
- Hiển thị chính xác chiều rộng, chiều cao và chế độ ngang/dọc của vùng hiển thị.
- Tách thẻ sản phẩm thành component `ProductCard` riêng biệt và tái sử dụng cho 6 sản phẩm.
- Giao diện tự động chuyển đổi linh hoạt giữa 1 cột, 2 cột và 3 cột khi thay đổi kích thước cửa sổ hoặc xoay màn hình.