# BÀI 04 - BT01: ỨNG DỤNG CÀI ĐẶT CÁ NHÂN (MY SETTINGS)

## 1. Thông tin bài tập
- **Môn học:** React Native
- **Bài thực hành:** Bài 04 - BT01 (Xây dựng ứng dụng cài đặt cá nhân với AsyncStorage)
- **Tên ứng dụng:** SettingsApp
- **Công nghệ:** React Native, Expo
- **Ngôn ngữ:** JavaScript

## 2. Liên kết ứng dụng Expo
**Link ứng dụng Expo (SettingsApp):** https://snack.expo.dev/@longnguyenthanh/settingsapp

## 3. Mô tả chức năng
Ứng dụng **SettingsApp** hỗ trợ thiết lập và lưu trữ toàn bộ cấu hình cá nhân trên thiết bị di động:

- **Cài đặt thông tin cá nhân:** Cho phép nhập **Họ và tên**, **Email** (có kiểm tra định dạng hợp lệ), chọn **Ngôn ngữ hiển thị** (`Tiếng Việt` / `English`) và **Cỡ chữ** (`Nhỏ` / `Vừa` / `Lớn`).
- **Chuyển đổi giao diện Sáng / Tối (`Switch`):** Bật/tắt chế độ tối (`Dark Mode`), lập tức thay đổi màu nền, thẻ giao diện, màu chữ, khung nhập liệu và thanh trạng thái (`StatusBar`).
- **Bật / tắt tùy chọn thông báo (`Switch`):** Sử dụng `Switch` để bật hoặc tắt nhận thông báo ứng dụng và phản ánh ngay trên khung xem trước.
- **Lưu toàn bộ cấu hình bằng `AsyncStorage`:** Mọi thay đổi đều được lưu bền vững vào `AsyncStorage` với khóa `@my_settings_config_v1` (kèm nút **Lưu cài đặt** thủ công).
- **Tự động khôi phục cấu hình khi mở lại ứng dụng:** Khi đóng ứng dụng và mở lại, toàn bộ thông tin cá nhân, ngôn ngữ, cỡ chữ, giao diện sáng/tối và trạng thái thông báo vẫn được giữ nguyên.
- **Khôi phục cài đặt mặc định có hộp thoại xác nhận (`Alert`):** Khi nhấn **Khôi phục mặc định**, hiển thị hộp thoại xác nhận `Alert.alert()` trên thiết bị di động (kèm `window.confirm` dự phòng trên Web) trước khi đặt lại cấu hình.

## 4. Cách sử dụng API & Component

| API / Thành phần | Vai trò |
| :--- | :--- |
| `AsyncStorage` (`@react-native-async-storage/async-storage`) | Lưu trữ (`setItem`) và khôi phục (`getItem`) toàn bộ đối tượng cấu hình `@my_settings_config_v1` trên thiết bị |
| `Switch` | Bật/tắt chế độ giao diện Sáng/Tối và bật/tắt tùy chọn nhận thông báo |
| `TextInput` | Nhập họ và tên, email cá nhân với màu chữ và khung viền tự động thích ứng Sáng/Tối |
| `Alert` (+ `window.confirm` trên Web) | Thông báo lỗi định dạng email, thông báo lưu thành công và hộp thoại xác nhận trước khi khôi phục cài đặt mặc định |
| `ProfileSettingsCard` | Component chứa các thành phần nhập Họ tên, Email, chọn Ngôn ngữ và chọn Cỡ chữ |
| `AppearanceSettingsCard` | Component chứa `Switch` Sáng/Tối, `Switch` Thông báo và khung **Xem trước cấu hình** trực tiếp |

## 5. Các dòng code thực hiện thay đổi thành phần giao diện

### 5.1. Tự động khôi phục và lưu cấu hình bằng `AsyncStorage` trong `App.js`
```javascript
// Tự động khôi phục cấu hình khi mở lại ứng dụng
useEffect(() => {
  const loadSettings = async () => {
    try {
      const savedJson = await AsyncStorage.getItem(SETTINGS_STORAGE_KEY);
      if (savedJson) {
        const parsed = { ...DEFAULT_SETTINGS, ...JSON.parse(savedJson) };
        setSettings(parsed);
        const restoredLang = TRANSLATIONS[parsed.language] || TRANSLATIONS.vi;
        setStatusMessage(restoredLang.statusLoaded);
      } else {
        setStatusMessage(TRANSLATIONS.vi.statusInit);
      }
    } finally {
      hasHydratedRef.current = true;
    }
  };
  loadSettings();
}, []);
```

```javascript
// Tự động lưu toàn bộ cấu hình vào AsyncStorage khi có thay đổi
const handleUpdateSetting = useCallback(
  (key, value) => {
    setSettings((prev) => {
      const next = { ...prev, [key]: value };
      const nextTranslations = TRANSLATIONS[next.language] || TRANSLATIONS.vi;
      if (hasHydratedRef.current) {
        persistSettings(next, nextTranslations.statusAutoSaved);
      }
      return next;
    });
  },
  [persistSettings]
);
```

