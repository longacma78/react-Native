import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const FEATURED_ITEM = {
  id: '1',
  title: 'React Native Cơ bản & Nâng cao',
  category: 'Mobile App',
  duration: '12 buổi',
  level: 'Cơ bản',
  icon: 'phone-portrait-outline',
  color: '#4F46E5',
  shortDesc: 'Xây dựng ứng dụng đa nền tảng iOS & Android với React Native.',
  fullDesc:
    'Khóa học giúp bạn nắm vững Flexbox, Core Components, State/Props, xử lý sự kiện và xây dựng ứng dụng nhiều màn hình với React Navigation.',
  lessons: [
    'Bài 1: Tổng quan React Native & Expo',
    'Bài 2: JSX, Props và State',
    'Bài 3: Thiết kế giao diện với Flexbox',
    'Bài 4: Điều hướng nhiều màn hình (Stack & Tab)',
  ],
};

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Banner chào mừng */}
      <View style={styles.heroCard}>
        <Ionicons name="layers-outline" size={42} color="#FFFFFF" />
        <Text style={styles.heroTitle}>MultiScreenApp</Text>
        <Text style={styles.heroSubtitle}>
          Ứng dụng thực hành React Navigation (Stack & Bottom Tabs)
        </Text>
      </View>

      {/* Thống kê nhanh */}
      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Ionicons name="albums-outline" size={24} color="#4F46E5" />
          <Text style={styles.statNumber}>4</Text>
          <Text style={styles.statLabel}>Màn hình</Text>
        </View>
        <View style={styles.statBox}>
          <Ionicons name="book-outline" size={24} color="#059669" />
          <Text style={styles.statNumber}>6</Text>
          <Text style={styles.statLabel}>Khóa học</Text>
        </View>
        <View style={styles.statBox}>
          <Ionicons name="git-branch-outline" size={24} color="#D97706" />
          <Text style={styles.statNumber}>2</Text>
          <Text style={styles.statLabel}>Navigator</Text>
        </View>
      </View>

      {/* Mục nổi bật - Bấm để mở thẳng DetailScreen */}
      <Text style={styles.sectionTitle}>Mục nổi bật</Text>
      <TouchableOpacity
        style={styles.featuredCard}
        activeOpacity={0.85}
        onPress={() => navigation.navigate('Detail', { item: FEATURED_ITEM })}
      >
        <View style={[styles.iconCircle, { backgroundColor: FEATURED_ITEM.color }]}>
          <Ionicons name={FEATURED_ITEM.icon} size={26} color="#FFFFFF" />
        </View>
        <View style={styles.featuredInfo}>
          <Text style={styles.featuredCategory}>{FEATURED_ITEM.category}</Text>
          <Text style={styles.featuredTitle}>{FEATURED_ITEM.title}</Text>
          <Text style={styles.featuredDesc} numberOfLines={2}>
            {FEATURED_ITEM.shortDesc}
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={22} color="#9CA3AF" />
      </TouchableOpacity>

      {/* Nút chuyển sang Tab Danh sách */}
      <TouchableOpacity
        style={styles.primaryButton}
        onPress={() => navigation.navigate('ListTab')}
      >
        <Ionicons name="list-outline" size={20} color="#FFFFFF" />
        <Text style={styles.primaryButtonText}>Xem toàn bộ danh sách</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  content: {
    padding: 16,
  },
  heroCard: {
    backgroundColor: '#4F46E5',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 10,
  },
  heroSubtitle: {
    fontSize: 14,
    color: '#E0E7FF',
    textAlign: 'center',
    marginTop: 6,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    marginHorizontal: 4,
    elevation: 2,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 6,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 10,
  },
  featuredCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 20,
    elevation: 2,
  },
  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  featuredInfo: {
    flex: 1,
  },
  featuredCategory: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4F46E5',
  },
  featuredTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
    marginVertical: 2,
  },
  featuredDesc: {
    fontSize: 13,
    color: '#6B7280',
  },
  primaryButton: {
    flexDirection: 'row',
    backgroundColor: '#111827',
    paddingVertical: 14,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});