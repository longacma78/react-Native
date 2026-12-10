import React, { useState, useMemo } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import CategoryList from '../components/CategoryList';
import DestinationCard from '../components/DestinationCard';
import { CATEGORIES, DESTINATIONS } from '../data/travelData';

export default function HomeScreen({
  favoriteIds,
  onToggleFavorite,
  onOpenDetail,
}) {
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');

  const filteredDestinations = useMemo(() => {
    if (selectedCategory === 'Tất cả') return DESTINATIONS;
    return DESTINATIONS.filter((d) => d.category === selectedCategory);
  }, [selectedCategory]);

  const renderHeader = () => (
    <View>
      {/* Banner du lịch nổi bật */}
      <View style={styles.banner}>
        <View style={styles.bannerBadge}>
          <Text style={styles.bannerBadgeText}>🌴 KHÁM PHÁ VIỆT NAM</Text>
        </View>
        <Text style={styles.bannerTitle}>Hành trình mới, trải nghiệm mới</Text>
        <Text style={styles.bannerSub}>
          Hơn 6 điểm đến hấp dẫn từ biển đảo đến núi rừng đang chờ bạn khám phá.
        </Text>
      </View>

      {/* Danh mục lọc địa điểm */}
      <CategoryList
        categories={CATEGORIES}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Địa điểm nổi bật</Text>
        <Text style={styles.sectionCount}>
          {filteredDestinations.length} địa điểm
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredDestinations}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        renderItem={({ item }) => (
          <DestinationCard
            item={item}
            isFavorite={favoriteIds.includes(item.id)}
            onToggleFavorite={onToggleFavorite}
            onPress={() => onOpenDetail(item)}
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
    backgroundColor: '#F1F5F9',
  },
  listContent: {
    padding: 16,
    paddingBottom: 24,
  },
  banner: {
    backgroundColor: '#0D9488',
    borderRadius: 22,
    padding: 20,
    marginBottom: 16,
  },
  bannerBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    marginBottom: 10,
  },
  bannerBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  bannerTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 6,
  },
  bannerSub: {
    fontSize: 13,
    color: '#CCFBF1',
    lineHeight: 19,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0F172A',
  },
  sectionCount: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
  },
});