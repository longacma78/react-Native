import React, { useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  StatusBar,
  Platform,
} from 'react-native';
import { DECKS } from './src/data/flashcardData';
import HomeScreen from './src/screens/HomeScreen';
import StudyScreen from './src/screens/StudyScreen';
import ResultScreen from './src/screens/ResultScreen';

export default function App() {
  const [selectedDeck, setSelectedDeck] = useState(null);
  const [studyCards, setStudyCards] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardStatuses, setCardStatuses] = useState({});
  const [isCompleted, setIsCompleted] = useState(false);

  const handleSelectDeck = (deck) => {
    setSelectedDeck(deck);
    setStudyCards(deck.cards);
    setCurrentIndex(0);
    setCardStatuses({});
    setIsCompleted(false);
  };

  const handleBackToDecks = () => {
    setSelectedDeck(null);
    setStudyCards([]);
    setCurrentIndex(0);
    setCardStatuses({});
    setIsCompleted(false);
  };

  const handleNext = () => {
    if (currentIndex < studyCards.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleMarkStatus = (status) => {
    const currentCard = studyCards[currentIndex];
    setCardStatuses((prev) => ({
      ...prev,
      [currentCard.id]: status,
    }));
    handleNext();
  };

  const handleRestartAll = () => {
    setStudyCards(selectedDeck.cards);
    setCurrentIndex(0);
    setCardStatuses({});
    setIsCompleted(false);
  };

  const handleReviewOnly = () => {
    const needReviewCards = selectedDeck.cards.filter(
      (c) => cardStatuses[c.id] === 'review'
    );
    if (needReviewCards.length > 0) {
      setStudyCards(needReviewCards);
      setCurrentIndex(0);
      setCardStatuses({});
      setIsCompleted(false);
    }
  };

  const rememberedCount = studyCards.filter(
    (c) => cardStatuses[c.id] === 'remembered'
  ).length;
  const reviewCount = studyCards.filter(
    (c) => cardStatuses[c.id] === 'review'
  ).length;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      {!selectedDeck ? (
        <HomeScreen decks={DECKS} onSelectDeck={handleSelectDeck} />
      ) : isCompleted ? (
        <ResultScreen
          deckTitle={selectedDeck.title}
          totalCards={studyCards.length}
          rememberedCount={rememberedCount}
          reviewCount={reviewCount}
          onRestartAll={handleRestartAll}
          onReviewOnly={handleReviewOnly}
          onBackToDecks={handleBackToDecks}
        />
      ) : (
        <StudyScreen
          deck={selectedDeck}
          cards={studyCards}
          currentIndex={currentIndex}
          cardStatuses={cardStatuses}
          onBackToDecks={handleBackToDecks}
          onPrev={handlePrev}
          onNext={handleNext}
          onRemembered={() => handleMarkStatus('remembered')}
          onNeedReview={() => handleMarkStatus('review')}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
});