import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { useTheme } from './ThemeContext';

interface StreakProgressBarProps {
  current: number;
  target: number;
  label: string;
}

export default function StreakProgressBar({ current, target, label }: StreakProgressBarProps) {
  const { theme } = useTheme();

  const progress = Math.min(current / target, 1);
  const animatedWidth = useSharedValue(0);

  React.useEffect(() => {
    animatedWidth.value = withTiming(progress * 100, { duration: 1000 });
  }, [progress]);

  const textColor = theme === 'dark' ? '#FFFFFF' : '#000000';
  const barColor = '#7B2FF7';
  const backgroundColor = theme === 'dark' ? '#374151' : '#E5E7EB';

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${animatedWidth.value}%`,
  }));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={[styles.label, { color: textColor }]}>{label}</Text>
        <Text style={[styles.progressText, { color: textColor }]}>
          {current}/{target}
        </Text>
      </View>
      <View style={[styles.barContainer, { backgroundColor }]}>
        <Animated.View
          style={[
            styles.bar,
            { backgroundColor: barColor },
            animatedStyle,
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
  },
  progressText: {
    fontSize: 14,
    fontWeight: '500',
  },
  barContainer: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  bar: {
    height: '100%',
    borderRadius: 4,
  },
});
