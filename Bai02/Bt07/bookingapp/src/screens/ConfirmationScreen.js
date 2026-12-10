import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import BookingSummary from '../components/BookingSummary';

export default function ConfirmationScreen({ route, navigation }) {
  const { service, selectedDate, selectedTime, customerName } = route.params;
  const [isConfirmed, setIsConfirmed] = useState(false);

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerBox}>
          <Text style={styles.headerIcon}>{isConfirmed ? '🎉' : '📋'}</Text>
          <Text style={styles.title}>
            {isConfirmed ? 'Đặt lịch thành công!' : 'Thông tin đặt lịch'}
          </Text>
          <Text style={styles.subtitle}>
            {isConfirmed
              ? 'Lịch hẹn của bạn đã được ghi nhận. Hẹn gặp bạn đúng giờ!'
              : 'Vui lòng kiểm tra lại thông tin trước khi hoàn tất đặt lịch.'}
          </Text>
        </View>

        <BookingSummary
          service={service}
          selectedDate={selectedDate}
          selectedTime={selectedTime}
          customerName={customerName}
          isConfirmed={isConfirmed}
        />
      </ScrollView>

      <View style={styles.footer}>
        {!isConfirmed ? (
          <>
            <Pressable
              onPress={() => navigation.goBack()}
              style={({ pressed }) => [
                styles.editBtn,
                pressed && styles.btnPressed,
              ]}
            >
              <Text style={styles.editBtnText}>Thay đổi lịch hẹn</Text>
            </Pressable>

            <Pressable
              onPress={() => setIsConfirmed(true)}
              style={({ pressed }) => [
                styles.doneBtn,
                pressed && styles.btnPressed,
              ]}
            >
              <Text style={styles.doneBtnText}>Hoàn tất đặt lịch</Text>
            </Pressable>
          </>
        ) : (
          <Pressable
            onPress={() => navigation.popToTop()}
            style={({ pressed }) => [
              styles.homeBtn,
              pressed && styles.btnPressed,
            ]}
          >
            <Text style={styles.homeBtnText}>Về trang chủ</Text>
          </Pressable>
        )}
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
  headerBox: {
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 6,
  },
  headerIcon: {
    fontSize: 46,
    marginBottom: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 10,
  },
  footer: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  editBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    marginRight: 10,
  },
  editBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#334155',
  },
  doneBtn: {
    flex: 1.2,
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: '#16A34A',
    alignItems: 'center',
  },
  doneBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  homeBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: '#4F46E5',
    alignItems: 'center',
  },
  homeBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  btnPressed: {
    opacity: 0.85,
  },
});