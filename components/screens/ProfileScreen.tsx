import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch } from 'react-native';
import { useTheme } from '../ThemeContext';
import StreakProgressBar from '../StreakProgressBar';
import { auth } from '../../firebaseConfig';
import { onAuthStateChanged, User } from 'firebase/auth';

interface ProfileScreenProps {
  navigation: any;
}

export default function ProfileScreen({ navigation }: ProfileScreenProps) {
  const { theme } = useTheme();
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const getUserDisplayName = () => {
    if (currentUser?.displayName) return currentUser.displayName;
    if (currentUser?.email) return currentUser.email.split('@')[0];
    return 'User';
  };

  const getUserAvatar = () => {
    const name = getUserDisplayName();
    return name.charAt(0).toUpperCase();
  };

  const settingsGroups = [
    {
      title: 'Account',
      items: [
        {
          label: 'Edit Profile',
          description: 'Update your personal information',
          type: 'action' as const,
          action: () => navigation.navigate('Settings'),
        },
        {
          label: 'Change Password',
          description: 'Update your account password',
          type: 'action' as const,
          action: () => navigation.navigate('Settings'),
        },
      ],
    },
    {
      title: 'Preferences',
      items: [
        {
          label: 'Dark Mode',
          description: 'Toggle between light and dark themes',
          type: 'toggle' as const,
          value: theme === 'dark',
          action: () => {}, // This would toggle theme
        },
        {
          label: 'Notifications',
          description: 'Receive app notifications',
          type: 'toggle' as const,
          value: true,
          action: () => {},
        },
      ],
    },
    {
      title: 'Support',
      items: [
        {
          label: 'Help & Support',
          description: 'Get help and contact support',
          type: 'action' as const,
          action: () => navigation.navigate('About'),
        },
        {
          label: 'Privacy Policy',
          description: 'Read our privacy policy',
          type: 'action' as const,
          action: () => navigation.navigate('About'),
        },
      ],
    },
  ];

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: theme === 'dark' ? '#121212' : '#fff', justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={[styles.loadingText, { color: theme === 'dark' ? '#fff' : '#000' }]}>Loading profile...</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme === 'dark' ? '#121212' : '#fff' }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={[styles.backButtonText, { color: theme === 'dark' ? '#fff' : '#000' }]}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerTitle}>
          <View style={[styles.avatar, { backgroundColor: '#7B2FF7' }]}>
            <Text style={styles.avatarText}>{getUserAvatar()}</Text>
          </View>
          <View>
            <Text style={[styles.userName, { color: theme === 'dark' ? '#fff' : '#000' }]}>{getUserDisplayName()}</Text>
            <Text style={[styles.userEmail, { color: theme === 'dark' ? '#ccc' : '#555' }]}>{currentUser?.email}</Text>
            <View style={[styles.planBadge, { backgroundColor: '#A855F7' }]}>
              <Text style={styles.planText}>Pro Plan</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Streak Tracking */}
      <View style={[styles.streakSection, { backgroundColor: theme === 'dark' ? '#1A1A1A' : '#F5F5F5' }]}>
        <Text style={[styles.sectionTitle, { color: theme === 'dark' ? '#FFFFFF' : '#000000' }]}>Your Streaks</Text>
        <StreakProgressBar current={7} target={30} label="Daily Recording Streak" />
        <StreakProgressBar current={15} target={50} label="Total Recordings" />
        <StreakProgressBar current={5} target={10} label="Weekly Reflections" />
      </View>

      {/* Settings */}
      <ScrollView style={styles.settingsContainer}>
        {settingsGroups.map((group, groupIndex) => (
          <View key={groupIndex} style={styles.settingsGroup}>
            <Text style={[styles.groupTitle, { color: theme === 'dark' ? '#ccc' : '#555' }]}>{group.title}</Text>
            {group.items.map((item, itemIndex) => (
              <TouchableOpacity
                key={itemIndex}
                style={[styles.settingItem, { backgroundColor: theme === 'dark' ? '#1A1A1A' : '#F5F5F5' }]}
                onPress={item.type === 'action' ? item.action : undefined}
                activeOpacity={item.type === 'action' ? 0.7 : 1}
              >
                <View style={styles.settingTextContainer}>
                  <Text style={[styles.settingLabel, { color: theme === 'dark' ? '#fff' : '#000' }]}>{item.label}</Text>
                  <Text style={[styles.settingDescription, { color: theme === 'dark' ? '#aaa' : '#666' }]}>{item.description}</Text>
                </View>
                {item.type === 'toggle' && (
                  <Switch
                    value={item.value}
                    onValueChange={item.action}
                    trackColor={{ false: '#767577', true: '#7B2FF7' }}
                    thumbColor={item.value ? '#fff' : '#f4f3f4'}
                  />
                )}
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  backButton: {
    marginRight: 15,
  },
  backButtonText: {
    fontSize: 24,
  },
  headerTitle: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
  userName: {
    fontSize: 18,
    fontWeight: '600',
  },
  userEmail: {
    fontSize: 14,
  },
  planBadge: {
    marginTop: 4,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  planText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  streakSection: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  settingsContainer: {
    flex: 1,
  },
  settingsGroup: {
    marginBottom: 24,
  },
  groupTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
  },
  settingTextContainer: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  settingDescription: {
    fontSize: 12,
  },
  loadingText: {
    fontSize: 18,
    fontWeight: '600',
  },
  loginButton: {
    marginTop: 20,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
