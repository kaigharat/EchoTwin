import React from 'react';
import { TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
import { useTheme } from './ThemeContext';

interface VoiceCommandButtonProps {
  onPress?: () => void;
}

export default function VoiceCommandButton({ onPress }: VoiceCommandButtonProps) {
  const { theme } = useTheme();

  const textColor = theme === 'dark' ? '#FFFFFF' : '#000000';
  const buttonColor = '#7B2FF7';

  const handlePress = () => {
    Alert.alert('Voice Commands', 'Voice Commands coming soon!');
    if (onPress) {
      onPress();
    }
  };

  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: buttonColor }]}
      onPress={handlePress}
      activeOpacity={0.8}
    >
      <Text style={[styles.buttonText, { color: textColor }]}>🎤 Voice Commands coming soon</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
