# Bài tập 5: Ứng dụng theo dõi mục tiêu có hiệu ứng (`AnimateApp`)

- **Sinh viên:** Nguyễn Thành Long
- **Tên bài nộp:** `AnimateApp`
- **Link ứng dụng từ Expo Snack:** [AnimateApp trên Expo Snack](DAN_LINK_SNACK_CUA_BAN_VAO_DAY)

## 1. Cấu trúc các Component
- `components/ProgressCard.js`: Thẻ hiển thị mục tiêu học tập, số chặng hoàn thành và thanh tiến độ chạy mượt bằng `Animated.timing` (thay đổi `width` từ `0%` → `100%`) kết hợp hiệu ứng nảy thẻ (`scale`).
- `components/ActionButton.js`: Nút bấm hành động (`Bắt đầu ngay` → `Hoàn thành chặng` → `Đã hoàn thành`) có hiệu ứng thu nhỏ/phóng to khi chạm (`onPressIn` / `onPressOut` với `Animated.spring`).
- `components/AnimatedMessage.js`: Thông báo trạng thái và thông báo hoàn thành 100%, kết hợp `Animated.parallel` giúp thành phần **xuất hiện (`opacity`) + di chuyển lên (`translateY`) + phóng to (`scale`)**.

## 2. Hình ảnh sự thay đổi giao diện
### Lúc mới mở (0% - Chưa bắt đầu)
![Trang thai 0%](./ảnh/anh1.png)

### Khi bấm nút "Bắt đầu ngay" (Đang thực hiện - Xuất hiện `AnimatedMessage`)
![Trang thai dang hoc](./ảnh/anh2.png)

### Khi hoàn thành 100% mục tiêu (Hiện thông báo hoàn thành)
![Trang thai 100%](./ảnh/anh3.png)