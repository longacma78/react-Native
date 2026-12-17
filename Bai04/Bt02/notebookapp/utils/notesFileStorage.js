import { Platform } from 'react-native';

export const NOTES_FILENAME = 'notes.json';
export const BACKUP_FILENAME = 'notes_backup.json';

export const CATEGORIES = ['Học tập', 'Công việc', 'Cá nhân', 'Ý tưởng'];

const isWeb = Platform.OS === 'web';
const WEB_VFS_PREFIX = 'notebook_app_vfs_';

let cachedFS = null;
const getFileSystem = () => {
  if (isWeb) return null;
  if (!cachedFS) {
    cachedFS = require('expo-file-system');
  }
  return cachedFS;
};

const hasModernApi = (fs) =>
  Boolean(fs && fs.File && fs.Paths && fs.Paths.document);

const getNativeFile = (fs, filename) => new fs.File(fs.Paths.document, filename);
const getLegacyUri = (fs, filename) => `${fs.documentDirectory}${filename}`;

const fileExists = async (filename) => {
  if (isWeb) {
    return window.localStorage.getItem(WEB_VFS_PREFIX + filename) !== null;
  }
  const fs = getFileSystem();
  if (hasModernApi(fs)) {
    return getNativeFile(fs, filename).exists;
  }
  const info = await fs.getInfoAsync(getLegacyUri(fs, filename));
  return info.exists;
};

const readTextFile = async (filename) => {
  if (isWeb) {
    return window.localStorage.getItem(WEB_VFS_PREFIX + filename);
  }
  const fs = getFileSystem();
  if (hasModernApi(fs)) {
    return await getNativeFile(fs, filename).text();
  }
  return await fs.readAsStringAsync(getLegacyUri(fs, filename));
};

const writeTextFile = async (filename, content) => {
  if (isWeb) {
    window.localStorage.setItem(WEB_VFS_PREFIX + filename, content);
    return;
  }
  const fs = getFileSystem();
  if (hasModernApi(fs)) {
    const file = getNativeFile(fs, filename);
    if (!file.exists) {
      file.create({ overwrite: true });
    }
    file.write(content);
    return;
  }
  await fs.writeAsStringAsync(getLegacyUri(fs, filename), content);
};

const deleteTextFile = async (filename) => {
  if (isWeb) {
    window.localStorage.removeItem(WEB_VFS_PREFIX + filename);
    return;
  }
  const fs = getFileSystem();
  if (hasModernApi(fs)) {
    const file = getNativeFile(fs, filename);
    if (file.exists) {
      file.delete();
    }
    return;
  }
  const uri = getLegacyUri(fs, filename);
  const info = await fs.getInfoAsync(uri);
  if (info.exists) {
    await fs.deleteAsync(uri);
  }
};

// Kiểm tra tính hợp lệ của mảng ghi chú đọc từ tệp JSON
export const validateNotesArray = (data) => {
  if (!Array.isArray(data)) return false;
  return data.every(
    (item) =>
      item &&
      typeof item === 'object' &&
      typeof item.id === 'string' &&
      typeof item.title === 'string' &&
      typeof item.content === 'string' &&
      typeof item.category === 'string' &&
      typeof item.updatedAt === 'string'
  );
};

// Đọc danh sách ghi chú từ notes.json (xử lý tệp không tồn tại hoặc dữ liệu không hợp lệ)
export const loadNotesFromFile = async () => {
  try {
    const exists = await fileExists(NOTES_FILENAME);
    if (!exists) {
      return {
        ok: true,
        status: 'NOT_FOUND',
        notes: [],
        message:
          'Tệp notes.json chưa tồn tại. Hệ thống đã khởi tạo danh sách trống.',
      };
    }

    const rawContent = await readTextFile(NOTES_FILENAME);
    if (!rawContent || !rawContent.trim()) {
      return {
        ok: false,
        status: 'INVALID_DATA',
        notes: [],
        message: 'Tệp notes.json bị rỗng hoặc dữ liệu không hợp lệ.',
      };
    }

    const parsed = JSON.parse(rawContent);
    if (!validateNotesArray(parsed)) {
      return {
        ok: false,
        status: 'INVALID_DATA',
        notes: [],
        message:
          'Cấu trúc dữ liệu trong notes.json không hợp lệ (sai định dạng mảng ghi chú).',
      };
    }

    return {
      ok: true,
      status: 'LOADED',
      notes: parsed,
      message: `Đã đọc thành công ${parsed.length} ghi chú từ tệp notes.json.`,
    };
  } catch (error) {
    return {
      ok: false,
      status: 'INVALID_DATA',
      notes: [],
      message:
        'Không thể phân tích JSON trong tệp notes.json (dữ liệu bị hỏng hoặc không hợp lệ).',
    };
  }
};

// Ghi danh sách ghi chú vào tệp notes.json
export const saveNotesToFile = async (notes) => {
  const jsonString = JSON.stringify(notes, null, 2);
  await writeTextFile(NOTES_FILENAME, jsonString);
};

// Sao lưu danh sách ghi chú ra tệp notes_backup.json
export const backupNotesToFile = async (notes) => {
  const payload = {
    version: 1,
    backedUpAt: new Date().toISOString(),
    count: notes.length,
    notes,
  };
  await writeTextFile(BACKUP_FILENAME, JSON.stringify(payload, null, 2));
  return payload;
};

// Khôi phục dữ liệu từ tệp notes_backup.json và ghi lại vào notes.json
export const restoreNotesFromBackup = async () => {
  try {
    const exists = await fileExists(BACKUP_FILENAME);
    if (!exists) {
      return {
        ok: false,
        status: 'BACKUP_NOT_FOUND',
        message: 'Không tìm thấy tệp sao lưu notes_backup.json trên thiết bị.',
      };
    }

    const rawBackup = await readTextFile(BACKUP_FILENAME);
    const parsed = JSON.parse(rawBackup);

    if (!parsed || !validateNotesArray(parsed.notes)) {
      return {
        ok: false,
        status: 'BACKUP_INVALID',
        message: 'Dữ liệu trong tệp sao lưu notes_backup.json không hợp lệ.',
      };
    }

    await saveNotesToFile(parsed.notes);
    return {
      ok: true,
      status: 'RESTORED',
      notes: parsed.notes,
      backedUpAt: parsed.backedUpAt,
      message: `Đã khôi phục thành công ${parsed.notes.length} ghi chú từ bản sao lưu.`,
    };
  } catch (error) {
    return {
      ok: false,
      status: 'BACKUP_INVALID',
      message: 'Tệp sao lưu notes_backup.json bị lỗi JSON không thể khôi phục.',
    };
  }
};

// Xóa tệp notes.json (dùng cho kiểm thử xóa dữ liệu & trường hợp tệp không tồn tại)
export const deleteNotesFile = async () => {
  await deleteTextFile(NOTES_FILENAME);
};

// Ghi chuỗi JSON hỏng vào notes.json để kiểm thử xử lý dữ liệu không hợp lệ
export const writeCorruptNotesFileForTest = async () => {
  await writeTextFile(NOTES_FILENAME, '{ "corrupt_json": [1, 2, invalid_syntax');
};

export const formatDateTime = (isoString) => {
  if (!isoString) return '---';
  return new Date(isoString).toLocaleString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
};