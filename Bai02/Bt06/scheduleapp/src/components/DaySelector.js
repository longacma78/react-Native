import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function DaySelector({
  days,
  selectedDay,
  onSelectDay,
  scheduleData,
}) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.row}>
        {days.map((day) => {
          const isSelected = day.key === selectedDay;
          const hasClass = (scheduleData[day.key] || []).length > 0;

          return (
            <TouchableOpacity
              key={day.key}
              activeOpacity={0.75}
              onPress={() => onSelectDay(day.key)}
              style={[styles.dayButton, isSelected && styles.dayButtonActive]}
            >
              <Text
                style={[styles.dayLabel, isSelected && styles.dayLabelActive]}
              >
                {day.shortLabel}
              </Text>
              <Text
                style={[styles.dateText, isSelected && styles.dateTextActive]}
              >
                {day.date.slice(0, 2)}
              </Text>
              <View
                style={[
                  styles.dot,
                  hasClass
                    ? isSelected
                      ? styles.dotActive
                      : styles.dotHasClass
                    : styles.dotEmpty,
                ]}
              />
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 16,
    marginTop: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    padding: 6,
    borderRadius: 16,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  dayButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 12,
    marginHorizontal: 2,
  },
  dayButtonActive: {
    backgroundColor: '#2563EB',
    elevation: 3,
  },
  dayLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#475569',
  },
  dayLabelActive: {
    color: '#FFFFFF',
  },
  dateText: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 2,
  },
  dateTextActive: {
    color: '#DBEAFE',
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    marginTop: 5,
  },
  dotHasClass: {
    backgroundColor: '#2563EB',
  },
  dotActive: {
    backgroundColor: '#FFFFFF',
  },
  dotEmpty: {
    backgroundColor: 'transparent',
  },
});