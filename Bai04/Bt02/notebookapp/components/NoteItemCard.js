import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { formatDateTime } from '../utils/notesFileStorage';

const CATEGORY_COLORS = {
  'Học tập': { bg: '#DBEAFE', text: '#1D4ED8' },
  'Công việc': { bg: '#FEF3C7', text: '#B45309' },
  'Cá nhân': { bg: '#DCFCE7', text: '#15803D' },
  'Ý tưởng': { bg: '#F3E8FF', text: '#7E22CE' },
};

export default function NoteItemCard({ note, onEdit, onDelete }) {
  const catStyle = CATEGORY_COLORS[note.category] || {
    bg: '#E2E8F0',
    text: '#334155',
  };

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Text style={styles.codeBadge}>Mã: {note.id}</Text>
        <View style={[styles.catBadge, { backgroundColor: catStyle.bg }]}>
          <Text style={[styles.catText, { color: catStyle.text }]}>
            {note.category}
          </Text>
        </View>
      </View>

      <Text style={styles.title}>{note.title}</Text>
      <Text style={styles.content} numberOfLines={3}>
        {note.content}
      </Text>

      <Text style={styles.dateText}>
        🕒 Cập nhật: {formatDateTime(note.updatedAt)}
      </Text>

      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.btn, styles.editBtn]}
          onPress={() => onEdit(note)}
        >
          <Text style={styles.editText}>✏️ Sửa</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.btn, styles.deleteBtn]}
          onPress={() => onDelete(note)}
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
  codeBadge: {
    fontSize: 12,
    fontWeight: '700',
    color: '#475569',
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  catBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  catText: {
    fontSize: 12,
    fontWeight: '700',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 4,
  },
  content: {
    fontSize: 14,
    color: '#334155',
    lineHeight: 20,
    marginBottom: 8,
  },
  dateText: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 10,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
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