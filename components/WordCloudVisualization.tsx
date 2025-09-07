import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from './ThemeContext';

interface WordCloudVisualizationProps {
  words: { text: string; size: number }[];
  title?: string;
}

export default function WordCloudVisualization({ words, title }: WordCloudVisualizationProps) {
  const { theme } = useTheme();

  const textColor = theme === 'dark' ? '#FFFFFF' : '#000000';
  const gridColor = theme === 'dark' ? '#374151' : '#E5E7EB';

  return (
    <View style={styles.container}>
      {title && <Text style={[styles.title, { color: textColor }]}>{title}</Text>}
      <View style={[styles.wordCloud, { borderColor: gridColor }]}>
        {words.map((word, index) => (
          <TouchableOpacity key={index} style={styles.wordContainer}>
            <Text
              style={[
                styles.word,
                {
                  fontSize: word.size,
                  color: textColor,
                  opacity: Math.random() * 0.5 + 0.5, // Random opacity for visual effect
                },
              ]}
            >
              {word.text}
            </Text>
          </TouchableOpacity>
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
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 16,
  },
  wordCloud: {
    width: '100%',
    minHeight: 200,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderRadius: 8,
    padding: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
  },
  wordContainer: {
    margin: 4,
  },
  word: {
    fontWeight: '600',
  },
});
