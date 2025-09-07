import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withSequence, withDelay } from 'react-native-reanimated';
import { useTheme } from './ThemeContext';

interface BadgeAnimationProps {
  icon: string;
  name: string;
  earned: boolean;
  onPress?: () => void;
}

export default function BadgeAnimation({ icon, name, earned, onPress }: BadgeAnimationProps) {
  const { theme } = useTheme();

  const scale = useSharedValue(1);
  const opacity = useSharedValue(earned ? 1 : 0.5);

  const textColor = theme === 'dark' ? '#FFFFFF' : '#000000';
  const badgeColor = earned ? '#7B2FF7' : (theme === 'dark' ? '#374151' : '#E5E7EB');

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const handlePress = () => {
    if (earned) {
      scale.value = withSequence(
        withTiming(1.2, { duration: 100 }),
        withTiming(1, { duration: 100 })
      );
    }
    if (onPress) {
      onPress();
    }
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={handlePress}
      activeOpacity={0.8}
    >
      <Animated.View style={[styles.badge, { backgroundColor: badgeColor }, animatedStyle]}>
        <Text style={styles.icon}>{icon}</Text>
      </Animated.View>
      <Text style={[styles.name, { color: textColor }]}>{name}</Text>
      {earned && <Text style={[styles.checkmark, { color: '#7B2FF7' }]}>✓</Text>}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    margin: 8,
  },
  badge: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  icon: {
    fontSize: 24,
  },
  name: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
  checkmark: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 4,
  },
});
