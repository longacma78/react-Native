import React from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';

export default function DateSelector({ dates, selectedDate, onSelectDate }) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>📅 Chọn ngày hẹn</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {dates.map((item) => {
          const isSelected = selectedDate?.id === item.id;
          return (
            <Pressable
              key={item.id}
              onPress={() => onSelectDate(item)}
              style={({ pressed }) => [
                styles.chip,
                isSelected && styles.chipActive,
                pressed && styles.chipPressed,
              ]}
            >
              <Text style={[styles.dayText, isSelected && styles.textActive]}>
                {item.dayLabel}
              </Text>
              <Text style={[styles.dateText, isSelected && styles.subTextActive]}>
                {item.dateText}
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
    marginBottom: 18,
  },
  label: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 10,
  },
  scrollContent: {
    paddingRight: 8,
  },
  chip: {
    width: 72,
    paddingVertical: 12,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    marginRight: 10,
  },
  chipActive: {
    backgroundColor: '#4F46E5',
    borderColor: '#4F46E5',
  },
  chipPressed: {
    opacity: 0.85,
  },
  dayText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#334155',
  },
  dateText: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
  },
  textActive: {
    color: '#FFFFFF',
  },
  subTextActive: {
    color: '#E0E7FF',
  },
});