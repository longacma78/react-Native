import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const DATA_LIST = [
  {
    id: '1',
    title: 'React Native Cơ bản & Nâng cao',
    category: 'Mobile App',
    duration: '12 buổi',
    level: 'Cơ bản',
    icon: 'phone-portrait-outline',
    color: '#4F46E5',
    shortDesc: 'Xây dựng ứng dụng đa nền tảng iOS & Android với React Native.',
    fullDesc:
      'Khóa học giúp bạn nắm vững Flexbox, Core Components, State/Props, xử lý sự kiện và xây dựng ứng dụng nhiều màn hình với React Navigation.',
    lessons: [
      'Bài 1: Tổng quan React Native & Expo',
      'Bài 2: JSX, Props và State',
      'Bài 3: Thiết kế giao diện với Flexbox',
      'Bài 4: Điều hướng nhiều màn hình (Stack & Tab)',
    ],
  },
  {
    id: '2',
    title: 'JavaScript ES6+ Thực chiến',
    category: 'Ngôn ngữ lập trình',
    duration: '10 buổi',
    level: 'Cơ bản',
    icon: 'logo-javascript',
    color: '#D97706',
    shortDesc: 'Arrow Function, Destructuring, Promise, Async/Await và Array methods.',
    fullDesc:
      'Cung cấp nền tảng JavaScript hiện đại để lập trình React và React Native hiệu quả, viết code sạch và dễ bảo trì.',
    lessons: [
      'Bài 1: Let, Const & Arrow Function',
      'Bài 2: Destructuring & Spread Operator',
      'Bài 3: Map, Filter, Reduce trên mảng',
      'Bài 4: Bất đồng bộ với Promise & Async/Await',
    ],
  },
  {
    id: '3',
    title: 'Thiết kế UI/UX cho Di động',
    category: 'Thiết kế',
    duration: '8 buổi',
    level: 'Trung bình',
    icon: 'color-palette-outline',
    color: '#EC4899',
    shortDesc: 'Nguyên tắc bố cục, màu sắc, typography và trải nghiệm người dùng.',
    fullDesc:
      'Học cách phối màu, chia khoảng cách (spacing), sử dụng icon hợp lý và tối ưu luồng thao tác trên màn hình điện thoại.',
    lessons: [
      'Bài 1: Nguyên lý thị giác & Hierarchy',
      'Bài 2: Hệ thống màu sắc và Font chữ',
      'Bài 3: Thiết kế danh sách & thẻ Card',
      'Bài 4: Chuẩn hóa điều hướng trên iOS & Android',
    ],
  },
  {
    id: '4',
    title: 'Kết nối REST API & AsyncStorage',
    category: 'Backend & Dữ liệu',
    duration: '9 buổi',
    level: 'Trung bình',
    icon: 'cloud-download-outline',
    color: '#059669',
    shortDesc: 'Gọi dữ liệu từ server bằng Fetch/Axios và lưu trữ cục bộ.',
    fullDesc:
      'Thực hành gọi API thật, xử lý trạng thái Loading/Error, phân trang danh sách và lưu thông tin đăng nhập trên thiết bị.',
    lessons: [
      'Bài 1: Tìm hiểu HTTP & REST API',
      'Bài 2: Lấy dữ liệu với Fetch và useEffect',
      'Bài 3: Gửi dữ liệu POST/PUT/DELETE',
      'Bài 4: Lưu trữ Offline với AsyncStorage',
    ],
  },
  {
    id: '5',
    title: 'Quản lý State với Context & Redux',
    category: 'Kiến trúc App',
    duration: '8 buổi',
    level: 'Nâng cao',
    icon: 'git-network-outline',
    color: '#7C3AED',
    shortDesc: 'Chia sẻ dữ liệu xuyên suốt nhiều màn hình trong ứng dụng lớn.',
    fullDesc:
      'Giải quyết bài toán truyền dữ liệu qua nhiều tầng component bằng React Context API và Redux Toolkit.',
    lessons: [
      'Bài 1: Vấn đề Props Drilling',
      'Bài 2: Sử dụng createContext & useContext',
      'Bài 3: Cấu trúc Store & Slice trong Redux Toolkit',
      'Bài 4: Thực hành giỏ hàng đa màn hình',
    ],
  },
];

export default function ListScreen({ navigation }) {
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={() => navigation.navigate('Detail', { item })}
    >
      <View style={[styles.iconBox, { backgroundColor: item.color }]}>
        <Ionicons name={item.icon} size={26} color="#FFFFFF" />
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.category}>{item.category}</Text>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.desc} numberOfLines={2}>
          {item.shortDesc}
        </Text>
        <View style={styles.metaRow}>
          <Text style={styles.metaText}>⏱ {item.duration}</Text>
          <Text style={styles.metaText}>• {item.level}</Text>
        </View>
      </View>

      <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={DATA_LIST}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  listContent: {
    padding: 16,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    elevation: 2,
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  infoBox: {
    flex: 1,
    paddingRight: 8,
  },
  category: {
    fontSize: 11,
    fontWeight: '700',
    color: '#4F46E5',
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
    marginVertical: 2,
  },
  desc: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 6,
  },
  metaRow: {
    flexDirection: 'row',
  },
  metaText: {
    fontSize: 12,
    color: '#4B5563',
    marginRight: 10,
  },
});