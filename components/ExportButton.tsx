import React, { useState } from 'react';
import { TouchableOpacity, Text, StyleSheet, Alert, View } from 'react-native';
// import * as FileSystem from 'expo-file-system';
// import * as Sharing from 'expo-sharing';
import { useTheme } from './ThemeContext';

interface ExportButtonProps {
  content: string;
  title?: string;
  filename?: string;
}

export default function ExportButton({
  content,
  title = 'Export',
  filename = 'summary'
}: ExportButtonProps) {
  const { theme } = useTheme();
  const [isExporting, setIsExporting] = useState(false);

  const textColor = theme === 'dark' ? '#FFFFFF' : '#000000';
  const buttonColor = '#7B2FF7';

  const handleExport = async (format: 'txt' | 'pdf') => {
    setIsExporting(true);

    try {
      // Placeholder for export functionality
      Alert.alert(
        'Export Placeholder',
        `Export to ${format.toUpperCase()} will be available after installing expo-file-system and expo-sharing`,
        [
          {
            text: 'TXT Export',
            onPress: () => Alert.alert('TXT Content', content.substring(0, 200) + '...'),
          },
          {
            text: 'PDF Export',
            onPress: () => Alert.alert('PDF Placeholder', 'PDF generation coming soon'),
          },
          { text: 'Cancel', style: 'cancel' },
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to export content');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.button, { backgroundColor: buttonColor }]}
        onPress={() => handleExport('txt')}
        activeOpacity={0.8}
        disabled={isExporting}
      >
        <Text style={[styles.buttonText, { color: textColor }]}>
          {isExporting ? '📤 Exporting...' : `📤 ${title} TXT`}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: '#A855F7', marginTop: 8 }]}
        onPress={() => handleExport('pdf')}
        activeOpacity={0.8}
        disabled={isExporting}
      >
        <Text style={[styles.buttonText, { color: textColor }]}>
          {isExporting ? '📄 Exporting...' : `📄 ${title} PDF`}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
  },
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
