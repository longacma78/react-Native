# Bài 2: Xây dựng giao diện ứng dụng với React Native - ScheduleApp

- **Tên bài nộp:** ScheduleApp
- **Link ứng dụng từ Expo:https://snack.expo.dev/@longnguyenthanh/scheduleapp
- **Sinh viên thực hiện:nguyễn thành long - CD-CNTT18B17

---

## 1. Mục tiêu & Chức năng đã thực hiện
- Thiết kế giao diện lịch học đẹp, hiện đại, dễ đọc và hiển thị thông tin theo từng ngày trong tuần.
- Header hiển thị tên ứng dụng (`ScheduleApp`) và thông tin sinh viên.
- Thanh chọn 7 ngày trong tuần (`T2` đến `CN`) hiển thị theo hàng ngang.
- Hiển thị ít nhất 5 lịch học (ngày Thứ Hai có 5 môn) gồm: mã môn, tên môn, phòng học, giờ học và giảng viên.
- Sử dụng màu sắc riêng biệt (thanh màu và badge nền) để phân biệt từng môn học.
- Khi nhấn chọn ngày khác nhau, danh sách lịch học thay đổi tương ứng.
- Hiển thị thông báo khi ngày được chọn không có lịch học (Thứ Bảy, Chủ Nhật).

---

## 2. Cấu trúc thư mục dự án

```text
ScheduleApp/
├── App.js
├── ảnh/
│   ├── anh1.png
│   ├── anh2.png
│   ├── anh3.png
│   └── anh4.png
└── src/
    ├── data/
    │   └── scheduleData.js
    └── components/
        ├── Header.js
        ├── DaySelector.js
        ├── ScheduleCard.js
        └── EmptySchedule.js
```

---

## 3. Code và hình ảnh sự thay đổi giao diện của các Component

### 3.1. Component `Header` (`src/components/Header.js`)
- **Mô tả:** Hiển thị tên ứng dụng `ScheduleApp`, tiêu đề phụ và khung thông tin sinh viên.
- **Code chính:**

```javascript
export default function Header({ appName, studentName, studentId }) {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View style={styles.iconBox}>
          <Text style={styles.iconText}>📅</Text>
        </View>
        <View>
          <Text style={styles.appName}>{appName}</Text>
          <Text style={styles.subtitle}>Thời khóa biểu học kỳ</Text>
        </View>
      </View>

      <View style={styles.studentBadge}>
        <Text style={styles.studentText}>
          🎓 Sinh viên:{' '}
          <Text style={styles.studentHighlight}>{studentName}</Text>
          {studentId ? `  •  MSSV: ${studentId}` : ''}
        </Text>
      </View>
    </View>
  );
}
```

- **Hình ảnh giao diện:**

![Giao diện Header và màn hình chính](./ảnh/anh1.png)

---

### 3.2. Component `DaySelector` (`src/components/DaySelector.js`)
- **Mô tả:** Hiển thị 7 ngày trong tuần (`T2` đến `CN`) theo hàng ngang. Khi người dùng nhấn chọn ngày, hàm `onSelectDay(day.key)` cập nhật state `selectedDay` ở `App.js`:
  - Nút ngày đang chọn đổi sang nền xanh (`#2563EB`), chữ trắng (`#FFFFFF`).
  - Các ngày không chọn giữ nền trắng, chữ xám (`#475569`).
  - Dấu chấm tròn nhỏ bên dưới cho biết ngày nào có lịch học.
- **Code chính:**

```javascript
export default function DaySelector({ days, selectedDay, onSelectDay, scheduleData }) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.row}>
        {days.map((day) => {
          const isSelected = day.key === selectedDay;
          const hasClass = (scheduleData[day.key] || []).length > 0;

          return (
            <TouchableOpacity
              key={day.key}
              activeOpacity={0.75}
              onPress={() => onSelectDay(day.key)}
              style={[styles.dayButton, isSelected && styles.dayButtonActive]}
            >
              <Text style={[styles.dayLabel, isSelected && styles.dayLabelActive]}>
                {day.shortLabel}
              </Text>
              <Text style={[styles.dateText, isSelected && styles.dateTextActive]}>
                {day.date.slice(0, 2)}
              </Text>
              <View
                style={[
                  styles.dot,
                  hasClass
                    ? isSelected
                      ? styles.dotActive
                      : styles.dotHasClass
                    : styles.dotEmpty,
                ]}
              />
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}
```

