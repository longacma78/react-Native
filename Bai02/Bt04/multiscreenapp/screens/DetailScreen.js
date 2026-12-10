import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function DetailScreen({ route, navigation }) {
  const { item } = route.params;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Phần đầu hiển thị Icon và Tiêu đề */}
      <View style={[styles.headerBanner, { backgroundColor: item.color }]}>
        <View style={styles.bigIconCircle}>
          <Ionicons name={item.icon} size={42} color={item.color} />
        </View>
        <Text style={styles.badge}>{item.category}</Text>
        <Text style={styles.title}>{item.title}</Text>
      </View>

      {/* Thông tin thời lượng & trình độ */}
      <View style={styles.metaContainer}>
        <View style={styles.metaCard}>
          <Ionicons name="time-outline" size={20} color="#4F46E5" />
          <Text style={styles.metaValue}>{item.duration}</Text>
          <Text style={styles.metaLabel}>Thời lượng</Text>
        </View>
        <View style={styles.metaCard}>
          <Ionicons name="bar-chart-outline" size={20} color="#059669" />
          <Text style={styles.metaValue}>{item.level}</Text>
          <Text style={styles.metaLabel}>Cấp độ</Text>
        </View>
      </View>

      {/* Mô tả chi tiết */}
      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Mô tả chi tiết</Text>
        <Text style={styles.description}>{item.fullDesc}</Text>
      </View>

      {/* Nội dung bài học */}
      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Nội dung chính</Text>
        {item.lessons.map((lesson, index) => (
          <View key={index} style={styles.lessonRow}>
            <Ionicons name="checkmark-circle" size={18} color="#10B981" />
            <Text style={styles.lessonText}>{lesson}</Text>
          </View>
        ))}
      </View>

      {/* Nút quay lại theo yêu cầu đề bài */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={20} color="#FFFFFF" />
        <Text style={styles.backButtonText}>Quay lại</Text>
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
  headerBanner: {
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
  },
  bigIconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  badge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    color: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  metaContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  metaCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    marginHorizontal: 4,
    elevation: 2,
  },
  metaValue: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 6,
  },
  metaLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 21,
  },
  lessonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  lessonText: {
    fontSize: 14,
    color: '#374151',
    marginLeft: 8,
    flex: 1,
  },
  backButton: {
    flexDirection: 'row',
    backgroundColor: '#4F46E5',
    paddingVertical: 14,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});