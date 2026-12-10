# Bài 2: Xây dựng giao diện ứng dụng với React Native - FlashCardApp (Bt09)

## 1. Thông tin bài nộp Expo
- **Tên bài nộp:** `FlashCardApp`
- **Link ứng dụng từ Expo:https://snack.expo.dev/@longnguyenthanh/flashcardapp
---

## 2. Cấu trúc thư mục dự án
```text
Bt09/
├── App.js
├── README.md
├── ảnh/
│   ├── 1.png
│   ├── 2.png
│   ├── 3.png
│   ├── 4.png
│   └── 5.png
└── src/
    ├── components/
    │   ├── DeckCard.js
    │   ├── Flashcard.js
    │   ├── ProgressBar.js
    │   ├── StudyControls.js
    │   └── ResultSummary.js
    ├── data/
    │   └── flashcardData.js
    └── screens/
        ├── HomeScreen.js
        ├── StudyScreen.js
        └── ResultScreen.js
```

---

## 3. Giải thích các câu lệnh trong Component & hình ảnh thay đổi giao diện

### 3.1. Component `DeckCard` (`src/components/DeckCard.js`)
**Vai trò:** Hiển thị từng bộ từ vựng ở màn hình chọn chủ đề (`HomeScreen`) kèm hiệu ứng nhấn nhún bằng `Animated API`.

#### Các dòng code xử lý:
```javascript
const scaleAnim = useRef(new Animated.Value(1)).current;

const handlePressIn = () => {
  Animated.spring(scaleAnim, {
    toValue: 0.96,
    useNativeDriver: true,
  }).start();
};

const handlePressOut = () => {
  Animated.spring(scaleAnim, {
    toValue: 1,
    friction: 4,
    useNativeDriver: true,
  }).start();
};
```
```javascript
<TouchableWithoutFeedback
  onPressIn={handlePressIn}
  onPressOut={handlePressOut}
  onPress={() => onSelect(deck)}
>
  <Animated.View
    style={[
      styles.card,
      { borderLeftColor: deck.color, transform: [{ scale: scaleAnim }] },
    ]}
  >
    ...
  </Animated.View>
</TouchableWithoutFeedback>
```

#### Giải thích chức năng từng câu lệnh:
- `const scaleAnim = useRef(new Animated.Value(1)).current;`: Khởi tạo giá trị động ban đầu là `1` (tỷ lệ kích thước 100%), dùng `useRef` để giữ nguyên giá trị giữa các lần render lại.
- `Animated.spring(scaleAnim, { toValue: 0.96, useNativeDriver: true }).start();`: Khi người dùng bắt đầu chạm vào thẻ (`handlePressIn`), chạy hiệu ứng lò xo thu nhỏ thẻ xuống còn `96%`; `useNativeDriver: true` giúp hiệu ứng chạy mượt trên luồng native.
- `Animated.spring(scaleAnim, { toValue: 1, friction: 4, useNativeDriver: true }).start();`: Khi nhả tay (`handlePressOut`), đưa thẻ nảy trở lại kích thước ban đầu `1` với độ ma sát `friction: 4`.
- `TouchableWithoutFeedback`: Bắt các sự kiện chạm (`onPressIn`, `onPressOut`, `onPress`) và gọi `onSelect(deck)` để mở bộ từ vựng tương ứng.
- `transform: [{ scale: scaleAnim }]`: Gắn giá trị tỷ lệ co giãn động vào thẻ `Animated.View` để giao diện thay đổi theo thời gian thực.

#### Hình ảnh giao diện màn hình chọn bộ từ vựng (`DeckCard`):
![Màn hình chọn bộ từ vựng - DeckCard](./ảnh/anh1.png)

---

### 3.2. Component `Flashcard` (`src/components/Flashcard.js`)
**Vai trò:** Hiển thị thẻ học gồm mặt trước (từ tiếng Anh, phiên âm) và mặt sau (nghĩa tiếng Việt, câu ví dụ), nhấn vào thẻ để lật 3D bằng hiệu ứng động.

