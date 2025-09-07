import { db, auth, storage } from '../firebaseConfig';
import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  updateDoc,
  query,
  where,
  orderBy,
  limit,
  Timestamp
} from 'firebase/firestore';
import {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject
} from 'firebase/storage';

export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  createdAt: Timestamp;
  lastLogin: Timestamp;
  totalRecordings: number;
  totalSummaries: number;
}

export interface Summary {
  id: string;
  userId: string;
  title: string;
  date: Timestamp;
  duration: string;
  participants: string[];
  highlights: string[];
  actionItems: string[];
  keyInsights: string[];
  sentiment: string;
  createdAt: Timestamp;
}

export interface AudioRecording {
  id: string;
  userId: string;
  title: string;
  duration: number; // in seconds
  fileUrl?: string; // Firebase Storage URL
  filePath?: string; // Local file path
  transcript?: string;
  createdAt: Timestamp;
  status: 'recording' | 'completed' | 'processing' | 'error';
}

export interface AnalyticsData {
  userId: string;
  totalRecordings: number;
  totalSummaries: number;
  activityData: { x: string; y: number }[];
  wordFrequency: { text: string; size: number }[];
  recordingTypes: { x: string; y: number }[];
  weeklyTrend: { x: string; y: number }[];
}

class FirestoreService {
  // User Profile Operations
  async createUserProfile(uid: string, email: string, displayName?: string): Promise<void> {
    const userRef = doc(db, 'users', uid);
    const userProfile: UserProfile = {
      uid,
      email,
      displayName,
      createdAt: Timestamp.now(),
      lastLogin: Timestamp.now(),
      totalRecordings: 0,
      totalSummaries: 0,
    };
    await setDoc(userRef, userProfile);
  }

  async getUserProfile(uid: string): Promise<UserProfile | null> {
    const userRef = doc(db, 'users', uid);
    const userSnap = await getDoc(userRef);
    if (userSnap.exists()) {
      return userSnap.data() as UserProfile;
    }
    return null;
  }

  async updateUserProfile(uid: string, updates: Partial<UserProfile>): Promise<void> {
    const userRef = doc(db, 'users', uid);
    await updateDoc(userRef, {
      ...updates,
      lastLogin: Timestamp.now(),
    });
  }

  // Summary Operations
  async saveSummary(summary: Omit<Summary, 'id' | 'createdAt'>): Promise<string> {
    const summariesRef = collection(db, 'summaries');
    const newSummaryRef = doc(summariesRef);
    const summaryData: Summary = {
      ...summary,
      id: newSummaryRef.id,
      createdAt: Timestamp.now(),
    };
    await setDoc(newSummaryRef, summaryData);

    // Update user's total summaries count
    const userProfile = await this.getUserProfile(summary.userId);
    if (userProfile) {
      await this.updateUserProfile(summary.userId, {
        totalSummaries: userProfile.totalSummaries + 1,
      });
    }

    return newSummaryRef.id;
  }

  async getUserSummaries(userId: string, limitCount: number = 50): Promise<Summary[]> {
    const summariesRef = collection(db, 'summaries');
    const q = query(
      summariesRef,
      where('userId', '==', userId),
      orderBy('createdAt', 'desc'),
      limit(limitCount)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => doc.data() as Summary);
  }

  async getSummary(summaryId: string): Promise<Summary | null> {
    const summaryRef = doc(db, 'summaries', summaryId);
    const summarySnap = await getDoc(summaryRef);
    if (summarySnap.exists()) {
      return summarySnap.data() as Summary;
    }
    return null;
  }

  // Analytics Operations
  async getUserAnalytics(userId: string): Promise<AnalyticsData> {
    const userProfile = await this.getUserProfile(userId);
    const summaries = await this.getUserSummaries(userId, 100);

    // Calculate analytics data
    const totalRecordings = userProfile?.totalRecordings || 0;
    const totalSummaries = summaries.length;

    // Activity data (simplified - in real app, you'd track recordings separately)
    const activityData = this.generateActivityData(summaries);

    // Word frequency (simplified)
    const wordFrequency = this.generateWordFrequency(summaries);

    // Recording types (placeholder)
    const recordingTypes = [
      { x: 'Meetings', y: Math.floor(totalSummaries * 0.35) },
      { x: 'Calls', y: Math.floor(totalSummaries * 0.25) },
      { x: 'Notes', y: Math.floor(totalSummaries * 0.2) },
      { x: 'Ideas', y: Math.floor(totalSummaries * 0.2) },
    ];

    // Weekly trend (simplified)
    const weeklyTrend = this.generateWeeklyTrend(summaries);

    return {
      userId,
      totalRecordings,
      totalSummaries,
      activityData,
      wordFrequency,
      recordingTypes,
      weeklyTrend,
    };
  }

