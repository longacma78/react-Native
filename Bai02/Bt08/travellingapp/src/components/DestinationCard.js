import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';

export default function DestinationCard({
  item,
  isFavorite,
  onToggleFavorite,
  onPress,
}) {
  return (
    <View style={styles.card}>
      {/* Nút yêu thích đặt tách riêng để không kích hoạt mở chi tiết */}
      <Pressable
        onPress={() => onToggleFavorite(item.id)}
        style={({ pressed }) => [
          styles.favButton,
          pressed && styles.favPressed,
        ]}
      >
        <Text style={styles.favIcon}>{isFavorite ? '❤️' : '🤍'}</Text>
      </Pressable>

      <Pressable
        onPress={onPress}
        style={({ pressed }) => pressed && styles.cardPressed}
      >
        <Image source={{ uri: item.image }} style={styles.image} />

        <View style={styles.content}>
          <View style={styles.topRow}>
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>{item.category}</Text>
            </View>
            <Text style={styles.rating}>⭐ {item.rating}</Text>
          </View>

          <Text style={styles.title}>{item.name}</Text>
          <Text style={styles.location}>📍 {item.location}</Text>

          <View style={styles.bottomRow}>
            <Text style={styles.price}>
              {item.price}{' '}
              <Text style={styles.duration}>/ {item.duration}</Text>
            </Text>
            <View style={styles.detailPill}>
              <Text style={styles.detailText}>Khám phá →</Text>
            </View>
          </View>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    marginBottom: 14,
    overflow: 'hidden',
    position: 'relative',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
  },
  cardPressed: {
    opacity: 0.92,
  },
  favButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    zIndex: 10,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
  favPressed: {
    transform: [{ scale: 0.9 }],
  },
  favIcon: {
    fontSize: 18,
  },
  image: {
    width: '100%',
    height: 165,
    backgroundColor: '#E2E8F0',
  },
  content: {
    padding: 14,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryBadge: {
    backgroundColor: '#CCFBF1',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F766E',
  },
  rating: {
    fontSize: 13,
    fontWeight: '700',
    color: '#D97706',
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 4,
  },
  location: {
    fontSize: 13,
    color: '#64748B',
    marginBottom: 12,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: 16,
    fontWeight: '800',
    color: '#E11D48',
  },
  duration: {
    fontSize: 12,
    fontWeight: '500',
    color: '#64748B',
  },
  detailPill: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
  },
  detailText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F766E',
  },
});