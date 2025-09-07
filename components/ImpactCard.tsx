import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from './ThemeContext';

interface ImpactCardProps {
  title: string;
  description: string;
  icon: string;
}

export default function ImpactCard({ title, description, icon }: ImpactCardProps) {
  const { theme } = useTheme();

  const textColor = theme === 'dark' ? '#FFFFFF' : '#000000';
  const cardColor = theme === 'dark' ? '#1A1A1A' : '#F5F5F5';
  const accentColor = '#7B2FF7';

  return (
    <View style={[styles.card, { backgroundColor: cardColor }]}>
      <View style={[styles.iconContainer, { backgroundColor: accentColor }]}>
        <Text style={styles.icon}>{icon}</Text>
      </View>
      <View style={styles.content}>
        <Text style={[styles.title, { color: textColor }]}>{title}</Text>
        <Text style={[styles.description, { color: textColor, opacity: 0.8 }]}>
          {description}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  icon: {
    fontSize: 24,
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
});