  private generateActivityData(summaries: Summary[]): { x: string; y: number }[] {
    const weeks: { [key: string]: number } = {};
    summaries.forEach(summary => {
      const date = summary.createdAt.toDate();
      const weekKey = this.getWeekKey(date);
      weeks[weekKey] = (weeks[weekKey] || 0) + 1;
    });

    return Object.entries(weeks)
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-4)
      .map(([week, count]) => ({ x: week, y: count }));
  }

  private generateWordFrequency(summaries: Summary[]): { text: string; size: number }[] {
    const wordCount: { [key: string]: number } = {};
    summaries.forEach(summary => {
      const allText = [
        ...summary.highlights,
        ...summary.actionItems,
        ...summary.keyInsights,
        summary.title
      ].join(' ').toLowerCase();

      const words = allText.match(/\b\w{4,}\b/g) || [];
      words.forEach(word => {
        wordCount[word] = (wordCount[word] || 0) + 1;
      });
    });

    return Object.entries(wordCount)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 8)
      .map(([text, count]) => ({ text, size: Math.max(5, count * 2) }));
  }

  private generateWeeklyTrend(summaries: Summary[]): { x: string; y: number }[] {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const dayCount: { [key: string]: number } = {};

    summaries.forEach(summary => {
      const day = days[summary.createdAt.toDate().getDay()];
      dayCount[day] = (dayCount[day] || 0) + 1;
    });

    return days.map(day => ({ x: day, y: dayCount[day] || 0 }));
  }

  // Audio Recording Operations
  async saveAudioRecording(recording: Omit<AudioRecording, 'id' | 'createdAt'>): Promise<string> {
    const recordingsRef = collection(db, 'recordings');
    const newRecordingRef = doc(recordingsRef);
    const recordingData: AudioRecording = {
      ...recording,
      id: newRecordingRef.id,
      createdAt: Timestamp.now(),
    };
    await setDoc(newRecordingRef, recordingData);

    // Update user's total recordings count
    const userProfile = await this.getUserProfile(recording.userId);
    if (userProfile) {
      await this.updateUserProfile(recording.userId, {
        totalRecordings: userProfile.totalRecordings + 1,
      });
    }

    return newRecordingRef.id;
  }

  async getUserRecordings(userId: string, limitCount: number = 50): Promise<AudioRecording[]> {
    const recordingsRef = collection(db, 'recordings');
    const q = query(
      recordingsRef,
      where('userId', '==', userId),
      orderBy('createdAt', 'desc'),
      limit(limitCount)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => doc.data() as AudioRecording);
  }

  async getRecording(recordingId: string): Promise<AudioRecording | null> {
    const recordingRef = doc(db, 'recordings', recordingId);
    const recordingSnap = await getDoc(recordingRef);
    if (recordingSnap.exists()) {
      return recordingSnap.data() as AudioRecording;
    }
    return null;
  }

  async updateRecording(recordingId: string, updates: Partial<AudioRecording>): Promise<void> {
    const recordingRef = doc(db, 'recordings', recordingId);
    await updateDoc(recordingRef, updates);
  }

  async deleteRecording(recordingId: string): Promise<void> {
    const recordingRef = doc(db, 'recordings', recordingId);
    await updateDoc(recordingRef, { status: 'error' });
  }

  // Firebase Storage Operations
  async uploadAudioFile(userId: string, recordingId: string, fileUri: string): Promise<string> {
    try {
      // Read the file as blob
      const response = await fetch(fileUri);
      const blob = await response.blob();

      // Create storage reference
      const storageRef = ref(storage, `recordings/${userId}/${recordingId}.m4a`);

      // Upload the file
      const snapshot = await uploadBytes(storageRef, blob);

      // Get download URL
      const downloadURL = await getDownloadURL(snapshot.ref);

      // Update recording with file URL
      await this.updateRecording(recordingId, {
        fileUrl: downloadURL,
        status: 'completed'
      });

      return downloadURL;
    } catch (error) {
      console.error('Error uploading audio file:', error);
      await this.updateRecording(recordingId, { status: 'error' });
      throw error;
    }
  }

  async deleteAudioFile(userId: string, recordingId: string): Promise<void> {
    try {
      const storageRef = ref(storage, `recordings/${userId}/${recordingId}.m4a`);
      await deleteObject(storageRef);
    } catch (error) {
      console.error('Error deleting audio file:', error);
      // Don't throw error for delete operations
    }
  }

  private getWeekKey(date: Date): string {
    const startOfWeek = new Date(date);
    startOfWeek.setDate(date.getDate() - date.getDay());
    return `Week ${startOfWeek.getMonth() + 1}/${startOfWeek.getDate()}`;
  }
}

export const firestoreService = new FirestoreService();
