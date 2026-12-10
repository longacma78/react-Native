import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';

// Dữ liệu 6 sản phẩm công nghệ
const PRODUCTS = [
  {
    id: '1',
    name: 'MacBook Pro M3 14"',
    category: 'Thiết bị',
    price: '39.990.000đ',
    description: 'Chip Apple M3 siêu mạnh, màn hình Liquid Retina XDR sắc nét, pin 18 giờ.',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&auto=format&fit=crop&q=80',
  },
  {
    id: '2',
    name: 'Tai nghe Sony WH-1000XM5',
    category: 'Phụ kiện',
    price: '7.490.000đ',
    description: 'Chống ồn chủ động ANC hàng đầu, âm thanh Hi-Res, đeo êm suốt cả ngày.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=80',
  },
  {
    id: '3',
    name: 'Đồng hồ Smart Watch S9',
    category: 'Thiết bị',
    price: '9.890.000đ',
    description: 'Theo dõi nhịp tim, giấc ngủ, tập luyện thể thao và nhận thông báo nhanh.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=80',
  },
  {
    id: '4',
    name: 'Bàn phím cơ Keychron K2',
    category: 'Phụ kiện',
    price: '2.190.000đ',
    description: 'Switch cơ gõ cực êm, kết nối Bluetooth đa thiết bị, đèn LED RGB.',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&auto=format&fit=crop&q=80',
  },
  {
    id: '5',
    name: 'Chuột Gaming Logitech Pro',
    category: 'Phụ kiện',
    price: '2.690.000đ',
    description: 'Cảm biến quang học chính xác cao, trọng lượng siêu nhẹ chỉ 63g.',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&auto=format&fit=crop&q=80',
  },
  {
    id: '6',
    name: 'Smartphone Pro Max 256GB',
    category: 'Thiết bị',
    price: '29.990.000đ',
    description: 'Khung viền Titan cao cấp, camera zoom quang 5x, hiệu năng vượt trội.',
    image: 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=500&auto=format&fit=crop&q=80',
  },
];

