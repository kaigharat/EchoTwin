import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useTheme } from '../ThemeContext';
import VictoryBarChart from '../VictoryBarChart';
import VictoryLineChart from '../VictoryLineChart';
import VictoryPieChart from '../VictoryPieChart';
import WordCloudVisualization from '../WordCloudVisualization';

interface AnalyticsScreenProps {
  navigation: any;
}

export default function AnalyticsScreen({ navigation }: AnalyticsScreenProps) {
  const { theme } = useTheme();

  const backgroundColor = theme === 'dark' ? '#121212' : '#FFFFFF';
  const textColor = theme === 'dark' ? '#FFFFFF' : '#000000';
  const mutedTextColor = theme === 'dark' ? '#9CA3AF' : '#6B7280';
  const cardColor = theme === 'dark' ? '#1A1A1A' : '#F5F5F5';

  return (
    <ScrollView style={[styles.container, { backgroundColor }]}>
      <View style={styles.content}>
        <Text style={[styles.title, { color: textColor }]}>Your Insights</Text>

        {/* Stats Cards */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>Usage Statistics</Text>
          <View style={styles.statsRow}>
            <View style={[styles.statCard, { backgroundColor: cardColor, shadowColor: theme === 'dark' ? '#000' : '#000' }]}>
              <Text style={[styles.statNumber, { color: textColor }]}>42</Text>
              <Text style={[styles.statLabel, { color: mutedTextColor }]}>Total Recordings</Text>
              <Text style={styles.icon}>📊</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: cardColor, shadowColor: theme === 'dark' ? '#000' : '#000' }]}>
              <Text style={[styles.statNumber, { color: textColor }]}>15</Text>
              <Text style={[styles.statLabel, { color: mutedTextColor }]}>Summaries Created</Text>
              <Text style={styles.icon}>📄</Text>
            </View>
          </View>
        </View>

        {/* Activity Over Time Chart */}
        <View style={[styles.chartCard, { backgroundColor: cardColor, shadowColor: theme === 'dark' ? '#000' : '#000' }]}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>Activity Over Time</Text>
          <VictoryBarChart
            data={[
              { x: 'Week 1', y: 5 },
              { x: 'Week 2', y: 8 },
              { x: 'Week 3', y: 12 },
              { x: 'Week 4', y: 17 }
            ]}
            title="Recordings per Week"
          />
        </View>

        {/* Word Cloud Visualization */}
        <View style={[styles.chartCard, { backgroundColor: cardColor, shadowColor: theme === 'dark' ? '#000' : '#000' }]}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>Most Common Words</Text>
          <WordCloudVisualization
            words={[
              { text: 'Project', size: 25 },
              { text: 'Meeting', size: 18 },
              { text: 'Client', size: 15 },
              { text: 'Discussion', size: 12 },
              { text: 'Team', size: 10 },
              { text: 'Goals', size: 8 },
              { text: 'Strategy', size: 6 },
              { text: 'Results', size: 5 }
            ]}
            title="Word Frequency"
          />
        </View>

        {/* Additional Charts */}
        <View style={styles.chartsRow}>
          <View style={[styles.smallChartCard, { backgroundColor: cardColor, shadowColor: theme === 'dark' ? '#000' : '#000' }]}>
            <Text style={[styles.smallChartTitle, { color: textColor }]}>Recording Types</Text>
            <VictoryPieChart
              data={[
                { x: 'Meetings', y: 35 },
                { x: 'Calls', y: 25 },
                { x: 'Notes', y: 20 },
                { x: 'Ideas', y: 20 }
              ]}
              title="Distribution"
            />
          </View>

          <View style={[styles.smallChartCard, { backgroundColor: cardColor, shadowColor: theme === 'dark' ? '#000' : '#000' }]}>
            <Text style={[styles.smallChartTitle, { color: textColor }]}>Weekly Trend</Text>
            <VictoryLineChart
              data={[
                { x: 'Mon', y: 2 },
                { x: 'Tue', y: 4 },
                { x: 'Wed', y: 3 },
                { x: 'Thu', y: 6 },
                { x: 'Fri', y: 8 },
                { x: 'Sat', y: 1 },
                { x: 'Sun', y: 2 }
              ]}
              title="Daily Activity"
            />
          </View>
        </View>

        {/* Recent Activity */}
        <View style={[styles.activityCard, { backgroundColor: cardColor, shadowColor: theme === 'dark' ? '#000' : '#000' }]}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>Recent Activity</Text>
          <View>
            {[
              { title: "Team Meeting Notes", time: "2 hours ago", icon: "📄" },
              { title: "Client Call Insights", time: "Yesterday", icon: "📞" },
              { title: "Project Discussion", time: "2 days ago", icon: "💬" }
            ].map((item, index) => (
              <View key={index} style={styles.activityItem}>
                <Text style={styles.activityIcon}>{item.icon}</Text>
                <View style={styles.activityContent}>
                  <Text style={[styles.activityTitle, { color: textColor }]}>{item.title}</Text>
                  <Text style={[styles.activityTime, { color: mutedTextColor }]}>{item.time}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    flex: 1,
    marginHorizontal: 4,
    padding: 16,
    borderRadius: 16,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
  },
  icon: {
    fontSize: 24,
    marginTop: 8,
  },
  chartCard: {
    padding: 16,
    borderRadius: 16,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 16,
  },
  center: {
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 16,
    textAlign: 'center',
  },
  placeholderData: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
  },
  chartsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  smallChartCard: {
    flex: 1,
    marginHorizontal: 4,
    padding: 12,
    borderRadius: 16,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    alignItems: 'center',
  },
  smallChartTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  activityCard: {
    padding: 16,
    borderRadius: 16,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  activityIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  activityTime: {
    fontSize: 12,
  },
});
