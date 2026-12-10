import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function AnimatedMessage({
  visible,
  isCompleted,
  progress,
  message,
  subMessage,
}) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(28)).current;
  const scaleAnim = useRef(new Animated.Value(0.75)).current;

  useEffect(() => {
    if (visible) {
      fadeAnim.setValue(0);
      slideAnim.setValue(28);
      scaleAnim.setValue(0.75);

      // Kết hợp 3 hiệu ứng: Hiện dần (opacity) + Di chuyển lên (translateY) + Phóng to (scale)
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 350,
          useNativeDriver: Platform.OS !== 'web',
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 350,
          useNativeDriver: Platform.OS !== 'web',
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 5,
          tension: 80,
          useNativeDriver: Platform.OS !== 'web',
        }),
      ]).start();
    } else {
      fadeAnim.setValue(0);
      slideAnim.setValue(28);
      scaleAnim.setValue(0.75);
    }
  }, [visible, isCompleted, progress]);

  if (!visible) {
    return null;
  }

  return (
    <Animated.View
      style={[
        styles.container,
        isCompleted ? styles.completedBox : styles.progressBox,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }, { scale: scaleAnim }],
        },
      ]}
    >
      <View
        style={[
          styles.badgeIcon,
          { backgroundColor: isCompleted ? '#10B981' : '#4F46E5' },
        ]}
      >
        <Ionicons
          name={isCompleted ? 'trophy' : 'sparkles'}
          size={24}
          color="#FFFFFF"
        />
      </View>

      <View style={styles.textBox}>
        <Text
          style={[
            styles.title,
            { color: isCompleted ? '#065F46' : '#312E81' },
          ]}
        >
          {message}
        </Text>
        <Text
          style={[
            styles.subText,
            { color: isCompleted ? '#047857' : '#4338CA' },
          ]}
        >
          {subMessage}
        </Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    marginTop: 8,
    borderWidth: 1.5,
    elevation: 2,
  },
  progressBox: {
    backgroundColor: '#EEF2FF',
    borderColor: '#818CF8',
  },
  completedBox: {
    backgroundColor: '#D1FAE5',
    borderColor: '#10B981',
  },
  badgeIcon: {
    width: 46,
    height: 46,
    borderRadius: 23,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  textBox: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  subText: {
    fontSize: 13,
    marginTop: 3,
    lineHeight: 18,
  },
});