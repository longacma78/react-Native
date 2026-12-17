# BÀI 03 - BT05: DEVICE STATE APP

## 1. Thông tin bài tập

- **Môn học:** React Native
- **Bài thực hành:** Bài 03 - BT05 (Sử dụng các API)
- **Tên ứng dụng:** DeviceStateApp
- **Công nghệ:** React Native, Expo (`AppState`, `@react-native-community/netinfo`)
- **Ngôn ngữ:** JavaScript

## 2. Link ứng dụng Expo

- **Link ứng dụng Expo (DeviceStateApp):https://snack.expo.dev/@longnguyenthanh/devicestateapp

## 3. Mô tả chức năng

Ứng dụng **DeviceStateApp** theo dõi trạng thái thiết bị và ứng dụng theo thời gian thực:

1. **Hiển thị trạng thái hoạt động của ứng dụng (`AppState`):** Theo dõi `active`, `background`, `inactive` và cập nhật nhãn trạng thái tự động.
2. **Hiển thị trạng thái & loại kết nối mạng (`NetInfo`):** Hiển thị trạng thái Online/Offline và loại kết nối (`wifi`, `cellular`, `ethernet`, `none`, ...).
3. **Đổi màu trực quan theo kết nối mạng:**
   - **Màu xanh (`#16A34A` / `#F0FDF4`)** khi có kết nối mạng.
   - **Màu đỏ (`#DC2626` / `#FEF2F2`)** khi mất kết nối mạng.
4. **Ghi nhận thời điểm Background / Foreground:** Lưu lại mốc giờ khi ứng dụng chuyển sang `background` và khi quay lại `active` (foreground).
5. **Lịch sử 5 sự kiện gần nhất:** Lưu tối đa 5 sự kiện mới nhất theo thứ tự thời gian (`slice(0, 5)`).
6. **Hủy các listener khi Component unmount:** Dọn dẹp `appStateSubscription.remove()` và `unsubscribeNetInfo()` trong hàm cleanup của `useEffect`.

## 4. Các component & API sử dụng

| Thành phần | Vai trò |
|---|---|
| `AppState` (`react-native`) | Lắng nghe sự thay đổi trạng thái hoạt động của app (`active`, `background`) |
| `NetInfo` (`@react-native-community/netinfo`) | Theo dõi trạng thái kết nối mạng (`isConnected`) và loại kết nối (`type`) |
| `useEffect`, `useState`, `useRef`, `useCallback` | Đăng ký listener tự động, hủy listener khi unmount và lưu lịch sử 5 sự kiện |
| `DeviceMonitor` | Component theo dõi trạng thái thiết bị (cho phép bật/tắt để kiểm tra unmount) |
| `View`, `Text`, `TouchableOpacity`, `ScrollView` | Bố cục giao diện, thẻ trạng thái mạng xanh/đỏ và danh sách sự kiện |
| `Ionicons` | Hiển thị icon Wi-Fi, mất mạng, Background, Foreground và sự kiện |

## 5. Các dòng code làm thay đổi giao diện component

### 5.1. Đăng ký listener `AppState`, `NetInfo` và hủy khi unmount

```javascript
useEffect(() => {
  const appStateSubscription = AppState.addEventListener('change', (nextAppState) => {
    // Ghi nhận thời điểm vào background và quay lại foreground
    ...
  });

  const unsubscribeNetInfo = NetInfo.addEventListener((state) => {
    setIsConnected(Boolean(state.isConnected));
    setConnectionType(state.type || 'unknown');
    ...
  });

  // Hủy các listener khi Component bị unmount
  return () => {
    appStateSubscription.remove();
    unsubscribeNetInfo();
  };
}, [onAddEvent]);
```

### 5.2. Đổi màu giao diện xanh / đỏ theo trạng thái kết nối mạng

```javascript
const netTheme = isConnected
  ? { main: '#16A34A', bg: '#F0FDF4', badgeBg: '#DCFCE7', text: '#166534', label: 'ĐANG KẾT NỐI MẠNG' }
  : { main: '#DC2626', bg: '#FEF2F2', badgeBg: '#FEE2E2', text: '#991B1B', label: 'MẤT KẾT NỐI MẠNG' };
```

### 5.3. Giới hạn lịch sử 5 sự kiện gần nhất

```javascript
const handleAddEvent = React.useCallback((newEvent) => {
  setEvents((prev) => [newEvent, ...prev].slice(0, 5));
}, []);
```

## 6. Hình ảnh kết quả thay đổi giao diện

*(Chụp 5 ảnh màn hình tương ứng và lưu trong thư mục `ảnh` với tên `anh1.png` – `anh5.png`)*

### 6.1. Trạng thái có kết nối mạng (màu xanh) & App đang active

![Kết nối mạng màu xanh](ảnh/anh1.png)

### 6.2. Trạng thái mất kết nối mạng (màu đỏ)

![Mất kết nối mạng màu đỏ](ảnh/anh2.png)

### 6.3. Ghi nhận thời điểm chuyển Background và quay lại Foreground

![Background và Foreground](ảnh/anh3.png)

### 6.4. Lịch sử 5 sự kiện gần nhất được cập nhật tự động

![Lịch sử 5 sự kiện](ảnh/anh4.png)

### 6.5. Trạng thái Unmount và hủy các listener

![Unmount hủy listener](ảnh/anh5.png)

## 7. Kết luận

Đã hoàn thành ứng dụng **DeviceStateApp** cho Bài 03 - BT05:
- Hiển thị chính xác trạng thái hoạt động của ứng dụng và thông tin kết nối mạng theo thời gian thực.
- Giao diện tự động chuyển màu xanh (Online) / đỏ (Offline) rõ ràng.
- Ghi nhận đầy đủ thời gian chuyển `background` / `foreground`, hiển thị lịch sử 5 sự kiện gần nhất và hủy toàn bộ listener đúng chuẩn khi unmount.