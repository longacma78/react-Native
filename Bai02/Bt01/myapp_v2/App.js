import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  Image,
  TextInput,
  Switch,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';

const ACCENT_COLORS = [
  { name: 'Indigo', value: '#4F46E5' },
  { name: 'Emerald', value: '#10B981' },
  { name: 'Rose', value: '#F43F5E' },
  { name: 'Amber', value: '#F59E0B' },
];

// COMPONENT 1: Header điều hướng & công tắc Dark Mode
const AppHeader = ({ isDark, onToggleDark, accentColor, completedCount, totalCount }) => {
  return (
    <View
      style={[
        styles.header,
        {
          backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
          borderBottomColor: isDark ? '#334155' : '#E2E8F0',
        },
      ]}
    >
      <View>
        <Text style={[styles.appTitle, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>
          MyApp_V2
        </Text>
        <View style={styles.badgeRow}>
          <View style={[styles.dot, { backgroundColor: accentColor }]} />
          <Text style={[styles.appSubtitle, { color: isDark ? '#94A3B8' : '#64748B' }]}>
            Tiến độ: {completedCount}/{totalCount} bài hoàn thành
          </Text>
        </View>
      </View>

      <View style={styles.switchBox}>
        <Text style={[styles.switchLabel, { color: isDark ? '#CBD5E1' : '#475569' }]}>
          {isDark ? 'Tối' : 'Sáng'}
        </Text>
        <Switch
          value={isDark}
          onValueChange={onToggleDark}
          trackColor={{ false: '#CBD5E1', true: accentColor }}
          thumbColor="#FFFFFF"
        />
      </View>
    </View>
  );
};

// COMPONENT 2: Thẻ thông tin cá nhân (Có chỉnh sửa tên & đổi layout)
const UserProfileCard = ({
  userName,
  onChangeName,
  isEditing,
  onToggleEdit,
  isDark,
  accentColor,
  isCompact,
  completedCount,
  totalCount,
}) => {
  const percent = Math.round((completedCount / totalCount) * 100);

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
          borderColor: isDark ? '#334155' : '#E2E8F0',
          padding: isCompact ? 14 : 20,
          borderRadius: isCompact ? 12 : 20,
        },
      ]}
    >
      <View style={styles.profileTop}>
        <View style={[styles.avatarWrap, { borderColor: accentColor }]}>
          <Image
            source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
            style={styles.avatar}
          />
        </View>

        <View style={styles.profileInfo}>
          {isEditing ? (
            <TextInput
              value={userName}
              onChangeText={onChangeName}
              placeholder="Nhập tên của bạn..."
              placeholderTextColor="#94A3B8"
              style={[
                styles.nameInput,
                {
                  color: isDark ? '#F8FAFC' : '#0F172A',
                  borderColor: accentColor,
                  backgroundColor: isDark ? '#0F172A' : '#F8FAFC',
                },
              ]}
            />
          ) : (
            <Text style={[styles.userName, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>
              {userName || 'Nguyễn Thành Long'}
            </Text>
          )}
          <Text style={[styles.userRole, { color: isDark ? '#94A3B8' : '#64748B' }]}>
            React Native Developer • Bài 02
          </Text>
        </View>

        <TouchableOpacity
          onPress={onToggleEdit}
          style={[styles.editBtn, { backgroundColor: accentColor }]}
        >
          <Text style={styles.editBtnText}>{isEditing ? 'Lưu' : 'Sửa'}</Text>
        </TouchableOpacity>
      </View>

      {/* Thanh tiến độ tổng */}
      <View style={styles.progressSection}>
        <View style={styles.progressHeader}>
          <Text style={[styles.progressLabel, { color: isDark ? '#CBD5E1' : '#475569' }]}>
            Mức độ hoàn thành
          </Text>
          <Text style={[styles.progressPercent, { color: accentColor }]}>{percent}%</Text>
        </View>
        <View
          style={[
            styles.progressTrack,
            { backgroundColor: isDark ? '#0F172A' : '#E2E8F0' },
          ]}
        >
          <View
            style={[
              styles.progressFill,
              { width: `${percent}%`, backgroundColor: accentColor },
            ]}
          />
        </View>
      </View>

      {/* Ẩn bớt thống kê chi tiết khi bật chế độ Thu gọn (Compact) */}
      {!isCompact && (
        <View
          style={[
            styles.statsRow,
            { borderTopColor: isDark ? '#334155' : '#F1F5F9' },
          ]}
        >
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>
              {totalCount}
            </Text>
            <Text style={styles.statText}>Tổng bài</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: accentColor }]}>{completedCount}</Text>
            <Text style={styles.statText}>Đã xong</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>
              V2.0
            </Text>
            <Text style={styles.statText}>Phiên bản</Text>
          </View>
        </View>
      )}
    </View>
  );
};

