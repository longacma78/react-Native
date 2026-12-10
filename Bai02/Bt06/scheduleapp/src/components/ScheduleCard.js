import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ScheduleCard({ item }) {
  return (
    <View style={styles.card}>
      <View style={[styles.colorBar, { backgroundColor: item.color }]} />

      <View style={styles.content}>
        <View style={styles.topRow}>
          <View style={[styles.codeBadge, { backgroundColor: item.bgColor }]}>
            <Text style={[styles.codeText, { color: item.color }]}>
              {item.code}
            </Text>
          </View>

          <View style={[styles.timePill, { backgroundColor: item.bgColor }]}>
            <Text style={[styles.timeText, { color: item.color }]}>
              🕒 {item.time}
            </Text>
          </View>
        </View>

        <Text style={styles.subject}>{item.subject}</Text>

        <View style={styles.divider} />

        <View style={styles.metaRow}>
          <Text style={styles.metaText}>📍 {item.room}</Text>
          <Text style={styles.metaText}>👤 {item.lecturer}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 12,
    overflow: 'hidden',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  colorBar: {
    width: 6,
  },
  content: {
    flex: 1,
    padding: 14,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  codeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  codeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  timePill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  timeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  subject: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 10,
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginBottom: 10,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  metaText: {
    fontSize: 13,
    color: '#475569',
    fontWeight: '500',
    marginRight: 10,
    marginTop: 2,
  },
});