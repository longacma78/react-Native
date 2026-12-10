import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProgressCard({
  title,
  subtitle,
  progress,
  completedSteps,
  totalSteps,
}) {
  const progressAnim = useRef(new Animated.Value(0)).current;
  const cardScaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Hiệu ứng thanh tiến độ chạy mượt đến giá trị mới
    Animated.timing(progressAnim, {
      toValue: progress,
      duration: 450,
      useNativeDriver: false,
    }).start();

    // Hiệu ứng thẻ nảy nhẹ khi tiến độ tăng (> 0)
    if (progress > 0) {
      Animated.sequence([
        Animated.timing(cardScaleAnim, {
          toValue: 1.03,
          duration: 130,
          useNativeDriver: Platform.OS !== 'web',
        }),
        Animated.spring(cardScaleAnim, {
          toValue: 1,
          friction: 5,
          useNativeDriver: Platform.OS !== 'web',
        }),
      ]).start();
    }
  }, [progress]);

  const widthInterpolated = progressAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  const isDone = progress >= 100;

  return (
    <Animated.View
      style={[
        styles.card,
        { transform: [{ scale: cardScaleAnim }] },
        isDone && styles.cardDone,
      ]}
    >
      <View style={styles.topRow}>
        <View
          style={[
            styles.iconBox,
            { backgroundColor: isDone ? '#D1FAE5' : '#EEF2FF' },
          ]}
        >
          <Ionicons
            name={isDone ? 'checkmark-circle' : 'fitness-outline'}
            size={28}
            color={isDone ? '#059669' : '#4F46E5'}
          />
        </View>

        <View style={styles.titleBox}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
        </View>
      </View>

      {/* Thông số tiến độ */}
      <View style={styles.progressHeader}>
        <Text style={styles.stepText}>
          Tiến độ: {completedSteps}/{totalSteps} chặng
        </Text>
        <Text
          style={[
            styles.percentText,
            { color: isDone ? '#059669' : '#4F46E5' },
          ]}
        >
          {progress}%
        </Text>
      </View>

      {/* Thanh tiến độ Animated */}
      <View style={styles.track}>
        <Animated.View
          style={[
            styles.fill,
            {
              width: widthInterpolated,
              backgroundColor: isDone ? '#10B981' : '#4F46E5',
            },
          ]}
        />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    elevation: 3,
  },
  cardDone: {
    borderColor: '#10B981',
    backgroundColor: '#F0FDF4',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  titleBox: {
    flex: 1,
  },
  title: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#111827',
  },
  subtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 3,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  stepText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4B5563',
  },
  percentText: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  track: {
    height: 12,
    backgroundColor: '#E5E7EB',
    borderRadius: 10,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 10,
  },
});