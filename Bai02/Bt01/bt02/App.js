import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';

// ==========================================
// 1. COMPONENT: Header (Lời chào + Thông tin sinh viên)
// ==========================================
const Header = ({ student, isDark, onToggleDark, isCompact, onToggleCompact }) => {
  return (
    <View
      style={[
        styles.headerContainer,
        {
          backgroundColor: isDark ? '#1E293B' : '#4F46E5',
          borderBottomColor: isDark ? '#334155' : '#4338CA',
        },
      ]}
    >
      {/* Hàng trên: Lời chào & Nút đổi giao diện */}
      <View style={styles.headerTopRow}>
        <View>
          <Text style={styles.greetingText}>Xin chào ngày mới 👋</Text>
          <Text style={styles.headerAppTitle}>LearningApp</Text>
        </View>

        <View style={styles.headerActions}>
          <TouchableOpacity
            onPress={onToggleCompact}
            style={[
              styles.headerChip,
              { backgroundColor: isCompact ? '#F59E0B' : 'rgba(255,255,255,0.2)' },
            ]}
          >
            <Text style={styles.headerChipText}>
              {isCompact ? 'Thu gọn' : 'Đầy đủ'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onToggleDark}
            style={[
              styles.headerChip,
              {
                marginLeft: 8,
                backgroundColor: isDark ? '#0F172A' : 'rgba(255,255,255,0.2)',
              },
            ]}
          >
            <Text style={styles.headerChipText}>{isDark ? '🌙 Tối' : '☀️ Sáng'}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Thẻ thông tin sinh viên */}
      <View
        style={[
          styles.studentBox,
          { backgroundColor: isDark ? '#0F172A' : 'rgba(255,255,255,0.16)' },
        ]}
      >
        <Image source={{ uri: student.avatar }} style={styles.studentAvatar} />
        <View style={styles.studentInfo}>
          <Text style={styles.studentName}>{student.name}</Text>
          <Text style={styles.studentMeta}>
            MSSV: {student.id} • {student.major}
          </Text>
        </View>
        <View style={styles.semesterBadge}>
          <Text style={styles.semesterText}>{student.semester}</Text>
        </View>
      </View>
    </View>
  );
};

