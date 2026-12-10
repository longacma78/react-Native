# Bài 2: Xây dựng giao diện ứng dụng nhiều màn hình với React Native - BookingApp

- **Tên bài nộp:** BookingApp
- **Link ứng dụng từ Expo:https://snack.expo.dev/@longnguyenthanh/bookingapp

---

## 1. Mục tiêu & Kỹ thuật sử dụng
- Xây dựng quy trình đặt lịch giả lập nhiều màn hình: Chọn dịch vụ → Xem chi tiết → Chọn ngày/giờ/nhập tên → Xác nhận (có thể quay lại thay đổi lịch hẹn).
- **Màn hình bắt buộc:** `HomeScreen`, `ServiceDetailScreen`, `BookingScreen`, `ConfirmationScreen`.
- **Component bắt buộc:** `ServiceCard`, `DateSelector`, `TimeSlot`, `BookingSummary`.
- **Kỹ thuật sử dụng:** Stack Navigation, truyền tham số (`route.params`), `TextInput`, `Pressable`, `props`, `useState`.

---

## 2. Code và hình ảnh giao diện các Component & Màn hình

### 2.1. `HomeScreen` & Component `ServiceCard`
- **Mô tả:** Trang chủ hiển thị banner ưu đãi và danh sách dịch vụ bằng `ServiceCard` (tên, hình ảnh, thời lượng, giá). Nhấn vào một dịch vụ để mở `ServiceDetailScreen`.
- **Code chính:**

```javascript
<Pressable
  onPress={onPress}
  style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
>
  <Image source={{ uri: service.image }} style={styles.image} />
  <View style={styles.body}>
    <View style={styles.topRow}>
      <View style={styles.categoryBadge}>
        <Text style={styles.categoryText}>{service.category}</Text>
      </View>
      <Text style={styles.duration}>⏱ {service.duration}</Text>
    </View>
    <Text style={styles.name}>{service.name}</Text>
    <View style={styles.bottomRow}>
      <Text style={styles.price}>{service.priceText}</Text>
      <Text style={styles.detailBtnText}>Xem chi tiết →</Text>
    </View>
  </View>
</Pressable>
```

- **Hình ảnh giao diện:**

![Trang chủ và danh sách dịch vụ](./ảnh/anh1.png)

---

### 2.2. `ServiceDetailScreen`
- **Mô tả:** Nhận tham số `service` từ `route.params`, hiển thị chi tiết dịch vụ và nút `Đặt lịch ngay` để chuyển sang `BookingScreen`.
- **Code chính:**

```javascript
const { service } = route.params;

<Pressable
  onPress={() => navigation.navigate('BookingScreen', { service })}
  style={styles.bookBtn}
>
  <Text style={styles.bookBtnText}>Đặt lịch ngay</Text>
</Pressable>
```

- **Hình ảnh giao diện:**

![Màn hình chi tiết dịch vụ](./ảnh/anh2.png)

---

### 2.3. `BookingScreen` & Component `DateSelector`, `TimeSlot`
- **Mô tả:** Cho phép người dùng chọn ngày (`DateSelector`), chọn khung giờ (`TimeSlot`), nhập tên khách hàng (`TextInput`). Khi chọn ngày/giờ khác nhau, nút được chọn đổi sang màu tím (`#4F46E5`), chữ trắng.
- **Code chính:**

```javascript
const [selectedDate, setSelectedDate] = useState(AVAILABLE_DATES[0]);
const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[0]);
const [customerName, setCustomerName] = useState('');

<DateSelector
  dates={AVAILABLE_DATES}
  selectedDate={selectedDate}
  onSelectDate={setSelectedDate}
/>
<TimeSlot
  slots={TIME_SLOTS}
  selectedTime={selectedTime}
  onSelectTime={setSelectedTime}
/>
<TextInput
  value={customerName}
  onChangeText={setCustomerName}
  placeholder="Nhập họ và tên của bạn..."
  style={styles.input}
/>
```

- **Hình ảnh giao diện:**

![Màn hình chọn ngày, giờ và nhập tên khách hàng](./ảnh/anh3.png)

---

### 2.4. `ConfirmationScreen` & Component `BookingSummary`
- **Mô tả:** Hiển thị thông tin đặt lịch qua `BookingSummary`. Hỗ trợ nút **Thay đổi lịch hẹn** (`navigation.goBack()`) để quay lại chỉnh sửa trước khi bấm **Hoàn tất đặt lịch**.
- **Code chính:**

```javascript
<BookingSummary
  service={service}
  selectedDate={selectedDate}
  selectedTime={selectedTime}
  customerName={customerName}
  isConfirmed={isConfirmed}
/>

<Pressable onPress={() => navigation.goBack()} style={styles.editBtn}>
  <Text style={styles.editBtnText}>Thay đổi lịch hẹn</Text>
</Pressable>
<Pressable onPress={() => setIsConfirmed(true)} style={styles.doneBtn}>
  <Text style={styles.doneBtnText}>Hoàn tất đặt lịch</Text>
</Pressable>
```

- **Hình ảnh giao diện:**

![Màn hình xác nhận đặt lịch](./ảnh/anh4.png)
