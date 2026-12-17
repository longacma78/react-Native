import React from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function ProfileSettingsCard({
  settings,
  onUpdateSetting,
  theme,
  fontSize,
  t,
}) {
  const fontOptions = [
    { key: 'small', label: t.small },
    { key: 'medium', label: t.medium },
    { key: 'large', label: t.large },
  ];

  const langOptions = [
    { key: 'vi', label: 'Tiếng Việt' },
    { key: 'en', label: 'English' },
  ];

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
        {t.profileSection}
      </Text>

      <Text style={[styles.label, { color: theme.subText, fontSize: fontSize - 2 }]}>
        {t.fullNameLabel}
      </Text>
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: theme.surface,
            color: theme.text,
            borderColor: theme.border,
            fontSize,
          },
        ]}
        value={settings.fullName}
        onChangeText={(text) => onUpdateSetting('fullName', text)}
        placeholder={t.fullNamePlaceholder}
        placeholderTextColor={theme.subText}
      />

      <Text style={[styles.label, { color: theme.subText, fontSize: fontSize - 2 }]}>
        {t.emailLabel}
      </Text>
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: theme.surface,
            color: theme.text,
            borderColor: theme.border,
            fontSize,
          },
        ]}
        value={settings.email}
        onChangeText={(text) => onUpdateSetting('email', text)}
        placeholder={t.emailPlaceholder}
        placeholderTextColor={theme.subText}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <Text style={[styles.label, { color: theme.subText, fontSize: fontSize - 2 }]}>
        {t.languageLabel}
      </Text>
      <View style={styles.optionRow}>
        {langOptions.map((item) => {
          const active = settings.language === item.key;
          return (
            <TouchableOpacity
              key={item.key}
              style={[
                styles.optionBtn,
                {
                  backgroundColor: active ? theme.primary : theme.surface,
                  borderColor: active ? theme.primary : theme.border,
                },
              ]}
              onPress={() => onUpdateSetting('language', item.key)}
            >
              <Text
                style={[
                  styles.optionText,
                  {
                    color: active ? '#FFFFFF' : theme.text,
                    fontSize: fontSize - 1,
                  },
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={[styles.label, { color: theme.subText, fontSize: fontSize - 2 }]}>
        {t.fontSizeLabel}
      </Text>
      <View style={styles.optionRow}>
        {fontOptions.map((item) => {
          const active = settings.fontSizeKey === item.key;
          return (
            <TouchableOpacity
              key={item.key}
              style={[
                styles.optionBtn,
                {
                  backgroundColor: active ? theme.primary : theme.surface,
                  borderColor: active ? theme.primary : theme.border,
                },
              ]}
              onPress={() => onUpdateSetting('fontSizeKey', item.key)}
            >
              <Text
                style={[
                  styles.optionText,
                  {
                    color: active ? '#FFFFFF' : theme.text,
                    fontSize: fontSize - 1,
                  },
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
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
    marginBottom: 12,
  },
  label: {
    fontWeight: '600',
    marginBottom: 6,
    marginTop: 6,
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 6,
  },
  optionRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 6,
  },
  optionBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
  },
  optionText: {
    fontWeight: '700',
  },
});