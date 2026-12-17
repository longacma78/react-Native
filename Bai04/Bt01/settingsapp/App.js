import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Alert,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import ProfileSettingsCard from './components/ProfileSettingsCard';
import AppearanceSettingsCard from './components/AppearanceSettingsCard';
import {
  DEFAULT_SETTINGS,
  FONT_SIZES,
  SETTINGS_STORAGE_KEY,
  THEMES,
  TRANSLATIONS,
} from './constants/settingsConfig';

export default function App() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [statusMessage, setStatusMessage] = useState('');
  const hasHydratedRef = useRef(false);

  const theme = settings.isDarkMode ? THEMES.dark : THEMES.light;
  const fontSize = FONT_SIZES[settings.fontSizeKey] || FONT_SIZES.medium;
  const t = TRANSLATIONS[settings.language] || TRANSLATIONS.vi;

  // Tự động khôi phục cấu hình khi mở lại ứng dụng
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const savedJson = await AsyncStorage.getItem(SETTINGS_STORAGE_KEY);
        if (savedJson) {
          const parsed = { ...DEFAULT_SETTINGS, ...JSON.parse(savedJson) };
          setSettings(parsed);
          const restoredLang = TRANSLATIONS[parsed.language] || TRANSLATIONS.vi;
          setStatusMessage(restoredLang.statusLoaded);
        } else {
          setStatusMessage(TRANSLATIONS.vi.statusInit);
        }
      } catch (error) {
        setStatusMessage(TRANSLATIONS.vi.statusInit);
      } finally {
        hasHydratedRef.current = true;
      }
    };

    loadSettings();
  }, []);

  // Tự động lưu cấu hình vào AsyncStorage mỗi khi người dùng thay đổi
  const persistSettings = useCallback(async (nextSettings, msg) => {
    try {
      await AsyncStorage.setItem(
        SETTINGS_STORAGE_KEY,
        JSON.stringify(nextSettings)
      );
      if (msg) setStatusMessage(msg);
    } catch (error) {
      // Bỏ qua nếu lỗi ghi bộ nhớ tạm thời
    }
  }, []);

  const handleUpdateSetting = useCallback(
    (key, value) => {
      setSettings((prev) => {
        const next = { ...prev, [key]: value };
        const nextTranslations =
          TRANSLATIONS[next.language] || TRANSLATIONS.vi;
        if (hasHydratedRef.current) {
          persistSettings(next, nextTranslations.statusAutoSaved);
        }
        return next;
      });
    },
    [persistSettings]
  );

  // Nút Lưu thủ công (kèm kiểm tra định dạng email nếu có nhập)
  const handleManualSave = async () => {
    const trimmedEmail = settings.email.trim();
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      if (Platform.OS === 'web') {
        window.alert(`${t.invalidEmailTitle}\n${t.invalidEmailMsg}`);
      } else {
        Alert.alert(t.invalidEmailTitle, t.invalidEmailMsg);
      }
      return;
    }

    await persistSettings(settings, t.statusSaved);
    if (Platform.OS === 'web') {
      window.alert(t.statusSaved);
    } else {
      Alert.alert(t.appTitle, t.statusSaved);
    }
  };

  // Thực hiện đặt lại cấu hình mặc định
  const performResetDefaults = async () => {
    setSettings(DEFAULT_SETTINGS);
    await AsyncStorage.setItem(
      SETTINGS_STORAGE_KEY,
      JSON.stringify(DEFAULT_SETTINGS)
    );
    setStatusMessage(TRANSLATIONS[DEFAULT_SETTINGS.language].statusReset);
  };

  // Hiển thị hộp thoại xác nhận trước khi khôi phục mặc định
  const handleResetDefaults = () => {
    if (Platform.OS === 'web') {
      if (window.confirm(`${t.confirmResetTitle}\n\n${t.confirmResetMsg}`)) {
        performResetDefaults();
      }
      return;
    }

    Alert.alert(t.confirmResetTitle, t.confirmResetMsg, [
      { text: t.cancel, style: 'cancel' },
      {
        text: t.confirmReset,
        style: 'destructive',
        onPress: performResetDefaults,
      },
    ]);
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: theme.background }]}
    >
      <StatusBar
        barStyle={settings.isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={theme.background}
      />
      <ScrollView contentContainerStyle={styles.container}>
        <Text
          style={[
            styles.appTitle,
            { color: theme.text, fontSize: fontSize + 6 },
          ]}
        >
          {t.appTitle}
        </Text>

        {!!statusMessage && (
          <View
            style={[
              styles.statusBanner,
              {
                backgroundColor: theme.bannerBg,
                borderLeftColor: theme.primary,
              },
            ]}
          >
            <Text
              style={[
                styles.statusText,
                { color: theme.bannerText, fontSize: fontSize - 2 },
              ]}
            >
              {statusMessage}
            </Text>
          </View>
        )}

        <ProfileSettingsCard
          settings={settings}
          onUpdateSetting={handleUpdateSetting}
          theme={theme}
          fontSize={fontSize}
          t={t}
        />

        <AppearanceSettingsCard
          settings={settings}
          onUpdateSetting={handleUpdateSetting}
          theme={theme}
          fontSize={fontSize}
          t={t}
        />

        <View style={styles.actionRow}>
          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: theme.primary }]}
            onPress={handleManualSave}
          >
            <Text style={[styles.actionBtnText, { fontSize }]}>
              {t.saveBtn}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: theme.danger }]}
            onPress={handleResetDefaults}
          >
            <Text style={[styles.actionBtnText, { fontSize }]}>
              {t.resetBtn}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    padding: 16,
    paddingBottom: 32,
  },
  appTitle: {
    fontWeight: '800',
    marginBottom: 10,
  },
  statusBanner: {
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 14,
    borderLeftWidth: 4,
  },
  statusText: {
    fontWeight: '600',
  },
  actionRow: {
    gap: 10,
    marginTop: 4,
  },
  actionBtn: {
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
  },
  actionBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});