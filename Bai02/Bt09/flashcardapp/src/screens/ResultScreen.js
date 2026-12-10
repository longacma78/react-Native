import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import ResultSummary from '../components/ResultSummary';

export default function ResultScreen({
  deckTitle,
  totalCards,
  rememberedCount,
  reviewCount,
  onRestartAll,
  onReviewOnly,
  onBackToDecks,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={onBackToDecks}>
          <Text style={styles.backLink}>← Bộ từ vựng</Text>
        </TouchableOpacity>
        <Text style={styles.deckHeaderTitle} numberOfLines={1}>
          {deckTitle}
        </Text>
      </View>

      <ResultSummary
        deckTitle={deckTitle}
        totalCards={totalCards}
        rememberedCount={rememberedCount}
        reviewCount={reviewCount}
        onRestartAll={onRestartAll}
        onReviewOnly={onReviewOnly}
        onBackToDecks={onBackToDecks}
      />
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
});