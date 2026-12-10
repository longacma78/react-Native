import React from 'react';
import { View, Text, FlatList, StyleSheet, StatusBar } from 'react-native';
import ServiceCard from '../components/ServiceCard';
import { SERVICES } from '../data/servicesData';

export default function HomeScreen({ navigation }) {
  const renderBanner = () => (
    <View>
      <View style={styles.banner}>
        <View style={styles.bannerTag}>
          <Text style={styles.bannerTagText}>✨ ƯU ĐÃI ĐẶT LỊCH ONLINE</Text>
        </View>
        <Text style={styles.bannerTitle}>BookingApp Spa & Care</Text>
        <Text style={styles.bannerSubtitle}>
          Chọn dịch vụ yêu thích và đặt lịch nhanh chóng chỉ trong 30 giây.
        </Text>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Danh sách dịch vụ</Text>
        <Text style={styles.sectionCount}>{SERVICES.length} dịch vụ</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />
      <FlatList
        data={SERVICES}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderBanner}
        renderItem={({ item }) => (
          <ServiceCard
            service={item}
            onPress={() =>
              navigation.navigate('ServiceDetailScreen', { service: item })
            }
          />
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
    backgroundColor: '#F8FAFC',
  },
  listContent: {
    padding: 16,
    paddingBottom: 28,
  },
  banner: {
    backgroundColor: '#4F46E5',
    borderRadius: 22,
    padding: 20,
    marginBottom: 20,
  },
  bannerTag: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    marginBottom: 10,
  },
  bannerTagText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  bannerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 6,
  },
  bannerSubtitle: {
    fontSize: 14,
    color: '#E0E7FF',
    lineHeight: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
  },
  sectionCount: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
  },
});