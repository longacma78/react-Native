import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableWithoutFeedback,
  Animated,
  StyleSheet,
} from 'react-native';

export default function Flashcard({ card, status, accentColor = '#4F46E5' }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const flipAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    setIsFlipped(false);
    flipAnim.setValue(0);
  }, [card?.id]);

  if (!card) return null;

  const handleFlip = () => {
    Animated.spring(flipAnim, {
      toValue: isFlipped ? 0 : 180,
      friction: 8,
      tension: 12,
      useNativeDriver: true,
    }).start();
    setIsFlipped(!isFlipped);
  };

  const frontRotateY = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ['0deg', '180deg'],
  });

  const backRotateY = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ['180deg', '360deg'],
  });

  const frontOpacity = flipAnim.interpolate({
    inputRange: [0, 89, 90, 180],
    outputRange: [1, 1, 0, 0],
    extrapolate: 'clamp',
  });

  const backOpacity = flipAnim.interpolate({
    inputRange: [0, 89, 90, 180],
    outputRange: [0, 0, 1, 1],
    extrapolate: 'clamp',
  });

  const renderStatusBadge = () => {
    if (!status) return null;
    const isRemembered = status === 'remembered';
    return (
      <View
        style={[
          styles.statusBadge,
          { backgroundColor: isRemembered ? '#DCFCE7' : '#FEF3C7' },
        ]}
      >
        <Text
          style={{
            color: isRemembered ? '#15803D' : '#B45309',
            fontWeight: '700',
            fontSize: 12,
          }}
        >
          {isRemembered ? 'Đã nhớ' : 'Cần ôn tập'}
        </Text>
      </View>
    );
  };

  return (
    <TouchableWithoutFeedback onPress={handleFlip}>
      <View style={styles.wrapper}>
        {/* Mặt trước: Từ tiếng Anh */}
        <Animated.View
          style={[
            styles.card,
            styles.frontCard,
            {
              opacity: frontOpacity,
              transform: [{ perspective: 1000 }, { rotateY: frontRotateY }],
            },
          ]}
        >
          {renderStatusBadge()}
          <Text style={[styles.langTag, { color: accentColor }]}>ENGLISH</Text>
          <Text style={styles.word}>{card.english}</Text>
          {card.phonetic ? (
            <Text style={styles.phonetic}>{card.phonetic}</Text>
          ) : null}
          <Text style={styles.hint}>Nhấn vào thẻ để lật xem nghĩa tiếng Việt</Text>
        </Animated.View>

        {/* Mặt sau: Nghĩa tiếng Việt */}
        <Animated.View
          style={[
            styles.card,
            styles.backCard,
            {
              backgroundColor: accentColor,
              opacity: backOpacity,
              transform: [{ perspective: 1000 }, { rotateY: backRotateY }],
            },
          ]}
        >
          {renderStatusBadge()}
          <Text style={[styles.langTag, { color: '#E0E7FF' }]}>TIẾNG VIỆT</Text>
          <Text style={styles.meaning}>{card.vietnamese}</Text>
          {card.example ? (
            <Text style={styles.example}>"{card.example}"</Text>
          ) : null}
          <Text style={[styles.hint, { color: '#E5E7EB' }]}>
            Nhấn vào thẻ để lật lại mặt trước
          </Text>
        </Animated.View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    height: 285,
    marginVertical: 12,
  },
  card: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: 22,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backfaceVisibility: 'hidden',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
  },
  frontCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  backCard: {
    backgroundColor: '#4F46E5',
  },
  statusBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 12,
  },
  langTag: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginBottom: 10,
  },
  word: {
    fontSize: 32,
    fontWeight: '800',
    color: '#111827',
    textAlign: 'center',
  },
  phonetic: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 6,
  },
  meaning: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  example: {
    fontSize: 14,
    color: '#F3F4F6',
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 12,
  },
  hint: {
    position: 'absolute',
    bottom: 18,
    fontSize: 12,
    color: '#9CA3AF',
  },
});