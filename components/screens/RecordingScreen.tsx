import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Platform } from 'react-native';
import { useTheme } from '../ThemeContext';
import { useUser } from '../UserContext';
import { Audio } from 'expo-av';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import { firestoreService } from '../../services/firestoreService';

interface RecordingScreenProps {
  navigation: any;
}

export default function RecordingScreen({ navigation }: RecordingScreenProps) {
  const { theme } = useTheme();
  const { user } = useUser();
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [sound, setSound] = useState<Audio.Sound | null>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime(time => time + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  useEffect(() => {
    // Request audio permissions on component mount
    const requestPermissions = async () => {
      try {
        const { status } = await Audio.requestPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert(
            'Permission Required',
            'Audio recording permission is required to record conversations.',
            [{ text: 'OK' }]
          );
        }
      } catch (error) {
        console.error('Error requesting audio permissions:', error);
      }
    };

    requestPermissions();

    // Set audio mode for recording
    Audio.setAudioModeAsync({
      allowsRecordingIOS: true,
      playsInSilentModeIOS: true,
      shouldDuckAndroid: true,
      playThroughEarpieceAndroid: false,
    });

    return () => {
      // Cleanup
      if (recording) {
        recording.stopAndUnloadAsync();
      }
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartRecording = async () => {
    try {
      setIsRecording(true);
      setRecordingTime(0);

      // Prepare recording
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const recordingObject = new Audio.Recording();
      await recordingObject.prepareToRecordAsync({
        isMeteringEnabled: true,
        android: {
          extension: '.m4a',
          outputFormat: 2, // MPEG_4
          audioEncoder: 3, // AAC
          sampleRate: 44100,
          numberOfChannels: 2,
          bitRate: 128000,
        },
        ios: {
          extension: '.m4a',
          audioQuality: 127, // High
          sampleRate: 44100,
          numberOfChannels: 2,
          bitRate: 128000,
          linearPCMBitDepth: 16,
          linearPCMIsBigEndian: false,
          linearPCMIsFloat: false,
        },
        web: {},
      });
      await recordingObject.startAsync();

      setRecording(recordingObject);
    } catch (error) {
      console.error('Failed to start recording:', error);
      Alert.alert('Error', 'Failed to start recording. Please try again.');
      setIsRecording(false);
    }
  };

  const handleStopRecording = async () => {
    try {
      if (!recording || !user) return;

      setIsRecording(false);
      await recording.stopAndUnloadAsync();

      const uri = recording.getURI();
      if (!uri) {
        Alert.alert('Error', 'Failed to get recording URI');
        return;
      }

      console.log('Recording stopped and stored at', uri);

      // Save recording metadata to Firestore
      const recordingId = await firestoreService.saveAudioRecording({
        userId: user.uid,
        title: `Recording ${new Date().toLocaleString()}`,
        duration: recordingTime,
        filePath: uri,
        status: 'processing'
      });

      // Upload audio file to Firebase Storage
      try {
        await firestoreService.uploadAudioFile(user.uid, recordingId, uri);
        console.log('Audio file uploaded successfully');
      } catch (uploadError) {
        console.error('Failed to upload audio file:', uploadError);
        // Continue with navigation even if upload fails
      }

      // Optionally play back the recording
      const { sound: playbackSound } = await Audio.Sound.createAsync({ uri });
      setSound(playbackSound);
      await playbackSound.playAsync();

      // Navigate to processing screen with recording ID and URI
      navigation.navigate('Processing', { recordingId, audioUri: uri });
    } catch (error) {
      console.error('Failed to stop recording:', error);
      Alert.alert('Error', 'Failed to stop recording. Please try again.');
    }
  };

  const handleUpload = async () => {
    try {
      if (!user) {
        Alert.alert('Error', 'User not authenticated');
        return;
      }

      const result = await DocumentPicker.getDocumentAsync({
        type: 'audio/*',
        copyToCacheDirectory: true,
      });

      if (result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        console.log('Picked file:', asset.uri);

        // Save uploaded recording metadata to Firestore
        const recordingId = await firestoreService.saveAudioRecording({
          userId: user.uid,
          title: asset.name || `Uploaded Recording ${new Date().toLocaleString()}`,
          duration: 0, // Duration will be calculated later
          filePath: asset.uri,
          status: 'processing'
        });

        // Upload audio file to Firebase Storage
        try {
          await firestoreService.uploadAudioFile(user.uid, recordingId, asset.uri);
          console.log('Uploaded audio file uploaded successfully');
        } catch (uploadError) {
          console.error('Failed to upload uploaded audio file:', uploadError);
          // Continue with navigation even if upload fails
        }

        // Navigate to processing screen with recording ID and URI
        navigation.navigate('Processing', { recordingId, audioUri: asset.uri });
      }
    } catch (error) {
      console.error('Failed to pick document:', error);
      Alert.alert('Error', 'Failed to upload audio file. Please try again.');
    }
  };

  const backgroundColor = theme === 'dark' ? '#0D0D0D' : '#FFFFFF';
  const textColor = theme === 'dark' ? '#FFFFFF' : '#000000';
  const mutedTextColor = theme === 'dark' ? '#9CA3AF' : '#6B7280';

  return (
    <View style={[styles.container, { backgroundColor }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={[styles.backButton, { backgroundColor: theme === 'dark' ? '#1A1A1A' : '#F5F5F5' }]}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={[styles.backButtonText, { color: textColor }]}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerText}>
          <Text style={[styles.headerTitle, { color: textColor }]}>Record Conversation</Text>
          <Text style={[styles.headerSubtitle, { color: mutedTextColor }]}>
            Capture audio for AI analysis
          </Text>
        </View>
      </View>

      {/* Recording Interface */}
      <View style={styles.recordingInterface}>
        {/* Recording Status */}
        <View style={styles.statusContainer}>
          <Text style={[styles.timer, { color: isRecording ? '#EF4444' : mutedTextColor }]}>
            {formatTime(recordingTime)}
          </Text>
          <Text style={[styles.statusText, { color: isRecording ? '#F87171' : mutedTextColor }]}>
            {isRecording ? 'Recording in progress...' : 'Ready to record'}
          </Text>
        </View>

        {/* Main Recording Button */}
        <View style={styles.buttonContainer}>
          {isRecording && <View style={styles.pulseRing} />}
          <TouchableOpacity
            style={[
              styles.recordButton,
              {
                backgroundColor: isRecording ? '#EF4444' : '#7B2FF7',
                shadowColor: isRecording ? '#EF4444' : '#7B2FF7',
              }
            ]}
            onPress={isRecording ? handleStopRecording : handleStartRecording}
          >
            <Text style={styles.recordButtonIcon}>
              {isRecording ? '■' : '🎤'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Recording Visualization */}
        {isRecording && (
          <View style={styles.visualization}>
            {[...Array(20)].map((_, i) => (
              <View
                key={i}
                style={[
                  styles.visualizationBar,
                  {
                    height: Math.random() * 40 + 10,
                    backgroundColor: '#A855F7',
                  }
                ]}
              />
            ))}
          </View>
        )}

        {/* Upload Option */}
        {!isRecording && (
          <View style={styles.uploadContainer}>
            <View style={styles.divider}>
              <View style={[styles.dividerLine, { backgroundColor: theme === 'dark' ? '#374151' : '#E5E7EB' }]} />
              <Text style={[styles.dividerText, { color: mutedTextColor, backgroundColor }]}>
                or
              </Text>
            </View>

            <TouchableOpacity
              style={[styles.uploadButton, { borderColor: theme === 'dark' ? '#374151' : '#E5E7EB' }]}
              onPress={handleUpload}
            >
              <Text style={[styles.uploadButtonIcon, { color: mutedTextColor }]}>⬆️</Text>
              <Text style={[styles.uploadButtonText, { color: mutedTextColor }]}>
                Upload Audio File
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Instructions */}
      <View style={styles.instructions}>
        <Text style={[styles.instructionsText, { color: mutedTextColor }]}>
          {isRecording
            ? 'Tap the square to stop recording'
            : 'Tap the microphone to start recording'
          }
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
  },
  backButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  backButtonText: {
    fontSize: 24,
  },
  headerText: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '600',
  },
  headerSubtitle: {
    fontSize: 14,
  },
  recordingInterface: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusContainer: {
    alignItems: 'center',
    marginBottom: 48,
  },
  timer: {
    fontSize: 48,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  statusText: {
    fontSize: 16,
  },
  buttonContainer: {
    position: 'relative',
    marginBottom: 48,
  },
  pulseRing: {
    position: 'absolute',
    top: -8,
    left: -8,
    right: -8,
    bottom: -8,
    borderRadius: 80,
    backgroundColor: '#EF4444',
    opacity: 0.2,
  },
  recordButton: {
    width: 128,
    height: 128,
    borderRadius: 64,
    justifyContent: 'center',
    alignItems: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  recordButtonIcon: {
    fontSize: 48,
    color: '#FFFFFF',
  },
  visualization: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  visualizationBar: {
    width: 4,
    marginHorizontal: 2,
    borderRadius: 2,
  },
  uploadContainer: {
    width: '100%',
    maxWidth: 300,
  },
  divider: {
    position: 'relative',
    marginBottom: 24,
  },
  dividerLine: {
    height: 1,
  },
  dividerText: {
    position: 'absolute',
    left: '50%',
    top: '50%',
    transform: [{ translateX: -20 }, { translateY: -8 }],
    paddingHorizontal: 16,
    fontSize: 12,
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 56,
    borderRadius: 16,
    borderWidth: 1,
  },
  uploadButtonIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  uploadButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  instructions: {
    alignItems: 'center',
    marginTop: 32,
  },
  instructionsText: {
    fontSize: 14,
  },
});
