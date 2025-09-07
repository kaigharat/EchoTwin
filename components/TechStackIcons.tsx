import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withDelay } from 'react-native-reanimated';
import { useTheme } from './ThemeContext';

interface TechStackIconsProps {
  animate?: boolean;
}

export default function TechStackIcons({ animate = true }: TechStackIconsProps) {
  const { theme } = useTheme();

  const textColor = theme === 'dark' ? '#FFFFFF' : '#000000';

  const techStack = [
    { name: 'React Native', icon: '⚛️', color: '#61DAFB' },
    { name: 'Expo', icon: '📱', color: '#000020' },
    { name: 'TypeScript', icon: '🔷', color: '#3178C6' },
    { name: 'Tailwind', icon: '🎨', color: '#06B6D4' },
    { name: 'AI APIs', icon: '🤖', color: '#7B2FF7' },
  ];

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: textColor }]}>Built with</Text>
      <View style={styles.grid}>
        {techStack.map((tech, index) => (
          <Animated.View
            key={index}
            style={[
              styles.iconContainer,
              animate && useAnimatedStyle(() => ({
                opacity: withDelay(index * 200, withTiming(1, { duration: 500 })),
                transform: [
                  {
                    scale: withDelay(index * 200, withTiming(1, { duration: 500 })),
                  },
                ],
              })),
            ]}
          >
            <View style={[styles.icon, { backgroundColor: tech.color }]}>
              <Text style={styles.iconText}>{tech.icon}</Text>
            </View>
            <Text style={[styles.iconLabel, { color: textColor }]}>{tech.name}</Text>
          </Animated.View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  iconContainer: {
    alignItems: 'center',
    margin: 8,
    opacity: 0,
    transform: [{ scale: 0.5 }],
  },
  icon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  iconText: {
    fontSize: 24,
  },
  iconLabel: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
});
