export const CATEGORIES = [
  'Tất cả',
  'Biển đảo',
  'Núi rừng',
  'Di sản',
  'Thành phố',
];

export const DESTINATIONS = [
  {
    id: 'dest-1',
    name: 'Vịnh Hạ Long',
    location: 'Quảng Ninh, Việt Nam',
    category: 'Di sản',
    rating: '4.9',
    price: '2.500.000đ',
    duration: '2 ngày 1 đêm',
    image: 'https://picsum.photos/seed/halongbay/600/400',
    description:
      'Kỳ quan thiên nhiên thế giới với hàng nghìn đảo đá vôi kỳ vĩ trên làn nước xanh ngọc bích, du thuyền ngắm hoàng hôn và khám phá hang Sửng Sốt.',
    highlights: [
      'Ngủ đêm trên du thuyền 4 sao giữa vịnh',
      'Chèo kayak khám phá hang Luồn',
      'Thưởng thức hải sản tươi sống Quảng Ninh',
    ],
  },
  {
    id: 'dest-2',
    name: 'Phố cổ Hội An',
    location: 'Quảng Nam, Việt Nam',
    category: 'Di sản',
    rating: '4.8',
    price: '1.800.000đ',
    duration: '2 ngày 1 đêm',
    image: 'https://picsum.photos/seed/hoianancient/600/400',
    description:
      'Phố cổ yên bình rực rỡ đèn lồng bên sông Hoài, lưu giữ kiến trúc trăm năm tuổi cùng nền ẩm thực đặc sắc như cao lầu, mì Quảng.',
    highlights: [
      'Thả đèn hoa đăng trên sông Hoài buổi tối',
      'Check-in Chùa Cầu & những bức tường vàng',
      'Trải nghiệm rừng dừa Bảy Mẫu',
    ],
  },
  {
    id: 'dest-3',
    name: 'Đà Lạt Mộng Mơ',
    location: 'Lâm Đồng, Việt Nam',
    category: 'Thành phố',
    rating: '4.7',
    price: '1.650.000đ',
    duration: '3 ngày 2 đêm',
    image: 'https://picsum.photos/seed/dalatcity/600/400',
    description:
      'Thành phố ngàn hoa với khí hậu mát mẻ quanh năm, đồi thông xanh ngát, săn mây sáng sớm và những quán cà phê view thung lũng.',
    highlights: [
      'Săn mây Cầu Đất lúc bình minh',
      'Tham quan Quảng trường Lâm Viên & Hồ Xuân Hương',
      'Dạo chợ đêm Đà Lạt thưởng thức lẩu gà lá é',
    ],
  },
  {
    id: 'dest-4',
    name: 'Đảo Ngọc Phú Quốc',
    location: 'Kiên Giang, Việt Nam',
    category: 'Biển đảo',
    rating: '4.9',
    price: '3.200.000đ',
    duration: '3 ngày 2 đêm',
    image: 'https://picsum.photos/seed/phuquocisland/600/400',
    description:
      'Thiên đường biển đảo phía Nam với bãi cát trắng mịn, nước biển trong vắt, lặn ngắm san hô và cáp treo vượt biển dài nhất thế giới.',
    highlights: [
      'Cáp treo Hòn Thơm ngắm toàn cảnh biển đảo',
      'Ngắm hoàng hôn tuyệt đẹp tại Sunset Sanato',
      'Tham quan chợ đêm Dinh Cậu',
    ],
  },
  {
    id: 'dest-5',
    name: 'Đỉnh Fansipan Sa Pa',
    location: 'Lào Cai, Việt Nam',
    category: 'Núi rừng',
    rating: '4.8',
    price: '2.200.000đ',
    duration: '2 ngày 1 đêm',
    image: 'https://picsum.photos/seed/sapamountain/600/400',
    description:
      'Chinh phục nóc nhà Đông Dương giữa biển mây bồng bềnh, khám phá bản Cát Cát và ruộng bậc thang hùng vĩ vùng Tây Bắc.',
    highlights: [
      'Chạm tay cột mốc đỉnh Fansipan 3.143m',
      'Trải nghiệm văn hóa bản Cát Cát',
      'Thưởng thức thắng cố & lẩu cá hồi Sa Pa',
    ],
  },
  {
    id: 'dest-6',
    name: 'Quần thể Tràng An',
    location: 'Ninh Bình, Việt Nam',
    category: 'Núi rừng',
    rating: '4.8',
    price: '1.400.000đ',
    duration: '1 ngày',
    image: 'https://picsum.photos/seed/tranganview/600/400',
    description:
      'Sơn thủy hữu tình với hệ thống hang động xuyên thủy độc đáo, núi đá vôi trùng điệp và di tích cố đô Hoa Lư cổ kính.',
    highlights: [
      'Ngồi thuyền nan đi xuyên các hang động kỳ thú',
      'Leo đỉnh Hang Múa ngắm toàn cảnh Tam Cốc',
      'Thăm cố đô Hoa Lư và chùa Bái Đính',
    ],
  },
];

export const USER_PROFILE = {
  name: 'Nguyễn Văn A',
  studentId: '22110001',
  email: 'nguyenvana@travellingapp.vn',
  phone: '0901 234 567',
  city: 'TP. Hồ Chí Minh',
  tripsCount: 12,
  reviewsCount: 28,
  bio: 'Đam mê khám phá thiên nhiên, ẩm thực địa phương và lưu giữ những khoảnh khắc đẹp trên mọi nẻo đường Việt Nam.',
};