// ==========================================
// 2. COMPONENT: StatCard (Thống kê khóa học)
// ==========================================
const StatCard = ({ icon, label, value, subtext, accentColor, isDark, isCompact }) => {
  return (
    <View
      style={[
        styles.statCard,
        {
          backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
          borderColor: isDark ? '#334155' : '#E2E8F0',
          borderTopWidth: 4,
          borderTopColor: accentColor,
          padding: isCompact ? 10 : 14,
        },
      ]}
    >
      <View style={styles.statTopRow}>
        <Text style={styles.statIcon}>{icon}</Text>
        <Text style={[styles.statValue, { color: accentColor }]}>{value}</Text>
      </View>
      <Text style={[styles.statLabel, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>
        {label}
      </Text>
      {!isCompact && (
        <Text style={[styles.statSubtext, { color: isDark ? '#94A3B8' : '#64748B' }]}>
          {subtext}
        </Text>
      )}
    </View>
  );
};

// ==========================================
// 3. COMPONENT: CourseCard (Danh sách môn học)
// ==========================================
const CourseCard = ({ course, onToggleDone, isDark, isCompact }) => {
  const accent = course.done ? '#10B981' : '#4F46E5';

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() => onToggleDone(course.id)}
      style={[
        styles.courseCard,
        {
          backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
          borderColor: course.done ? '#10B981' : isDark ? '#334155' : '#E2E8F0',
          borderLeftWidth: 5,
          borderLeftColor: accent,
          padding: isCompact ? 12 : 16,
        },
      ]}
    >
      <View style={styles.courseHeaderRow}>
        <View style={styles.courseTitleWrap}>
          <Text style={[styles.courseCode, { color: accent }]}>{course.code}</Text>
          <Text style={[styles.courseName, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>
            {course.name}
          </Text>
        </View>

        <View
          style={[
            styles.statusPill,
            {
              backgroundColor: course.done
                ? isDark
                  ? 'rgba(16,185,129,0.2)'
                  : '#D1FAE5'
                : isDark
                ? '#334155'
                : '#EEF2FF',
            },
          ]}
        >
          <Text
            style={[
              styles.statusPillText,
              { color: course.done ? '#10B981' : isDark ? '#C7D2FE' : '#4F46E5' },
            ]}
          >
            {course.done ? 'Hoàn thành' : 'Đang học'}
          </Text>
        </View>
      </View>

      {!isCompact && (
        <Text style={[styles.courseLecturer, { color: isDark ? '#94A3B8' : '#64748B' }]}>
          GV: {course.lecturer} • {course.credits} tín chỉ
        </Text>
      )}

      {/* Thanh tiến độ môn học */}
      <View style={styles.progressRow}>
        <View
          style={[
            styles.progressTrack,
            { backgroundColor: isDark ? '#0F172A' : '#E2E8F0' },
          ]}
        >
          <View
            style={[
              styles.progressFill,
              { width: `${course.progress}%`, backgroundColor: accent },
            ]}
          />
        </View>
        <Text style={[styles.progressText, { color: isDark ? '#CBD5E1' : '#475569' }]}>
          {course.progress}%
        </Text>
      </View>
    </TouchableOpacity>
  );
};

// ==========================================
// 4. COMPONENT: BottomMenu (Thanh menu cuối màn hình)
// ==========================================
const MENU_ITEMS = [
  { key: 'home', icon: '🏠', label: 'Trang chủ' },
  { key: 'learning', icon: '📖', label: 'Đang học' },
  { key: 'done', icon: '✅', label: 'Hoàn thành' },
  { key: 'profile', icon: '🎓', label: 'Hồ sơ' },
];

const BottomMenu = ({ activeTab, onSelectTab, isDark }) => {
  return (
    <View
      style={[
        styles.bottomMenu,
        {
          backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
          borderTopColor: isDark ? '#334155' : '#E2E8F0',
        },
      ]}
    >
      {MENU_ITEMS.map((item) => {
        const isActive = activeTab === item.key;
        const activeColor = isDark ? '#818CF8' : '#4F46E5';

        return (
          <TouchableOpacity
            key={item.key}
            onPress={() => onSelectTab(item.key)}
            style={styles.menuItem}
          >
            <View
              style={[
                styles.menuIndicator,
                { backgroundColor: isActive ? activeColor : 'transparent' },
              ]}
            />
            <Text style={styles.menuIcon}>{item.icon}</Text>
            <Text
              style={[
                styles.menuLabel,
                {
                  color: isActive ? activeColor : isDark ? '#94A3B8' : '#64748B',
                  fontWeight: isActive ? '700' : '500',
                },
              ]}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

// ==========================================
// COMPONENT CHÍNH: App (Trang Home)
// ==========================================
export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  const student = {
    name: 'Nguyễn Thành Long',
    id: '22110123',
    major: 'Công nghệ thông tin',
    semester: 'HK2 2025-2026',
    avatar: 'https://reactnative.dev/img/tiny_logo.png',
  };

  const [courses, setCourses] = useState([
    {
      id: 1,
      code: 'MOB101',
      name: 'Lập trình React Native',
      lecturer: 'ThS. Nguyễn Văn A',
      credits: 3,
      progress: 70,
      done: false,
    },
    {
      id: 2,
      code: 'WEB202',
      name: 'Phát triển ứng dụng Web',
      lecturer: 'TS. Trần Thị B',
      credits: 3,
      progress: 100,
      done: true,
    },
    {
      id: 3,
      code: 'DBS301',
      name: 'Hệ quản trị Cơ sở dữ liệu',
      lecturer: 'ThS. Lê Văn C',
      credits: 4,
      progress: 45,
      done: false,
    },
    {
      id: 4,
      code: 'UIX104',
      name: 'Thiết kế giao diện UI/UX',
      lecturer: 'ThS. Phạm Thị D',
      credits: 2,
      progress: 100,
      done: true,
    },
  ]);

  const handleToggleDone = (id) => {
    setCourses((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        const nextDone = !c.done;
        return {
          ...c,
          done: nextDone,
          progress: nextDone ? 100 : 50,
        };
      })
    );
  };

  const totalCourses = courses.length;
  const doneCourses = courses.filter((c) => c.done).length;
  const learningCourses = totalCourses - doneCourses;
  const totalCredits = courses.reduce((sum, c) => sum + c.credits, 0);

  const filteredCourses = courses.filter((c) => {
    if (activeTab === 'learning') return !c.done;
    if (activeTab === 'done') return c.done;
    return true;
  });

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: isDark ? '#0F172A' : '#F8FAFC' },
      ]}
    >
      <StatusBar barStyle="light-content" />

      {/* 1. Header */}
      <Header
        student={student}
        isDark={isDark}
        onToggleDark={() => setIsDark(!isDark)}
        isCompact={isCompact}
        onToggleCompact={() => setIsCompact(!isCompact)}
      />

      {/* Nội dung cuộn của trang Home */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* 2. Thống kê khóa học (StatCard) */}
        <Text style={[styles.sectionHeading, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>
          Thống kê khóa học
        </Text>

        <View style={styles.statGrid}>
          <StatCard
            icon="📚"
            label="Tổng môn học"
            value={totalCourses}
            subtext="Học kỳ hiện tại"
            accentColor="#4F46E5"
            isDark={isDark}
            isCompact={isCompact}
          />
          <StatCard
            icon="🔥"
            label="Đang học"
            value={learningCourses}
            subtext="Cần hoàn thành"
            accentColor="#F59E0B"
            isDark={isDark}
            isCompact={isCompact}
          />
          <StatCard
            icon="🏆"
            label="Hoàn thành"
            value={doneCourses}
            subtext="Đạt 100% tiến độ"
            accentColor="#10B981"
            isDark={isDark}
            isCompact={isCompact}
          />
          <StatCard
            icon="🎓"
            label="Tổng tín chỉ"
            value={totalCredits}
            subtext="Tín chỉ tích lũy"
            accentColor="#EC4899"
            isDark={isDark}
            isCompact={isCompact}
          />
        </View>

        {/* 3. Danh sách môn học (CourseCard) hoặc Hồ sơ */}
        {activeTab === 'profile' ? (
          <View
            style={[
              styles.profileDetailCard,
              {
                backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
                borderColor: isDark ? '#334155' : '#E2E8F0',
              },
            ]}
          >
            <Text style={[styles.profileDetailTitle, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>
              Thông tin sinh viên chi tiết
            </Text>
            <Text style={[styles.profileLine, { color: isDark ? '#CBD5E1' : '#475569' }]}>
              • Họ và tên: {student.name}
            </Text>
            <Text style={[styles.profileLine, { color: isDark ? '#CBD5E1' : '#475569' }]}>
              • Mã số sinh viên: {student.id}
            </Text>
            <Text style={[styles.profileLine, { color: isDark ? '#CBD5E1' : '#475569' }]}>
              • Chuyên ngành: {student.major}
            </Text>
            <Text style={[styles.profileLine, { color: isDark ? '#CBD5E1' : '#475569' }]}>
              • Tiến độ kỳ này: {doneCourses}/{totalCourses} môn đã xong
            </Text>
          </View>
        ) : (
          <>
            <View style={styles.listTitleRow}>
              <Text style={[styles.sectionHeading, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>
                {activeTab === 'learning'
                  ? 'Môn đang học'
                  : activeTab === 'done'
                  ? 'Môn đã hoàn thành'
                  : 'Danh sách môn học'}
              </Text>
              <Text style={[styles.hintText, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                Chạm thẻ để đổi trạng thái
              </Text>
            </View>

            {filteredCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                onToggleDone={handleToggleDone}
                isDark={isDark}
                isCompact={isCompact}
              />
            ))}
          </>
        )}
      </ScrollView>

      {/* 4. Thanh menu giả lập ở cuối màn hình (BottomMenu) */}
      <BottomMenu
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        isDark={isDark}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerContainer: {
    paddingHorizontal: 18,
    paddingTop: 16,
    paddingBottom: 18,
    borderBottomWidth: 1,
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22,
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greetingText: {
    color: '#E0E7FF',
    fontSize: 13,
    fontWeight: '500',
  },
  headerAppTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
    marginTop: 2,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerChip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
  },
  headerChipText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  studentBox: {
    marginTop: 14,
    padding: 12,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  studentAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#0F172A',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  studentInfo: {
    flex: 1,
    marginLeft: 12,
  },
  studentName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  studentMeta: {
    color: '#E0E7FF',
    fontSize: 12,
    marginTop: 2,
  },
  semesterBadge: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  semesterText: {
    color: '#4338CA',
    fontSize: 10,
    fontWeight: '800',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 24,
  },
  sectionHeading: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 10,
  },
  statGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  statCard: {
    width: '48.5%',
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  statTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  statIcon: {
    fontSize: 20,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '800',
  },
  statLabel: {
    fontSize: 14,
    fontWeight: '700',
  },
  statSubtext: {
    fontSize: 11,
    marginTop: 2,
  },
  listTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  hintText: {
    fontSize: 11,
    marginBottom: 10,
  },
  courseCard: {
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  courseHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  courseTitleWrap: {
    flex: 1,
    marginRight: 8,
  },
  courseCode: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  courseName: {
    fontSize: 15,
    fontWeight: '700',
    marginTop: 2,
  },
  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  statusPillText: {
    fontSize: 11,
    fontWeight: '700',
  },
  courseLecturer: {
    fontSize: 12,
    marginTop: 6,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  progressTrack: {
    flex: 1,
    height: 7,
    borderRadius: 4,
    overflow: 'hidden',
    marginRight: 8,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    fontWeight: '700',
    width: 36,
    textAlign: 'right',
  },
  profileDetailCard: {
    padding: 18,
    borderRadius: 16,
    borderWidth: 1,
    marginTop: 4,
  },
  profileDetailTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 10,
  },
  profileLine: {
    fontSize: 14,
    lineHeight: 24,
  },
  bottomMenu: {
    flexDirection: 'row',
    borderTopWidth: 1,
    paddingBottom: 6,
    height: 62,
  },
  menuItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuIndicator: {
    position: 'absolute',
    top: 0,
    width: 36,
    height: 3,
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
  },
  menuIcon: {
    fontSize: 18,
    marginBottom: 2,
  },
  menuLabel: {
    fontSize: 11,
  },
});