# Bài 2: Xây dựng giao diện ứng dụng kết hợp nhiều kiểu điều hướng - TravellingApp

- **Tên bài nộp:** TravellingApp
- **Link ứng dụng từ Expo:https://snack.expo.dev/@longnguyenthanh/travellingapp


---

## 1. Mục tiêu & Kỹ thuật thực hiện
- Kết hợp 3 kiểu điều hướng nhất quán: **Tab Navigation** (Trang chủ, Yêu thích, Cá nhân), **Drawer Navigation** (Giới thiệu, Cài đặt, Liên hệ) và **Stack Navigation** (mở chi tiết địa điểm).
- Hiển thị ít nhất 6 địa điểm du lịch bằng `FlatList` và bố cục `Flexbox`.
- **Component bắt buộc:** `TravelHeader`, `DestinationCard`, `CategoryList`, `FavoriteCard`, `ProfileInfo`.

---

## 2. Code và hình ảnh giao diện các Component & Màn hình

### 2.1. `TravelHeader`, `CategoryList` & `DestinationCard` (Trang chủ)
- **Mô tả:** `TravelHeader` chứa nút mở Drawer `☰` và nút quay lại `←` khi vào chi tiết. `CategoryList` lọc nhanh 6 địa điểm theo danh mục; `DestinationCard` hiển thị hình ảnh, tên, vị trí, giá và nút thả tim ❤️/🤍.
- **Code chính:**

```javascript
<CategoryList
  categories={CATEGORIES}
  selectedCategory={selectedCategory}
  onSelectCategory={setSelectedCategory}
/>

<FlatList
  data={filteredDestinations}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <DestinationCard
      item={item}
      isFavorite={favoriteIds.includes(item.id)}
      onToggleFavorite={onToggleFavorite}
      onPress={() => onOpenDetail(item)}
    />
  )}
/>
```

- **Hình ảnh giao diện Trang chủ & Bộ lọc danh mục:**

![Trang chủ TravellingApp](./ảnh/anh1.png)

---

### 2.2. Màn hình Chi tiết địa điểm (Stack Navigation)
- **Mô tả:** Nhấn vào một `DestinationCard` để đẩy màn hình chi tiết lên ngăn xếp (Stack Navigation), hiển thị đầy đủ mô tả, các trải nghiệm nổi bật, nút quay lại và nút thêm/bỏ yêu thích.
- **Code chính:**

```javascript
<DestinationDetailScreen
  destination={selectedDestination}
  isFavorite={favoriteIds.includes(selectedDestination.id)}
  onToggleFavorite={toggleFavorite}
  onBack={() => setSelectedDestination(null)}
/>
```

- **Hình ảnh giao diện Chi tiết địa điểm:**

![Màn hình chi tiết địa điểm](./ảnh/anh2.png)

---

### 2.3. Màn hình Yêu thích & Component `FavoriteCard` (Tab Navigation)
- **Mô tả:** Chuyển bằng Bottom Tab Navigation sang mục Yêu thích, hiển thị các địa điểm đã lưu qua `FavoriteCard` với nút bỏ thích `💔 Bỏ` cập nhật danh sách ngay lập tức.
- **Code chính:**

```javascript
<FlatList
  data={favoriteList}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <FavoriteCard
      item={item}
      onPress={() => onOpenDetail(item)}
      onRemoveFavorite={onToggleFavorite}
    />
  )}
/>
```

- **Hình ảnh giao diện Danh sách yêu thích:**

![Màn hình yêu thích](./ảnh/anh3.png)

---

### 2.4. `ProfileInfo` & Menu `Drawer Navigation` (Giới thiệu, Cài đặt, Liên hệ)
- **Mô tả:** Tab Cá nhân hiển thị `ProfileInfo` gồm thống kê chuyến đi, số địa điểm yêu thích và thông tin cá nhân. Nút `☰` mở Drawer Navigation chứa các mục Trang chính, Giới thiệu, Cài đặt và Liên hệ.
- **Code chính:**

```javascript
{DRAWER_ITEMS.map((item) => (
  <Pressable
    key={item.key}
    onPress={() => handleSelectDrawer(item.key)}
    style={[styles.drawerItem, activeDrawerRoute === item.key && styles.drawerItemActive]}
  >
    <Text style={styles.drawerIcon}>{item.icon}</Text>
    <Text style={styles.drawerLabel}>{item.label}</Text>
  </Pressable>
))}
```

- **Hình ảnh giao diện Cá nhân & Drawer Menu:**

![Giao diện Cá nhân và Drawer Navigation](./ảnh/anh4.png)