// COMPONENT 3: Bảng điều khiển đổi màu & bố cục các Component
const ThemeToolbar = ({ accentColor, onSelectColor, isCompact, onToggleCompact, isDark }) => {
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
          borderColor: isDark ? '#334155' : '#E2E8F0',
          padding: 16,
          borderRadius: 16,
        },
      ]}
    >
      <View style={styles.toolbarRow}>
        <Text style={[styles.sectionTitle, { color: isDark ? '#F8FAFC' : '#0F172A' }]}>
          Tùy chỉnh giao diện
        </Text>
        <TouchableOpacity
          onPress={onToggleCompact}
          style={[
            styles.layoutChip,
            {
              backgroundColor: isCompact ? accentColor : isDark ? '#0F172A' : '#F1F5F9',
            },
          ]}
        >
          <Text
            style={[
              styles.layoutChipText,
              { color: isCompact ? '#FFFFFF' : isDark ? '#CBD5E1' : '#475569' },
            ]}
          >
            {isCompact ? 'Bố cục: Thu gọn' : 'Bố cục: Đầy đủ'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.colorRow}>
        {ACCENT_COLORS.map((item) => {
          const isSelected = accentColor === item.value;
          return (
            <TouchableOpacity
              key={item.name}
              onPress={() => onSelectColor(item.value)}
              style={[
                styles.colorBtn,
                {
                  backgroundColor: item.value,
                  borderWidth: isSelected ? 3 : 0,
                  borderColor: isDark ? '#FFFFFF' : '#0F172A',
                },
              ]}
            >
              <Text style={styles.colorBtnText}>{isSelected ? '✓' : ''}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

// COMPONENT 4: Thẻ nhiệm vụ / thành phần tương tác
const TaskCard = ({ task, onToggleTask, isDark, accentColor, isCompact }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() => onToggleTask(task.id)}
      style={[
        styles.taskCard,
        {
          backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
          borderColor: task.done ? accentColor : isDark ? '#334155' : '#E2E8F0',
          borderLeftWidth: 5,
          borderLeftColor: task.done ? accentColor : '#94A3B8',
          padding: isCompact ? 12 : 16,
        },
      ]}
    >
      <View style={styles.taskHeader}>
        <Text
          style={[
            styles.taskTitle,
            {
              color: isDark ? '#F8FAFC' : '#0F172A',
              textDecorationLine: task.done ? 'line-through' : 'none',
            },
          ]}
        >
          {task.title}
        </Text>
        <View
          style={[
            styles.statusBadge,
            {
              backgroundColor: task.done
                ? accentColor
                : isDark
                ? '#334155'
                : '#F1F5F9',
            },
          ]}
        >
          <Text
            style={[
              styles.statusBadgeText,
              { color: task.done ? '#FFFFFF' : isDark ? '#CBD5E1' : '#64748B' },
            ]}
          >
            {task.done ? 'Hoàn thành' : 'Chưa xong'}
          </Text>
        </View>
      </View>

      {!isCompact && (
        <Text style={[styles.taskDesc, { color: isDark ? '#94A3B8' : '#64748B' }]}>
          {task.desc}
        </Text>
      )}
    </TouchableOpacity>
  );
};

// COMPONENT CHÍNH: App
export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [accentColor, setAccentColor] = useState('#4F46E5');
  const [isCompact, setIsCompact] = useState(false);
  const [userName, setUserName] = useState('Nguyễn Thành Long');
  const [isEditing, setIsEditing] = useState(false);

  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: '1. Thiết kế Component & Props',
      desc: 'Tách AppHeader, UserProfileCard, ThemeToolbar và TaskCard độc lập.',
      done: true,
    },
    {
      id: 2,
      title: '2. Đổi giao diện thành phần bên trong',
      desc: 'Bấm vào thẻ này để thay đổi viền, badge trạng thái và thanh tiến độ.',
      done: false,
    },
    {
      id: 3,
      title: '3. Đồng bộ Dark Mode & Accent Color',
      desc: 'Thay đổi State ở App để cập nhật giao diện toàn bộ các Component con.',
      done: false,
    },
  ]);

  const handleToggleTask = (id) => {
    setTasks((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  const completedCount = tasks.filter((t) => t.done).length;

  return (
    <SafeAreaView
      style={[
        styles.safeArea,
        { backgroundColor: isDark ? '#0F172A' : '#F8FAFC' },
      ]}
    >
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      <AppHeader
        isDark={isDark}
        onToggleDark={() => setIsDark(!isDark)}
        accentColor={accentColor}
        completedCount={completedCount}
        totalCount={tasks.length}
      />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <UserProfileCard
          userName={userName}
          onChangeName={setUserName}
          isEditing={isEditing}
          onToggleEdit={() => setIsEditing(!isEditing)}
          isDark={isDark}
          accentColor={accentColor}
          isCompact={isCompact}
          completedCount={completedCount}
          totalCount={tasks.length}
        />

        <ThemeToolbar
          accentColor={accentColor}
          onSelectColor={setAccentColor}
          isCompact={isCompact}
          onToggleCompact={() => setIsCompact(!isCompact)}
          isDark={isDark}
        />

        <Text style={[styles.listHeading, { color: isDark ? '#CBD5E1' : '#334155' }]}>
          Danh sách Component tương tác (Chạm để đổi trạng thái)
        </Text>

        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onToggleTask={handleToggleTask}
            isDark={isDark}
            accentColor={accentColor}
            isCompact={isCompact}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 14,
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  appTitle: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  appSubtitle: {
    fontSize: 12,
    fontWeight: '500',
  },
  switchBox: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  switchLabel: {
    fontSize: 13,
    fontWeight: '600',
    marginRight: 6,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  card: {
    borderWidth: 1,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  profileTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2.5,
    padding: 3,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0F172A',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  profileInfo: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
  },
  userName: {
    fontSize: 17,
    fontWeight: '700',
  },
  nameInput: {
    borderWidth: 1.5,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    fontSize: 15,
    fontWeight: '600',
  },
  userRole: {
    fontSize: 12,
    marginTop: 3,
  },
  editBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  editBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  progressSection: {
    marginTop: 16,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  progressLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  progressPercent: {
    fontSize: 13,
    fontWeight: '800',
  },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: 1,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: '800',
  },
  statText: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  toolbarRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
  },
  layoutChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  layoutChipText: {
    fontSize: 12,
    fontWeight: '700',
  },
  colorRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  colorBtn: {
    width: 48,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  colorBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
  },
  listHeading: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  taskCard: {
    borderWidth: 1,
    borderRadius: 14,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  taskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  taskTitle: {
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
    marginRight: 8,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  taskDesc: {
    fontSize: 13,
    marginTop: 6,
    lineHeight: 18,
  },
});