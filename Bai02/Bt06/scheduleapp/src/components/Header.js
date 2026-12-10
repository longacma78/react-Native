import React from 'react';
import { View, Text, StyleSheet, Platform, StatusBar } from 'react-native';

const TOP_PADDING =
  Platform.OS === 'ios'
    ? 54
    : Platform.OS === 'android'
    ? (StatusBar.currentHeight || 24) + 14
    : 20;

export default function Header({ appName, studentName, studentId }) {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View style={styles.iconBox}>
          <Text style={styles.iconText}>📅</Text>
        </View>
        <View>
          <Text style={styles.appName}>{appName}</Text>
          <Text style={styles.subtitle}>Thời khóa biểu học kỳ</Text>
        </View>
      </View>

      <View style={styles.studentBadge}>
        <Text style={styles.studentText}>
          🎓 Sinh viên:{' '}
          <Text style={styles.studentHighlight}>{studentName}</Text>
          {studentId ? `  •  MSSV: ${studentId}` : ''}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1E40AF',
    paddingHorizontal: 20,
    paddingTop: TOP_PADDING,
    paddingBottom: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  iconText: {
    fontSize: 22,
  },
  appName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 13,
    color: '#BFDBFE',
    marginTop: 2,
  },
  studentBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 10,
  },
  studentText: {
    fontSize: 13,
    color: '#E0E7FF',
  },
  studentHighlight: {
    fontWeight: '700',
    color: '#FFFFFF',
  },
});