- **Hình ảnh sự thay đổi giao diện khi chọn ngày:**

![Sự thay đổi giao diện khi chọn ngày trên DaySelector](./ảnh/anh2.png)

---

### 3.3. Component `ScheduleCard` (`src/components/ScheduleCard.js`)
- **Mô tả:** Hiển thị thông tin chi tiết từng môn học gồm: mã môn, giờ học, tên môn, phòng học và giảng viên. Sử dụng thanh màu dọc bên trái (`item.color`) và màu nền badge (`item.bgColor`) để phân biệt các môn học.
- **Code chính:**

```javascript
export default function ScheduleCard({ item }) {
  return (
    <View style={styles.card}>
      <View style={[styles.colorBar, { backgroundColor: item.color }]} />

      <View style={styles.content}>
        <View style={styles.topRow}>
          <View style={[styles.codeBadge, { backgroundColor: item.bgColor }]}>
            <Text style={[styles.codeText, { color: item.color }]}>{item.code}</Text>
          </View>

          <View style={[styles.timePill, { backgroundColor: item.bgColor }]}>
            <Text style={[styles.timeText, { color: item.color }]}>
              🕒 {item.time}
            </Text>
          </View>
        </View>

        <Text style={styles.subject}>{item.subject}</Text>

        <View style={styles.divider} />

        <View style={styles.metaRow}>
          <Text style={styles.metaText}>📍 {item.room}</Text>
          <Text style={styles.metaText}>👤 {item.lecturer}</Text>
        </View>
      </View>
    </View>
  );
}
```

- **Hình ảnh giao diện danh sách môn học:**

![Giao diện danh sách các môn học ScheduleCard](./ảnh/anh3.png)

---

### 3.4. Component `EmptySchedule` (`src/components/EmptySchedule.js`)
- **Mô tả:** Khi người dùng chọn ngày không có lịch học (Thứ Bảy `T7` hoặc Chủ Nhật `CN`), mảng `schedules` rỗng nên `FlatList` tự động hiển thị `ListEmptyComponent` thông báo ngày đó không có lịch học.
- **Code chính:**

```javascript
export default function EmptySchedule({ dayLabel }) {
  return (
    <View style={styles.container}>
      <View style={styles.iconCircle}>
        <Text style={styles.iconText}>☕</Text>
      </View>
      <Text style={styles.title}>Không có lịch học</Text>
      <Text style={styles.description}>
        Ngày {dayLabel} bạn không có môn học nào. Hãy dành thời gian nghỉ ngơi hoặc tự ôn tập nhé!
      </Text>
    </View>
  );
}
```

- **Hình ảnh giao diện khi ngày được chọn không có lịch học:**

![Giao diện thông báo ngày không có lịch học](./ảnh/anh4.png)

---

### 3.5. File gốc `App.js` và Dữ liệu `src/data/scheduleData.js`
- **Mô tả:** `App.js` quản lý state `selectedDay`, lấy danh sách môn học tương ứng trong `SCHEDULE_DATA[selectedDay]` và truyền xuống các component con để cập nhật giao diện theo thời gian thực.
- **Code chính trong `App.js`:**

```javascript
export default function App() {
  const [selectedDay, setSelectedDay] = useState('T2');

  const currentDayInfo = useMemo(
    () => DAYS_OF_WEEK.find((d) => d.key === selectedDay) || DAYS_OF_WEEK[0],
    [selectedDay]
  );

  const schedules = SCHEDULE_DATA[selectedDay] || [];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1E40AF" />

      <Header
        appName="ScheduleApp"
        studentName="Nguyễn Văn A"
        studentId="22110001"
      />

      <DaySelector
        days={DAYS_OF_WEEK}
        selectedDay={selectedDay}
        onSelectDay={setSelectedDay}
        scheduleData={SCHEDULE_DATA}
      />

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>
          Lịch học {currentDayInfo.fullLabel} ({currentDayInfo.date})
        </Text>
        <View style={styles.countBadge}>
          <Text style={styles.countText}>{schedules.length} môn</Text>
        </View>
      </View>

      <FlatList
        data={schedules}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ScheduleCard item={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptySchedule dayLabel={currentDayInfo.fullLabel} />
        }
      />
    </View>
  );
}
```