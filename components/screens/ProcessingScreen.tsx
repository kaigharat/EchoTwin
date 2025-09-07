import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../ThemeContext';

interface ProcessingScreenProps {
  navigation: any;
}

export default function ProcessingScreen({ navigation }: ProcessingScreenProps) {
  const { theme } = useTheme();
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    "Analyzing audio quality...",
    "Transcribing conversation...",
    "Identifying key insights...",
    "Generating summary...",
    "Creating action items..."
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => navigation.navigate('Summary'), 1000);
          return 100;
        }

        const newProgress = prev + 2;
        const stepIndex = Math.floor((newProgress / 100) * steps.length);
        setCurrentStep(Math.min(stepIndex, steps.length - 1));

        return newProgress;
      });
    }, 100);

    return () => clearInterval(timer);
  }, [navigation, steps.length]);

  const backgroundColor = theme === 'dark' ? '#0D0D0D' : '#FFFFFF';
  const textColor = theme === 'dark' ? '#FFFFFF' : '#000000';
  const mutedTextColor = theme === 'dark' ? '#9CA3AF' : '#6B7280';

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <View style={styles.content}>
        {/* Main logo/icon */}
        <View style={styles.logoContainer}>
          <View style={[styles.spinnerContainer, { backgroundColor: '#7B2FF7' }]}>
            <View style={styles.spinner} />
          </View>
          <Text style={[styles.title, { color: textColor }]}>Generating your Echo...</Text>
          <Text style={[styles.subtitle, { color: mutedTextColor }]}>
            AI is analyzing your conversation
          </Text>
        </View>

        {/* Progress visualization */}
        <View style={styles.progressContainer}>
          {/* Circular progress */}
          <View style={styles.circleContainer}>
            <View style={[styles.circleBackground, { borderColor: theme === 'dark' ? '#374151' : '#E5E7EB' }]} />
            <View
              style={[
                styles.circleProgress,
                {
                  borderColor: '#7B2FF7',
                  transform: [{ rotate: `${progress * 3.6}deg` }],
                }
              ]}
            />
            <View style={styles.progressTextContainer}>
              <Text style={[styles.progressText, { color: textColor }]}>
                {Math.round(progress)}%
              </Text>
            </View>
          </View>

          {/* Progress bar */}
          <View style={[styles.progressBar, { backgroundColor: theme === 'dark' ? '#374151' : '#E5E7EB' }]}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${progress}%`,
                  backgroundColor: '#7B2FF7',
                }
              ]}
            />
          </View>
        </View>

        {/* Current step */}
        <View style={styles.stepContainer}>
          <Text style={[styles.stepText, { color: textColor }]}>
            {steps[currentStep]}
          </Text>

          {/* Step indicators */}
          <View style={styles.stepIndicators}>
            {steps.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.stepIndicator,
                  {
                    backgroundColor: index <= currentStep ? '#A855F7' : (theme === 'dark' ? '#374151' : '#E5E7EB'),
                  }
                ]}
              />
            ))}
          </View>
        </View>

        {/* Floating particles effect */}
        <View style={styles.particlesContainer}>
          {[...Array(6)].map((_, i) => (
            <View
              key={i}
              style={[
                styles.particle,
                {
                  left: `${20 + (i * 12)}%`,
                  top: `${30 + (i % 3) * 20}%`,
                  backgroundColor: '#A855F7',
                }
              ]}
            />
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  content: {
    alignItems: 'center',
    maxWidth: 300,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 48,
  },
  spinnerContainer: {
    width: 96,
    height: 96,
    borderRadius: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  spinner: {
    width: 48,
    height: 48,
    borderWidth: 4,
    borderColor: '#FFFFFF',
    borderTopColor: 'transparent',
    borderRadius: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
  },
  progressContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  circleContainer: {
    position: 'relative',
    width: 128,
    height: 128,
    marginBottom: 24,
  },
  circleBackground: {
    position: 'absolute',
    width: 128,
    height: 128,
    borderRadius: 64,
    borderWidth: 8,
  },
  circleProgress: {
    position: 'absolute',
    width: 128,
    height: 128,
    borderRadius: 64,
    borderWidth: 8,
    borderTopColor: 'transparent',
    borderRightColor: 'transparent',
  },
  progressTextContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  progressBar: {
    width: '100%',
    height: 4,
    borderRadius: 2,
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  stepContainer: {
    alignItems: 'center',
  },
  stepText: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 16,
  },
  stepIndicators: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  stepIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  particlesContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  particle: {
    position: 'absolute',
    width: 4,
    height: 4,
    borderRadius: 2,
    opacity: 0.6,
  },
});
