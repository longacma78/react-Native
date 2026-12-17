# BÀI 03 - BT07: ỨNG DỤNG THEO DÕI HÀNH TRÌNH GPS

## 1. Thông tin bài tập
- **Môn học:** React Native
- **Bài thực hành:** Bài 03 - BT07 (Xây dựng ứng dụng theo dõi vị trí & hành trình GPS)
- **Tên ứng dụng:** GPSApp
- **Công nghệ:** React Native, Expo
- **Ngôn ngữ:** JavaScript

## 2. Liên kết ứng dụng Expo
**Link ứng dụng Expo (GPSApp):https://snack.expo.dev/@longnguyenthanh/gpsapp?platform=web

## 3. Mô tả chức năng
Ứng dụng **GPSApp** hỗ trợ theo dõi tọa độ, tính quãng đường di chuyển và lưu lịch sử hành trình trên thiết bị bằng cách kết hợp 5 API của React Native & Expo:

- **Yêu cầu quyền truy cập & xử lý khi từ chối quyền vị trí (`expo-location` + `Alert`):** Tự động xin quyền vị trí khi mở ứng dụng; nếu người dùng từ chối cấp quyền, giao diện chuyển sang khung cảnh báo kèm nút **Cấp quyền vị trí** và **Mở cài đặt** (`Linking.openSettings()`). Trên trình duyệt Web (khi iframe chặn GPS), hỗ trợ thêm nút **Dùng GPS mô phỏng (Demo Web)** để kiểm thử.
- **Hiển thị tọa độ hiện tại, độ chính xác và thời gian ghi nhận:** Hiển thị trực tiếp Vĩ độ (`Latitude`), Kinh độ (`Longitude`), độ chính xác (`accuracy` tính theo mét) và thời gian ghi nhận gần nhất.
- **Bắt đầu, Tạm dừng, Tiếp tục và Kết thúc hành trình:** Chuyển đổi linh hoạt các trạng thái **Chờ bắt đầu → Đang ghi hành trình → Đang tạm dừng → Kết thúc**, tự động dừng/đếm lại thời gian và ghi tọa độ tương ứng.
- **Theo dõi sự thay đổi vị trí khi ứng dụng đang hoạt động (`watchPositionAsync` + `AppState`):** Liên tục theo dõi tọa độ khi ứng dụng ở trạng thái `active`; khi ứng dụng xuống nền (`background`/`inactive`), tự động tạm dừng theo dõi GPS và lưu hành trình đang chạy vào `AsyncStorage`, sau đó tiếp tục theo dõi khi quay lại `active`.
- **Tính tổng quãng đường di chuyển (Haversine):** Cộng dồn khoảng cách giữa các điểm tọa độ liên tiếp theo công thức Haversine (lọc nhiễu GPS nhỏ hơn 1m).
- **Lưu lịch sử hành trình trên thiết bị (`AsyncStorage`):** Lưu trữ danh sách lịch sử hành trình (`@gps_app_trip_history_v1`) và hành trình đang chạy (`@gps_app_active_trip_v1`).
- **Sao chép thông tin hành trình để chia sẻ (`Clipboard`):** Sao chép đầy đủ thông tin hành trình (tên, thời gian bắt đầu/kết thúc, tổng quãng đường, thời lượng, số điểm, tọa độ đầu/cuối) vào Clipboard.
- **Thông báo & hộp thoại xác nhận (`Alert`):** Sử dụng `Alert.alert()` trên thiết bị di động (kèm `window.alert`/`window.confirm` dự phòng trên Web) khi từ chối quyền, hoàn thành hành trình, sao chép và xác nhận trước khi xóa lịch sử.

## 4. Cách sử dụng API & Component

