import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';
import DateSelector from '../components/DateSelector';
import TimeSlot from '../components/TimeSlot';
import { AVAILABLE_DATES, TIME_SLOTS } from '../data/servicesData';

export default function BookingScreen({ route, navigation }) {
  const { service } = route.params;

  const [selectedDate, setSelectedDate] = useState(AVAILABLE_DATES[0]);
  const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[0]);
  const [customerName, setCustomerName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleConfirm = () => {
    if (!customerName.trim()) {
      setErrorMsg('Vui lòng nhập tên khách hàng trước khi xác nhận!');
      return;
    }

    setErrorMsg('');
    navigation.navigate('ConfirmationScreen', {
      service,
      selectedDate,
      selectedTime,
      customerName: customerName.trim(),
    });
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Dịch vụ đã chọn */}
        <View style={styles.selectedServiceBox}>
          <Text style={styles.boxTag}>Dịch vụ đang đặt</Text>
          <Text style={styles.serviceName}>{service.name}</Text>
          <Text style={styles.serviceMeta}>
            {service.priceText} • ⏱ {service.duration}
          </Text>
        </View>

        {/* Chọn ngày */}
        <DateSelector
          dates={AVAILABLE_DATES}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
        />

        {/* Chọn giờ */}
        <TimeSlot
          slots={TIME_SLOTS}
          selectedTime={selectedTime}
          onSelectTime={setSelectedTime}
        />

        {/* Nhập tên khách hàng */}
        <View style={styles.inputWrapper}>
          <Text style={styles.label}>👤 Tên khách hàng</Text>
          <TextInput
            value={customerName}
            onChangeText={(text) => {
              setCustomerName(text);
              if (errorMsg) setErrorMsg('');
            }}
            placeholder="Nhập họ và tên của bạn..."
            placeholderTextColor="#94A3B8"
            style={[styles.input, errorMsg ? styles.inputError : null]}
          />
          {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}
        </View>
      </ScrollView>

      {/* Nút quay lại & Xác nhận */}
      <View style={styles.footer}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={({ pressed }) => [
            styles.backBtn,
            pressed && styles.btnPressed,
          ]}
        >
          <Text style={styles.backBtnText}>← Quay lại</Text>
        </Pressable>

        <Pressable
          onPress={handleConfirm}
          style={({ pressed }) => [
            styles.confirmBtn,
            pressed && styles.btnPressed,
          ]}
        >
          <Text style={styles.confirmBtnText}>Xác nhận</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContent: {
    padding: 18,
    paddingBottom: 28,
  },
  selectedServiceBox: {
    backgroundColor: '#EEF2FF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    borderLeftWidth: 5,
    borderLeftColor: '#4F46E5',
  },
  boxTag: {
    fontSize: 12,
    fontWeight: '700',
    color: '#4F46E5',
    marginBottom: 4,
  },
  serviceName: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 4,
  },
  serviceMeta: {
    fontSize: 13,
    fontWeight: '600',
    color: '#475569',
  },
  inputWrapper: {
    marginBottom: 12,
  },
  label: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#0F172A',
  },
  inputError: {
    borderColor: '#EF4444',
  },
  errorText: {
    color: '#EF4444',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 6,
  },
  footer: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  backBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    marginRight: 10,
  },
  backBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#334155',
  },
  confirmBtn: {
    flex: 2,
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: '#4F46E5',
    alignItems: 'center',
  },
  confirmBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  btnPressed: {
    opacity: 0.85,
  },
});