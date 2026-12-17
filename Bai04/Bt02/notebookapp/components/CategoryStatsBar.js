import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function CategoryStatsBar({
  categories,
  categoryCounts,
  totalCount,
  selectedCategory,
  onSelectCategory,
}) {
  const items = ['Tất cả', ...categories];

  return (
    <View style={styles.wrapper}>
      <Text style={styles.title}>📊 Thống kê theo danh mục</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollRow}
      >
        {items.map((cat) => {
          const isAll = cat === 'Tất cả';
          const count = isAll ? totalCount : categoryCounts[cat] || 0;
          const active = selectedCategory === cat;

          return (
            <TouchableOpacity
              key={cat}
              style={[styles.chip, active && styles.chipActive]}
              onPress={() => onSelectCategory(cat)}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>
                {cat} ({count})
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 10,
  },
  title: {
    fontSize: 13,
    fontWeight: '700',
    color: '#334155',
    marginBottom: 6,
  },
  scrollRow: {
    gap: 8,
    paddingRight: 8,
  },
  chip: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  chipActive: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1E293B',
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
});