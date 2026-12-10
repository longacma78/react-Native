import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import ProgressBar from '../components/ProgressBar';
import Flashcard from '../components/Flashcard';
import StudyControls from '../components/StudyControls';

export default function StudyScreen({
  deck,
  cards,
  currentIndex,
  cardStatuses,
  onBackToDecks,
  onPrev,
  onNext,
  onRemembered,
  onNeedReview,
}) {
  const currentCard = cards[currentIndex];

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={onBackToDecks}>
          <Text style={styles.backLink}>← Bộ từ vựng</Text>
        </TouchableOpacity>
        <Text style={styles.deckHeaderTitle} numberOfLines={1}>
          {deck.title}
        </Text>
      </View>

      <View style={styles.studyBody}>
        <ProgressBar
          current={currentIndex + 1}
          total={cards.length}
          color={deck.color}
        />

        <Flashcard
          card={currentCard}
          status={cardStatuses[currentCard.id]}
          accentColor={deck.color}
        />

        <StudyControls
          onPrev={onPrev}
          onNext={onNext}
          onRemembered={onRemembered}
          onNeedReview={onNeedReview}
          canPrev={currentIndex > 0}
          currentStatus={cardStatuses[currentCard.id]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  backLink: {
    fontSize: 15,
    fontWeight: '700',
    color: '#4F46E5',
  },
  deckHeaderTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    maxWidth: '60%',
  },
  studyBody: {
    flex: 1,
    justifyContent: 'center',
  },
});