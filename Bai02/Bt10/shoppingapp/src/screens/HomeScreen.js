import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { PRODUCTS } from '../data/productData';
import ProductCard from '../components/ProductCard';
import CartBadge from '../components/CartBadge';

export default function HomeScreen({ onSelectProduct, onOpenCart }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>ShoppingApp</Text>
          <Text style={styles.subtitle}>
            Danh sách {PRODUCTS.length} sản phẩm công nghệ
          </Text>
        </View>
        <CartBadge onPress={onOpenCart} />
      </View>

      <FlatList
        data={PRODUCTS}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={({ item }) => (
          <ProductCard product={item} onPressDetail={onSelectProduct} />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 14,
    paddingTop: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 6,
    marginBottom: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#111827',
  },
  subtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  listContent: {
    paddingBottom: 24,
  },
});