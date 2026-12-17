import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  AppState,
  Keyboard,
  PanResponder,
  Animated,
  Alert,
  Modal,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Clipboard from 'expo-clipboard';
import { Ionicons } from '@expo/vector-icons';

const NOTES_STORAGE_KEY = '@offline_notes_list_v1';
const DRAFT_STORAGE_KEY = '@offline_notes_draft_v1';

const CATEGORIES = [
  { id: 'Học tập', color: '#2563EB', bg: '#EFF6FF', icon: 'book-outline' },
  { id: 'Công việc', color: '#9333EA', bg: '#FAF5FF', icon: 'briefcase-outline' },
  { id: 'Cá nhân', color: '#16A34A', bg: '#F0FDF4', icon: 'person-outline' },
  { id: 'Ý tưởng', color: '#D97706', bg: '#FFFBEB', icon: 'bulb-outline' },
];

const getCategoryMeta = (catId) =>
  CATEGORIES.find((c) => c.id === catId) || CATEGORIES[0];

const formatTimeNow = () =>
  new Date().toLocaleString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
    day: '2-digit',
    month: '2-digit',
  });

// Component thẻ ghi chú hỗ trợ vuốt trái để xóa, vuốt phải để đánh dấu quan trọng (PanResponder)
function SwipeableNoteCard({
  note,
  onEdit,
  onCopy,
  onRequestDelete,
  onToggleImportant,
}) {
  const translateX = useRef(new Animated.Value(0)).current;
  const latestRef = useRef({ note, onRequestDelete, onToggleImportant });

  useEffect(() => {
    latestRef.current = { note, onRequestDelete, onToggleImportant };
  }, [note, onRequestDelete, onToggleImportant]);

  const resetPosition = () => {
    Animated.spring(translateX, {
      toValue: 0,
      friction: 7,
      tension: 60,
      useNativeDriver: false,
    }).start();
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => false,
      onMoveShouldSetPanResponder: (_, gs) =>
        Math.abs(gs.dx) > 10 && Math.abs(gs.dx) > Math.abs(gs.dy) * 1.2,
      onPanResponderMove: (_, gs) => {
        const clampedX = Math.max(-130, Math.min(130, gs.dx));
        translateX.setValue(clampedX);
      },
      onPanResponderRelease: (_, gs) => {
        if (gs.dx <= -75) {
          // Vuốt sang trái để xóa (hiển thị hộp thoại xác nhận)
          resetPosition();
          latestRef.current.onRequestDelete(latestRef.current.note);
        } else if (gs.dx >= 75) {
          // Vuốt sang phải để đánh dấu / bỏ đánh dấu quan trọng
          resetPosition();
          latestRef.current.onToggleImportant(latestRef.current.note.id);
        } else {
          resetPosition();
        }
      },
      onPanResponderTerminate: resetPosition,
    })
  ).current;

  const catMeta = getCategoryMeta(note.category);

  return (
    <View style={styles.swipeContainer}>
      {/* Lớp nền lộ ra khi vuốt trái / vuốt phải */}
      <View style={styles.swipeBackdrop}>
        <View style={styles.swipeLeftHint}>
          <Ionicons name="star" size={20} color="#FFFFFF" />
          <Text style={styles.swipeHintText}>
            {note.important ? 'Bỏ quan trọng' : 'Quan trọng'}
          </Text>
        </View>

        <View style={styles.swipeRightHint}>
          <Text style={styles.swipeHintText}>Xóa</Text>
          <Ionicons name="trash" size={20} color="#FFFFFF" />
        </View>
      </View>

      {/* Thẻ ghi chú di chuyển theo thao tác vuốt */}
      <Animated.View
        {...panResponder.panHandlers}
        style={[
          styles.noteCard,
          note.important && styles.noteCardImportant,
          { transform: [{ translateX }] },
        ]}
      >
        <View style={styles.noteTopRow}>
          <View style={[styles.catBadge, { backgroundColor: catMeta.bg }]}>
            <Ionicons name={catMeta.icon} size={13} color={catMeta.color} />
            <Text style={[styles.catBadgeText, { color: catMeta.color }]}>
              {note.category}
            </Text>
          </View>

          <View style={styles.noteRightMeta}>
            {note.important && (
              <View style={styles.importantBadge}>
                <Ionicons name="star" size={12} color="#B45309" />
                <Text style={styles.importantBadgeText}>Quan trọng</Text>
              </View>
            )}
            <Text style={styles.noteTime}>{note.updatedAt}</Text>
          </View>
        </View>

        <Text style={styles.noteTitle}>{note.title}</Text>
        <Text style={styles.noteContent}>{note.content}</Text>

        <View style={styles.noteActionsRow}>
          <TouchableOpacity
            style={styles.miniActionBtn}
            onPress={() => onToggleImportant(note.id)}
          >
            <Ionicons
              name={note.important ? 'star' : 'star-outline'}
              size={15}
              color={note.important ? '#D97706' : '#64748B'}
            />
            <Text style={styles.miniActionText}>
              {note.important ? 'Bỏ sao' : 'Quan trọng'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.miniActionBtn}
            onPress={() => onCopy(note)}
          >
            <Ionicons name="copy-outline" size={15} color="#0D9488" />
            <Text style={[styles.miniActionText, { color: '#0D9488' }]}>Sao chép</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.miniActionBtn}
            onPress={() => onEdit(note)}
          >
            <Ionicons name="create-outline" size={15} color="#2563EB" />
            <Text style={[styles.miniActionText, { color: '#2563EB' }]}>Sửa</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.miniActionBtn}
            onPress={() => onRequestDelete(note)}
          >
            <Ionicons name="trash-outline" size={15} color="#DC2626" />
            <Text style={[styles.miniActionText, { color: '#DC2626' }]}>Xóa</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </View>
  );
}

