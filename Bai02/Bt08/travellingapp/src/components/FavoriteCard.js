import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';

export default function FavoriteCard({ item, onPress, onRemoveFavorite }) {
  return (
    <View style={styles.card}>
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          styles.mainArea,
          pressed && styles.pressed,
        ]}
      >
        <Image source={{ uri: item.image }} style={styles.thumb} />

        <View style={styles.info}>
          <Text style={styles.category}>{item.category} • ⭐ {item.rating}</Text>
          <Text style={styles.name} numberOfLines={1}>
            {item.name}
          </Text>
          <Text style={styles.location} numberOfLines={1}>
            📍 {item.location}
          </Text>
          <Text style={styles.price}>{item.price}</Text>
        </View>
      </Pressable>

      <Pressable
        onPress={() => onRemoveFavorite(item.id)}
        style={({ pressed }) => [
          styles.removeBtn,
          pressed && styles.pressed,
        ]}
      >
        <Text style={styles.removeIcon}>💔</Text>
        <Text style={styles.removeLabel}>Bỏ</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 10,
    marginBottom: 12,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  mainArea: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.78,
  },
  thumb: {
    width: 82,
    height: 82,
    borderRadius: 12,
    backgroundColor: '#E2E8F0',
    marginRight: 12,
  },
  info: {
    flex: 1,
    paddingRight: 8,
  },
  category: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0F766E',
    marginBottom: 2,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 2,
  },
  location: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 4,
  },
  price: {
    fontSize: 14,
    fontWeight: '800',
    color: '#E11D48',
  },
  removeBtn: {
    backgroundColor: '#FEF2F2',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeIcon: {
    fontSize: 16,
  },
  removeLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#DC2626',
    marginTop: 2,
  },
});