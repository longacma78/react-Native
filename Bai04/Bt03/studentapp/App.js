import React, { useCallback, useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import ClassStatsBar from './components/ClassStatsBar';
import ClassManagerModal from './components/ClassManagerModal';
import StudentItemCard from './components/StudentItemCard';
import StudentFormModal from './components/StudentFormModal';
import {
  addClass,
  addStudent,
  deleteClass,
  deleteStudent,
  getClassesWithStats,
  getStudents,
  initDatabase,
  updateClass,
  updateStudent,
} from './database/studentDb';

const SORT_OPTIONS = [
  { key: 'name_asc', label: 'Tên A→Z' },
  { key: 'name_desc', label: 'Tên Z→A' },
  { key: 'score_desc', label: 'Điểm ↓' },
  { key: 'score_asc', label: 'Điểm ↑' },
];

const showNotice = (title, message) => {
  if (Platform.OS === 'web') {
    window.alert(`${title}\n\n${message}`);
  } else {
    Alert.alert(title, message);
  }
};

const showConfirm = (title, message, onConfirm) => {
  if (Platform.OS === 'web') {
    if (window.confirm(`${title}\n\n${message}`)) {
      onConfirm();
    }
    return;
  }
  Alert.alert(title, message, [
    { text: 'Hủy', style: 'cancel' },
    { text: 'Đồng ý', style: 'destructive', onPress: onConfirm },
  ]);
};

export default function App() {
  const [dbReady, setDbReady] = useState(false);
  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [selectedClassId, setSelectedClassId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name_asc');
  const [statusMessage, setStatusMessage] = useState(
    'Đang khởi tạo cơ sở dữ liệu SQLite...'
  );

  const [classModalVisible, setClassModalVisible] = useState(false);
  const [studentModalVisible, setStudentModalVisible] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  const loadData = useCallback(async () => {
    const [clsRows, stuRows] = await Promise.all([
      getClassesWithStats(),
      getStudents({
        searchQuery,
        classId: selectedClassId,
        sortBy,
      }),
    ]);
    setClasses(clsRows);
    setStudents(stuRows);
  }, [searchQuery, selectedClassId, sortBy]);

  useEffect(() => {
    const bootstrap = async () => {
      await initDatabase();
      setDbReady(true);
      setStatusMessage('Đã kết nối SQLite và tải dữ liệu thành công.');
    };
    bootstrap();
  }, []);

  useEffect(() => {
    if (dbReady) {
      loadData();
    }
  }, [dbReady, loadData]);

  const totalStudents = classes.reduce(
    (sum, c) => sum + Number(c.studentCount || 0),
    0
  );

  // Thao tác Lớp học
  const handleAddClass = async (name) => {
    const res = await addClass(name);
    if (!res.ok) {
      showNotice('Lỗi lớp học', res.message);
      return false;
    }
    setStatusMessage(res.message);
    await loadData();
    return true;
  };

  const handleUpdateClass = async (id, name) => {
    const res = await updateClass(id, name);
    if (!res.ok) {
      showNotice('Lỗi lớp học', res.message);
      return false;
    }
    setStatusMessage(res.message);
    await loadData();
    return true;
  };

  const handleDeleteClass = (cls) => {
    showConfirm(
      'Xác nhận xóa lớp học',
      `Xóa lớp "${cls.name}" sẽ xóa luôn ${cls.studentCount} sinh viên thuộc lớp này. Bạn có chắc chắn không?`,
      async () => {
        await deleteClass(cls.id);
        if (selectedClassId === cls.id) {
          setSelectedClassId(null);
        }
        setStatusMessage(`Đã xóa lớp "${cls.name}".`);
        await loadData();
      }
    );
  };

  // Thao tác Sinh viên
  const handleSubmitStudent = async (formData) => {
    const res = editingStudent
      ? await updateStudent(editingStudent.id, formData)
      : await addStudent(formData);

    if (!res.ok) {
      showNotice('Dữ liệu không hợp lệ', res.message);
      return;
    }

    setStatusMessage(res.message);
    setStudentModalVisible(false);
    setEditingStudent(null);
    await loadData();
  };

  const handleDeleteStudent = (student) => {
    showConfirm(
      'Xác nhận xóa sinh viên',
      `Bạn có chắc chắn muốn xóa sinh viên "${student.fullname}" (${student.code}) không?`,
      async () => {
        await deleteStudent(student.id);
        setStatusMessage(`Đã xóa sinh viên ${student.fullname} (${student.code}).`);
        await loadData();
      }
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F1F5F9" />
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <Text style={styles.appTitle}>🎓 StudentApp</Text>
          <View style={styles.headerActions}>
            <TouchableOpacity
              style={[styles.headerBtn, styles.classBtn]}
              onPress={() => setClassModalVisible(true)}
            >
              <Text style={styles.headerBtnText}>🏫 Lớp học</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.headerBtn, styles.addStuBtn]}
              onPress={() => {
                if (classes.length === 0) {
                  showNotice('Chưa có lớp', 'Vui lòng tạo ít nhất 1 lớp học trước.');
                  return;
                }
                setEditingStudent(null);
                setStudentModalVisible(true);
              }}
            >
              <Text style={styles.headerBtnText}>➕ Thêm SV</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.statusBox}>
          <Text style={styles.statusText}>{statusMessage}</Text>
        </View>

        <ClassStatsBar
          classes={classes}
          totalStudents={totalStudents}
          selectedClassId={selectedClassId}
          onSelectClass={setSelectedClassId}
        />

        <TextInput
          style={styles.searchInput}
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="🔍 Tìm kiếm theo mã SV hoặc họ tên..."
          placeholderTextColor="#94A3B8"
        />

        <View style={styles.sortRow}>
          {SORT_OPTIONS.map((opt) => {
            const active = sortBy === opt.key;
            return (
              <TouchableOpacity
                key={opt.key}
                style={[styles.sortChip, active && styles.sortChipActive]}
                onPress={() => setSortBy(opt.key)}
              >
                <Text
                  style={[
                    styles.sortChipText,
                    active && styles.sortChipTextActive,
                  ]}
                >
                  {opt.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.listLabel}>
          Danh sách sinh viên đang hiển thị: {students.length}
        </Text>

        <FlatList
          data={students}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <StudentItemCard
              student={item}
              onEdit={(stu) => {
                setEditingStudent(stu);
                setStudentModalVisible(true);
              }}
              onDelete={handleDeleteStudent}
            />
          )}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>
                Không tìm thấy sinh viên phù hợp.
              </Text>
            </View>
          }
        />

        <ClassManagerModal
          visible={classModalVisible}
          classes={classes}
          onClose={() => setClassModalVisible(false)}
          onAddClass={handleAddClass}
          onUpdateClass={handleUpdateClass}
          onDeleteClass={handleDeleteClass}
        />

        <StudentFormModal
          visible={studentModalVisible}
          editingStudent={editingStudent}
          classes={classes}
          onClose={() => {
            setStudentModalVisible(false);
            setEditingStudent(null);
          }}
          onSubmit={handleSubmitStudent}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  container: {
    flex: 1,
    padding: 16,
    paddingBottom: 0,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  appTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: '#0F172A',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  headerBtn: {
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 10,
  },
  classBtn: {
    backgroundColor: '#0284C7',
  },
  addStuBtn: {
    backgroundColor: '#16A34A',
  },
  headerBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 12,
  },
  statusBox: {
    backgroundColor: '#E0F2FE',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#0284C7',
  },
  statusText: {
    fontSize: 12,
    color: '#0369A1',
    fontWeight: '600',
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontSize: 14,
    color: '#0F172A',
    marginBottom: 8,
  },
  sortRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 8,
  },
  sortChip: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingVertical: 7,
    alignItems: 'center',
  },
  sortChipActive: {
    backgroundColor: '#0F172A',
    borderColor: '#0F172A',
  },
  sortChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#334155',
  },
  sortChipTextActive: {
    color: '#FFFFFF',
  },
  listLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#475569',
    marginBottom: 6,
  },
  listContent: {
    paddingBottom: 24,
  },
  emptyBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  emptyText: {
    fontSize: 13,
    color: '#64748B',
  },
});