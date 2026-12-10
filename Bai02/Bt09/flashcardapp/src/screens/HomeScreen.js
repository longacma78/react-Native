import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import DeckCard from '../components/DeckCard';

export default function HomeScreen({ decks, onSelectDeck }) {
  return (
    <View style={styles.container}>
      <Text style={styles.appTitle}>FlashCardApp</Text>
      <Text style={styles.appSubtitle}>
        Chọn một bộ từ vựng để bắt đầu luyện tập
      </Text>
      <FlatList
        data={decks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <DeckCard deck={item} onSelect={onSelectDeck} />
        )}
        contentContainerStyle={{ paddingTop: 12 }}
        showsVerticalScrollIndicator={false}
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
  appTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#111827',
  },
  appSubtitle: {
    fontSize: 15,
    color: '#6B7280',
    marginTop: 4,
    marginBottom: 12,
  },
});