import React, { useState } from 'react';
import { View, Text, ScrollView, Switch, TouchableOpacity, StyleSheet, Animated, Alert } from 'react-native';
import { useTheme } from '../ThemeContext';

interface SettingsScreenProps {
  navigation: any;
}

export default function SettingsScreen({ navigation }: SettingsScreenProps) {
  const { theme, toggleTheme } = useTheme();
  const [language, setLanguage] = useState('english');
  const [voiceCommandsEnabled, setVoiceCommandsEnabled] = useState(false);
  const [voiceSensitivity, setVoiceSensitivity] = useState(0.7);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const backgroundColor = theme === 'dark' ? '#121212' : '#FFFFFF';
  const textColor = theme === 'dark' ? '#FFFFFF' : '#000000';
  const mutedTextColor = theme === 'dark' ? '#9CA3AF' : '#6B7280';
  const cardColor = theme === 'dark' ? '#1A1A1A' : '#F5F5F5';
  const accentColor = '#7B2FF7';

  const languages = [
    { code: 'english', name: 'English', flag: '🇺🇸' },
    { code: 'spanish', name: 'Español', flag: '🇪🇸' },
    { code: 'french', name: 'Français', flag: '🇫🇷' },
    { code: 'german', name: 'Deutsch', flag: '🇩🇪' },
  ];

  const handleLanguageChange = (newLanguage: string) => {
    setLanguage(newLanguage);
    Alert.alert(
      'Language Changed',
      `Language set to ${languages.find(lang => lang.code === newLanguage)?.name}`,
      [{ text: 'OK' }]
    );
  };

  const handleVoiceCommandToggle = (enabled: boolean) => {
    setVoiceCommandsEnabled(enabled);
    if (enabled) {
      Alert.alert(
        'Voice Commands Enabled',
        'You can now use voice commands throughout the app. Try saying "Open summary" or "Go to analytics".',
        [{ text: 'Got it!' }]
      );
    }
  };

  const testVoiceCommand = () => {
    Alert.alert(
      'Voice Command Test',
      'Say a command like "Open summary" or "Go to analytics"',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Start Listening', onPress: () => {
          // Simulate voice recognition
          setTimeout(() => {
            Alert.alert('Voice Command Detected', 'Command: "Open summary"', [{ text: 'OK' }]);
          }, 2000);
        }}
      ]
    );
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor }]}>
      <View style={styles.content}>
        <Text style={[styles.title, { color: textColor }]}>Settings</Text>

        {/* Theme Toggle */}
        <View style={[styles.settingItem, { backgroundColor: cardColor, shadowColor: theme === 'dark' ? '#000' : '#000' }]}>
          <View style={styles.settingContent}>
            <Text style={[styles.settingTitle, { color: textColor }]}>🌙 Dark Mode</Text>
            <Text style={[styles.settingSubtitle, { color: mutedTextColor }]}>
              Toggle between light and dark theme
            </Text>
          </View>
          <Switch
            value={theme === 'dark'}
            onValueChange={toggleTheme}
            trackColor={{ false: '#767577', true: accentColor }}
            thumbColor={theme === 'dark' ? '#FFFFFF' : '#f4f3f4'}
          />
        </View>

        {/* Language Selection */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>🌐 Language</Text>
          <View style={styles.languageGrid}>
            {languages.map((lang) => (
              <TouchableOpacity
                key={lang.code}
                style={[
                  styles.languageButton,
                  {
                    backgroundColor: language === lang.code ? accentColor : cardColor,
                    shadowColor: theme === 'dark' ? '#000' : '#000'
                  }
                ]}
                onPress={() => handleLanguageChange(lang.code)}
              >
                <Text style={styles.languageFlag}>{lang.flag}</Text>
                <Text
                  style={[
                    styles.languageText,
                    { color: language === lang.code ? '#FFFFFF' : textColor }
                  ]}
                >
                  {lang.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Voice Commands */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>🎤 Voice Commands</Text>

          <View style={[styles.settingItem, { backgroundColor: cardColor, shadowColor: theme === 'dark' ? '#000' : '#000' }]}>
            <View style={styles.settingContent}>
              <Text style={[styles.settingTitle, { color: textColor }]}>Enable Voice Commands</Text>
              <Text style={[styles.settingSubtitle, { color: mutedTextColor }]}>
                Use voice commands to navigate and control the app
              </Text>
            </View>
            <Switch
              value={voiceCommandsEnabled}
              onValueChange={handleVoiceCommandToggle}
              trackColor={{ false: '#767577', true: accentColor }}
              thumbColor={voiceCommandsEnabled ? '#FFFFFF' : '#f4f3f4'}
            />
          </View>

          {voiceCommandsEnabled && (
            <>
              <View style={[styles.settingItem, { backgroundColor: cardColor, shadowColor: theme === 'dark' ? '#000' : '#000' }]}>
                <View style={styles.settingContent}>
                  <Text style={[styles.settingTitle, { color: textColor }]}>Voice Sensitivity</Text>
                  <Text style={[styles.settingSubtitle, { color: mutedTextColor }]}>
                    Adjust how sensitive the voice recognition is
                  </Text>
                  <Text style={[styles.sensitivityValue, { color: accentColor }]}>
                    {Math.round(voiceSensitivity * 100)}%
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                style={[styles.testButton, { backgroundColor: accentColor, shadowColor: theme === 'dark' ? '#000' : '#000' }]}
                onPress={testVoiceCommand}
              >
                <Text style={styles.testButtonText}>🎙️ Test Voice Command</Text>
              </TouchableOpacity>
            </>
          )}
        </View>

        {/* Notifications */}
        <View style={[styles.settingItem, { backgroundColor: cardColor, shadowColor: theme === 'dark' ? '#000' : '#000' }]}>
          <View style={styles.settingContent}>
            <Text style={[styles.settingTitle, { color: textColor }]}>🔔 Notifications</Text>
            <Text style={[styles.settingSubtitle, { color: mutedTextColor }]}>
              Receive reminders and updates
            </Text>
          </View>
          <Switch
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
            trackColor={{ false: '#767577', true: accentColor }}
            thumbColor={notificationsEnabled ? '#FFFFFF' : '#f4f3f4'}
          />
        </View>

        {/* Privacy */}
        <TouchableOpacity style={[styles.settingItem, { backgroundColor: cardColor, shadowColor: theme === 'dark' ? '#000' : '#000' }]}>
          <View style={styles.settingContent}>
            <Text style={[styles.settingTitle, { color: textColor }]}>🔒 Privacy</Text>
            <Text style={[styles.settingSubtitle, { color: mutedTextColor }]}>
              Control your privacy settings
            </Text>
          </View>
          <Text style={[styles.placeholderText, { color: mutedTextColor }]}>{'>'}</Text>
        </TouchableOpacity>

        {/* Voice Command Examples */}
        {voiceCommandsEnabled && (
          <View style={[styles.infoCard, { backgroundColor: cardColor, shadowColor: theme === 'dark' ? '#000' : '#000' }]}>
            <Text style={[styles.infoTitle, { color: textColor }]}>Voice Commands Available:</Text>
            <Text style={[styles.infoText, { color: mutedTextColor }]}>
              • "Open summary" - Go to summary screen{"\n"}
              • "Show analytics" - Open analytics{"\n"}
              • "Search meetings" - Go to search with meetings filter{"\n"}
              • "Go home" - Return to home screen
            </Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  settingSubtitle: {
    fontSize: 14,
  },
  placeholderText: {
    fontSize: 16,
    fontWeight: '500',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
  },
  languageGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  languageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 8,
    width: '48%',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  languageFlag: {
    fontSize: 20,
    marginRight: 8,
  },
  languageText: {
    fontSize: 14,
    fontWeight: '500',
  },
  sensitivityValue: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 4,
  },
  testButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 16,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  testButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  infoCard: {
    padding: 16,
    borderRadius: 12,
    marginTop: 16,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    lineHeight: 20,
  },
});
