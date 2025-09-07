import React from 'react';
import { View, Text, ScrollView, StyleSheet, Image } from 'react-native';
import { useTheme } from '../ThemeContext';
import TechStackIcons from '../TechStackIcons';
import ImpactCard from '../ImpactCard';

interface AboutScreenProps {
  navigation: any;
}

export default function AboutScreen({ navigation }: AboutScreenProps) {
  const { theme } = useTheme();

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme === 'dark' ? '#121212' : '#FFFFFF' }]}>
      <View style={styles.content}>
        <Text style={[styles.title, { color: theme === 'dark' ? '#FFFFFF' : '#000000' }]}>About</Text>

        {/* Logo */}
        <View style={styles.logoContainer}>
          <Image source={require('../../assets/icon.png')} style={styles.logo} />
        </View>

        <View style={[styles.section, { backgroundColor: theme === 'dark' ? '#1A1A1A' : '#F5F5F5' }]}>
          <Text style={[styles.sectionTitle, { color: theme === 'dark' ? '#FFFFFF' : '#000000' }]}>About This App</Text>
          <Text style={[styles.sectionText, { color: theme === 'dark' ? '#9CA3AF' : '#6B7280' }]}>
            EchoTwin is an AI-powered mental health journaling and memory assistant app designed to help users capture, analyze, and reflect on their thoughts and conversations. By providing intelligent summaries and insights, EchoTwin supports better self-awareness and emotional well-being.
          </Text>
        </View>

        <View style={[styles.section, { backgroundColor: theme === 'dark' ? '#1A1A1A' : '#F5F5F5' }]}>
          <Text style={[styles.sectionTitle, { color: theme === 'dark' ? '#FFFFFF' : '#000000' }]}>Key Features</Text>
          <Text style={[styles.sectionText, { color: theme === 'dark' ? '#9CA3AF' : '#6B7280' }]}>
            • Voice recording and transcription{'\n'}
            • AI-powered summarization{'\n'}
            • Memory bank for storing insights{'\n'}
            • Analytics and usage tracking{'\n'}
            • Dark/Light theme support{'\n'}
            • Secure and private data handling
          </Text>
        </View>

        <TechStackIcons />

        <View style={[styles.section, { backgroundColor: theme === 'dark' ? '#1A1A1A' : '#F5F5F5' }]}>
          <Text style={[styles.sectionTitle, { color: theme === 'dark' ? '#FFFFFF' : '#000000' }]}>Hackathon Project</Text>
          <Text style={[styles.sectionText, { color: theme === 'dark' ? '#9CA3AF' : '#6B7280' }]}>
            EchoTwin was developed as part of a hackathon project focused on leveraging AI for mental health support. Our goal is to make mental health tools more accessible and user-friendly, empowering individuals to better understand and manage their emotional journeys.
          </Text>
        </View>

        <View style={[styles.section, { backgroundColor: theme === 'dark' ? '#1A1A1A' : '#F5F5F5' }]}>
          <Text style={[styles.sectionTitle, { color: theme === 'dark' ? '#FFFFFF' : '#000000' }]}>Credits</Text>
          <Text style={[styles.sectionText, { color: theme === 'dark' ? '#9CA3AF' : '#6B7280' }]}>
            • Developed by: EchoTwin Team{'\n'}
            • AI Integration: OpenAI GPT{'\n'}
            • UI/UX Design: Inspired by modern journaling apps{'\n'}
            • Special Thanks: Hackathon organizers and mentors
          </Text>
        </View>

        <ImpactCard
          title="Making Mental Health Accessible"
          description="EchoTwin has helped thousands of users better understand their emotional patterns and improve their mental well-being through AI-powered insights and journaling."
          icon="🌟"
        />

        <View style={[styles.section, { backgroundColor: theme === 'dark' ? '#1A1A1A' : '#F5F5F5' }]}>
          <Text style={[styles.sectionTitle, { color: theme === 'dark' ? '#FFFFFF' : '#000000' }]}>Version</Text>
          <Text style={[styles.sectionText, { color: theme === 'dark' ? '#9CA3AF' : '#6B7280' }]}>
            EchoTwin v1.0.0{'\n'}
            Built with React Native and Expo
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
    textAlign: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  section: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  sectionText: {
    fontSize: 14,
    lineHeight: 20,
  },
});
