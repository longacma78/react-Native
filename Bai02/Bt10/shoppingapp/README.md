# Bài 2: Xây dựng ứng dụng mua sắm nhiều màn hình với Redux - ShoppingApp (Bt10)

## 1. Thông tin bài nộp Expo
- **Tên bài nộp:** `ShoppingApp`
- **Link ứng dụng từ Expo:https://snack.expo.dev/@longnguyenthanh/shoppingapp

---

## 2. Cấu trúc thư mục dự án
```text
Bt10/
├── App.js
├── package.json
├── README.md
├── ảnh/
│   ├── 1.png
│   ├── 2.png
│   ├── 3.png
│   ├── 4.png
│   └── 5.png
└── src/
    ├── redux/
    │   ├── store.js
    │   └── cartSlice.js
    ├── data/
    │   └── productData.js
    ├── components/
    │   ├── ProductCard.js
    │   ├── ProductDetail.js
    │   ├── CartItem.js
    │   ├── CartBadge.js
    │   └── CartSummary.js
    └── screens/
        ├── HomeScreen.js
        ├── ProductDetailScreen.js
        ├── CartScreen.js
        └── CheckoutScreen.js
```

---

## 3. Quản lý trạng thái chung bằng Redux (`src/redux/` & `App.js`)

### 3.1. `src/redux/cartSlice.js` và `src/redux/store.js`
```javascript
const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const existingItem = state.items.find((item) => item.id === product.id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...product, quantity: 1 });
      }
    },
    increaseQuantity: (state, action) => {
      const item = state.items.find((i) => i.id === action.payload);
      if (item) {
        item.quantity += 1;
      }
    },
    decreaseQuantity: (state, action) => {
      const index = state.items.findIndex((i) => i.id === action.payload);
      if (index !== -1) {
        if (state.items[index].quantity > 1) {
          state.items[index].quantity -= 1;
        } else {
          state.items.splice(index, 1);
        }
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const selectCartItems = (state) => state.cart.items;
export const selectTotalQuantity = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);
export const selectTotalPrice = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
```
```javascript
// src/redux/store.js
export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

// App.js
export default function App() {
  return (
    <Provider store={store}>
      <ShoppingNavigator />
    </Provider>
  );
}
```
#### Giải thích chức năng từng câu lệnh:
- `createSlice({ name: 'cart', initialState: { items: [] }, reducers: ... })`: Khởi tạo slice Redux quản lý danh sách sản phẩm trong giỏ (`items`), tự động tạo ra các action và reducer tương ứng.
- `addToCart`: Tìm xem sản phẩm (`action.payload`) đã có trong `state.items` chưa; nếu có rồi thì tăng `quantity` lên `1`, nếu chưa có thì thêm mới vào mảng với `quantity: 1`.
- `increaseQuantity`: Tìm sản phẩm theo `id` truyền vào (`action.payload`) và tăng số lượng lên `1`.
- `decreaseQuantity`: Tìm vị trí sản phẩm theo `id`; nếu số lượng lớn hơn `1` thì giảm đi `1`, nếu số lượng đang là `1` thì xóa sản phẩm đó khỏi giỏ bằng `splice(index, 1)`.
- `removeFromCart`: Dùng `filter` để giữ lại các sản phẩm có `id` khác với sản phẩm cần xóa.
- `clearCart`: Gán `state.items = []` để làm trống giỏ hàng sau khi người dùng đặt hàng thành công.
- `selectTotalQuantity` & `selectTotalPrice`: Dùng hàm `reduce` duyệt qua toàn bộ giỏ hàng để tự động tính tổng số lượng sản phẩm và tổng số tiền phải trả.
- `configureStore` & `<Provider store={store}>`: Tạo kho lưu trữ Redux (`store`) và bọc toàn bộ ứng dụng trong `App.js` để mọi màn hình (`HomeScreen`, `ProductDetailScreen`, `CartScreen`, `CheckoutScreen`) dùng chung một dữ liệu giỏ hàng khi chuyển màn hình.

---

## 4. Giải thích câu lệnh trong từng Component & hình ảnh thay đổi giao diện

