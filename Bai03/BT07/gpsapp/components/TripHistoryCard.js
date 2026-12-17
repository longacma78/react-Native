import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import {
  formatDateTime,
  formatDistance,
  formatDuration,
} from '../utils/geoUtils';

export default function TripHistoryCard({ trip, onCopy, onDelete }) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>{trip.name}</Text>
        <Text style={styles.distanceBadge}>
          {formatDistance(trip.totalDistanceKm)}
        </Text>
      </View>

      <Text style={styles.meta}>
        🕒 Bắt đầu: {formatDateTime(trip.startTime)}
      </Text>
      <Text style={styles.meta}>
        🏁 Kết thúc: {formatDateTime(trip.endTime)}
      </Text>
      <Text style={styles.meta}>
        ⏱ Thời lượng: {formatDuration(trip.durationSeconds)} | 📌 Số điểm:{' '}
        {trip.pointsCount}
      </Text>
      <Text style={styles.coords}>
        Điểm đầu: {trip.startCoords.latitude.toFixed(5)},{' '}
        {trip.startCoords.longitude.toFixed(5)}
      </Text>
      <Text style={styles.coords}>
        Điểm cuối: {trip.endCoords.latitude.toFixed(5)},{' '}
        {trip.endCoords.longitude.toFixed(5)}
      </Text>

      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.btn, styles.copyBtn]}
          onPress={() => onCopy(trip)}
        >
          <Text style={styles.copyText}>📋 Sao chép chia sẻ</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.btn, styles.deleteBtn]}
          onPress={() => onDelete(trip)}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  distanceBadge: {
    backgroundColor: '#DBEAFE',
    color: '#1D4ED8',
    fontWeight: '700',
    fontSize: 13,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  meta: {
    fontSize: 13,
    color: '#334155',
    marginBottom: 3,
  },
  coords: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
  },
  btn: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  copyBtn: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  deleteBtn: {
    backgroundColor: '#FEE2E2',
  },
  copyText: {
    color: '#0F172A',
    fontWeight: '600',
    fontSize: 13,
  },
  deleteText: {
    color: '#B91C1C',
    fontWeight: '600',
    fontSize: 13,
  },
});