#### Các dòng code xử lý:
```javascript
const [isFlipped, setIsFlipped] = useState(false);
const flipAnim = useRef(new Animated.Value(0)).current;

useEffect(() => {
  setIsFlipped(false);
  flipAnim.setValue(0);
}, [card?.id]);

const handleFlip = () => {
  Animated.spring(flipAnim, {
    toValue: isFlipped ? 0 : 180,
    friction: 8,
    tension: 12,
    useNativeDriver: true,
  }).start();
  setIsFlipped(!isFlipped);
};

const frontRotateY = flipAnim.interpolate({
  inputRange: [0, 180],
  outputRange: ['0deg', '180deg'],
});

const backRotateY = flipAnim.interpolate({
  inputRange: [0, 180],
  outputRange: ['180deg', '360deg'],
});

const frontOpacity = flipAnim.interpolate({
  inputRange: [0, 89, 90, 180],
  outputRange: [1, 1, 0, 0],
  extrapolate: 'clamp',
});

const backOpacity = flipAnim.interpolate({
  inputRange: [0, 89, 90, 180],
  outputRange: [0, 0, 1, 1],
  extrapolate: 'clamp',
});
```

#### Giải thích chức năng từng câu lệnh:
- `const [isFlipped, setIsFlipped] = useState(false);`: Lưu trạng thái thẻ đang úp (`false` - mặt tiếng Anh) hay đang lật (`true` - mặt tiếng Việt).
- `const flipAnim = useRef(new Animated.Value(0)).current;`: Tạo biến động lưu góc xoay từ `0` đến `180`.
- `useEffect(() => { setIsFlipped(false); flipAnim.setValue(0); }, [card?.id]);`: Mỗi khi chuyển sang thẻ mới (`card.id` thay đổi), tự động đặt lại thẻ về mặt trước (`0` độ).
- `Animated.spring(flipAnim, { toValue: isFlipped ? 0 : 180, ... }).start();`: Khi nhấn thẻ (`handleFlip`), xoay mượt `flipAnim` từ `0` lên `180` (lật ra sau) hoặc từ `180` về `0` (lật lại mặt trước), sau đó đảo trạng thái `setIsFlipped(!isFlipped)`.
- `flipAnim.interpolate(...)` cho `frontRotateY` và `backRotateY`: Chuyển đổi giá trị số `0 -> 180` thành góc xoay CSS `'0deg' -> '180deg'` (mặt trước) và `'180deg' -> '360deg'` (mặt sau).
- `frontOpacity` và `backOpacity` kèm `extrapolate: 'clamp'`: Ẩn mặt trước (`opacity: 0`) và hiện mặt sau (`opacity: 1`) ngay tại điểm giữa `90` độ, giúp hai mặt không bị chồng chữ lên nhau trên Android/Web.
- `transform: [{ perspective: 1000 }, { rotateY: ... }]`: Tạo hiệu ứng chiều sâu 3D khi thẻ xoay quanh trục dọc `Y`.

#### Hình ảnh sự thay đổi giao diện khi lật thẻ (`Flashcard`):
- **Mặt trước thẻ (Hiển thị từ tiếng Anh và phiên âm):**

![Flashcard mặt trước - Tiếng Anh](./ảnh/anh2.png)

- **Mặt sau thẻ sau khi nhấn lật (Hiển thị nghĩa tiếng Việt và câu ví dụ):**

![Flashcard mặt sau - Nghĩa tiếng Việt](./ảnh/anh3.png)

---

### 3.3. Component `ProgressBar` (`src/components/ProgressBar.js`)
**Vai trò:** Hiển thị tiến độ học tập dạng số (ví dụ `3/10 thẻ`) và thanh tiến độ chạy mượt khi chuyển thẻ.

