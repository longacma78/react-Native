import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function StudentItemCard({ student, onEdit, onDelete }) {
  const scoreColor =
    student.score >= 8
      ? '#15803D'
      : student.score >= 6.5
      ? '#1D4ED8'
      : '#B91C1C';

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.leftBadges}>
          <Text style={styles.codeBadge}>{student.code}</Text>
          <Text style={styles.classBadge}>{student.class_name}</Text>
        </View>
        <Text style={[styles.scoreBadge, { color: scoreColor }]}>
          Điểm: {Number(student.score).toFixed(1)}
        </Text>
      </View>

      <Text style={styles.fullname}>{student.fullname}</Text>
      <Text style={styles.info}>✉️ {student.email}</Text>
      <Text style={styles.info}>📞 {student.phone}</Text>

      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.btn, styles.editBtn]}
          onPress={() => onEdit(student)}
        >
          <Text style={styles.editText}>✏️ Sửa</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.btn, styles.deleteBtn]}
          onPress={() => onDelete(student)}
        >
          <Text style={styles.deleteText}>🗑 Xóa</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  leftBadges: {
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
  },
  codeBadge: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F172A',
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  classBadge: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1D4ED8',
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  scoreBadge: {
    fontSize: 14,
    fontWeight: '800',
  },
  fullname: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 4,
  },
  info: {
    fontSize: 13,
    color: '#475569',
    marginBottom: 2,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
  },
  btn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  editBtn: {
    backgroundColor: '#EFF6FF',
  },
  deleteBtn: {
    backgroundColor: '#FEE2E2',
  },
  editText: {
    color: '#1D4ED8',
    fontWeight: '700',
    fontSize: 13,
  },
  deleteText: {
    color: '#B91C1C',
    fontWeight: '700',
    fontSize: 13,
  },
});