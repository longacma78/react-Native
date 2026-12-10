import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import FavoriteCard from '../components/FavoriteCard';
import { DESTINATIONS } from '../data/travelData';

export default function FavoritesScreen({
  favoriteIds,
  onToggleFavorite,
  onOpenDetail,
}) {
  const favoriteList = DESTINATIONS.filter((item) =>
    favoriteIds.includes(item.id)
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={favoriteList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <FavoriteCard
            item={item}
            onPress={() => onOpenDetail(item)}
            onRemoveFavorite={onToggleFavorite}
          />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.headerRow}>
            <Text style={styles.title}>Địa điểm đã lưu</Text>
            <Text style={styles.count}>{favoriteList.length} mục</Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyIcon}>🗺️</Text>
            <Text style={styles.emptyTitle}>Chưa có địa điểm yêu thích</Text>
            <Text style={styles.emptySub}>
              Hãy nhấn biểu tượng ❤️ ở Trang chủ để lưu những địa điểm bạn muốn ghé thăm nhé!
            </Text>
          </View>
        }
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
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
  },
  count: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F766E',
  },
  emptyBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingVertical: 44,
    paddingHorizontal: 24,
    alignItems: 'center',
    marginTop: 10,
  },
  emptyIcon: {
    fontSize: 40,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 6,
  },
  emptySub: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 20,
  },
});