import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';

export default function ProgressBar({ current, total, color = '#4F46E5' }) {
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const ratio = total > 0 ? current / total : 0;
    Animated.timing(progressAnim, {
      toValue: ratio,
      duration: 350,
      useNativeDriver: false,
    }).start();
  }, [current, total]);

  const widthInterpolate = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
    extrapolate: 'clamp',
  });

  return (
    <View style={styles.container}>
      <View style={styles.textRow}>
        <Text style={styles.label}>Tiến độ học</Text>
        <Text style={[styles.count, { color }]}>
          {current}/{total} thẻ
        </Text>
      </View>
      <View style={styles.track}>
        <Animated.View
          style={[
            styles.fill,
            { width: widthInterpolate, backgroundColor: color },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
  },
  textRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  label: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '600',
  },
  count: {
    fontSize: 14,
    fontWeight: '700',
  },
  track: {
    height: 10,
    backgroundColor: '#E5E7EB',
    borderRadius: 999,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 999,
  },
});