| API / Thành phần | Vai trò |
| :--- | :--- |
| `Geolocation` (`expo-location`) | Xin quyền (`requestForegroundPermissionsAsync`), lấy vị trí hiện tại (`getCurrentPositionAsync`) và theo dõi vị trí liên tục (`watchPositionAsync`) |
| `AsyncStorage` | Lưu trữ bền vững danh sách lịch sử hành trình (`@gps_app_trip_history_v1`) và trạng thái hành trình đang chạy/tạm dừng (`@gps_app_active_trip_v1`) |
| `AppState` | Lắng nghe trạng thái `background` / `inactive` / `active` để chỉ theo dõi GPS khi ứng dụng đang hoạt động |
| `Clipboard` (`expo-clipboard`) | Gọi `setStringAsync()` sao chép thông tin hành trình để chia sẻ |
| `Alert` (+ `window.confirm` trên Web) | Cảnh báo từ chối quyền vị trí, thông báo hoàn thành/sao chép và xác nhận xóa hành trình |
| `LiveLocationCard` | Component hiển thị giao diện xin quyền, tọa độ hiện tại, độ chính xác, thời gian, thống kê trực tiếp và các nút **Bắt đầu / Tạm dừng / Tiếp tục / Kết thúc** |
| `TripHistoryCard` | Component hiển thị từng thẻ lịch sử hành trình đã lưu kèm nút **Sao chép chia sẻ** và **Xóa** |

## 5. Các dòng code thực hiện thay đổi thành phần giao diện

### 5.1. Yêu cầu quyền vị trí, xử lý từ chối quyền & chuyển đổi giao diện trong `LiveLocationCard`
```javascript
// Trong App.js: xin quyền và xử lý khi người dùng từ chối cấp quyền vị trí
const { status, canAskAgain } =
  await Location.requestForegroundPermissionsAsync();
setPermissionStatus(status);

if (status !== 'granted') {
  setStatusBanner('Người dùng đã từ chối cấp quyền vị trí.');
  Alert.alert(
    'Quyền vị trí bị từ chối',
    canAskAgain
      ? 'Ứng dụng cần quyền truy cập vị trí để ghi nhận tọa độ và tính quãng đường.'
      : 'Bạn đã từ chối quyền vị trí vĩnh viễn. Vui lòng mở Cài đặt để cấp quyền.',
    [
      { text: 'Đóng', style: 'cancel' },
      { text: 'Mở cài đặt', onPress: () => Linking.openSettings() },
    ]
  );
  return false;
}
```

```javascript
// Trong components/LiveLocationCard.js: đổi giao diện theo trạng thái quyền, đang ghi & tạm dừng
{!isGranted ? (
  <View style={styles.permissionBox}>
    <Text style={styles.permissionTitle}>Quyền truy cập vị trí chưa được cấp</Text>
    <View style={styles.rowButtons}>
      <TouchableOpacity style={[styles.btn, styles.btnPrimary]} onPress={onRequestPermission}>
        <Text style={styles.btnText}>Cấp quyền vị trí</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.btn, styles.btnSecondary]} onPress={onOpenSettings}>
        <Text style={styles.btnSecondaryText}>Mở cài đặt</Text>
      </TouchableOpacity>
    </View>
  </View>
) : (
  <>
    <View style={[styles.tripLiveBox, isPaused && styles.tripPausedBox]}>
      <Text style={styles.tripStatValue}>{formatDistance(activeTrip.totalDistanceKm)}</Text>
      <Text style={styles.tripStatValue}>{formatDuration(elapsedSeconds)}</Text>
      <Text style={styles.tripStatValue}>{activeTrip.pointsCount}</Text>
    </View>
    <View style={styles.rowButtons}>
      {!isPaused ? (
        <TouchableOpacity style={[styles.btn, styles.btnWarning]} onPress={onPauseTrip}>
          <Text style={styles.btnText}>⏸ Tạm dừng</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={[styles.btn, styles.btnSuccess]} onPress={onResumeTrip}>
          <Text style={styles.btnText}>▶ Tiếp tục</Text>
        </TouchableOpacity>
      )}
      <TouchableOpacity style={[styles.btn, styles.btnDanger]} onPress={onStopTrip}>
        <Text style={styles.btnText}>■ Kết thúc</Text>
      </TouchableOpacity>
    </View>
  </>
)}
```

