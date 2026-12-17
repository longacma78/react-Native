import { Platform } from 'react-native';

const DB_NAME = 'student_management_v1.db';
const WEB_DB_KEY = 'student_app_web_relational_db_v1';
const isWeb = Platform.OS === 'web';

let nativeDb = null;

// Nạp expo-sqlite chỉ trên Android/iOS để tránh lỗi SharedArrayBuffer trên Snack Web
const getNativeDb = async () => {
  if (isWeb) return null;
  if (!nativeDb) {
    const SQLite = require('expo-sqlite');
    nativeDb = await SQLite.openDatabaseAsync(DB_NAME);
    await nativeDb.execAsync('PRAGMA foreign_keys = ON;');
  }
  return nativeDb;
};

// --- Bộ lưu trữ Web fallback mô phỏng đúng cấu trúc quan hệ 2 bảng ---
const readWebStore = () => {
  try {
    const raw = window.localStorage.getItem(WEB_DB_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    // Bỏ qua nếu JSON lỗi
  }
  return { nextClassId: 1, nextStudentId: 1, classes: [], students: [] };
};

const writeWebStore = (store) => {
  window.localStorage.setItem(WEB_DB_KEY, JSON.stringify(store));
};

// Dữ liệu mẫu: 3 lớp và 21 sinh viên
const SEED_CLASSES = [
  'CNTT K18A',
  'CNTT K18B',
  'Kỹ thuật Phần mềm K18',
];

const SEED_STUDENTS = [
  { classIndex: 0, code: 'SV001', fullname: 'Nguyễn Thành Long', email: 'longnt@sv.edu.vn', phone: '0901111001', score: 9.2 },
  { classIndex: 0, code: 'SV002', fullname: 'Trần Minh Anh', email: 'anhtm@sv.edu.vn', phone: '0901111002', score: 8.5 },
  { classIndex: 0, code: 'SV003', fullname: 'Lê Hoàng Bảo', email: 'baolh@sv.edu.vn', phone: '0901111003', score: 7.8 },
  { classIndex: 0, code: 'SV004', fullname: 'Phạm Thu Hà', email: 'hapt@sv.edu.vn', phone: '0901111004', score: 8.9 },
  { classIndex: 0, code: 'SV005', fullname: 'Võ Quốc Đạt', email: 'datvq@sv.edu.vn', phone: '0901111005', score: 6.7 },
  { classIndex: 0, code: 'SV006', fullname: 'Đặng Ngọc Linh', email: 'linhdn@sv.edu.vn', phone: '0901111006', score: 8.1 },
  { classIndex: 0, code: 'SV007', fullname: 'Bùi Tuấn Kiệt', email: 'kietbt@sv.edu.vn', phone: '0901111007', score: 7.4 },

  { classIndex: 1, code: 'SV008', fullname: 'Hoàng Gia Huy', email: 'huyhg@sv.edu.vn', phone: '0902222008', score: 8.0 },
  { classIndex: 1, code: 'SV009', fullname: 'Ngô Phương Thảo', email: 'thaonp@sv.edu.vn', phone: '0902222009', score: 9.0 },
  { classIndex: 1, code: 'SV010', fullname: 'Dương Đức Thắng', email: 'thangdd@sv.edu.vn', phone: '0902222010', score: 6.9 },
  { classIndex: 1, code: 'SV011', fullname: 'Lý Khánh Vy', email: 'vylk@sv.edu.vn', phone: '0902222011', score: 8.6 },
  { classIndex: 1, code: 'SV012', fullname: 'Mai Xuân Trường', email: 'truongmx@sv.edu.vn', phone: '0902222012', score: 7.5 },
  { classIndex: 1, code: 'SV013', fullname: 'Phan Mỹ Duyên', email: 'duyenpm@sv.edu.vn', phone: '0902222013', score: 8.3 },
  { classIndex: 1, code: 'SV014', fullname: 'Trịnh Công Sơn', email: 'sontc@sv.edu.vn', phone: '0902222014', score: 7.1 },

  { classIndex: 2, code: 'SV015', fullname: 'Vũ Hải Đăng', email: 'dangvh@sv.edu.vn', phone: '0903333015', score: 8.8 },
  { classIndex: 2, code: 'SV016', fullname: 'Đinh Tường Vy', email: 'vydt@sv.edu.vn', phone: '0903333016', score: 9.4 },
  { classIndex: 2, code: 'SV017', fullname: 'Lâm Tấn Phát', email: 'phatlt@sv.edu.vn', phone: '0903333017', score: 7.6 },
  { classIndex: 2, code: 'SV018', fullname: 'Châu Bảo Trâm', email: 'tramcb@sv.edu.vn', phone: '0903333018', score: 8.2 },
  { classIndex: 2, code: 'SV019', fullname: 'Tạ Quang Vinh', email: 'vinhtq@sv.edu.vn', phone: '0903333019', score: 6.5 },
  { classIndex: 2, code: 'SV020', fullname: 'Hồ Thùy Dương', email: 'duonght@sv.edu.vn', phone: '0903333020', score: 8.7 },
  { classIndex: 2, code: 'SV021', fullname: 'Nguyễn Hữu Phước', email: 'phuocnh@sv.edu.vn', phone: '0903333021', score: 7.9 },
];

// Khởi tạo 2 bảng có quan hệ 1-nhiều & seed dữ liệu mẫu lần đầu
export const initDatabase = async () => {
  if (isWeb) {
    const store = readWebStore();
    if (store.classes.length === 0) {
      const classIds = SEED_CLASSES.map((name) => {
        const id = store.nextClassId++;
        store.classes.push({ id, name });
        return id;
      });
      SEED_STUDENTS.forEach((sv) => {
        store.students.push({
          id: store.nextStudentId++,
          class_id: classIds[sv.classIndex],
          code: sv.code,
          fullname: sv.fullname,
          email: sv.email,
          phone: sv.phone,
          score: sv.score,
        });
      });
      writeWebStore(store);
    }
    return;
  }

  const db = await getNativeDb();
  await db.execAsync(`
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS classes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE
    );
    CREATE TABLE IF NOT EXISTS students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      class_id INTEGER NOT NULL,
      code TEXT NOT NULL UNIQUE,
      fullname TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      score REAL NOT NULL,
      FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
    );
  `);

  const row = await db.getFirstAsync('SELECT COUNT(*) AS count FROM classes');
  if (!row || row.count === 0) {
    const insertedClassIds = [];
    for (const className of SEED_CLASSES) {
      const res = await db.runAsync(
        'INSERT INTO classes (name) VALUES (?)',
        [className]
      );
      insertedClassIds.push(res.lastInsertRowId);
    }

    for (const sv of SEED_STUDENTS) {
      await db.runAsync(
        'INSERT INTO students (class_id, code, fullname, email, phone, score) VALUES (?, ?, ?, ?, ?, ?)',
        [
          insertedClassIds[sv.classIndex],
          sv.code,
          sv.fullname,
          sv.email,
          sv.phone,
          sv.score,
        ]
      );
    }
  }
};

// Lấy danh sách lớp học kèm thống kê số lượng sinh viên & điểm trung bình
export const getClassesWithStats = async () => {
  if (isWeb) {
    const store = readWebStore();
    return store.classes.map((cls) => {
      const list = store.students.filter((s) => s.class_id === cls.id);
      const sum = list.reduce((acc, s) => acc + Number(s.score || 0), 0);
      return {
        id: cls.id,
        name: cls.name,
        studentCount: list.length,
        avgScore: list.length > 0 ? Number((sum / list.length).toFixed(2)) : 0,
      };
    });
  }

  const db = await getNativeDb();
  return await db.getAllAsync(`
    SELECT
      c.id,
      c.name,
      COUNT(s.id) AS studentCount,
      ROUND(COALESCE(AVG(s.score), 0), 2) AS avgScore
    FROM classes c
    LEFT JOIN students s ON c.id = s.class_id
    GROUP BY c.id, c.name
    ORDER BY c.id ASC
  `);
};

// Thêm lớp học (có kiểm tra dữ liệu & trùng tên lớp)
export const addClass = async (rawName) => {
  const name = (rawName || '').trim();
  if (!name) {
    return { ok: false, message: 'Vui lòng nhập tên lớp học.' };
  }

  if (isWeb) {
    const store = readWebStore();
    const dup = store.classes.some(
      (c) => c.name.toLowerCase() === name.toLowerCase()
    );
    if (dup) {
      return { ok: false, message: `Lớp "${name}" đã tồn tại.` };
    }
    store.classes.push({ id: store.nextClassId++, name });
    writeWebStore(store);
    return { ok: true, message: `Đã thêm lớp "${name}".` };
  }

  const db = await getNativeDb();
  const existing = await db.getFirstAsync(
    'SELECT id FROM classes WHERE LOWER(name) = LOWER(?)',
    [name]
  );
  if (existing) {
    return { ok: false, message: `Lớp "${name}" đã tồn tại.` };
  }

  await db.runAsync('INSERT INTO classes (name) VALUES (?)', [name]);
  return { ok: true, message: `Đã thêm lớp "${name}".` };
};

// Sửa tên lớp học
export const updateClass = async (id, rawName) => {
  const name = (rawName || '').trim();
  if (!name) {
    return { ok: false, message: 'Tên lớp học không được để trống.' };
  }

  if (isWeb) {
    const store = readWebStore();
    const dup = store.classes.some(
      (c) => c.id !== id && c.name.toLowerCase() === name.toLowerCase()
    );
    if (dup) {
      return { ok: false, message: `Lớp "${name}" đã tồn tại.` };
    }
    store.classes = store.classes.map((c) => (c.id === id ? { ...c, name } : c));
    writeWebStore(store);
    return { ok: true, message: `Đã cập nhật tên lớp thành "${name}".` };
  }

  const db = await getNativeDb();
  const existing = await db.getFirstAsync(
    'SELECT id FROM classes WHERE LOWER(name) = LOWER(?) AND id != ?',
    [name, id]
  );
  if (existing) {
    return { ok: false, message: `Lớp "${name}" đã tồn tại.` };
  }

  await db.runAsync('UPDATE classes SET name = ? WHERE id = ?', [name, id]);
  return { ok: true, message: `Đã cập nhật tên lớp thành "${name}".` };
};

// Xóa lớp học (xóa kèm sinh viên thuộc lớp theo quan hệ 1-nhiều)
export const deleteClass = async (id) => {
  if (isWeb) {
    const store = readWebStore();
    store.classes = store.classes.filter((c) => c.id !== id);
    store.students = store.students.filter((s) => s.class_id !== id);
    writeWebStore(store);
    return { ok: true };
  }

  const db = await getNativeDb();
  await db.runAsync('DELETE FROM classes WHERE id = ?', [id]);
  return { ok: true };
};

// Lấy danh sách sinh viên (Tìm kiếm theo mã/họ tên, lọc theo lớp, sắp xếp theo họ tên/điểm)
export const getStudents = async ({
  searchQuery = '',
  classId = null,
  sortBy = 'name_asc',
}) => {
  const q = searchQuery.trim();

  if (isWeb) {
    const store = readWebStore();
    const classMap = {};
    store.classes.forEach((c) => {
      classMap[c.id] = c.name;
    });

    let rows = store.students.map((s) => ({
      ...s,
      class_name: classMap[s.class_id] || 'Chưa phân lớp',
    }));

    if (classId !== null) {
      rows = rows.filter((s) => s.class_id === classId);
    }

    if (q) {
      const lower = q.toLowerCase();
      rows = rows.filter(
        (s) =>
          s.code.toLowerCase().includes(lower) ||
          s.fullname.toLowerCase().includes(lower)
      );
    }

    rows.sort((a, b) => {
      if (sortBy === 'name_desc') return b.fullname.localeCompare(a.fullname, 'vi');
      if (sortBy === 'score_desc') return b.score - a.score || a.fullname.localeCompare(b.fullname, 'vi');
      if (sortBy === 'score_asc') return a.score - b.score || a.fullname.localeCompare(b.fullname, 'vi');
      return a.fullname.localeCompare(b.fullname, 'vi');
    });

    return rows;
  }

  const db = await getNativeDb();
  const conditions = [];
  const params = [];

  if (classId !== null) {
    conditions.push('s.class_id = ?');
    params.push(classId);
  }

  if (q) {
    conditions.push('(s.code LIKE ? OR s.fullname LIKE ?)');
    params.push(`%${q}%`, `%${q}%`);
  }

  const whereClause =
    conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

  let orderClause = 'ORDER BY s.fullname COLLATE NOCASE ASC';
  if (sortBy === 'name_desc') {
    orderClause = 'ORDER BY s.fullname COLLATE NOCASE DESC';
  } else if (sortBy === 'score_desc') {
    orderClause = 'ORDER BY s.score DESC, s.fullname COLLATE NOCASE ASC';
  } else if (sortBy === 'score_asc') {
    orderClause = 'ORDER BY s.score ASC, s.fullname COLLATE NOCASE ASC';
  }

  const sql = `
    SELECT s.*, c.name AS class_name
    FROM students s
    INNER JOIN classes c ON s.class_id = c.id
    ${whereClause}
    ${orderClause}
  `;

  return await db.getAllAsync(sql, params);
};

// Kiểm tra dữ liệu đầu vào sinh viên
const validateStudentInput = (input) => {
  const code = (input.code || '').trim().toUpperCase();
  const fullname = (input.fullname || '').trim();
  const email = (input.email || '').trim();
  const phone = (input.phone || '').trim();
  const scoreNum = Number(String(input.score).replace(',', '.'));
  const classId = Number(input.class_id);

  if (!classId) return { ok: false, message: 'Vui lòng chọn lớp học.' };
  if (!code) return { ok: false, message: 'Mã sinh viên không được để trống.' };
  if (fullname.length < 2) {
    return { ok: false, message: 'Họ tên phải có ít nhất 2 ký tự.' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, message: 'Email không đúng định dạng.' };
  }
  if (!/^[0-9]{9,11}$/.test(phone)) {
    return { ok: false, message: 'Số điện thoại phải gồm 9–11 chữ số.' };
  }
  if (Number.isNaN(scoreNum) || scoreNum < 0 || scoreNum > 10) {
    return { ok: false, message: 'Điểm phải là số trong khoảng từ 0 đến 10.' };
  }

  return {
    ok: true,
    data: {
      class_id: classId,
      code,
      fullname,
      email,
      phone,
      score: Number(scoreNum.toFixed(2)),
    },
  };
};

// Thêm sinh viên (không cho phép trùng mã sinh viên)
export const addStudent = async (input) => {
  const validated = validateStudentInput(input);
  if (!validated.ok) return validated;
  const { class_id, code, fullname, email, phone, score } = validated.data;

  if (isWeb) {
    const store = readWebStore();
    const dup = store.students.some(
      (s) => s.code.toUpperCase() === code.toUpperCase()
    );
    if (dup) {
      return {
        ok: false,
        message: `Mã sinh viên "${code}" đã tồn tại! Không được phép trùng mã.`,
      };
    }
    store.students.push({
      id: store.nextStudentId++,
      class_id,
      code,
      fullname,
      email,
      phone,
      score,
    });
    writeWebStore(store);
    return { ok: true, message: `Đã thêm sinh viên ${fullname} (${code}).` };
  }

  const db = await getNativeDb();
  const existing = await db.getFirstAsync(
    'SELECT id FROM students WHERE UPPER(code) = UPPER(?)',
    [code]
  );
  if (existing) {
    return {
      ok: false,
      message: `Mã sinh viên "${code}" đã tồn tại! Không được phép trùng mã.`,
    };
  }

  await db.runAsync(
    'INSERT INTO students (class_id, code, fullname, email, phone, score) VALUES (?, ?, ?, ?, ?, ?)',
    [class_id, code, fullname, email, phone, score]
  );
  return { ok: true, message: `Đã thêm sinh viên ${fullname} (${code}).` };
};

// Cập nhật sinh viên (không cho phép trùng mã với sinh viên khác)
export const updateStudent = async (id, input) => {
  const validated = validateStudentInput(input);
  if (!validated.ok) return validated;
  const { class_id, code, fullname, email, phone, score } = validated.data;

  if (isWeb) {
    const store = readWebStore();
    const dup = store.students.some(
      (s) => s.id !== id && s.code.toUpperCase() === code.toUpperCase()
    );
    if (dup) {
      return {
        ok: false,
        message: `Mã sinh viên "${code}" đã thuộc về sinh viên khác!`,
      };
    }
    store.students = store.students.map((s) =>
      s.id === id
        ? { ...s, class_id, code, fullname, email, phone, score }
        : s
    );
    writeWebStore(store);
    return { ok: true, message: `Đã cập nhật sinh viên ${fullname} (${code}).` };
  }

  const db = await getNativeDb();
  const existing = await db.getFirstAsync(
    'SELECT id FROM students WHERE UPPER(code) = UPPER(?) AND id != ?',
    [code, id]
  );
  if (existing) {
    return {
      ok: false,
      message: `Mã sinh viên "${code}" đã thuộc về sinh viên khác!`,
    };
  }

  await db.runAsync(
    'UPDATE students SET class_id = ?, code = ?, fullname = ?, email = ?, phone = ?, score = ? WHERE id = ?',
    [class_id, code, fullname, email, phone, score, id]
  );
  return { ok: true, message: `Đã cập nhật sinh viên ${fullname} (${code}).` };
};

// Xóa sinh viên
export const deleteStudent = async (id) => {
  if (isWeb) {
    const store = readWebStore();
    store.students = store.students.filter((s) => s.id !== id);
    writeWebStore(store);
    return { ok: true };
  }

  const db = await getNativeDb();
  await db.runAsync('DELETE FROM students WHERE id = ?', [id]);
  return { ok: true };
};