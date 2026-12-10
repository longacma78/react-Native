import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Platform,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import ProgressCard from './components/ProgressCard';
import ActionButton from './components/ActionButton';
import AnimatedMessage from './components/AnimatedMessage';

const TOTAL_STEPS = 4;

export default function App() {
  const [completedSteps, setCompletedSteps] = useState(0);

  const progress = Math.round((completedSteps / TOTAL_STEPS) * 100);
  const isCompleted = completedSteps >= TOTAL_STEPS;

  const handleStepForward = () => {
    if (completedSteps < TOTAL_STEPS) {
      setCompletedSteps((prev) => prev + 1);
    }
  };

  const handleReset = () => {
    setCompletedSteps(0);
  };

  // Nội dung thông báo thay đổi theo tiến độ
  const getMessageContent = () => {
    if (isCompleted) {
      return {
        message: 'Hoàn thành xuất sắc 100%!',
        subMessage:
          'Bạn đã hoàn thành toàn bộ mục tiêu học tập & rèn luyện hôm nay.',
      };
    }
    return {
      message: `Đã ghi nhận chặng ${completedSteps}/${TOTAL_STEPS}!`,
      subMessage: `Bạn đã đạt ${progress}% mục tiêu. Hãy tiếp tục giữ vững phong độ!`,
    };
  };

  const msgContent = getMessageContent();

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="light-content" backgroundColor="#4F46E5" />

      {/* Header */}
      <View style={styles.header}>
        <Ionicons name="rocket-outline" size={22} color="#FFFFFF" />
        <Text style={styles.headerTitle}>AnimateApp • Theo dõi mục tiêu</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionLabel}>MỤC TIÊU HÔM NAY</Text>

        {/* Component 1: Thẻ tiến độ */}
        <ProgressCard
          title="Học lập trình React Native"
          subtitle="Thực hành Component & Animation mỗi ngày 4 chặng"
          progress={progress}
          completedSteps={completedSteps}
          totalSteps={TOTAL_STEPS}
        />

        {/* Component 2: Nút bắt đầu / Tiếp tục */}
        <ActionButton
          title={
            completedSteps === 0
              ? 'Bắt đầu ngay'
              : isCompleted
              ? 'Đã hoàn thành mục tiêu'
              : `Hoàn thành chặng ${completedSteps + 1} (+25%)`
          }
          icon={
            completedSteps === 0
              ? 'play'
              : isCompleted
              ? 'checkmark-done'
              : 'flash'
          }
          color={completedSteps === 0 ? '#4F46E5' : '#2563EB'}
          disabled={isCompleted}
          onPress={handleStepForward}
        />

        {/* Nút làm lại (chỉ hiện khi đã bắt đầu) */}
        {completedSteps > 0 && (
          <ActionButton
            title="Làm lại từ đầu"
            icon="refresh"
            color="#6B7280"
            onPress={handleReset}
          />
        )}

        {/* Component 3: Thông báo có hiệu ứng xuất hiện, di chuyển & phóng to */}
        <AnimatedMessage
          visible={completedSteps > 0}
          isCompleted={isCompleted}
          progress={progress}
          message={msgContent.message}
          subMessage={msgContent.subMessage}
        />
      </ScrollView>
    </View>
  );
}

const TOP_PADDING =
  Platform.OS === 'ios'
    ? 44
    : Platform.OS === 'android'
    ? StatusBar.currentHeight || 24
    : 0;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  header: {
    backgroundColor: '#4F46E5',
    paddingTop: TOP_PADDING,
    height: 56 + TOP_PADDING,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  scroll: {
    flex: 1,
    overflow: 'hidden',
  },
  content: {
    padding: 18,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#6B7280',
    marginBottom: 10,
    letterSpacing: 0.8,
  },
});