### 5.2. Theo dõi sự thay đổi vị trí & cộng dồn tổng quãng đường (`watchPositionAsync`)
```javascript
const processNewLocationPoint = useCallback(async (point) => {
  setCurrentLocation(point);

  if (isTrackingRef.current && !isPausedRef.current && activeTripRef.current) {
    const prevTrip = activeTripRef.current;
    const lastPt = prevTrip.lastPoint;
    const segmentKm = calculateDistanceKm(
      lastPt.latitude,
      lastPt.longitude,
      point.latitude,
      point.longitude
    );

    const validDelta = segmentKm >= 0.001 ? segmentKm : 0;
    const updatedTrip = {
      ...prevTrip,
      totalDistanceKm: prevTrip.totalDistanceKm + validDelta,
      pointsCount: prevTrip.pointsCount + 1,
      lastPoint: validDelta > 0 ? point : lastPt,
      endCoords: point,
    };

    activeTripRef.current = updatedTrip;
    setActiveTrip(updatedTrip);
    await AsyncStorage.setItem(ACTIVE_TRIP_STORAGE_KEY, JSON.stringify(updatedTrip));
  }
}, []);
```

### 5.3. Tạm dừng, tiếp tục hành trình & xử lý trạng thái ứng dụng (`AppState` + `AsyncStorage`)
```javascript
// Tạm dừng & tiếp tục thủ công
const handlePauseTrip = async () => {
  stopLocationWatcher();
  const now = Date.now();
  const addedMs = activeTripRef.current.lastResumedAt
    ? now - activeTripRef.current.lastResumedAt
    : 0;
  const updatedTrip = {
    ...activeTripRef.current,
    accumulatedMs: (activeTripRef.current.accumulatedMs || 0) + addedMs,
    lastResumedAt: null,
    isPaused: true,
  };
  setActiveTrip(updatedTrip);
  setIsPaused(true);
  await AsyncStorage.setItem(ACTIVE_TRIP_STORAGE_KEY, JSON.stringify(updatedTrip));
  setStatusBanner(`Đã tạm dừng hành trình lúc ${formatTimeOnly(now)}.`);
};
```

```javascript
// Lắng nghe AppState tự động tạm dừng khi xuống nền & tiếp tục khi active trở lại
useEffect(() => {
  const subscription = AppState.addEventListener('change', async (nextAppState) => {
    if (nextAppState === 'background' || nextAppState === 'inactive') {
      if (isTrackingRef.current && !isPausedRef.current && activeTripRef.current) {
        stopLocationWatcher();
        pausedByBackgroundRef.current = true;
        await AsyncStorage.setItem(
          ACTIVE_TRIP_STORAGE_KEY,
          JSON.stringify(activeTripRef.current)
        );
      }
    } else if (
      (appStateRef.current === 'background' || appStateRef.current === 'inactive') &&
      nextAppState === 'active'
    ) {
      if (isTrackingRef.current && !isPausedRef.current && pausedByBackgroundRef.current) {
        pausedByBackgroundRef.current = false;
        await startLocationWatcher();
        setStatusBanner(
          `Ứng dụng hoạt động trở lại — tiếp tục theo dõi GPS lúc ${formatTimeOnly(Date.now())}.`
        );
      }
    }
    appStateRef.current = nextAppState;
  });
  return () => subscription.remove();
}, [startLocationWatcher, stopLocationWatcher]);
```