export default function App() {
  // Danh sách ghi chú & bộ lọc tìm kiếm
  const [notes, setNotes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('Tất cả');

  // Form soạn thảo (hỗ trợ cả Thêm mới & Sửa)
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Học tập');
  const [editingId, setEditingId] = useState(null);

  // Dự phòng Clipboard cho Web preview & thông báo trạng thái
  const [backupClipboard, setBackupClipboard] = useState('');
  const [statusMessage, setStatusMessage] = useState(
    'Dữ liệu được lưu Offline tự động bằng AsyncStorage.'
  );
  const [statusType, setStatusType] = useState('idle');

  // Modal dự phòng cho Web khi Alert.alert không hiển thị trên trình duyệt
  const [modal, setModal] = useState({
    visible: false,
    title: '',
    message: '',
    icon: 'information-circle',
    color: '#2563EB',
    confirmText: 'Đóng',
    cancelText: null,
    onConfirm: null,
    onCancel: null,
  });

  const hasHydratedRef = useRef(false);
  const draftRef = useRef({ title: '', content: '', category: 'Học tập', editingId: null });
  const appStateRef = useRef(AppState.currentState);
  const scrollRef = useRef(null);

  const closeModal = () => setModal((prev) => ({ ...prev, visible: false }));

  // Hiển thị thông báo bằng Alert (Mobile) hoặc Modal (Web)
  const showNotice = (noticeTitle, noticeMsg, type = 'info') => {
    const colorMap = {
      success: '#16A34A',
      warning: '#D97706',
      danger: '#DC2626',
      info: '#2563EB',
    };
    const iconMap = {
      success: 'checkmark-circle',
      warning: 'alert-circle',
      danger: 'trash',
      info: 'information-circle',
    };

    if (Platform.OS === 'web') {
      setModal({
        visible: true,
        title: noticeTitle,
        message: noticeMsg,
        icon: iconMap[type] || 'information-circle',
        color: colorMap[type] || '#2563EB',
        confirmText: 'Đóng',
        cancelText: null,
        onConfirm: closeModal,
        onCancel: null,
      });
    } else {
      Alert.alert(noticeTitle, noticeMsg);
    }
  };

  // Hiển thị hộp thoại xác nhận trước khi xóa
  const showConfirmDelete = (note) => {
    const confirmTitle = 'Xác nhận xóa ghi chú';
    const confirmMsg = `Bạn có chắc chắn muốn xóa ghi chú "${note.title}" không?`;

    if (Platform.OS === 'web') {
      setModal({
        visible: true,
        title: confirmTitle,
        message: confirmMsg,
        icon: 'trash',
        color: '#DC2626',
        confirmText: 'Đồng ý xóa',
        cancelText: 'Hủy bỏ',
        onConfirm: () => {
          deleteNoteById(note.id, note.title);
          closeModal();
        },
        onCancel: () => {
          setStatusType('warning');
          setStatusMessage('Đã hủy thao tác xóa ghi chú.');
          closeModal();
        },
      });
    } else {
      Alert.alert(confirmTitle, confirmMsg, [
        {
          text: 'Hủy bỏ',
          style: 'cancel',
          onPress: () => {
            setStatusType('warning');
            setStatusMessage('Đã hủy thao tác xóa ghi chú.');
          },
        },
        {
          text: 'Đồng ý xóa',
          style: 'destructive',
          onPress: () => deleteNoteById(note.id, note.title),
        },
      ]);
    }
  };

  // Đồng bộ draftRef với dữ liệu đang soạn
  useEffect(() => {
    draftRef.current = { title, content, category, editingId };
    if (hasHydratedRef.current) {
      AsyncStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draftRef.current)).catch(() => {});
    }
  }, [title, content, category, editingId]);

  // 1. Khôi phục danh sách ghi chú & nội dung đang soạn khi mở lại ứng dụng
  useEffect(() => {
    const restoreData = async () => {
      try {
        const [savedNotesJson, savedDraftJson] = await Promise.all([
          AsyncStorage.getItem(NOTES_STORAGE_KEY),
          AsyncStorage.getItem(DRAFT_STORAGE_KEY),
        ]);

        if (savedNotesJson) {
          setNotes(JSON.parse(savedNotesJson));
        }

        if (savedDraftJson) {
          const draft = JSON.parse(savedDraftJson);
          if (draft.title || draft.content) {
            setTitle(draft.title || '');
            setContent(draft.content || '');
            setCategory(draft.category || 'Học tập');
            setEditingId(draft.editingId || null);
            setStatusType('info');
            setStatusMessage('Đã khôi phục nội dung đang soạn dở từ phiên trước!');
          }
        }
      } catch (error) {
        setStatusType('danger');
        setStatusMessage('Lỗi khi khôi phục dữ liệu từ AsyncStorage.');
      } finally {
        hasHydratedRef.current = true;
      }
    };

    restoreData();
  }, []);

  // 2. Tự động lưu nội dung đang soạn khi ứng dụng chuyển xuống background (AppState)
  useEffect(() => {
    const subscription = AppState.addEventListener('change', async (nextAppState) => {
      if (nextAppState === 'background' || nextAppState === 'inactive') {
        try {
          await AsyncStorage.setItem(
            DRAFT_STORAGE_KEY,
            JSON.stringify(draftRef.current)
          );
        } catch (e) {
          // Bỏ qua lỗi lưu nháp
        }
      } else if (
        (appStateRef.current === 'background' || appStateRef.current === 'inactive') &&
        nextAppState === 'active'
      ) {
        if (draftRef.current.title || draftRef.current.content) {
          setStatusType('info');
          setStatusMessage(
            `Đã tự động lưu bản nháp khi xuống background lúc ${formatTimeNow()}.`
          );
        }
      }
      appStateRef.current = nextAppState;
    });

    return () => subscription.remove();
  }, []);

  // Lưu danh sách ghi chú xuống AsyncStorage
  const persistNotes = async (updatedNotes) => {
    setNotes(updatedNotes);
    try {
      await AsyncStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(updatedNotes));
    } catch (error) {
      showNotice('Lỗi lưu trữ', 'Không thể lưu ghi chú vào AsyncStorage.', 'danger');
    }
  };

  // Xóa trắng form & bản nháp
  const clearFormAndDraft = async () => {
    setTitle('');
    setContent('');
    setCategory('Học tập');
    setEditingId(null);
    await AsyncStorage.removeItem(DRAFT_STORAGE_KEY).catch(() => {});
  };

  // Thêm mới hoặc Cập nhật ghi chú
  const handleSaveNote = async () => {
    if (!title.trim() || !content.trim()) {
      setStatusType('warning');
      setStatusMessage('Vui lòng nhập đầy đủ cả Tiêu đề và Nội dung ghi chú!');
      showNotice(
        'Thiếu thông tin',
        'Bạn cần nhập cả Tiêu đề và Nội dung trước khi lưu ghi chú.',
        'warning'
      );
      return;
    }

    Keyboard.dismiss();

    if (editingId) {
      const updated = notes.map((item) =>
        item.id === editingId
          ? {
              ...item,
              title: title.trim(),
              content: content.trim(),
              category,
              updatedAt: formatTimeNow(),
            }
          : item
      );
      await persistNotes(updated);
      setStatusType('success');
      setStatusMessage(`Đã cập nhật ghi chú "${title.trim()}"!`);
      await clearFormAndDraft();
    } else {
      const newNote = {
        id: Date.now().toString(),
        title: title.trim(),
        content: content.trim(),
        category,
        important: false,
        updatedAt: formatTimeNow(),
      };
      const updated = [newNote, ...notes];
      await persistNotes(updated);
      setStatusType('success');
      setStatusMessage(`Đã thêm ghi chú "${newNote.title}" thành công!`);
      await clearFormAndDraft();
    }
  };

  // Đưa ghi chú lên form để sửa
  const handleEditNote = (note) => {
    setEditingId(note.id);
    setTitle(note.title);
    setContent(note.content);
    setCategory(note.category);
    setStatusType('info');
    setStatusMessage(`Đang chỉnh sửa ghi chú "${note.title}"...`);
    scrollRef.current?.scrollTo({ y: 0, animated: true });
  };

  // Xóa ghi chú theo ID sau khi xác nhận
  const deleteNoteById = async (id, noteTitle) => {
    const updated = notes.filter((item) => item.id !== id);
    await persistNotes(updated);
    if (editingId === id) {
      await clearFormAndDraft();
    }
    setStatusType('danger');
    setStatusMessage(`Đã xóa ghi chú "${noteTitle}"!`);
  };

  // Đánh dấu / bỏ đánh dấu quan trọng
  const handleToggleImportant = async (id) => {
    let toggledNote = null;
    const updated = notes.map((item) => {
      if (item.id === id) {
        toggledNote = { ...item, important: !item.important };
        return toggledNote;
      }
      return item;
    });
    await persistNotes(updated);
    if (toggledNote) {
      setStatusType('info');
      setStatusMessage(
        toggledNote.important
          ? `Đã đánh dấu "${toggledNote.title}" là ghi chú quan trọng ⭐`
          : `Đã bỏ đánh dấu quan trọng cho "${toggledNote.title}"`
      );
    }
  };

  // Sao chép nội dung ghi chú vào Clipboard
  const handleCopyNote = async (note) => {
    const textToCopy = `${note.title}\n${note.content}`;
    setBackupClipboard(textToCopy);
    try {
      await Clipboard.setStringAsync(textToCopy);
    } catch (e) {
      // Dự phòng cho iframe Web
    }
    Keyboard.dismiss();
    setStatusType('success');
    setStatusMessage(`Đã sao chép nội dung ghi chú "${note.title}" vào Clipboard!`);
    showNotice('Đã sao chép', `Nội dung "${note.title}" đã được chép vào Clipboard.`, 'success');
  };

  // Dán nội dung từ Clipboard vào ô nội dung đang soạn
  const handlePasteToContent = async () => {
    try {
      const clipText = await Clipboard.getStringAsync();
      if (!clipText) {
        if (Platform.OS === 'web' && backupClipboard) {
          setContent((prev) => (prev ? `${prev}\n${backupClipboard}` : backupClipboard));
          setStatusType('info');
          setStatusMessage('Đã dán nội dung từ Clipboard vào ô soạn thảo!');
          return;
        }
        showNotice('Clipboard trống', 'Chưa có văn bản nào trong Clipboard để dán.', 'warning');
        return;
      }

      setContent((prev) => (prev ? `${prev}\n${clipText}` : clipText));
      setStatusType('info');
      setStatusMessage('Đã dán nội dung từ Clipboard vào ô soạn thảo!');
    } catch (error) {
      if (Platform.OS === 'web' && backupClipboard) {
        setContent((prev) => (prev ? `${prev}\n${backupClipboard}` : backupClipboard));
        setStatusType('info');
        setStatusMessage('Đã dán nội dung từ Clipboard vào ô soạn thảo!');
        return;
      }
      showNotice(
        'Trình duyệt chặn đọc Clipboard',
        'Hãy bấm "Sao chép" ở một ghi chú trước hoặc dùng Expo Go trên điện thoại.',
        'warning'
      );
    }
  };

  // Lọc ghi chú theo tìm kiếm & phân loại
  const filteredNotes = notes.filter((note) => {
    const q = searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      note.title.toLowerCase().includes(q) ||
      note.content.toLowerCase().includes(q);

    const matchCategory =
      filterCategory === 'Tất cả'
        ? true
        : filterCategory === 'Quan trọng'
        ? note.important
        : note.category === filterCategory;

    return matchSearch && matchCategory;
  });

  const getStatusColor = () => {
    switch (statusType) {
      case 'success':
        return '#16A34A';
      case 'warning':
        return '#D97706';
      case 'danger':
        return '#DC2626';
      default:
        return '#2563EB';
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#1D4ED8" barStyle="light-content" />

      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.wrapper}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.decorCircle1} />
            <View style={styles.decorCircle2} />
            <View style={styles.logoBadge}>
              <Ionicons name="journal-outline" size={26} color="#FFFFFF" />
            </View>
            <Text style={styles.title}>OFFLINE NOTE APP</Text>
            <Text style={styles.subtitle}>
              Bài 03 - BT06 • Quản lý ghi chú Offline
            </Text>
          </View>

          <View style={styles.content}>
            {/* Thanh trạng thái hoạt động */}
            <View style={[styles.statusBanner, { borderLeftColor: getStatusColor() }]}>
              <Ionicons name="sync-outline" size={16} color={getStatusColor()} />
              <Text style={styles.statusBannerText}>{statusMessage}</Text>
            </View>

            {/* Form Thêm / Sửa ghi chú */}
            <View style={styles.formCard}>
              <View style={styles.formHeaderRow}>
                <Text style={styles.sectionLabel}>
                  {editingId ? 'CHỈNH SỬA GHI CHÚ' : 'SOẠN GHI CHÚ MỚI'}
                </Text>
                {(title || content || editingId) && (
                  <TouchableOpacity onPress={clearFormAndDraft}>
                    <Text style={styles.clearDraftText}>
                      {editingId ? 'Hủy sửa' : 'Xóa nháp'}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>

              {/* Chọn phân loại */}
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.catChipScroll}
              >
                {CATEGORIES.map((cat) => {
                  const active = category === cat.id;
                  return (
                    <TouchableOpacity
                      key={cat.id}
                      style={[
                        styles.catSelectChip,
                        active && { backgroundColor: cat.color, borderColor: cat.color },
                      ]}
                      onPress={() => setCategory(cat.id)}
                    >
                      <Ionicons
                        name={cat.icon}
                        size={14}
                        color={active ? '#FFFFFF' : cat.color}
                      />
                      <Text
                        style={[
                          styles.catSelectText,
                          active && { color: '#FFFFFF' },
                        ]}
                      >
                        {cat.id}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>

              <TextInput
                style={styles.input}
                placeholder="Tiêu đề ghi chú..."
                placeholderTextColor="#94A3B8"
                value={title}
                onChangeText={setTitle}
              />

              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Nội dung ghi chú (tự động lưu nháp khi thoát hoặc xuống nền)..."
                placeholderTextColor="#94A3B8"
                multiline
                numberOfLines={3}
                value={content}
                onChangeText={setContent}
              />

              <View style={styles.formButtonsRow}>
                <TouchableOpacity
                  style={styles.pasteBtn}
                  onPress={handlePasteToContent}
                  activeOpacity={0.8}
                >
                  <Ionicons name="clipboard-outline" size={17} color="#0D9488" />
                  <Text style={styles.pasteBtnText}>Dán Clipboard</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.saveBtn,
                    { backgroundColor: editingId ? '#2563EB' : '#16A34A' },
                  ]}
                  onPress={handleSaveNote}
                  activeOpacity={0.8}
                >
                  <Ionicons
                    name={editingId ? 'checkmark-done-outline' : 'add-circle-outline'}
                    size={18}
                    color="#FFFFFF"
                  />
                  <Text style={styles.saveBtnText}>
                    {editingId ? 'Cập nhật' : 'Lưu ghi chú'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Tìm kiếm & Lọc theo phân loại */}
            <View style={styles.searchCard}>
              <View style={styles.searchWrapper}>
                <Ionicons name="search-outline" size={18} color="#64748B" />
                <TextInput
                  style={styles.searchInput}
                  placeholder="Tìm kiếm theo tiêu đề hoặc nội dung..."
                  placeholderTextColor="#94A3B8"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                />
                {searchQuery ? (
                  <TouchableOpacity onPress={() => setSearchQuery('')}>
                    <Ionicons name="close-circle" size={18} color="#94A3B8" />
                  </TouchableOpacity>
                ) : null}
              </View>

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.filterScroll}
              >
                {['Tất cả', 'Quan trọng', ...CATEGORIES.map((c) => c.id)].map((item) => {
                  const active = filterCategory === item;
                  return (
                    <TouchableOpacity
                      key={item}
                      style={[
                        styles.filterChip,
                        active && styles.filterChipActive,
                      ]}
                      onPress={() => setFilterCategory(item)}
                    >
                      <Text
                        style={[
                          styles.filterChipText,
                          active && styles.filterChipTextActive,
                        ]}
                      >
                        {item === 'Quan trọng' ? '⭐ Quan trọng' : item}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>

            {/* Danh sách ghi chú */}
            <View style={styles.listHeaderRow}>
              <Text style={styles.sectionLabel}>
                DANH SÁCH GHI CHÚ ({filteredNotes.length})
              </Text>
              <Text style={styles.swipeGuideText}>
                ← Vuốt trái xóa • Vuốt phải ⭐ →
              </Text>
            </View>

            {filteredNotes.length === 0 ? (
              <View style={styles.emptyBox}>
                <Ionicons name="document-text-outline" size={34} color="#94A3B8" />
                <Text style={styles.emptyText}>
                  {notes.length === 0
                    ? 'Chưa có ghi chú nào. Hãy thêm ghi chú đầu tiên ở trên!'
                    : 'Không tìm thấy ghi chú phù hợp với từ khóa/bộ lọc.'}
                </Text>
              </View>
            ) : (
              filteredNotes.map((note) => (
                <SwipeableNoteCard
                  key={note.id}
                  note={note}
                  onEdit={handleEditNote}
                  onCopy={handleCopyNote}
                  onRequestDelete={showConfirmDelete}
                  onToggleImportant={handleToggleImportant}
                />
              ))
            )}
          </View>

          <Text style={styles.footer}>
            React Native • Bài 03 - BT06 (OfflineNoteApp)
          </Text>
        </View>
      </ScrollView>

      {/* Modal dự phòng cho Web */}
      <Modal
        visible={modal.visible}
        transparent
        animationType="fade"
        onRequestClose={modal.onCancel || closeModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={[styles.modalIconCircle, { backgroundColor: `${modal.color}18` }]}>
              <Ionicons name={modal.icon} size={34} color={modal.color} />
            </View>
            <Text style={styles.modalTitle}>{modal.title}</Text>
            <Text style={styles.modalMessage}>{modal.message}</Text>

            <View style={styles.modalActions}>
              {modal.cancelText && (
                <TouchableOpacity
                  style={[styles.modalBtn, styles.modalCancelBtn]}
                  onPress={modal.onCancel}
                >
                  <Text style={styles.modalCancelText}>{modal.cancelText}</Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity
                style={[styles.modalBtn, { backgroundColor: modal.color, flex: 1 }]}
                onPress={modal.onConfirm}
              >
                <Text style={styles.modalConfirmText}>{modal.confirmText}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const cardShadow = Platform.select({
  web: { boxShadow: '0px 6px 18px rgba(15, 23, 42, 0.06)' },
  default: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingVertical: Platform.OS === 'web' ? 24 : 0,
    paddingHorizontal: Platform.OS === 'web' ? 16 : 0,
  },
  wrapper: {
    width: '100%',
    maxWidth: 540,
    flex: 1,
    backgroundColor: '#F8FAFC',
    borderRadius: Platform.OS === 'web' ? 24 : 0,
    overflow: 'hidden',
    ...Platform.select({
      web: { boxShadow: '0px 16px 40px rgba(15, 23, 42, 0.1)' },
      default: {},
    }),
  },
  header: {
    backgroundColor: '#1D4ED8',
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 24) + 18 : 34,
    paddingBottom: 26,
    paddingHorizontal: 24,
    alignItems: 'center',
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    overflow: 'hidden',
  },
  decorCircle1: {
    position: 'absolute',
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: 'rgba(255,255,255,0.08)',
    top: -60,
    right: -30,
  },
  decorCircle2: {
    position: 'absolute',
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: 'rgba(255,255,255,0.06)',
    bottom: -30,
    left: -20,
  },
  logoBadge: {
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  subtitle: {
    color: '#DBEAFE',
    fontSize: 13.5,
    marginTop: 4,
  },
  content: {
    flex: 1,
    padding: 18,
  },
  statusBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 14,
    gap: 8,
  },
  statusBannerText: {
    flex: 1,
    fontSize: 12.5,
    color: '#334155',
    fontWeight: '600',
  },
  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 14,
    ...cardShadow,
  },
  formHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: '#64748B',
    letterSpacing: 0.8,
  },
  clearDraftText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#DC2626',
  },
  catChipScroll: {
    marginBottom: 12,
  },
  catSelectChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    backgroundColor: '#F8FAFC',
    marginRight: 8,
    gap: 5,
  },
  catSelectText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#334155',
  },
  input: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 14.5,
    color: '#0F172A',
    marginBottom: 10,
    ...Platform.select({
      web: { outlineStyle: 'none' },
      default: {},
    }),
  },
  textArea: {
    minHeight: 82,
    textAlignVertical: 'top',
  },
  formButtonsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 2,
  },
  pasteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F0FDFA',
    borderWidth: 1,
    borderColor: '#99F6E4',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 12,
    gap: 6,
  },
  pasteBtnText: {
    color: '#0D9488',
    fontSize: 13.5,
    fontWeight: '700',
  },
  saveBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    gap: 6,
  },
  saveBtnText: {
    color: '#FFFFFF',
    fontSize: 14.5,
    fontWeight: '700',
  },
  searchCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 16,
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 10,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 9,
    paddingHorizontal: 8,
    fontSize: 14,
    color: '#0F172A',
    ...Platform.select({
      web: { outlineStyle: 'none' },
      default: {},
    }),
  },
  filterScroll: {
    flexDirection: 'row',
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#F1F5F9',
    marginRight: 8,
  },
  filterChipActive: {
    backgroundColor: '#1D4ED8',
  },
  filterChipText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#475569',
  },
  filterChipTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  listHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  swipeGuideText: {
    fontSize: 11.5,
    color: '#64748B',
    fontWeight: '600',
  },
  swipeContainer: {
    position: 'relative',
    marginBottom: 12,
    borderRadius: 16,
    overflow: 'hidden',
  },
  swipeBackdrop: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 16,
    overflow: 'hidden',
  },
  swipeLeftHint: {
    flex: 1,
    height: '100%',
    backgroundColor: '#D97706',
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 18,
    gap: 6,
  },
  swipeRightHint: {
    flex: 1,
    height: '100%',
    backgroundColor: '#DC2626',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingRight: 18,
    gap: 6,
  },
  swipeHintText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  },
  noteCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    ...cardShadow,
  },
  noteCardImportant: {
    borderColor: '#F59E0B',
    borderWidth: 1.5,
    backgroundColor: '#FFFDF5',
  },
  noteTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  catBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
    gap: 5,
  },
  catBadgeText: {
    fontSize: 11.5,
    fontWeight: '700',
  },
  noteRightMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  importantBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    gap: 3,
  },
  importantBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#B45309',
  },
  noteTime: {
    fontSize: 11.5,
    color: '#94A3B8',
    fontWeight: '600',
  },
  noteTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 4,
  },
  noteContent: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
    marginBottom: 12,
  },
  noteActionsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    paddingTop: 10,
    gap: 14,
  },
  miniActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  miniActionText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#64748B',
  },
  emptyBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#CBD5E1',
  },
  emptyText: {
    marginTop: 8,
    fontSize: 13.5,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 20,
  },
  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    paddingVertical: 16,
    fontSize: 12,
    fontWeight: '500',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalCard: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
  },
  modalIconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  modalTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 8,
    textAlign: 'center',
  },
  modalMessage: {
    fontSize: 14,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 21,
    marginBottom: 20,
  },
  modalActions: {
    flexDirection: 'row',
    width: '100%',
    gap: 10,
  },
  modalBtn: {
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    ...Platform.select({
      web: { outlineStyle: 'none' },
      default: {},
    }),
  },
  modalCancelBtn: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  modalCancelText: {
    color: '#475569',
    fontWeight: '700',
    fontSize: 14.5,
  },
  modalConfirmText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14.5,
  },
});