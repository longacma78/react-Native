import React from 'react';
import { ScrollView, Pressable, Text, StyleSheet, View } from 'react-native';

export default function CategoryList({
  categories,
  selectedCategory,
  onSelectCategory,
}) {
  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {categories.map((category) => {
          const isActive = category === selectedCategory;
          return (
            <Pressable
              key={category}
              onPress={() => onSelectCategory(category)}
              style={({ pressed }) => [
                styles.chip,
                isActive && styles.chipActive,
                pressed && styles.chipPressed,
              ]}
            >
              <Text style={[styles.text, isActive && styles.textActive]}>
                {category}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 14,
  },
  scrollContent: {
    paddingRight: 8,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    marginRight: 8,
  },
  chipActive: {
    backgroundColor: '#0F766E',
    borderColor: '#0F766E',
  },
  chipPressed: {
    opacity: 0.8,
  },
  text: {
    fontSize: 13,
    fontWeight: '700',
    color: '#475569',
  },
  textActive: {
    color: '#FFFFFF',
  },
});