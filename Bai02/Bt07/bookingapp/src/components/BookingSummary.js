import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function BookingSummary({
  service,
  selectedDate,
  selectedTime,
  customerName,
  isConfirmed,
}) {
  return (
    <View style={styles.card}>
      <View style={styles.serviceHeader}>
        <Image source={{ uri: service.image }} style={styles.thumb} />
        <View style={styles.serviceInfo}>
          <Text style={styles.category}>{service.category}</Text>
          <Text style={styles.serviceName}>{service.name}</Text>
          <Text style={styles.price}>
            {service.priceText} • {service.duration}
          </Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.row}>
        <Text style={styles.label}>👤 Khách hàng</Text>
        <Text style={styles.value}>{customerName}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>📅 Ngày hẹn</Text>
        <Text style={styles.value}>{selectedDate.fullDate}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>🕒 Giờ hẹn</Text>
        <Text style={styles.value}>{selectedTime}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>📌 Trạng thái</Text>
        <View
          style={[
            styles.statusBadge,
            isConfirmed ? styles.statusConfirmed : styles.statusPending,
          ]}
        >
          <Text
            style={[
              styles.statusText,
              isConfirmed ? styles.statusTextConfirmed : styles.statusTextPending,
            ]}
          >
            {isConfirmed ? 'Đã xác nhận' : 'Chờ xác nhận'}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
  },
  serviceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  thumb: {
    width: 72,
    height: 72,
    borderRadius: 14,
    backgroundColor: '#E2E8F0',
    marginRight: 14,
  },
  serviceInfo: {
    flex: 1,
  },
  category: {
    fontSize: 12,
    fontWeight: '700',
    color: '#4F46E5',
    marginBottom: 3,
  },
  serviceName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 4,
  },
  price: {
    fontSize: 14,
    fontWeight: '700',
    color: '#E11D48',
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
  value: {
    fontSize: 14,
    color: '#0F172A',
    fontWeight: '700',
    maxWidth: '60%',
    textAlign: 'right',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  statusPending: {
    backgroundColor: '#FEF3C7',
  },
  statusConfirmed: {
    backgroundColor: '#DCFCE7',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
  },
  statusTextPending: {
    color: '#B45309',
  },
  statusTextConfirmed: {
    color: '#15803D',
  },
});