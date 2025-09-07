import React, { useState } from 'react';
import { TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
// import * as Speech from 'expo-speech';
import { useTheme } from './ThemeContext';

interface TTSButtonProps {
  text: string;
  title?: string;
}

export default function TTSButton({ text, title = 'Listen' }: TTSButtonProps) {
  const { theme } = useTheme();
  const [isSpeaking, setIsSpeaking] = useState(false);

  const textColor = theme === 'dark' ? '#FFFFFF' : '#000000';
  const buttonColor = '#14B8A6';

  const handleSpeak = async () => {
    if (isSpeaking) {
      // Speech.stop();
      setIsSpeaking(false);
      return;
    }

    try {
      setIsSpeaking(true);
      // await Speech.speak(text, {
      //   language: 'en',
      //   pitch: 1,
      //   rate: 1,
      //   onDone: () => setIsSpeaking(false),
      //   onError: () => setIsSpeaking(false),
      // });
      Alert.alert('TTS Placeholder', 'Text-to-Speech functionality will be available after installing expo-speech');
      setIsSpeaking(false);
    } catch (error) {
      Alert.alert('Error', 'Failed to start text-to-speech');
      setIsSpeaking(false);
    }
  };

  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: buttonColor }]}
      onPress={handleSpeak}
      activeOpacity={0.8}
    >
      <Text style={[styles.buttonText, { color: textColor }]}>
        {isSpeaking ? '🔊 Stop' : `🔊 ${title}`}
      </Text>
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