#### Các dòng code xử lý:
```javascript
const progressAnim = useRef(new Animated.Value(0)).current;

useEffect(() => {
  const ratio = total > 0 ? current / total : 0;
  Animated.timing(progressAnim, {
    toValue: ratio,
    duration: 350,
    useNativeDriver: false,
  }).start();
}, [current, total]);

const widthInterpolate = progressAnim.interpolate({
  inputRange: [0, 1],
  outputRange: ['0%', '100%'],
  extrapolate: 'clamp',
});
```
```javascript
<Text style={[styles.count, { color }]}>
  {current}/{total} thẻ
</Text>
<View style={styles.track}>
  <Animated.View style={[styles.fill, { width: widthInterpolate, backgroundColor: color }]} />
</View>
```

#### Giải thích chức năng từng câu lệnh:
- `const ratio = total > 0 ? current / total : 0;`: Tính tỷ lệ tiến độ hiện tại (ví dụ đang ở thẻ thứ 3 trên 10 thẻ thì `ratio = 0.3`).
- `Animated.timing(progressAnim, { toValue: ratio, duration: 350, useNativeDriver: false }).start();`: Thay đổi thanh tiến độ từ mức cũ sang mức mới trong `350ms` (dùng `useNativeDriver: false` vì thuộc tính `width` cần cập nhật theo layout).
- `progressAnim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'], extrapolate: 'clamp' })`: Quy đổi tỷ lệ `0 -> 1` thành chiều rộng phần trăm `'0%' -> '100%'` cho thanh `Animated.View`.
- `{current}/{total} thẻ`: Hiển thị văn bản tiến độ trực quan ngay phía trên thanh chạy.

---

### 3.4. Component `StudyControls` (`src/components/StudyControls.js`)
**Vai trò:** Cung cấp các nút điều khiển **"Cần ôn tập"**, **"Đã nhớ"**, **"Quay lại"** và **"Tiếp theo"**.

#### Các dòng code xử lý:
```javascript
<TouchableOpacity
  style={[
    styles.btn,
    styles.reviewBtn,
    currentStatus === 'review' && styles.reviewBtnActive,
  ]}
  onPress={onNeedReview}
>
  <Text style={styles.reviewText}>Cần ôn tập</Text>
</TouchableOpacity>

<TouchableOpacity
  style={[
    styles.btn,
    styles.rememberBtn,
    currentStatus === 'remembered' && styles.rememberBtnActive,
  ]}
  onPress={onRemembered}
>
  <Text style={styles.rememberText}>Đã nhớ</Text>
</TouchableOpacity>

<TouchableOpacity
  style={[styles.navBtn, !canPrev && styles.disabledBtn]}
  onPress={onPrev}
  disabled={!canPrev}
>
  <Text style={[styles.navText, !canPrev && styles.disabledText]}>
    Quay lại
  </Text>
</TouchableOpacity>

<TouchableOpacity style={[styles.navBtn, styles.nextBtn]} onPress={onNext}>
  <Text style={[styles.navText, styles.nextText]}>Tiếp theo</Text>
</TouchableOpacity>
```

#### Giải thích chức năng từng câu lệnh:
- `onPress={onNeedReview}` và `onPress={onRemembered}`: Gọi hàm lưu trạng thái của thẻ hiện tại (`'review'` hoặc `'remembered'`) vào `cardStatuses` rồi tự động chuyển sang thẻ tiếp theo.
- `currentStatus === 'review' && styles.reviewBtnActive` (và `rememberBtnActive`): Kiểm tra nếu thẻ đang xem đã được đánh dấu trước đó thì tô đậm viền và nền nút để người dùng nhận biết.
- `disabled={!canPrev}` và `!canPrev && styles.disabledBtn`: Khóa nút **"Quay lại"** và làm mờ giao diện nút khi đang đứng ở thẻ đầu tiên (`currentIndex === 0`).
- `onPress={onPrev}` và `onPress={onNext}`: Lùi lại thẻ trước (`currentIndex - 1`) hoặc chuyển tới thẻ kế tiếp (`currentIndex + 1`; nếu đang ở thẻ cuối sẽ chuyển sang màn hình kết quả).

#### Hình ảnh thay đổi giao diện tiến độ (`ProgressBar`), trạng thái thẻ và các nút (`StudyControls`):
![Thay đổi ProgressBar và trạng thái StudyControls](./ảnh/anh4.png)

