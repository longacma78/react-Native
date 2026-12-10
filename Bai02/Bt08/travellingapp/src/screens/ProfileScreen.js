import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import ProfileInfo from '../components/ProfileInfo';
import { USER_PROFILE } from '../data/travelData';

export default function ProfileScreen({ favoriteCount, onNavigateDrawer }) {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <ProfileInfo
        profile={USER_PROFILE}
        favoriteCount={favoriteCount}
        onNavigateDrawer={onNavigateDrawer}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
});