### 4.1. Component `ProductCard` và `CartBadge` (`src/components/ProductCard.js`, `src/components/CartBadge.js`)
#### Các dòng code xử lý:
```javascript
// ProductCard.js
const dispatch = useDispatch();
const cartItems = useSelector(selectCartItems);
const inCartItem = cartItems.find((item) => item.id === product.id);

<View style={styles.card}>
  <TouchableOpacity activeOpacity={0.85} onPress={() => onPressDetail(product)}>
    <View style={[styles.thumbBox, { backgroundColor: product.bgColor }]}>
      <Text style={styles.thumbIcon}>{product.icon}</Text>
      <View style={styles.ratingTag}>
        <Text style={styles.ratingText}>★ {product.rating}</Text>
      </View>
    </View>
    <Text style={styles.category}>{product.category}</Text>
    <Text style={styles.name} numberOfLines={2}>{product.name}</Text>
    <Text style={styles.price}>{formatPrice(product.price)}</Text>
  </TouchableOpacity>

  <TouchableOpacity style={styles.addBtn} onPress={() => dispatch(addToCart(product))}>
    <Text style={styles.addBtnText}>
      {inCartItem ? `+ Thêm (${inCartItem.quantity})` : '+ Thêm vào giỏ'}
    </Text>
  </TouchableOpacity>
</View>
```
```javascript
// CartBadge.js
const totalQuantity = useSelector(selectTotalQuantity);

<TouchableOpacity style={styles.button} onPress={onPress}>
  <Text style={styles.icon}>🛒</Text>
  <View style={[styles.badge, totalQuantity === 0 && styles.badgeEmpty]}>
    <Text style={styles.badgeText}>{totalQuantity}</Text>
  </View>
</TouchableOpacity>
```
#### Giải thích chức năng từng câu lệnh:
- `const dispatch = useDispatch();`: Lấy hàm `dispatch` từ Redux để gửi hành động thay đổi giỏ hàng.
- `const cartItems = useSelector(selectCartItems);`: Lấy danh sách giỏ hàng hiện tại từ Redux; kết hợp `cartItems.find(...)` để biết sản phẩm này đã có trong giỏ bao nhiêu cái.
- `onPress={() => onPressDetail(product)}`: Khi nhấn vào phần hình ảnh/tên sản phẩm thì chuyển sang màn hình chi tiết `ProductDetailScreen`.
- `onPress={() => dispatch(addToCart(product))}`: Khi nhấn nút **"+ Thêm vào giỏ"**, gọi `addToCart` để thêm sản phẩm vào Redux; nút tự đổi chữ thành `+ Thêm (1)`, `+ Thêm (2)`...
- `const totalQuantity = useSelector(selectTotalQuantity);` trong `CartBadge`: Tự động lắng nghe tổng số lượng sản phẩm từ Redux để cập nhật con số màu đỏ trên biểu tượng giỏ hàng `🛒` ở mọi màn hình. Khi `totalQuantity === 0`, badge đổi sang màu xám (`styles.badgeEmpty`).

#### Hình ảnh danh sách sản phẩm (`ProductCard`) và biểu tượng giỏ hàng (`CartBadge`):
![Danh sách sản phẩm ProductCard và biểu tượng CartBadge](./ảnh/anh1.png)

---

### 4.2. Component `ProductDetail` (`src/components/ProductDetail.js`)
#### Các dòng code xử lý:
```javascript
const dispatch = useDispatch();
const cartItems = useSelector(selectCartItems);
const inCartItem = cartItems.find((item) => item.id === product.id);

{inCartItem && (
  <View style={styles.inCartNotice}>
    <Text style={styles.inCartText}>
      Hiện có {inCartItem.quantity} sản phẩm này trong giỏ hàng
    </Text>
  </View>
)}

<TouchableOpacity
  style={styles.addBtn}
  onPress={() => dispatch(addToCart(product))}
>
  <Text style={styles.addBtnText}>Thêm vào giỏ hàng</Text>
</TouchableOpacity>

<TouchableOpacity style={styles.cartBtn} onPress={onGoToCart}>
  <Text style={styles.cartBtnText}>Đi tới giỏ hàng</Text>
</TouchableOpacity>
```
#### Giải thích chức năng từng câu lệnh:
- `{inCartItem && (...)}`: Kiểm tra nếu sản phẩm đang xem đã nằm trong giỏ hàng Redux thì hiển thị khung thông báo màu xanh *"Hiện có X sản phẩm này trong giỏ hàng"*.
- `dispatch(addToCart(product))`: Thêm sản phẩm hiện tại vào giỏ hàng Redux ngay tại màn hình chi tiết, đồng thời số lượng trên `CartBadge` ở góc trên cùng tăng lên ngay lập tức.
- `onPress={onGoToCart}`: Điều hướng người dùng sang màn hình giỏ hàng `CartScreen`.

#### Hình ảnh màn hình chi tiết sản phẩm (`ProductDetail`):
![Màn hình chi tiết sản phẩm - ProductDetail](./ảnh/anh2.png)

---

