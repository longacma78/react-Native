import React from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';

export default function AppearanceSettingsCard({
  settings,
  onUpdateSetting,
  theme,
  fontSize,
  t,
}) {
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: theme.card, borderColor: theme.border },
      ]}
    >
      <Text
        style={[
          styles.sectionTitle,
          { color: theme.text, fontSize: fontSize + 1 },
        ]}
      >
        {t.appearanceSection}
      </Text>

      <View style={[styles.switchRow, { borderBottomColor: theme.border }]}>
        <View style={styles.switchInfo}>
          <Text style={[styles.switchLabel, { color: theme.text, fontSize }]}>
            {t.darkModeLabel}
          </Text>
          <Text
            style={[
              styles.switchDesc,
              { color: theme.subText, fontSize: fontSize - 3 },
            ]}
          >
            {t.darkModeDesc}
          </Text>
        </View>
        <Switch
          value={settings.isDarkMode}
          onValueChange={(val) => onUpdateSetting('isDarkMode', val)}
          trackColor={{ false: '#CBD5E1', true: '#60A5FA' }}
          thumbColor={settings.isDarkMode ? '#2563EB' : '#F8FAFC'}
        />
      </View>

      <View style={styles.switchRowNoBorder}>
        <View style={styles.switchInfo}>
          <Text style={[styles.switchLabel, { color: theme.text, fontSize }]}>
            {t.notificationsLabel}
          </Text>
          <Text
            style={[
              styles.switchDesc,
              { color: theme.subText, fontSize: fontSize - 3 },
            ]}
          >
            {t.notificationsDesc}
          </Text>
        </View>
        <Switch
          value={settings.notificationsEnabled}
          onValueChange={(val) => onUpdateSetting('notificationsEnabled', val)}
          trackColor={{ false: '#CBD5E1', true: '#4ADE80' }}
          thumbColor={settings.notificationsEnabled ? '#16A34A' : '#F8FAFC'}
        />
      </View>

      <View
        style={[
          styles.previewBox,
          { backgroundColor: theme.surface, borderColor: theme.border },
        ]}
      >
        <Text
          style={[
            styles.previewTitle,
            { color: theme.primary, fontSize: fontSize - 1 },
          ]}
        >
          {t.previewTitle}
        </Text>
        <Text style={{ color: theme.text, fontSize, fontWeight: '700' }}>
          {settings.fullName.trim() ? settings.fullName : t.previewEmptyName}
        </Text>
        <Text style={{ color: theme.subText, fontSize: fontSize - 1, marginTop: 2 }}>
          {settings.email.trim() ? settings.email : t.previewEmptyEmail}
        </Text>
        <Text style={{ color: theme.subText, fontSize: fontSize - 2, marginTop: 6 }}>
          {settings.isDarkMode ? t.previewThemeDark : t.previewThemeLight} •{' '}
          {settings.notificationsEnabled ? t.previewNotifOn : t.previewNotifOff}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
  },
  sectionTitle: {
    fontWeight: '700',
    marginBottom: 10,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  switchRowNoBorder: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  switchInfo: {
    flex: 1,
    paddingRight: 12,
  },
  switchLabel: {
    fontWeight: '600',
  },
  switchDesc: {
    marginTop: 2,
  },
  previewBox: {
    marginTop: 10,
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
  },
  previewTitle: {
    fontWeight: '700',
    marginBottom: 6,
  },
});