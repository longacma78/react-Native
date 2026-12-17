import React, { useCallback, useEffect, useMemo, useState } from 'react';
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

import CategoryStatsBar from './components/CategoryStatsBar';
import NoteItemCard from './components/NoteItemCard';
import NoteFormModal from './components/NoteFormModal';
import {
  CATEGORIES,
  backupNotesToFile,
  deleteNotesFile,
  formatDateTime,
  loadNotesFromFile,
  restoreNotesFromBackup,
  saveNotesToFile,
  writeCorruptNotesFileForTest,
} from './utils/notesFileStorage';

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
  const [notes, setNotes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [modalVisible, setModalVisible] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [statusType, setStatusType] = useState('info'); // 'info' | 'error'
  const [statusMessage, setStatusMessage] = useState(
    'Đang đọc dữ liệu từ tệp notes.json...'
  );

  // Đọc dữ liệu từ notes.json khi khởi động ứng dụng
  const readStartupData = useCallback(async () => {
    const result = await loadNotesFromFile();
    setNotes(result.notes);
    setStatusType(result.ok ? 'info' : 'error');
    setStatusMessage(result.message);

    if (!result.ok) {
      showNotice('Cảnh báo tệp notes.json', result.message);
    }
  }, []);

  useEffect(() => {
    readStartupData();
  }, [readStartupData]);

  // Sinh mã ghi chú mới (NOTE-001, NOTE-002...)
  const generateNextId = (currentList) => {
    let maxNum = 0;
    currentList.forEach((n) => {
      const match = /^NOTE-(\d+)$/.exec(n.id);
      if (match) {
        const num = parseInt(match[1], 10);
        if (num > maxNum) maxNum = num;
      }
    });
    return `NOTE-${String(maxNum + 1).padStart(3, '0')}`;
  };

  // Thống kê số lượng ghi chú theo từng danh mục
  const categoryCounts = useMemo(() => {
    const counts = {};
    CATEGORIES.forEach((c) => {
      counts[c] = 0;
    });
    notes.forEach((n) => {
      counts[n.category] = (counts[n.category] || 0) + 1;
    });
    return counts;
  }, [notes]);

  // Lọc danh sách theo từ khóa tìm kiếm & danh mục
  const filteredNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return notes.filter((note) => {
      const matchCat =
        selectedCategory === 'Tất cả' || note.category === selectedCategory;
      const matchQuery =
        !q ||
        note.id.toLowerCase().includes(q) ||
        note.title.toLowerCase().includes(q) ||
        note.content.toLowerCase().includes(q) ||
        note.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [notes, searchQuery, selectedCategory]);

  // Thêm hoặc sửa ghi chú rồi lưu vào notes.json
  const handleSubmitNote = async ({ title, content, category }) => {
    if (!title || !content) {
      showNotice('Thiếu thông tin', 'Vui lòng nhập đầy đủ tiêu đề và nội dung.');
      return;
    }

    const nowIso = new Date().toISOString();
    let updatedNotes;

    if (editingNote) {
      updatedNotes = notes.map((item) =>
        item.id === editingNote.id
          ? { ...item, title, content, category, updatedAt: nowIso }
          : item
      );
      setStatusMessage(`Đã cập nhật ghi chú ${editingNote.id} vào notes.json.`);
    } else {
      const newNote = {
        id: generateNextId(notes),
        title,
        content,
        category,
        updatedAt: nowIso,
      };
      updatedNotes = [newNote, ...notes];
      setStatusMessage(`Đã thêm ghi chú ${newNote.id} và lưu vào notes.json.`);
    }

    setNotes(updatedNotes);
    setStatusType('info');
    await saveNotesToFile(updatedNotes);
    setModalVisible(false);
    setEditingNote(null);
  };

  // Xóa 1 ghi chú
  const handleDeleteNote = (note) => {
    showConfirm(
      'Xác nhận xóa ghi chú',
      `Bạn có chắc muốn xóa ghi chú "${note.title}" (${note.id}) không?`,
      async () => {
        const updated = notes.filter((item) => item.id !== note.id);
        setNotes(updated);
        await saveNotesToFile(updated);
        setStatusType('info');
        setStatusMessage(`Đã xóa ghi chú ${note.id} khỏi notes.json.`);
      }
    );
  };

  // Tạo nhanh 10 ghi chú mẫu để kiểm thử
  const handleCreate10SampleNotes = async () => {
    const baseTime = Date.now();
    const samples = Array.from({ length: 10 }, (_, idx) => {
      const num = idx + 1;
      const cat = CATEGORIES[idx % CATEGORIES.length];
      return {
        id: `NOTE-${String(num).padStart(3, '0')}`,
        title: `Ghi chú mẫu số ${num}`,
        content: `Nội dung kiểm thử cho ghi chú #${num} thuộc danh mục ${cat}.`,
        category: cat,
        updatedAt: new Date(baseTime - idx * 60000).toISOString(),
      };
    });

    setNotes(samples);
    await saveNotesToFile(samples);
    setStatusType('info');
    setStatusMessage('Đã tạo 10 ghi chú mẫu và lưu vào tệp notes.json.');
  };

  // Sao lưu dữ liệu ra notes_backup.json
  const handleBackup = async () => {
    if (notes.length === 0) {
      showNotice('Danh sách trống', 'Không có ghi chú nào để sao lưu.');
      return;
    }
    const backupInfo = await backupNotesToFile(notes);
    setStatusType('info');
    setStatusMessage(
      `Đã sao lưu ${backupInfo.count} ghi chú lúc ${formatDateTime(
        backupInfo.backedUpAt
      )}.`
    );
    showNotice(
      'Sao lưu thành công',
      `Đã sao lưu ${backupInfo.count} ghi chú vào tệp notes_backup.json.`
    );
  };

  // Khôi phục dữ liệu từ notes_backup.json
  const handleRestore = () => {
    showConfirm(
      'Khôi phục dữ liệu',
      'Thao tác này sẽ ghi đè danh sách hiện tại bằng dữ liệu từ bản sao lưu. Tiếp tục?',
      async () => {
        const result = await restoreNotesFromBackup();
        if (!result.ok) {
          setStatusType('error');
          setStatusMessage(result.message);
          showNotice('Khôi phục thất bại', result.message);
          return;
        }
        setNotes(result.notes);
        setStatusType('info');
        setStatusMessage(result.message);
        showNotice('Khôi phục thành công', result.message);
      }
    );
  };

  // Xóa toàn bộ dữ liệu (xóa tệp notes.json)
  const handleClearAllData = () => {
    showConfirm(
      'Xóa toàn bộ dữ liệu',
      'Bạn muốn xóa tệp notes.json và toàn bộ ghi chú hiện tại để kiểm thử khôi phục?',
      async () => {
        await deleteNotesFile();
        setNotes([]);
        setStatusType('info');
        setStatusMessage(
          'Đã xóa tệp notes.json. Bạn có thể nhấn "Khôi phục" hoặc "Đọc lại tệp" để kiểm thử.'
        );
      }
    );
  };

  // Kiểm thử trường hợp dữ liệu tệp notes.json không hợp lệ
  const handleSimulateCorruptFile = async () => {
    await writeCorruptNotesFileForTest();
    await readStartupData();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F1F5F9" />
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <Text style={styles.appTitle}>📒 NotebookApp</Text>
          <TouchableOpacity
            style={styles.addBtn}
            onPress={() => {
              setEditingNote(null);
              setModalVisible(true);
            }}
          >
            <Text style={styles.addBtnText}>➕ Thêm mới</Text>
          </TouchableOpacity>
        </View>

        <View
          style={[
            styles.statusBox,
            statusType === 'error' ? styles.statusError : styles.statusInfo,
          ]}
        >
          <Text
            style={[
              styles.statusText,
              statusType === 'error' && styles.statusTextError,
            ]}
          >
            {statusMessage}
          </Text>
        </View>

        <TextInput
          style={styles.searchInput}
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="🔍 Tìm kiếm theo mã, tiêu đề, nội dung..."
          placeholderTextColor="#94A3B8"
        />

        <CategoryStatsBar
          categories={CATEGORIES}
          categoryCounts={categoryCounts}
          totalCount={notes.length}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <View style={styles.toolbarRow}>
          <TouchableOpacity
            style={[styles.toolBtn, styles.backupBtn]}
            onPress={handleBackup}
          >
            <Text style={styles.toolBtnText}>💾 Sao lưu</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toolBtn, styles.restoreBtn]}
            onPress={handleRestore}
          >
            <Text style={styles.toolBtnText}>♻️ Khôi phục</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toolBtn, styles.clearBtn]}
            onPress={handleClearAllData}
          >
            <Text style={styles.toolBtnText}>🗑 Xóa hết</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.testRow}>
          <TouchableOpacity
            style={styles.testBtn}
            onPress={handleCreate10SampleNotes}
          >
            <Text style={styles.testBtnText}>⚡ Tạo 10 ghi chú mẫu</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.testBtn}
            onPress={handleSimulateCorruptFile}
          >
            <Text style={styles.testBtnText}>🧪 Test tệp lỗi</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.testBtn} onPress={readStartupData}>
            <Text style={styles.testBtnText}>↻ Đọc lại tệp</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={filteredNotes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <NoteItemCard
              note={item}
              onEdit={(note) => {
                setEditingNote(note);
                setModalVisible(true);
              }}
              onDelete={handleDeleteNote}
            />
          )}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>
                Không có ghi chú nào hiển thị. Nhấn "➕ Thêm mới" hoặc "⚡ Tạo 10 ghi chú mẫu" để bắt đầu.
              </Text>
            </View>
          }
        />

        <NoteFormModal
          visible={modalVisible}
          editingNote={editingNote}
          categories={CATEGORIES}
          onClose={() => {
            setModalVisible(false);
            setEditingNote(null);
          }}
          onSubmit={handleSubmitNote}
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
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
  },
  addBtn: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
  },
  addBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  },
  statusBox: {
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 10,
    borderLeftWidth: 4,
  },
  statusInfo: {
    backgroundColor: '#E0F2FE',
    borderLeftColor: '#0284C7',
  },
  statusError: {
    backgroundColor: '#FEE2E2',
    borderLeftColor: '#DC2626',
  },
  statusText: {
    fontSize: 13,
    color: '#0369A1',
    fontWeight: '600',
  },
  statusTextError: {
    color: '#B91C1C',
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
    marginBottom: 10,
  },
  toolbarRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  toolBtn: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 9,
    alignItems: 'center',
  },
  backupBtn: {
    backgroundColor: '#0284C7',
  },
  restoreBtn: {
    backgroundColor: '#16A34A',
  },
  clearBtn: {
    backgroundColor: '#DC2626',
  },
  toolBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  },
  testRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 10,
  },
  testBtn: {
    flex: 1,
    backgroundColor: '#E2E8F0',
    paddingVertical: 7,
    borderRadius: 8,
    alignItems: 'center',
  },
  testBtnText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#334155',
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
    textAlign: 'center',
    lineHeight: 19,
  },
});