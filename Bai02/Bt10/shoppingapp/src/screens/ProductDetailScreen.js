import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import CartBadge from '../components/CartBadge';
import ProductDetail from '../components/ProductDetail';

export default function ProductDetailScreen({ product, onBack, onOpenCart }) {
  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.backText}>← Sản phẩm</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Chi tiết sản phẩm</Text>
        <CartBadge onPress={onOpenCart} />
      </View>

      <ProductDetail product={product} onGoToCart={onOpenCart} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 12,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  backText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#4F46E5',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
});