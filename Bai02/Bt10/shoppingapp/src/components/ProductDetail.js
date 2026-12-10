import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, selectCartItems } from '../redux/cartSlice';
import { formatPrice } from '../data/productData';

export default function ProductDetail({ product, onGoToCart }) {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const inCartItem = cartItems.find((item) => item.id === product.id);

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={[styles.heroBox, { backgroundColor: product.bgColor }]}>
        <Text style={styles.heroIcon}>{product.icon}</Text>
      </View>

      <View style={styles.infoCard}>
        <View style={styles.metaRow}>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{product.category}</Text>
          </View>
          <Text style={styles.rating}>★ {product.rating} (Đánh giá cao)</Text>
        </View>

        <Text style={styles.title}>{product.name}</Text>
        <Text style={styles.price}>{formatPrice(product.price)}</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Thông số nổi bật</Text>
          <Text style={styles.specs}>{product.specs}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Mô tả sản phẩm</Text>
          <Text style={styles.description}>{product.description}</Text>
        </View>

        {inCartItem && (
          <View style={styles.inCartNotice}>
            <Text style={styles.inCartText}>
              Hiện có {inCartItem.quantity} sản phẩm này trong giỏ hàng
            </Text>
          </View>
        )}

        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => dispatch(addToCart(product))}
        >
          <Text style={styles.addBtnText}>Thêm vào giỏ hàng</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cartBtn} onPress={onGoToCart}>
          <Text style={styles.cartBtnText}>Đi tới giỏ hàng</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  heroBox: {
    height: 220,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  heroIcon: {
    fontSize: 96,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 20,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  categoryBadge: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  categoryText: {
    color: '#4F46E5',
    fontSize: 12,
    fontWeight: '700',
  },
  rating: {
    fontSize: 13,
    fontWeight: '700',
    color: '#D97706',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#111827',
  },
  price: {
    fontSize: 24,
    fontWeight: '800',
    color: '#4F46E5',
    marginTop: 6,
    marginBottom: 16,
  },
  section: {
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  specs: {
    fontSize: 14,
    color: '#374151',
    backgroundColor: '#F9FAFB',
    padding: 10,
    borderRadius: 10,
  },
  description: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 21,
  },
  inCartNotice: {
    backgroundColor: '#ECFDF5',
    padding: 10,
    borderRadius: 10,
    marginBottom: 12,
  },
  inCartText: {
    color: '#047857',
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
  },
  addBtn: {
    backgroundColor: '#4F46E5',
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 10,
  },
  addBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  cartBtn: {
    backgroundColor: '#E5E7EB',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  cartBtnText: {
    color: '#111827',
    fontSize: 15,
    fontWeight: '700',
  },
});