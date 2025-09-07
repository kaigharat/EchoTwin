import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useTheme } from '../ThemeContext';
import { useUser } from '../UserContext';
import TTSButton from '../TTSButton';
import ExportButton from '../ExportButton';
import { apiService } from '../../services/apiService';

interface SummaryScreenProps {
  navigation: any;
}

export default function SummaryScreen({ navigation }: SummaryScreenProps) {
  const { theme } = useTheme();
  const { user } = useUser();
  const [viewMode, setViewMode] = React.useState<'detailed' | 'bullet'>('detailed');

  const summary = {
    title: "Team Meeting - Q4 Planning",
    date: "Today, 2:30 PM",
    duration: "45 minutes",
    participants: ["Alice", "Bob", "Charlie"],
    highlights: [
      "Budget approval for new project",
      "Q4 revenue targets discussed",
      "Team restructuring decisions"
    ],
    actionItems: [
      "Prepare budget proposal by Friday",
      "Schedule follow-up meeting with stakeholders",
      "Review team assignments"
    ],
    keyInsights: [
      "Team is aligned on Q4 objectives",
      "Budget constraints may impact timeline",
      "Need to improve cross-team communication"
    ],
    sentiment: "Positive", // Placeholder sentiment
  };

  const handleSaveToMemoryBank = async () => {
    if (!user) {
      Alert.alert('Error', 'You must be logged in to save summaries.');
      return;
    }

    try {
      await apiService.saveSummary({
        title: summary.title,
        date: new Date().toISOString(),
        duration: summary.duration,
        participants: summary.participants,
        highlights: summary.highlights,
        actionItems: summary.actionItems,
        keyInsights: summary.keyInsights,
        sentiment: summary.sentiment,
      });
      Alert.alert('Success', 'Summary saved to Memory Bank!');
      navigation.navigate('MemoryBank');
    } catch (error) {
      Alert.alert('Error', 'Failed to save summary. Please try again.');
    }
  };

  const backgroundColor = theme === 'dark' ? '#0D0D0D' : '#FFFFFF';
  const textColor = theme === 'dark' ? '#FFFFFF' : '#000000';
  const cardColor = theme === 'dark' ? '#1A1A1A' : '#F5F5F5';
  const mutedTextColor = theme === 'dark' ? '#9CA3AF' : '#6B7280';

  return (
    <View style={[styles.container, { backgroundColor }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={[styles.backButtonText, { color: textColor }]}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerTitle}>
          <Text style={[styles.headerTitleText, { color: textColor }]}>Conversation Summary</Text>
          <Text style={[styles.headerSubtitle, { color: mutedTextColor }]}>{summary.date}</Text>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={[styles.actionButtonText, { color: textColor }]}>📤</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={[styles.actionButtonText, { color: textColor }]}>⬇️</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Summary Header Card */}
      <View style={[styles.summaryCard, { backgroundColor: cardColor }]}>
        <Text style={[styles.summaryTitle, { color: textColor }]}>{summary.title}</Text>

        <View style={styles.summaryMeta}>
          <View style={styles.metaItem}>
            <Text style={styles.metaIcon}>⏱️</Text>
            <Text style={[styles.metaText, { color: mutedTextColor }]}>{summary.duration}</Text>
          </View>
          <View style={styles.metaItem}>
            <Text style={styles.metaIcon}>👥</Text>
            <Text style={[styles.metaText, { color: mutedTextColor }]}>{summary.participants.length} participants</Text>
          </View>
          <View style={styles.metaItem}>
            <Text style={styles.metaIcon}>😊</Text>
            <Text style={[styles.metaText, { color: mutedTextColor }]}>{summary.sentiment}</Text>
          </View>
        </View>

        <View style={styles.participants}>
          {summary.participants.map((participant, index) => (
            <View key={index} style={[styles.participantBadge, { backgroundColor: '#A855F7' }]}>
              <Text style={styles.participantText}>{participant}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* View Mode Toggle */}
      <View style={styles.viewModeContainer}>
        <TouchableOpacity
          style={[styles.viewModeButton, viewMode === 'detailed' && { backgroundColor: '#7B2FF7' }]}
          onPress={() => setViewMode('detailed')}
        >
          <Text style={[styles.viewModeText, { color: viewMode === 'detailed' ? '#fff' : textColor }]}>
            Detailed Summary
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.viewModeButton, viewMode === 'bullet' && { backgroundColor: '#7B2FF7' }]}
          onPress={() => setViewMode('bullet')}
        >
          <Text style={[styles.viewModeText, { color: viewMode === 'bullet' ? '#fff' : textColor }]}>
            Bullet Points
          </Text>
        </TouchableOpacity>
      </View>

      {/* TTS and Export Buttons */}
      <View style={styles.utilityButtons}>
        <TTSButton
          text={`${summary.title}. ${summary.highlights.join('. ')}. ${summary.actionItems.join('. ')}. ${summary.keyInsights.join('. ')}`}
          title="Listen to Summary"
        />
        <ExportButton
          content={`${summary.title}\n\nHighlights:\n${summary.highlights.map(h => `- ${h}`).join('\n')}\n\nAction Items:\n${summary.actionItems.map(a => `- ${a}`).join('\n')}\n\nKey Insights:\n${summary.keyInsights.map(i => `- ${i}`).join('\n')}`}
          title="Export Summary"
          filename={`summary-${summary.title.replace(/\s+/g, '-').toLowerCase()}`}
        />
      </View>

      {/* Scrollable Content */}
      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {/* Key Highlights */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={[styles.sectionDot, { backgroundColor: '#A855F7' }]} />
            <Text style={[styles.sectionTitle, { color: textColor }]}>Key Highlights</Text>
          </View>
          <View style={styles.sectionContent}>
            {summary.highlights.map((highlight, index) => (
              <View key={index} style={[styles.highlightCard, { backgroundColor: cardColor }]}>
                <View style={[styles.highlightBadge, { backgroundColor: '#A855F7' }]}>
                  <Text style={styles.highlightBadgeText}>Highlight</Text>
                </View>
                <Text style={[styles.highlightText, { color: textColor }]}>{highlight}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Action Items */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={[styles.sectionDot, { backgroundColor: '#14B8A6' }]} />
            <Text style={[styles.sectionTitle, { color: textColor }]}>Action Items</Text>
          </View>
          <View style={styles.sectionContent}>
            {summary.actionItems.map((item, index) => (
              <View key={index} style={[styles.actionCard, { backgroundColor: cardColor }]}>
                <View style={[styles.actionBadge, { backgroundColor: '#14B8A6' }]}>
                  <Text style={styles.actionBadgeText}>🎯 Action</Text>
                </View>
                <Text style={[styles.actionText, { color: textColor }]}>{item}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Key Insights */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={[styles.sectionDot, { backgroundColor: '#7B2FF7' }]} />
            <Text style={[styles.sectionTitle, { color: textColor }]}>Key Insights</Text>
          </View>
          <View style={styles.sectionContent}>
            {summary.keyInsights.map((insight, index) => (
              <View key={index} style={[styles.insightCard, { backgroundColor: cardColor, borderColor: theme === 'dark' ? '#374151' : '#E5E7EB' }]}>
                <View style={[styles.insightBadge, { borderColor: theme === 'dark' ? '#374151' : '#E5E7EB' }]}>
                  <Text style={[styles.insightBadgeText, { color: mutedTextColor }]}>Insight</Text>
                </View>
                <Text style={[styles.insightText, { color: textColor }]}>{insight}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Bottom Actions */}
      <View style={styles.bottomActions}>
        <TouchableOpacity
          style={[styles.primaryButton, { backgroundColor: '#7B2FF7' }]}
          onPress={() => navigation.navigate('MemoryBank')}
        >
          <Text style={styles.primaryButtonText}>Save to Memory Bank</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.secondaryButton, { borderColor: theme === 'dark' ? '#374151' : '#E5E7EB' }]}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={[styles.secondaryButtonText, { color: textColor }]}>Back to Home</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  backButton: {
    marginRight: 15,
  },
  backButtonText: {
    fontSize: 24,
  },
  headerTitle: {
    flex: 1,
  },
  headerTitleText: {
    fontSize: 18,
    fontWeight: '600',
  },
  headerSubtitle: {
    fontSize: 14,
  },
  headerActions: {
    flexDirection: 'row',
  },
  actionButton: {
    marginLeft: 10,
    padding: 8,
  },
  actionButtonText: {
    fontSize: 20,
  },
  summaryCard: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  summaryMeta: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  metaIcon: {
    fontSize: 14,
    marginRight: 6,
  },
  metaText: {
    fontSize: 14,
  },
  participants: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  participantBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 4,
  },
  participantText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  sectionContent: {
    marginLeft: 24,
  },
  highlightCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  highlightBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 12,
    marginTop: 2,
  },
  highlightBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  highlightText: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  actionBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 12,
    marginTop: 2,
  },
  actionBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  actionText: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
  },
  insightCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
  },
  insightBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    marginRight: 12,
    marginTop: 2,
  },
  insightBadgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  insightText: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
  },
  bottomActions: {
    marginTop: 20,
  },
  primaryButton: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  viewModeContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 16,
  },
  viewModeButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: '#7B2FF7',
  },
  viewModeText: {
    fontSize: 14,
    fontWeight: '600',
  },
  utilityButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
});
