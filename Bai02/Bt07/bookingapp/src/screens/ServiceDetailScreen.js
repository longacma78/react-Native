import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';

export default function ServiceDetailScreen({ route, navigation }) {
  const { service } = route.params;

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Image source={{ uri: service.image }} style={styles.heroImage} />

        <View style={styles.content}>
          <View style={styles.badgeRow}>
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>{service.category}</Text>
            </View>
            <Text style={styles.duration}>⏱ Thời lượng: {service.duration}</Text>
          </View>

          <Text style={styles.title}>{service.name}</Text>
          <Text style={styles.price}>{service.priceText}</Text>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>Mô tả dịch vụ</Text>
          <Text style={styles.description}>{service.description}</Text>

          <Text style={styles.sectionTitle}>Quyền lợi đi kèm</Text>
          {service.highlights.map((item, idx) => (
            <View key={idx} style={styles.highlightRow}>
              <Text style={styles.checkIcon}>✅</Text>
              <Text style={styles.highlightText}>{item}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={({ pressed }) => [
            styles.backBtn,
            pressed && styles.btnPressed,
          ]}
        >
          <Text style={styles.backBtnText}>Quay lại</Text>
        </Pressable>

        <Pressable
          onPress={() => navigation.navigate('BookingScreen', { service })}
          style={({ pressed }) => [
            styles.bookBtn,
            pressed && styles.btnPressed,
          ]}
        >
          <Text style={styles.bookBtnText}>Đặt lịch ngay</Text>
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
    height: 240,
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
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 8,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#4F46E5',
  },
  duration: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 6,
  },
  price: {
    fontSize: 20,
    fontWeight: '800',
    color: '#E11D48',
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 18,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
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
    borderTopColor: '#F1F5F9',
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
  backBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#334155',
  },
  bookBtn: {
    flex: 2,
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: '#4F46E5',
    alignItems: 'center',
  },
  bookBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  btnPressed: {
    opacity: 0.85,
  },
});