---

### 3.5. Component `ResultSummary` (`src/components/ResultSummary.js`)
**Vai trò:** Hiển thị màn hình tổng kết khi học hết bộ từ kèm hiệu ứng động chúc mừng hoàn thành.

#### Các dòng code xử lý:
```javascript
const mainAnim = Animated.parallel([
  Animated.spring(scaleAnim, {
    toValue: 1,
    friction: 5,
    tension: 60,
    useNativeDriver: true,
  }),
  Animated.timing(fadeAnim, {
    toValue: 1,
    duration: 450,
    useNativeDriver: true,
  }),
]);

const bounceAnim = Animated.loop(
  Animated.sequence([
    Animated.timing(trophyBounce, { toValue: -10, duration: 550, useNativeDriver: true }),
    Animated.timing(trophyBounce, { toValue: 0, duration: 550, useNativeDriver: true }),
  ])
);

const confettiLoops = confettiAnims.map((anim, index) =>
  Animated.loop(
    Animated.sequence([
      Animated.delay(CONFETTI_ITEMS[index].delay),
      Animated.timing(anim, { toValue: 1, duration: 1800, useNativeDriver: true }),
    ])
  )
);

mainAnim.start();
bounceAnim.start();
confettiLoops.forEach((loop) => loop.start());

return () => {
  mainAnim.stop();
  bounceAnim.stop();
  confettiLoops.forEach((loop) => loop.stop());
};
```
```javascript
{reviewCount > 0 && (
  <TouchableOpacity style={styles.reviewBtn} onPress={onReviewOnly}>
    <Text style={styles.reviewBtnText}>
      Ôn lại {reviewCount} từ cần ôn tập
    </Text>
  </TouchableOpacity>
)}
```

#### Giải thích chức năng từng câu lệnh:
- `Animated.parallel([...])`: Chạy song song 2 hiệu ứng cùng lúc — phóng to khung tổng kết (`scaleAnim`: `0.4 -> 1`) và hiện rõ dần (`fadeAnim`: `0 -> 1`).
- `Animated.loop(Animated.sequence([...]))` cho `trophyBounce`: Thực hiện tuần tự việc nhấc biểu tượng 🎉 lên (`-10px`) rồi hạ xuống (`0px`) và lặp lại liên tục.
- `Animated.delay(...)` kết hợp `Animated.loop` cho `confettiAnims`: Tạo độ trễ khác nhau cho 6 hạt màu rơi từ trên xuống (`-20px -> 320px`) như hiệu ứng pháo hoa chúc mừng.
- `return () => { mainAnim.stop(); ... }`: Dừng toàn bộ animation lặp khi rời khỏi màn hình tổng kết để giải phóng tài nguyên.
- `{reviewCount > 0 && (...)}`: Hiển thị nút **"Ôn lại X từ cần ôn tập"** chỉ khi có ít nhất 1 thẻ được đánh dấu "Cần ôn tập", giúp lọc riêng các từ chưa thuộc để học lại.

#### Hình ảnh giao diện hiệu ứng hoàn thành bộ từ (`ResultSummary`):
![Màn hình hiệu ứng hoàn thành bộ từ - ResultSummary](./ảnh/anh5.png)

---

## 4. Điều phối luồng ứng dụng (`App.js` và `src/screens/`)
- **`src/screens/HomeScreen.js`**: Dùng `FlatList` hiển thị danh sách bộ từ vựng từ `src/data/flashcardData.js` thông qua component `DeckCard`.
- **`src/screens/StudyScreen.js`**: Kết hợp `ProgressBar`, `Flashcard` và `StudyControls` để hiển thị quá trình học từng thẻ.
- **`src/screens/ResultScreen.js`**: Hiển thị component `ResultSummary` khi học xong thẻ cuối cùng.
- **`App.js`**: Quản lý các state `selectedDeck`, `studyCards`, `currentIndex`, `cardStatuses`, `isCompleted` để chuyển đổi mượt mà giữa 3 màn hình và thống kê số từ **"Đã nhớ"** / **"Cần ôn tập"**.
