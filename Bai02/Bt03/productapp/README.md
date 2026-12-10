# Bài nộp: ProductApp

## 1. Thông tin bài nộp
- **Tên bài nộp:** ProductApp
- **Link ứng dụng Expo Snack:** https://snack.expo.dev/@longnguyenthanh/productapp

---

## 2. Yêu cầu đã thực hiện
- Xây dựng giao diện cửa hàng **Thiết bị công nghệ** với **6 sản phẩm**, hiển thị đầy đủ: **Tên, Hình ảnh, Giá và Mô tả**.
- Tách component **`ProductCard`** nhận dữ liệu thông qua **`props`** và kết xuất danh sách bằng **`FlatList`**.
- Tách thêm component **`ShopHeader`** quản lý bộ đếm giỏ hàng, chế độ hiển thị (Danh sách / Lưới) và giao diện (Sáng / Tối).

---

## 3. Code và sự thay đổi giao diện

### A. Giao diện mặc định (Danh sách 1 cột - Chế độ Sáng)
Danh sách 6 sản phẩm được kết xuất bằng `FlatList`, truyền từng phần tử vào `ProductCard` thông qua `props`:

```jsx
<FlatList
  key={isGrid ? 'GRID_2_COLS' : 'LIST_1_COL'}
  data={filteredProducts}
  numColumns={isGrid ? 2 : 1}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <ProductCard
      item={item}
      isGrid={isGrid}
      isDark={isDark}
      isFavorite={favorites.includes(item.id)}
      inCart={cart.includes(item.id)}
      onToggleFavorite={toggleFavorite}
      onToggleCart={toggleCart}
    />
  )}
/>
```

![Giao diện mặc định 1 cột](./ảnh/anh1.png)

---

### B. Thay đổi giao diện thành phần bên trong `ProductCard`
Khi bấm nút yêu thích (`🤍` $\rightarrow$ `❤️`) hoặc bấm **`+ Thêm giỏ`** trên một thẻ sản phẩm, `ProductCard` cập nhật lại style viền thẻ (`#10B981`), màu nút (`✓ Đã thêm`), nền nút tim (`#FFE4E6`) và đồng bộ số lượng lên `ShopHeader`:

```jsx
<TouchableOpacity
  onPress={() => onToggleCart(item.id)}
  style={[
    styles.cartBtn,
    { backgroundColor: inCart ? '#10B981' : '#4F46E5' },
  ]}
>
  <Text style={styles.cartBtnText}>
    {inCart ? '✓ Đã thêm' : '+ Thêm giỏ'}
  </Text>
</TouchableOpacity>
```

![Thay đổi thành phần bên trong ProductCard](./ảnh/anh2.png)

---

### C. Thay đổi bố cục `FlatList` (2 cột) và Dark Mode toàn bộ Component
- Khi bấm **`⊞ Lưới`**, state `isGrid` đổi thành `true`, `FlatList` chuyển sang `numColumns={2}` và `ProductCard` đổi hướng sắp xếp từ hàng ngang (`flexDirection: 'row'`) sang cột dọc (`flexDirection: 'column'`).
- Khi bấm **`🌙 Tối`**, state `isDark` đổi thành `true`, toàn bộ `ShopHeader`, thanh lọc danh mục và các `ProductCard` chuyển sang bảng màu tối (`#0F172A`, `#1E293B`).

```jsx
style={[
  styles.card,
  isGrid ? styles.cardGrid : styles.cardList,
  { backgroundColor: isDark ? '#1E293B' : '#FFFFFF' },
]}
```

![Chế độ Lưới 2 cột và Dark Mode](./ảnh/anh3.png)