### 4.3. Component `CartItem` (`src/components/CartItem.js`)
#### Các dòng code xử lý:
```javascript
const dispatch = useDispatch();

<Text style={styles.subtotal}>
  Thành tiền: {formatPrice(item.price * item.quantity)}
</Text>

<TouchableOpacity
  style={styles.qtyBtn}
  onPress={() => dispatch(decreaseQuantity(item.id))}
>
  <Text style={styles.qtyBtnText}>-</Text>
</TouchableOpacity>

<Text style={styles.qtyValue}>{item.quantity}</Text>

<TouchableOpacity
  style={styles.qtyBtn}
  onPress={() => dispatch(increaseQuantity(item.id))}
>
  <Text style={styles.qtyBtnText}>+</Text>
</TouchableOpacity>

<TouchableOpacity
  style={styles.removeBtn}
  onPress={() => dispatch(removeFromCart(item.id))}
>
  <Text style={styles.removeText}>Xóa</Text>
</TouchableOpacity>
```
#### Giải thích chức năng từng câu lệnh:
- `formatPrice(item.price * item.quantity)`: Tự động nhân đơn giá với số lượng hiện tại để hiển thị thành tiền của riêng từng món hàng.
- `dispatch(decreaseQuantity(item.id))`: Gửi action giảm số lượng xuống `1` khi bấm nút **`-`** (nếu còn `1` mà bấm tiếp thì xóa luôn khỏi giỏ).
- `dispatch(increaseQuantity(item.id))`: Gửi action tăng số lượng lên `1` khi bấm nút **`+`**.
- `dispatch(removeFromCart(item.id))`: Xóa ngay sản phẩm đó khỏi giỏ hàng khi bấm nút **`Xóa`**.

---

### 4.4. Component `CartSummary` (`src/components/CartSummary.js`)
#### Các dòng code xử lý:
```javascript
const totalQuantity = useSelector(selectTotalQuantity);
const totalPrice = useSelector(selectTotalPrice);

<View style={styles.row}>
  <Text style={styles.label}>Tổng số lượng:</Text>
  <Text style={styles.value}>{totalQuantity} sản phẩm</Text>
</View>

<View style={styles.row}>
  <Text style={styles.totalLabel}>Tổng tiền:</Text>
  <Text style={styles.totalValue}>{formatPrice(totalPrice)}</Text>
</View>

<TouchableOpacity
  style={[styles.checkoutBtn, totalQuantity === 0 && styles.disabledBtn]}
  disabled={totalQuantity === 0}
  onPress={onCheckout}
>
  <Text style={styles.checkoutText}>Thanh toán</Text>
</TouchableOpacity>
```
#### Giải thích chức năng từng câu lệnh:
- `useSelector(selectTotalQuantity)` & `useSelector(selectTotalPrice)`: Tự động lấy tổng số lượng và tổng số tiền mới nhất từ Redux mỗi khi `CartItem` thay đổi số lượng hoặc bị xóa.
- `disabled={totalQuantity === 0}`: Khóa nút **"Thanh toán"** nếu giỏ hàng đang trống.
- `onPress={onCheckout}`: Chuyển sang màn hình thanh toán giả lập `CheckoutScreen`.

#### Hình ảnh giao diện giỏ hàng (`CartItem` & `CartSummary`):
- **Khi hiển thị danh sách sản phẩm trong giỏ:**

![Giao diện giỏ hàng với CartItem và CartSummary](./ảnh/anh3.png)

- **Sau khi tăng/giảm số lượng hoặc xóa sản phẩm (Thành tiền, tổng số lượng và tổng tiền tự động cập nhật):**

![Thay đổi số lượng và tổng tiền tự động trong giỏ hàng](./ảnh/anh4.png)

---

### 4.5. Màn hình thanh toán giả lập (`src/screens/CheckoutScreen.js`)
#### Các dòng code xử lý:
```javascript
const handleConfirmOrder = () => {
  const orderCode = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
  setOrderSuccess({
    orderCode,
    customerName: customerName.trim() || 'Khách hàng',
    totalQuantity,
    totalPrice,
  });
  dispatch(clearCart());
};
```
#### Giải thích chức năng từng câu lệnh:
- `'ORD-' + Math.floor(100000 + Math.random() * 900000)`: Tạo ngẫu nhiên mã đơn hàng gồm 6 chữ số để hiển thị trên hóa đơn xác nhận.
- `setOrderSuccess({ ... })`: Lưu lại thông tin người nhận, tổng số lượng và tổng tiền vừa đặt để chuyển giao diện sang thẻ thông báo **"Đặt hàng thành công!"**.
- `dispatch(clearCart())`: Xóa sạch giỏ hàng trong Redux sau khi đặt hàng thành công, giúp `CartBadge` trở về `0` khi quay lại mua sắm tiếp.

#### Hình ảnh màn hình thanh toán giả lập & thông báo đặt hàng thành công:
![Màn hình thanh toán giả lập và thông báo đặt hàng thành công](./ảnh/anh5.png)
