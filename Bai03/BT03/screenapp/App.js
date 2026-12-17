import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  StatusBar,
  Platform,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ProductCard from './components/ProductCard';

const PRODUCTS = [
  {
    id: '1',
    name: 'Tai nghe Bluetooth Pro',
    category: 'Âm thanh',
    description: 'Chống ồn chủ động ANC, pin sử dụng liên tục 30 giờ.',
    price: '1.290.000đ',
    rating: '4.9',
    icon: 'headset-outline',
    bgColor: '#EFF6FF',
    accentColor: '#2563EB',
    image: 'https://images.unsplash.com/photo-1641893978985-a0c233b14f9b?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
  {
    id: '2',
    name: 'Đồng hồ thông minh S9',
    category: 'Thiết bị đeo',
    description: 'Theo dõi nhịp tim, giấc ngủ và chống nước chuẩn IP68.',
    price: '2.450.000đ',
    rating: '4.8',
    icon: 'watch-outline',
    bgColor: '#F0FDF4',
    accentColor: '#16A34A',
    image: 'https://images.unsplash.com/photo-1646310200471-965c85b5ff05?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
  {
    id: '3',
    name: 'Bàn phím cơ RGB 75%',
    category: 'Phụ kiện PC',
    description: 'Switch gõ êm, hỗ trợ kết nối không dây 3 thiết bị.',
    price: '1.590.000đ',
    rating: '4.9',
    icon: 'keypad-outline',
    bgColor: '#FAF5FF',
    accentColor: '#9333EA',
    image: 'https://images.unsplash.com/photo-1762681290775-82b1a54f3225?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
  {
    id: '4',
    name: 'Chuột công thái học',
    category: 'Phụ kiện PC',
    description: 'Thiết kế ôm tay chống mỏi, cảm biến 4000 DPI siêu nhạy.',
    price: '690.000đ',
    rating: '4.7',
    icon: 'hardware-chip-outline',
    bgColor: '#FFF7ED',
    accentColor: '#EA580C',
    image: 'https://images.unsplash.com/photo-1625750435936-f97e1748410b?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
  {
    id: '5',
    name: 'Loa Mini Di Động',
    category: 'Âm thanh',
    description: 'Âm bass mạnh mẽ, kích thước nhỏ gọn dễ mang theo.',
    price: '850.000đ',
    rating: '4.8',
    icon: 'volume-high-outline',
    bgColor: '#F0FDFA',
    accentColor: '#0D9488',
    image: 'https://images.unsplash.com/photo-1525004277915-9e455d05ca5d?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
  {
    id: '6',
    name: 'Sạc dự phòng 20.000mAh',
    category: 'Năng lượng',
    description: 'Hỗ trợ sạc nhanh PD 65W, màn hình LED hiển thị phần trăm.',
    price: '790.000đ',
    rating: '4.9',
    icon: 'battery-charging-outline',
    bgColor: '#FEF2F2',
    accentColor: '#DC2626',
    image: 'https://images.unsplash.com/photo-1639574657398-a2c1ab5b2e7b?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
];

export default function App() {
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;

  // Chia cột tự động theo chiều rộng và chế độ xoay
  let numColumns = 1;
  let layoutLabel = '1 cột (Màn hình hẹp)';
  if (width >= 760) {
    numColumns = 3;
    layoutLabel = '3 cột (Màn hình rộng)';
  } else if (width >= 480 || isLandscape) {
    numColumns = 2;
    layoutLabel = '2 cột (Màn hình vừa / ngang)';
  }

  const itemWidth =
    numColumns === 1 ? '100%' : numColumns === 2 ? '50%' : '33.33%';

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#1D4ED8" barStyle="light-content" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.decorCircle1} />
          <View style={styles.decorCircle2} />
          <View style={styles.logoBadge}>
            <Ionicons name="phone-landscape-outline" size={26} color="#FFFFFF" />
          </View>
          <Text style={styles.title}>SCREEN APP</Text>
          <Text style={styles.subtitle}>
            Bài 03 - BT03 • Responsive & Dimensions API
          </Text>
        </View>

        {/* Bảng thông số vùng hiển thị */}
        <View style={styles.dashboardWrapper}>
          <View style={styles.infoCard}>
            <View style={styles.infoCardHeader}>
              <Text style={styles.sectionLabel}>THÔNG SỐ VÙNG HIỂN THỊ</Text>
              <View
                style={[
                  styles.orientationBadge,
                  { backgroundColor: isLandscape ? '#DCFCE7' : '#DBEAFE' },
                ]}
              >
                <Ionicons
                  name={isLandscape ? 'tablet-landscape-outline' : 'tablet-portrait-outline'}
                  size={15}
                  color={isLandscape ? '#15803D' : '#1D4ED8'}
                />
                <Text
                  style={[
                    styles.orientationText,
                    { color: isLandscape ? '#15803D' : '#1D4ED8' },
                  ]}
                >
                  {isLandscape ? 'Chế độ ngang (Landscape)' : 'Chế độ dọc (Portrait)'}
                </Text>
              </View>
            </View>

            <View style={styles.metricsRow}>
              <View style={styles.metricBox}>
                <Text style={styles.metricLabel}>Chiều rộng (Width)</Text>
                <Text style={styles.metricValue}>{Math.round(width)} px</Text>
              </View>

              <View style={styles.metricBox}>
                <Text style={styles.metricLabel}>Chiều cao (Height)</Text>
                <Text style={styles.metricValue}>{Math.round(height)} px</Text>
              </View>

              <View style={styles.metricBox}>
                <Text style={styles.metricLabel}>Bố cục hiển thị</Text>
                <Text style={[styles.metricValue, { color: '#0D9488' }]}>
                  {numColumns} cột
                </Text>
              </View>
            </View>

            <Text style={styles.layoutNote}>
              Đang hiển thị: <Text style={styles.layoutNoteBold}>{layoutLabel}</Text> • Kéo mở
              rộng cửa sổ hoặc xoay ngang màn hình để đổi số cột.
            </Text>
          </View>

          <View style={styles.listHeadingRow}>
            <Text style={styles.listHeading}>DANH SÁCH SẢN PHẨM ({PRODUCTS.length})</Text>
            <Text style={styles.listSubHeading}>{numColumns} cột / hàng</Text>
          </View>
        </View>

        {/* Lưới 6 thẻ sản phẩm tự động chuyển 1 / 2 / 3 cột */}
        <View style={styles.gridContainer}>
          {PRODUCTS.map((item) => (
            <View key={item.id} style={[styles.gridItem, { width: itemWidth }]}>
              <ProductCard product={item} />
            </View>
          ))}
        </View>

        <Text style={styles.footer}>React Native • Bài 03 - BT03 (ScreenApp)</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  scrollContent: {
    paddingBottom: 24,
  },
  header: {
    backgroundColor: '#1D4ED8',
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 24) + 18 : 34,
    paddingBottom: 28,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    overflow: 'hidden',
  },
  decorCircle1: {
    position: 'absolute',
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: 'rgba(255,255,255,0.08)',
    top: -60,
    right: -30,
  },
  decorCircle2: {
    position: 'absolute',
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: 'rgba(255,255,255,0.06)',
    bottom: -30,
    left: -20,
  },
  logoBadge: {
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  subtitle: {
    color: '#DBEAFE',
    fontSize: 13.5,
    marginTop: 4,
    textAlign: 'center',
  },
  dashboardWrapper: {
    paddingHorizontal: 16,
    paddingTop: 18,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    ...Platform.select({
      web: { boxShadow: '0px 6px 20px rgba(15, 23, 42, 0.06)' },
      default: {
        shadowColor: '#0F172A',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
      },
    }),
  },
  infoCardHeader: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: '#64748B',
    letterSpacing: 0.8,
  },
  orientationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    gap: 6,
  },
  orientationText: {
    fontSize: 12,
    fontWeight: '700',
  },
  metricsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  metricBox: {
    flex: 1,
    minWidth: 100,
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  metricLabel: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 4,
  },
  metricValue: {
    fontSize: 17,
    fontWeight: '800',
    color: '#1E293B',
  },
  layoutNote: {
    marginTop: 12,
    fontSize: 12.5,
    color: '#64748B',
    lineHeight: 18,
  },
  layoutNoteBold: {
    color: '#1D4ED8',
    fontWeight: '700',
  },
  listHeadingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 6,
    paddingHorizontal: 2,
  },
  listHeading: {
    fontSize: 13,
    fontWeight: '800',
    color: '#334155',
    letterSpacing: 0.6,
  },
  listSubHeading: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#2563EB',
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 8,
  },
  gridItem: {
    padding: 8,
  },
  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    marginTop: 18,
    fontSize: 12,
    fontWeight: '500',
  },
});