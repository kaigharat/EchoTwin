import React from 'react';
import { View, Text, ScrollView, StyleSheet, Alert } from 'react-native';
import { useTheme } from '../ThemeContext';
import StreakProgressBar from '../StreakProgressBar';
import BadgeAnimation from '../BadgeAnimation';

interface GamificationScreenProps {
  navigation: any;
}

export default function GamificationScreen({ navigation }: GamificationScreenProps) {
  const { theme } = useTheme();

  const badges = [
    { id: 1, name: 'First Recording', icon: '🎤', earned: true },
    { id: 2, name: 'Week Warrior', icon: '⚔️', earned: true },
    { id: 3, name: 'Insight Seeker', icon: '🔍', earned: false },
    { id: 4, name: 'Memory Master', icon: '🧠', earned: true },
    { id: 5, name: 'Streak Champion', icon: '🔥', earned: false },
    { id: 6, name: 'Reflection Guru', icon: '🧘', earned: true },
  ];

  const quotes = [
    "Every day is a new beginning. Take a deep breath and start again.",
    "Your thoughts are powerful. Capture them, understand them, grow from them.",
    "Consistency is the key to unlocking your potential.",
    "Mindfulness starts with awareness. EchoTwin helps you stay aware.",
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme === 'dark' ? '#121212' : '#FFFFFF' }]}>
      <View style={styles.content}>
        <Text style={[styles.title, { color: theme === 'dark' ? '#FFFFFF' : '#000000' }]}>Achievements</Text>

        {/* Streaks */}
        <View style={[styles.section, { backgroundColor: theme === 'dark' ? '#1A1A1A' : '#F5F5F5' }]}>
          <Text style={[styles.sectionTitle, { color: theme === 'dark' ? '#FFFFFF' : '#000000' }]}>Current Streaks</Text>
          <StreakProgressBar current={7} target={30} label="Daily Recording Streak" />
          <StreakProgressBar current={15} target={50} label="Total Recordings" />
          <StreakProgressBar current={5} target={10} label="Weekly Reflections" />
        </View>

        {/* Badges */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme === 'dark' ? '#FFFFFF' : '#000000' }]}>Badges</Text>
          <View style={styles.badgesGrid}>
            {badges.map(badge => (
              <BadgeAnimation
                key={badge.id}
                icon={badge.icon}
                name={badge.name}
                earned={badge.earned}
                onPress={() => {
                  if (badge.earned) {
                    Alert.alert('Badge Earned!', `Congratulations on earning the ${badge.name} badge!`);
                  } else {
                    Alert.alert('Keep Going!', `You're close to earning the ${badge.name} badge. Keep up the great work!`);
                  }
                }}
              />
            ))}
          </View>
        </View>

        {/* Motivational Quotes */}
        <View style={[styles.section, { backgroundColor: theme === 'dark' ? '#1A1A1A' : '#F5F5F5' }]}>
          <Text style={[styles.sectionTitle, { color: theme === 'dark' ? '#FFFFFF' : '#000000' }]}>Daily Motivation</Text>
          <Text style={[styles.quote, { color: theme === 'dark' ? '#9CA3AF' : '#6B7280' }]}>
            "{quotes[Math.floor(Math.random() * quotes.length)]}"
          </Text>
        </View>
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
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
  },
  badgesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  quote: {
    fontSize: 16,
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 24,
  },
});
