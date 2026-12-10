import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';

export default function ServiceCard({ service, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <Image source={{ uri: service.image }} style={styles.image} />

      <View style={styles.body}>
        <View style={styles.topRow}>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{service.category}</Text>
          </View>
          <Text style={styles.duration}>⏱ {service.duration}</Text>
        </View>

        <Text style={styles.name} numberOfLines={2}>
          {service.name}
        </Text>

        <View style={styles.bottomRow}>
          <Text style={styles.price}>{service.priceText}</Text>
          <View style={styles.detailBtn}>
            <Text style={styles.detailBtnText}>Xem chi tiết →</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    marginBottom: 14,
    overflow: 'hidden',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
  },
  cardPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },
  image: {
    width: '100%',
    height: 150,
    backgroundColor: '#E2E8F0',
  },
  body: {
    padding: 14,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryBadge: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#4F46E5',
  },
  duration: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '600',
  },
  name: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 12,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: 17,
    fontWeight: '800',
    color: '#E11D48',
  },
  detailBtn: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
  },
  detailBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#334155',
  },
});