### 5.2. Thay đổi ngôn ngữ, cỡ chữ và thông tin cá nhân trong `ProfileSettingsCard`
```javascript
// Trong components/ProfileSettingsCard.js: đổi màu nút đang chọn & áp dụng cỡ chữ động
<TextInput
  style={[
    styles.input,
    {
      backgroundColor: theme.surface,
      color: theme.text,
      borderColor: theme.border,
      fontSize,
    },
  ]}
  value={settings.fullName}
  onChangeText={(text) => onUpdateSetting('fullName', text)}
  placeholder={t.fullNamePlaceholder}
  placeholderTextColor={theme.subText}
/>

<View style={styles.optionRow}>
  {fontOptions.map((item) => {
    const active = settings.fontSizeKey === item.key;
    return (
      <TouchableOpacity
        key={item.key}
        style={[
          styles.optionBtn,
          {
            backgroundColor: active ? theme.primary : theme.surface,
            borderColor: active ? theme.primary : theme.border,
          },
        ]}
        onPress={() => onUpdateSetting('fontSizeKey', item.key)}
      >
        <Text style={{ color: active ? '#FFFFFF' : theme.text, fontSize: fontSize - 1 }}>
          {item.label}
        </Text>
      </TouchableOpacity>
    );
  })}
</View>
```

### 5.3. Chuyển đổi giao diện Sáng / Tối & bật/tắt thông báo bằng `Switch` trong `AppearanceSettingsCard`
```javascript
// Trong components/AppearanceSettingsCard.js
<Switch
  value={settings.isDarkMode}
  onValueChange={(val) => onUpdateSetting('isDarkMode', val)}
  trackColor={{ false: '#CBD5E1', true: '#60A5FA' }}
  thumbColor={settings.isDarkMode ? '#2563EB' : '#F8FAFC'}
/>

<Switch
  value={settings.notificationsEnabled}
  onValueChange={(val) => onUpdateSetting('notificationsEnabled', val)}
  trackColor={{ false: '#CBD5E1', true: '#4ADE80' }}
  thumbColor={settings.notificationsEnabled ? '#16A34A' : '#F8FAFC'}
/>
```

### 5.4. Hộp thoại xác nhận trước khi khôi phục cài đặt mặc định (`Alert`)
```javascript
const handleResetDefaults = () => {
  if (Platform.OS === 'web') {
    if (window.confirm(`${t.confirmResetTitle}\n\n${t.confirmResetMsg}`)) {
      performResetDefaults();
    }
    return;
  }

  Alert.alert(t.confirmResetTitle, t.confirmResetMsg, [
    { text: t.cancel, style: 'cancel' },
    {
      text: t.confirmReset,
      style: 'destructive',
      onPress: performResetDefaults,
    },
  ]);
};
```


### 6.1. Giao diện chính mặc định (Chế độ sáng, Tiếng Việt, cỡ chữ Vừa)
![Giao diện mặc định](ảnh/anh1.png)

### 6.2. Nhập thông tin cá nhân & thay đổi cỡ chữ Lớn (`ProfileSettingsCard`)
![Thay đổi thông tin và cỡ chữ](ảnh/anh2.png)

### 6.3. Chuyển đổi ngôn ngữ sang English
![Chuyển đổi ngôn ngữ English](ảnh/anh3.png)

### 6.4. Chuyển đổi giao diện Sáng / Tối & bật/tắt thông báo (`AppearanceSettingsCard`)
![Giao diện chế độ tối](ảnh/anh4.png)

### 6.5. Đóng và mở lại ứng dụng — tự động khôi phục toàn bộ cấu hình (`AsyncStorage`)
![Khôi phục cấu hình sau khi mở lại](ảnh/anh5.png)

### 6.6. Hộp thoại xác nhận trước khi khôi phục cài đặt mặc định (`Alert`)
![Hộp thoại xác nhận đặt lại](ảnh/anh6.png)

## 7. Kết luận
Đã hoàn thành ứng dụng **SettingsApp** cho Bài 04 - BT01:

- Thiết kế đầy đủ giao diện cài đặt cá nhân (Họ tên, Email, Ngôn ngữ, Cỡ chữ), chuyển đổi giao diện Sáng/Tối và bật/tắt thông báo bằng `Switch`.
- Lưu trữ toàn bộ cấu hình bằng `@react-native-async-storage/async-storage` và tự động khôi phục chính xác khi đóng và mở lại ứng dụng.
- Hỗ trợ chức năng khôi phục cài đặt mặc định kèm hộp thoại xác nhận `Alert` trước khi đặt lại.