import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, selectCartItems } from '../redux/cartSlice';
import { formatPrice } from '../data/productData';

export default function ProductCard({ product, onPressDetail }) {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const inCartItem = cartItems.find((item) => item.id === product.id);

  return (
    <View style={styles.card}>
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => onPressDetail(product)}
      >
        <View style={[styles.thumbBox, { backgroundColor: product.bgColor }]}>
          <Text style={styles.thumbIcon}>{product.icon}</Text>
          <View style={styles.ratingTag}>
            <Text style={styles.ratingText}>★ {product.rating}</Text>
          </View>
        </View>

        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.price}>{formatPrice(product.price)}</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.addBtn}
        activeOpacity={0.85}
        onPress={() => dispatch(addToCart(product))}
      >
        <Text style={styles.addBtnText}>
          {inCartItem ? `+ Thêm (${inCartItem.quantity})` : '+ Thêm vào giỏ'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    margin: 6,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  thumbBox: {
    height: 110,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    position: 'relative',
  },
  thumbIcon: {
    fontSize: 48,
  },
  ratingTag: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  ratingText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#D97706',
  },
  category: {
    fontSize: 11,
    fontWeight: '700',
    color: '#6B7280',
    textTransform: 'uppercase',
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
    marginTop: 4,
    minHeight: 38,
  },
  price: {
    fontSize: 15,
    fontWeight: '800',
    color: '#4F46E5',
    marginVertical: 6,
  },
  addBtn: {
    backgroundColor: '#4F46E5',
    paddingVertical: 9,
    borderRadius: 10,
    alignItems: 'center',
  },
  addBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
});