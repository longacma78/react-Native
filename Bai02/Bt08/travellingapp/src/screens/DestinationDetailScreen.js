import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';

export default function DestinationDetailScreen({
  destination,
  isFavorite,
  onToggleFavorite,
  onBack,
}) {
  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Image source={{ uri: destination.image }} style={styles.heroImage} />

        <View style={styles.content}>
          <View style={styles.badgeRow}>
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>{destination.category}</Text>
            </View>
            <Text style={styles.rating}>⭐ {destination.rating} / 5.0</Text>
          </View>

          <Text style={styles.title}>{destination.name}</Text>
          <Text style={styles.location}>📍 {destination.location}</Text>
          <Text style={styles.price}>
            {destination.price}{' '}
            <Text style={styles.duration}>• ⏱ {destination.duration}</Text>
          </Text>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>Giới thiệu địa điểm</Text>
          <Text style={styles.description}>{destination.description}</Text>

          <Text style={styles.sectionTitle}>Trải nghiệm nổi bật</Text>
          {destination.highlights.map((item, index) => (
            <View key={index} style={styles.highlightRow}>
              <Text style={styles.checkIcon}>✅</Text>
              <Text style={styles.highlightText}>{item}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          onPress={onBack}
          style={({ pressed }) => [styles.backBtn, pressed && styles.pressed]}
        >
          <Text style={styles.backText}>← Quay lại</Text>
        </Pressable>

        <Pressable
          onPress={() => onToggleFavorite(destination.id)}
          style={({ pressed }) => [
            styles.favBtn,
            isFavorite && styles.favBtnActive,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.favBtnText}>
            {isFavorite ? '❤️ Đã yêu thích' : '🤍 Thêm yêu thích'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  heroImage: {
    width: '100%',
    height: 235,
    backgroundColor: '#E2E8F0',
  },
  content: {
    padding: 20,
  },
  badgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  categoryBadge: {
    backgroundColor: '#CCFBF1',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 8,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F766E',
  },
  rating: {
    fontSize: 14,
    fontWeight: '700',
    color: '#D97706',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 4,
  },
  location: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 10,
  },
  price: {
    fontSize: 20,
    fontWeight: '800',
    color: '#E11D48',
  },
  duration: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569',
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 18,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 22,
    marginBottom: 18,
  },
  highlightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  checkIcon: {
    fontSize: 14,
    marginRight: 8,
  },
  highlightText: {
    fontSize: 14,
    color: '#334155',
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
  },
  backBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    marginRight: 10,
  },
  backText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#334155',
  },
  favBtn: {
    flex: 1.6,
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: '#0F766E',
    alignItems: 'center',
  },
  favBtnActive: {
    backgroundColor: '#E11D48',
  },
  favBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  pressed: {
    opacity: 0.85,
  },
});