// ==========================================
// COMPONENT 1: Header (Tiêu đề + Giỏ hàng + Đổi giao diện)
// ==========================================
const ShopHeader = ({ cartCount, isGrid, onToggleLayout, isDark, onToggleDark }) => {
  return (
    <View
      style={[
        styles.header,
        {
          backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
          borderBottomColor: isDark ? '#334155' : '#E2E8F0',
        },
      ]}
    >
      <View>
        <Text style={[styles.shopBrand, { color: isDark ? '#818CF8' : '#4F46E5' }]}>
          TECH STORE
        </Text>
        <Text style={[styles.shopTitle, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>
          ProductApp
        </Text>
      </View>

      <View style={styles.headerControls}>
        <TouchableOpacity
          onPress={onToggleLayout}
          style={[
            styles.controlBtn,
            { backgroundColor: isDark ? '#0F172A' : '#F1F5F9' },
          ]}
        >
          <Text style={[styles.controlText, { color: isDark ? '#E2E8F0' : '#334155' }]}>
            {isGrid ? '☰ Dọc' : '⊞ Lưới'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={onToggleDark}
          style={[
            styles.controlBtn,
            {
              marginLeft: 8,
              backgroundColor: isDark ? '#4F46E5' : '#F1F5F9',
            },
          ]}
        >
          <Text style={[styles.controlText, { color: isDark ? '#FFFFFF' : '#334155' }]}>
            {isDark ? '🌙 Tối' : '☀️ Sáng'}
          </Text>
        </TouchableOpacity>

        <View style={styles.cartBadge}>
          <Text style={styles.cartText}>🛒 {cartCount}</Text>
        </View>
      </View>
    </View>
  );
};

// ==========================================
// COMPONENT 2: ProductCard (Nhận dữ liệu qua Props)
// ==========================================
const ProductCard = ({
  item,
  isGrid,
  isDark,
  isFavorite,
  inCart,
  onToggleFavorite,
  onToggleCart,
}) => {
  return (
    <View
      style={[
        styles.card,
        isGrid ? styles.cardGrid : styles.cardList,
        {
          backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
          borderColor: inCart ? '#10B981' : isDark ? '#334155' : '#E2E8F0',
        },
      ]}
    >
      {/* Hình ảnh sản phẩm */}
      <View style={isGrid ? styles.imageBoxGrid : styles.imageBoxList}>
        <Image
          source={{ uri: item.image }}
          style={styles.productImage}
          resizeMode="cover"
        />
        <TouchableOpacity
          onPress={() => onToggleFavorite(item.id)}
          style={[
            styles.favBtn,
            { backgroundColor: isFavorite ? '#FFE4E6' : 'rgba(255,255,255,0.9)' },
          ]}
        >
          <Text style={styles.favIcon}>{isFavorite ? '❤️' : '🤍'}</Text>
        </TouchableOpacity>
      </View>

      {/* Thông tin sản phẩm */}
      <View style={isGrid ? styles.infoBoxGrid : styles.infoBoxList}>
        <Text style={[styles.categoryTag, { color: isDark ? '#818CF8' : '#4F46E5' }]}>
          {item.category}
        </Text>

        <Text
          numberOfLines={1}
          style={[styles.productName, { color: isDark ? '#F8FAFC' : '#0F172A' }]}
        >
          {item.name}
        </Text>

        <Text
          numberOfLines={2}
          style={[styles.productDesc, { color: isDark ? '#94A3B8' : '#64748B' }]}
        >
          {item.description}
        </Text>

        <View style={isGrid ? styles.bottomCol : styles.bottomRow}>
          <Text style={styles.productPrice}>{item.price}</Text>

          <TouchableOpacity
            onPress={() => onToggleCart(item.id)}
            style={[
              styles.cartBtn,
              {
                marginTop: isGrid ? 8 : 0,
                backgroundColor: inCart ? '#10B981' : '#4F46E5',
              },
            ]}
          >
            <Text style={styles.cartBtnText}>
              {inCart ? '✓ Đã thêm' : '+ Thêm giỏ'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

// ==========================================
// COMPONENT CHÍNH: App (Kết xuất bằng FlatList)
// ==========================================
export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [isGrid, setIsGrid] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState([]);

  const categories = ['Tất cả', 'Thiết bị', 'Phụ kiện'];

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleCart = (id) => {
    setCart((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredProducts =
    selectedCategory === 'Tất cả'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: isDark ? '#0F172A' : '#F8FAFC' },
      ]}
    >
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      {/* Header */}
      <ShopHeader
        cartCount={cart.length}
        isGrid={isGrid}
        onToggleLayout={() => setIsGrid(!isGrid)}
        isDark={isDark}
        onToggleDark={() => setIsDark(!isDark)}
      />

      {/* Thanh lọc danh mục */}
      <View style={styles.filterBar}>
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <TouchableOpacity
              key={cat}
              onPress={() => setSelectedCategory(cat)}
              style={[
                styles.filterChip,
                {
                  backgroundColor: isActive
                    ? '#4F46E5'
                    : isDark
                    ? '#1E293B'
                    : '#FFFFFF',
                  borderColor: isActive
                    ? '#4F46E5'
                    : isDark
                    ? '#334155'
                    : '#E2E8F0',
                },
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  { color: isActive ? '#FFFFFF' : isDark ? '#CBD5E1' : '#475569' },
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Danh sách sản phẩm dùng FlatList */}
      <FlatList
        key={isGrid ? 'GRID_2_COLS' : 'LIST_1_COL'}
        data={filteredProducts}
        numColumns={isGrid ? 2 : 1}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={isGrid ? styles.gridWrapper : null}
        renderItem={({ item }) => (
          <ProductCard
            item={item}
            isGrid={isGrid}
            isDark={isDark}
            isFavorite={favorites.includes(item.id)}
            inCart={cart.includes(item.id)}
            onToggleFavorite={toggleFavorite}
            onToggleCart={toggleCart}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 12,
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  shopBrand: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  shopTitle: {
    fontSize: 21,
    fontWeight: '800',
  },
  headerControls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  controlBtn: {
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 10,
  },
  controlText: {
    fontSize: 12,
    fontWeight: '700',
  },
  cartBadge: {
    marginLeft: 8,
    backgroundColor: '#4F46E5',
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 10,
  },
  cartText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
  filterBar: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 8,
  },
  filterText: {
    fontSize: 13,
    fontWeight: '600',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  gridWrapper: {
    justifyContent: 'space-between',
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 14,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  cardList: {
    flexDirection: 'row',
    padding: 10,
    alignItems: 'center',
  },
  cardGrid: {
    width: '48.5%',
    flexDirection: 'column',
  },
  imageBoxList: {
    width: 105,
    height: 105,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  imageBoxGrid: {
    width: '100%',
    height: 130,
    position: 'relative',
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  favBtn: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  favIcon: {
    fontSize: 13,
  },
  infoBoxList: {
    flex: 1,
    marginLeft: 12,
  },
  infoBoxGrid: {
    padding: 12,
  },
  categoryTag: {
    fontSize: 10,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  productName: {
    fontSize: 15,
    fontWeight: '700',
    marginTop: 2,
  },
  productDesc: {
    fontSize: 12,
    lineHeight: 17,
    marginTop: 4,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  bottomCol: {
    marginTop: 10,
  },
  productPrice: {
    fontSize: 15,
    fontWeight: '800',
    color: '#EF4444',
  },
  cartBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    alignItems: 'center',
  },
  cartBtnText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
});