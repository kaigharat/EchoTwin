import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { useTheme } from '../ThemeContext';

interface HomeScreenProps {
  navigation: any;
}

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const { theme } = useTheme();

  const backgroundColor = theme === 'dark' ? '#121212' : '#FFFFFF';
  const textColor = theme === 'dark' ? '#FFFFFF' : '#000000';
  const mutedTextColor = theme === 'dark' ? '#9CA3AF' : '#6B7280';
  const cardColor = theme === 'dark' ? '#1A1A1A' : '#F5F5F5';
  const borderColor = theme === 'dark' ? '#374151' : '#E5E7EB';

  return (
    <ScrollView
      style={[styles.container, { backgroundColor }]}
      contentContainerStyle={styles.contentContainer}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={[styles.greeting, { color: textColor }]}>Good evening</Text>
          <Text style={[styles.subtitle, { color: mutedTextColor }]}>
            Ready to capture your thoughts?
          </Text>
        </View>
        <TouchableOpacity
          style={[styles.settingsButton, { backgroundColor: cardColor }]}
          onPress={() => navigation.navigate('Profile')}
        >
          <Text style={[styles.settingsIcon, { color: textColor }]}>👤</Text>
        </TouchableOpacity>
      </View>

      {/* Main Action Card */}
      <View style={[styles.mainCard, { backgroundColor: cardColor }]}>
        <View style={styles.micContainer}>
          <View style={[styles.micIcon, { backgroundColor: '#7B2FF7' }]}>
            <Text style={styles.micIconText}>🎤</Text>
          </View>
          <Text style={[styles.cardTitle, { color: textColor }]}>Start Recording</Text>
          <Text style={[styles.cardSubtitle, { color: mutedTextColor }]}>
            Capture your conversation and let EchoTwin create intelligent summaries
          </Text>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.primaryButton, { backgroundColor: '#7B2FF7' }]}
            onPress={() => navigation.navigate('Recording')}
          >
            <Text style={styles.primaryButtonIcon}>🎤</Text>
            <Text style={styles.primaryButtonText}>Record Conversation</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.secondaryButton, { borderColor }]}
            onPress={() => navigation.navigate('Recording')}
          >
            <Text style={[styles.secondaryButtonIcon, { color: mutedTextColor }]}>⬆️</Text>
            <Text style={[styles.secondaryButtonText, { color: mutedTextColor }]}>
              Upload Audio File
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Quick Access */}
      <View style={styles.quickAccess}>
        <Text style={[styles.sectionTitle, { color: textColor }]}>Quick Access</Text>
        <View style={styles.quickAccessGrid}>
          <TouchableOpacity
            style={[styles.quickAccessButton, { borderColor }]}
            onPress={() => navigation.navigate('Summary')}
          >
            <Text style={[styles.quickAccessIcon, { color: mutedTextColor }]}>📄</Text>
            <Text style={[styles.quickAccessText, { color: mutedTextColor }]}>
              Recent Summaries
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.quickAccessButton, { borderColor }]}
            onPress={() => navigation.navigate('MemoryBank')}
          >
            <Text style={[styles.quickAccessIcon, { color: mutedTextColor }]}>🧠</Text>
            <Text style={[styles.quickAccessText, { color: mutedTextColor }]}>
              Memory Bank
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.quickAccessButton, { borderColor }]}
            onPress={() => navigation.navigate('Analytics')}
          >
            <Text style={[styles.quickAccessIcon, { color: mutedTextColor }]}>📊</Text>
            <Text style={[styles.quickAccessText, { color: mutedTextColor }]}>
              Analytics
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.quickAccessButton, { borderColor }]}
            onPress={() => navigation.navigate('Search')}
          >
            <Text style={[styles.quickAccessIcon, { color: mutedTextColor }]}>🔍</Text>
            <Text style={[styles.quickAccessText, { color: mutedTextColor }]}>
              Search
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.quickAccessButton, { borderColor }]}
            onPress={() => navigation.navigate('Settings')}
          >
            <Text style={[styles.quickAccessIcon, { color: mutedTextColor }]}>⚙️</Text>
            <Text style={[styles.quickAccessText, { color: mutedTextColor }]}>
              Settings
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.quickAccessButton, { borderColor }]}
            onPress={() => navigation.navigate('About')}
          >
            <Text style={[styles.quickAccessIcon, { color: mutedTextColor }]}>ℹ️</Text>
            <Text style={[styles.quickAccessText, { color: mutedTextColor }]}>
              About
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.quickAccessButton, { borderColor }]}
            onPress={() => navigation.navigate('Gamification')}
          >
            <Text style={[styles.quickAccessIcon, { color: mutedTextColor }]}>🏆</Text>
            <Text style={[styles.quickAccessText, { color: mutedTextColor }]}>
              Gamification
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Recent Activity */}
      <View style={styles.recentActivity}>
        <Text style={[styles.sectionTitle, { color: textColor }]}>Recent Activity</Text>
        <View style={styles.activityList}>
          {[
            { title: "Team Meeting Notes", time: "2 hours ago", type: "summary" },
            { title: "Client Call Insights", time: "Yesterday", type: "summary" },
            { title: "Project Discussion", time: "2 days ago", type: "summary" }
          ].map((item, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.activityItem, { backgroundColor: cardColor }]}
              onPress={() => navigation.navigate('Summary')}
            >
              <View style={styles.activityContent}>
                <Text style={[styles.activityTitle, { color: textColor }]}>
                  {item.title}
                </Text>
                <Text style={[styles.activityTime, { color: mutedTextColor }]}>
                  {item.time}
                </Text>
              </View>
              <View style={[styles.activityIcon, { backgroundColor: '#7B2FF7' }]}>
                <Text style={styles.activityIconText}>📄</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
  },
  headerText: {
    flex: 1,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
  },
  settingsButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingsIcon: {
    fontSize: 24,
  },
  mainCard: {
    borderRadius: 24,
    padding: 32,
    marginBottom: 32,
    alignItems: 'center',
  },
  micContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  micIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  micIconText: {
    fontSize: 40,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 8,
  },
  cardSubtitle: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  buttonContainer: {
    width: '100%',
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 56,
    borderRadius: 16,
    marginBottom: 12,
  },
  primaryButtonIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 56,
    borderRadius: 16,
    borderWidth: 1,
  },
  secondaryButtonIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  quickAccess: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
  },
  quickAccessGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickAccessButton: {
    width: '30%',
    height: 96,
    borderRadius: 16,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  quickAccessIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  quickAccessText: {
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
  recentActivity: {
    flex: 1,
  },
  activityList: {
    marginTop: 16,
  },
  activityItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  activityTime: {
    fontSize: 12,
  },
  activityIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activityIconText: {
    fontSize: 16,
  },
});
