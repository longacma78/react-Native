export const formatPrice = (price) => {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' ₫';
};

export const PRODUCTS = [
  {
    id: 'sp-1',
    name: 'Tai nghe Bluetooth Pro',
    price: 1290000,
    category: 'Âm thanh',
    rating: '4.9',
    icon: '🎧',
    bgColor: '#EEF2FF',
    description:
      'Tai nghe không dây chống ồn chủ động ANC, âm thanh Hi-Fi sống động cùng thời lượng pin lên đến 30 giờ.',
    specs: 'Bluetooth 5.3 • Pin 30h • Sạc nhanh USB-C',
  },
  {
    id: 'sp-2',
    name: 'Đồng hồ thông minh Fit S2',
    price: 1850000,
    category: 'Phụ kiện',
    rating: '4.8',
    icon: '⌚',
    bgColor: '#ECFDF5',
    description:
      'Màn hình AMOLED sắc nét, theo dõi nhịp tim, SpO2, giấc ngủ và hỗ trợ hơn 100 chế độ luyện tập thể thao.',
    specs: 'AMOLED 1.43" • Chống nước 5ATM • Pin 10 ngày',
  },
  {
    id: 'sp-3',
    name: 'Bàn phím cơ Wireless K8',
    price: 1450000,
    category: 'Gaming Gear',
    rating: '4.9',
    icon: '⌨️',
    bgColor: '#FEF3C7',
    description:
      'Bàn phím cơ 75% hỗ trợ kết nối 3 chế độ, switch gõ êm tay, keycap PBT bền bỉ và đèn nền RGB rực rỡ.',
    specs: '84 phím • Hot-swap • Bluetooth / 2.4GHz / Type-C',
  },
  {
    id: 'sp-4',
    name: 'Chuột không dây Ergonomic',
    price: 690000,
    category: 'Gaming Gear',
    rating: '4.7',
    icon: '🖱️',
    bgColor: '#E0F2FE',
    description:
      'Thiết kế công thái học chống mỏi cổ tay, cảm biến quang học 4000 DPI chính xác trên nhiều bề mặt.',
    specs: '4000 DPI • Pin sạc 60 ngày • Silent Click',
  },
  {
    id: 'sp-5',
    name: 'Loa Bluetooth Mini Bass',
    price: 890000,
    category: 'Âm thanh',
    rating: '4.6',
    icon: '🔊',
    bgColor: '#FCE7F3',
    description:
      'Loa di động nhỏ gọn nhưng sở hữu công suất 20W mạnh mẽ, âm bass trầm ấm và khả năng kháng nước IPX7.',
    specs: 'Công suất 20W • IPX7 • Phát nhạc 15h',
  },
  {
    id: 'sp-6',
    name: 'Camera Vlog 4K Pocket',
    price: 3490000,
    category: 'Máy ảnh',
    rating: '4.8',
    icon: '📷',
    bgColor: '#F3E8FF',
    description:
      'Quay video 4K 60fps siêu nét với chống rung 3 trục tích hợp, phù hợp quay vlog du lịch và review sản phẩm.',
    specs: '4K 60fps • Chống rung 3 trục • Mic lọc tạp âm',
  },
  {
    id: 'sp-7',
    name: 'Sạc dự phòng MagSafe 10000mAh',
    price: 590000,
    category: 'Phụ kiện',
    rating: '4.7',
    icon: '🔋',
    bgColor: '#DCFCE7',
    description:
      'Pin sạc dự phòng tích hợp nam châm hút từ tính tiện lợi, hỗ trợ sạc nhanh PD 20W cho điện thoại và máy tính bảng.',
    specs: '10.000mAh • Sạc nhanh 20W • Cổng USB-C',
  },
  {
    id: 'sp-8',
    name: 'Giá đỡ Laptop Nhôm CNC',
    price: 420000,
    category: 'Văn phòng',
    rating: '4.8',
    icon: '💻',
    bgColor: '#F1F5F9',
    description:
      'Chất liệu hợp kim nhôm nguyên khối chắc chắn, tản nhiệt tốt và tùy chỉnh được 6 mức độ cao giúp ngồi đúng tư thế.',
    specs: 'Hợp kim nhôm • 6 mức chỉnh góc • Gấp gọn',
  },
  {
    id: 'sp-9',
    name: 'Micro thu âm Podcast Studio',
    price: 1150000,
    category: 'Âm thanh',
    rating: '4.9',
    icon: '🎙️',
    bgColor: '#FFE4E6',
    description:
      'Micro condenser thu âm chuẩn phòng thu, lọc tiếng ồn xung quanh tốt, cắm là chạy qua cổng USB-C tiện dụng.',
    specs: 'Cardioid • 24-bit/96kHz • Nút tắt tiếng nhanh',
  },
  {
    id: 'sp-10',
    name: 'Balo Laptop Chống Sốc 16"',
    price: 750000,
    category: 'Phụ kiện',
    rating: '4.8',
    icon: '🎒',
    bgColor: '#FFEDD5',
    description:
      'Vải trượt nước cao cấp, ngăn chống sốc dày dặn cho laptop đến 16 inch cùng nhiều ngăn phụ khoa học.',
    specs: 'Chống nước • Ngăn laptop 16" • Đệm lưng thoáng khí',
  },
];