import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ClassStatsBar({
  classes,
  totalStudents,
  selectedClassId,
  onSelectClass,
}) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.title}>
        🏫 Thống kê lớp học ({classes.length} lớp • {totalStudents} sinh viên)
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollRow}
      >
        <TouchableOpacity
          style={[styles.card, selectedClassId === null && styles.cardActive]}
          onPress={() => onSelectClass(null)}
        >
          <Text
            style={[
              styles.className,
              selectedClassId === null && styles.textActive,
            ]}
          >
            Tất cả các lớp
          </Text>
          <Text
            style={[
              styles.metaText,
              selectedClassId === null && styles.metaActive,
            ]}
          >
            Tổng: {totalStudents} SV
          </Text>
        </TouchableOpacity>

        {classes.map((cls) => {
          const active = selectedClassId === cls.id;
          return (
            <TouchableOpacity
              key={cls.id}
              style={[styles.card, active && styles.cardActive]}
              onPress={() => onSelectClass(cls.id)}
            >
              <Text style={[styles.className, active && styles.textActive]}>
                {cls.name}
              </Text>
              <Text style={[styles.metaText, active && styles.metaActive]}>
                {cls.studentCount} SV • ĐTB: {Number(cls.avgScore).toFixed(2)}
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
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    minWidth: 125,
  },
  cardActive: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  className: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
  },
  metaText: {
    fontSize: 12,
    color: '#475569',
    marginTop: 2,
  },
  textActive: {
    color: '#FFFFFF',
  },
  metaActive: {
    color: '#DBEAFE',
  },
});