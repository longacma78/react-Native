import React, { useState, useMemo } from 'react';
import { View, Text, FlatList, StyleSheet, StatusBar } from 'react-native';

import Header from './src/components/Header';
import DaySelector from './src/components/DaySelector';
import ScheduleCard from './src/components/ScheduleCard';
import EmptySchedule from './src/components/EmptySchedule';
import { DAYS_OF_WEEK, SCHEDULE_DATA } from './src/data/scheduleData';

export default function App() {
  const [selectedDay, setSelectedDay] = useState('T2');

  const currentDayInfo = useMemo(
    () => DAYS_OF_WEEK.find((d) => d.key === selectedDay) || DAYS_OF_WEEK[0],
    [selectedDay]
  );

  const schedules = SCHEDULE_DATA[selectedDay] || [];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1E40AF" />

      {/* Nhớ đổi studentName và studentId thành thông tin của bạn */}
      <Header
        appName="ScheduleApp"
        studentName="Nguyễn Văn A"
        studentId="22110001"
      />

      <DaySelector
        days={DAYS_OF_WEEK}
        selectedDay={selectedDay}
        onSelectDay={setSelectedDay}
        scheduleData={SCHEDULE_DATA}
      />

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>
          Lịch học {currentDayInfo.fullLabel} ({currentDayInfo.date})
        </Text>
        <View style={styles.countBadge}>
          <Text style={styles.countText}>{schedules.length} môn</Text>
        </View>
      </View>

      <FlatList
        data={schedules}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ScheduleCard item={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptySchedule dayLabel={currentDayInfo.fullLabel} />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    marginTop: 18,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
  },
  countBadge: {
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  countText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1D4ED8',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 28,
  },
});