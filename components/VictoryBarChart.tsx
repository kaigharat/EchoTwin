import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from './ThemeContext';

interface VictoryBarChartProps {
  data: { x: string; y: number }[];
  title?: string;
}

export default function VictoryBarChart({ data, title }: VictoryBarChartProps) {
  const { theme } = useTheme();

  const textColor = theme === 'dark' ? '#FFFFFF' : '#000000';
  const gridColor = theme === 'dark' ? '#374151' : '#E5E7EB';
  const barColor = '#7B2FF7';

  // Using simple bar chart visualization for now
  return (
    <View style={styles.container}>
      {title && <Text style={[styles.title, { color: textColor }]}>{title}</Text>}
      <View style={[styles.chartContainer, { borderColor: gridColor }]}>
        {data.map((item, index) => (
          <View key={index} style={styles.barContainer}>
            <View
              style={[
                styles.bar,
                {
                  height: Math.max(20, (item.y / Math.max(...data.map(d => d.y))) * 150),
                  backgroundColor: barColor,
                }
              ]}
            />
            <Text style={[styles.barLabel, { color: textColor }]}>{item.x}</Text>
            <Text style={[styles.barValue, { color: textColor }]}>{item.y}</Text>
          </View>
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
  chartContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    width: '100%',
    height: 200,
    padding: 16,
    borderWidth: 1,
    borderRadius: 8,
  },
  barContainer: {
    alignItems: 'center',
    flex: 1,
  },
  bar: {
    width: 30,
    borderRadius: 4,
    marginBottom: 8,
  },
  barLabel: {
    fontSize: 12,
    textAlign: 'center',
  },
  barValue: {
    fontSize: 10,
    fontWeight: '600',
    textAlign: 'center',
  },
});
