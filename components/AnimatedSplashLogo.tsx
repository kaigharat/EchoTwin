import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withSequence, withDelay } from 'react-native-reanimated';

interface AnimatedSplashLogoProps {
  theme: 'light' | 'dark';
}

export default function AnimatedSplashLogo({ theme }: AnimatedSplashLogoProps) {
  const logoOpacity = useSharedValue(0);
  const logoScale = useSharedValue(0.5);
  const subtitleOpacity = useSharedValue(0);
  const dotsOpacity = useSharedValue(0);

  useEffect(() => {
    // Animate logo fade-in and scale
    logoOpacity.value = withTiming(1, { duration: 1000 });
    logoScale.value = withTiming(1, { duration: 1000 });

    // Animate subtitle with delay
    subtitleOpacity.value = withDelay(500, withTiming(1, { duration: 800 }));

    // Animate loading dots with delay
    dotsOpacity.value = withDelay(1000, withTiming(1, { duration: 600 }));
  }, []);

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
  }));

  const subtitleAnimatedStyle = useAnimatedStyle(() => ({
    opacity: subtitleOpacity.value,
  }));

  const dotsAnimatedStyle = useAnimatedStyle(() => ({
    opacity: dotsOpacity.value,
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.logoContainer, logoAnimatedStyle]}>
        <Text style={[styles.title, { color: theme === 'dark' ? '#fff' : '#000' }]}>EchoTwin</Text>
      </Animated.View>

      <Animated.Text style={[styles.subtitle, subtitleAnimatedStyle, { color: theme === 'dark' ? '#aaa' : '#666' }]}>
        Your AI Conversation Companion
      </Animated.Text>

      <Animated.View style={[styles.loadingDotsContainer, dotsAnimatedStyle]}>
        <View style={[styles.loadingDot, { backgroundColor: '#7B2FF7', opacity: 0.3 }]} />
        <View style={[styles.loadingDot, { backgroundColor: '#7B2FF7', opacity: 0.6 }]} />
        <View style={[styles.loadingDot, { backgroundColor: '#7B2FF7', opacity: 1 }]} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    marginBottom: 16,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 24,
  },
  loadingDotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: 60,
  },
  loadingDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginHorizontal: 6,
  },
});