### 5.4. Sao chép thông tin hành trình, xác nhận xóa & hiển thị trong `TripHistoryCard` (`Clipboard`, `Alert`)
```javascript
// Trong App.js: sao chép thông tin hành trình vào Clipboard
const handleCopyTrip = async (trip) => {
  const shareText = [
    `📍 ${trip.name} (GPSApp)`,
    `🕒 Bắt đầu: ${formatDateTime(trip.startTime)}`,
    `🏁 Kết thúc: ${formatDateTime(trip.endTime)}`,
    `📏 Tổng quãng đường: ${formatDistance(trip.totalDistanceKm)}`,
    `⏱ Thời lượng: ${formatDuration(trip.durationSeconds)}`,
    `📌 Số tọa độ ghi nhận: ${trip.pointsCount}`,
  ].join('\n');

  await Clipboard.setStringAsync(shareText);
  setStatusBanner(`Đã sao chép thông tin "${trip.name}" để chia sẻ.`);
  Alert.alert('Đã sao chép', 'Thông tin hành trình đã được lưu vào Clipboard để chia sẻ.');
};
```

```javascript
// Trong components/TripHistoryCard.js: hiển thị thẻ lịch sử & nút Sao chép / Xóa
<View style={styles.card}>
  <View style={styles.header}>
    <Text style={styles.title}>{trip.name}</Text>
    <Text style={styles.distanceBadge}>{formatDistance(trip.totalDistanceKm)}</Text>
  </View>
  <Text style={styles.meta}>🕒 Bắt đầu: {formatDateTime(trip.startTime)}</Text>
  <Text style={styles.meta}>🏁 Kết thúc: {formatDateTime(trip.endTime)}</Text>
  <View style={styles.actions}>
    <TouchableOpacity style={[styles.btn, styles.copyBtn]} onPress={() => onCopy(trip)}>
      <Text style={styles.copyText}>📋 Sao chép chia sẻ</Text>
    </TouchableOpacity>
    <TouchableOpacity style={[styles.btn, styles.deleteBtn]} onPress={() => onDelete(trip)}>
      <Text style={styles.deleteText}>🗑 Xóa</Text>
    </TouchableOpacity>
  </View>
</View>
```

## 6. Hình ảnh kết quả thay đổi giao diện
*(Chụp 6 ảnh màn hình minh họa lưu vào thư mục `ảnh` có tên `anh1.png` – `anh6.png`)*

### 6.1. Giao diện yêu cầu quyền vị trí & xử lý khi từ chối cấp quyền
![Xử lý từ chối quyền vị trí](ảnh/anh1.png)

### 6.2. Giao diện chính hiển thị tọa độ hiện tại, độ chính xác và thời gian ghi nhận (`LiveLocationCard`)
![Giao diện tọa độ hiện tại](ảnh/anh2.png)

### 6.3. Bắt đầu hành trình, theo dõi thay đổi vị trí & cộng dồn tổng quãng đường trực tiếp
![Đang theo dõi hành trình](ảnh/anh3.png)

### 6.4. Tạm dừng / Tiếp tục hành trình & xử lý trạng thái hoạt động (`AppState`)
![Tạm dừng và tiếp tục hành trình](ảnh/anh4.png)

### 6.5. Kết thúc hành trình, thông báo (`Alert`) & lưu lịch sử vào `AsyncStorage` (`TripHistoryCard`)
![Kết thúc và lưu lịch sử hành trình](ảnh/anh5.png)

### 6.6. Sao chép thông tin hành trình (`Clipboard`) & hộp thoại xác nhận trước khi xóa (`Alert`)
![Sao chép và xóa hành trình](ảnh/anh6.png)

## 7. Kết luận
Đã hoàn thành ứng dụng **GPSApp** cho Bài 03 - BT07:

- Đáp ứng đầy đủ chức năng yêu cầu quyền truy cập vị trí, xử lý trường hợp người dùng từ chối cấp quyền, hiển thị tọa độ hiện tại, độ chính xác và thời gian ghi nhận.
- Hỗ trợ bắt đầu, tạm dừng, tiếp tục và kết thúc hành trình; theo dõi thay đổi vị trí khi ứng dụng đang hoạt động (`expo-location` + `AppState`) và tính tổng quãng đường theo công thức Haversine.
- Lưu trữ lịch sử hành trình bền vững trên thiết bị bằng `AsyncStorage`, sao chép thông tin hành trình qua `Clipboard` và hiển thị thông báo/xác nhận bằng `Alert`.