import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function StudyControls({
  onPrev,
  onNext,
  onRemembered,
  onNeedReview,
  canPrev,
  currentStatus,
}) {
  return (
    <View style={styles.container}>
      {/* Nút đánh dấu Đã nhớ / Cần ôn tập */}
      <View style={styles.row}>
        <TouchableOpacity
          style={[
            styles.btn,
            styles.reviewBtn,
            currentStatus === 'review' && styles.reviewBtnActive,
          ]}
          onPress={onNeedReview}
        >
          <Text style={styles.reviewText}>Cần ôn tập</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.btn,
            styles.rememberBtn,
            currentStatus === 'remembered' && styles.rememberBtnActive,
          ]}
          onPress={onRemembered}
        >
          <Text style={styles.rememberText}>Đã nhớ</Text>
        </TouchableOpacity>
      </View>

      {/* Nút điều hướng Quay lại / Tiếp theo */}
      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.navBtn, !canPrev && styles.disabledBtn]}
          onPress={onPrev}
          disabled={!canPrev}
        >
          <Text style={[styles.navText, !canPrev && styles.disabledText]}>
            Quay lại
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.navBtn, styles.nextBtn]}
          onPress={onNext}
        >
          <Text style={[styles.navText, styles.nextText]}>Tiếp theo</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  btn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    borderWidth: 1.5,
  },
  reviewBtn: {
    backgroundColor: '#FFFBEB',
    borderColor: '#F59E0B',
  },
  reviewBtnActive: {
    backgroundColor: '#FEF3C7',
    borderWidth: 2.5,
  },
  reviewText: {
    color: '#B45309',
    fontWeight: '700',
    fontSize: 15,
  },
  rememberBtn: {
    backgroundColor: '#ECFDF5',
    borderColor: '#10B981',
  },
  rememberBtnActive: {
    backgroundColor: '#D1FAE5',
    borderWidth: 2.5,
  },
  rememberText: {
    color: '#047857',
    fontWeight: '700',
    fontSize: 15,
  },
  navBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    backgroundColor: '#E5E7EB',
  },
  nextBtn: {
    backgroundColor: '#111827',
  },
  disabledBtn: {
    opacity: 0.45,
  },
  navText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F2937',
  },
  nextText: {
    color: '#FFFFFF',
  },
  disabledText: {
    color: '#6B7280',
  },
});