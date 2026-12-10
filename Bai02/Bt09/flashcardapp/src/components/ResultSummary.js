import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
} from 'react-native';

const CONFETTI_ITEMS = [
  { left: '10%', color: '#4F46E5', delay: 0 },
  { left: '25%', color: '#10B981', delay: 150 },
  { left: '42%', color: '#F59E0B', delay: 80 },
  { left: '60%', color: '#EC4899', delay: 220 },
  { left: '78%', color: '#3B82F6', delay: 50 },
  { left: '90%', color: '#EF4444', delay: 180 },
];

export default function ResultSummary({
  deckTitle,
  totalCards,
  rememberedCount,
  reviewCount,
  onRestartAll,
  onReviewOnly,
  onBackToDecks,
}) {
  const scaleAnim = useRef(new Animated.Value(0.4)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const trophyBounce = useRef(new Animated.Value(0)).current;
  const confettiAnims = useRef(
    CONFETTI_ITEMS.map(() => new Animated.Value(0))
  ).current;

  useEffect(() => {
    const mainAnim = Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 5,
        tension: 60,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 450,
        useNativeDriver: true,
      }),
    ]);

    const bounceAnim = Animated.loop(
      Animated.sequence([
        Animated.timing(trophyBounce, {
          toValue: -10,
          duration: 550,
          useNativeDriver: true,
        }),
        Animated.timing(trophyBounce, {
          toValue: 0,
          duration: 550,
          useNativeDriver: true,
        }),
      ])
    );

    const confettiLoops = confettiAnims.map((anim, index) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(CONFETTI_ITEMS[index].delay),
          Animated.timing(anim, {
            toValue: 1,
            duration: 1800,
            useNativeDriver: true,
          }),
        ])
      )
    );

    mainAnim.start();
    bounceAnim.start();
    confettiLoops.forEach((loop) => loop.start());

    return () => {
      mainAnim.stop();
      bounceAnim.stop();
      confettiLoops.forEach((loop) => loop.stop());
    };
  }, []);

  return (
    <View style={styles.wrapper}>
      <View style={styles.confettiLayer} pointerEvents="none">
        {CONFETTI_ITEMS.map((item, idx) => {
          const translateY = confettiAnims[idx].interpolate({
            inputRange: [0, 1],
            outputRange: [-20, 320],
          });
          const opacity = confettiAnims[idx].interpolate({
            inputRange: [0, 0.2, 0.85, 1],
            outputRange: [0, 1, 1, 0],
          });
          return (
            <Animated.View
              key={idx}
              style={[
                styles.confettiDot,
                {
                  left: item.left,
                  backgroundColor: item.color,
                  opacity,
                  transform: [{ translateY }],
                },
              ]}
            />
          );
        })}
      </View>

      <Animated.View
        style={[
          styles.container,
          { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
        ]}
      >
        <Animated.Text
          style={[styles.trophy, { transform: [{ translateY: trophyBounce }] }]}
        >
          🎉
        </Animated.Text>

        <Text style={styles.title}>Hoàn thành bộ từ!</Text>
        <Text style={styles.subtitle}>{deckTitle}</Text>

        <View style={styles.statsBox}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{totalCards}</Text>
            <Text style={styles.statLabel}>Tổng số thẻ</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: '#059669' }]}>
              {rememberedCount}
            </Text>
            <Text style={styles.statLabel}>Đã nhớ</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: '#D97706' }]}>
              {reviewCount}
            </Text>
            <Text style={styles.statLabel}>Cần ôn tập</Text>
          </View>
        </View>

        {reviewCount > 0 && (
          <TouchableOpacity style={styles.reviewBtn} onPress={onReviewOnly}>
            <Text style={styles.reviewBtnText}>
              Ôn lại {reviewCount} từ cần ôn tập
            </Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity style={styles.primaryBtn} onPress={onRestartAll}>
          <Text style={styles.primaryBtnText}>Học lại toàn bộ từ đầu</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryBtn} onPress={onBackToDecks}>
          <Text style={styles.secondaryBtnText}>Chọn bộ từ vựng khác</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  confettiLayer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 10,
  },
  confettiDot: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  trophy: {
    fontSize: 60,
    marginBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#111827',
  },
  subtitle: {
    fontSize: 15,
    color: '#6B7280',
    marginTop: 4,
    marginBottom: 20,
  },
  statsBox: {
    flexDirection: 'row',
    width: '100%',
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
    paddingVertical: 16,
    marginBottom: 22,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 22,
    fontWeight: '800',
    color: '#111827',
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  reviewBtn: {
    width: '100%',
    backgroundColor: '#FEF3C7',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 10,
  },
  reviewBtnText: {
    color: '#B45309',
    fontWeight: '700',
    fontSize: 15,
  },
  primaryBtn: {
    width: '100%',
    backgroundColor: '#4F46E5',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 10,
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },
  secondaryBtn: {
    width: '100%',
    backgroundColor: '#E5E7EB',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  secondaryBtnText: {
    color: '#1F2937',
    fontWeight: '700',
    fontSize: 15,
  },
});