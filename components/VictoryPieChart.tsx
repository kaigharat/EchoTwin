import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from './ThemeContext';

interface VictoryPieChartProps {
  data: { x: string; y: number }[];
  title?: string;
}

export default function VictoryPieChart({ data, title }: VictoryPieChartProps) {
  const { theme } = useTheme();

  const textColor = theme === 'dark' ? '#FFFFFF' : '#000000';
  const gridColor = theme === 'dark' ? '#374151' : '#E5E7EB';

  const colors = ['#7B2FF7', '#14B8A6', '#F59E0B', '#EF4444', '#8B5CF6'];
  const total = data.reduce((sum, item) => sum + item.y, 0);

  return (
    <View style={styles.container}>
      {title && <Text style={[styles.title, { color: textColor }]}>{title}</Text>}
      <View style={[styles.chartContainer, { borderColor: gridColor }]}>
        <View style={styles.pieContainer}>
          {data.map((item, index) => {
            const percentage = (item.y / total) * 100;
            const color = colors[index % colors.length];

            return (
              <View key={index} style={styles.sliceContainer}>
                <View style={[styles.slice, { backgroundColor: color }]}>
                  <Text style={styles.sliceText}>{Math.round(percentage)}%</Text>
                </View>
                <View style={styles.legendItem}>
                  <View style={[styles.legendColor, { backgroundColor: color }]} />
                  <Text style={[styles.legendText, { color: textColor }]}>
                    {item.x}: {item.y}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>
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
    width: '100%',
    padding: 16,
    borderWidth: 1,
    borderRadius: 8,
  },
  pieContainer: {
    alignItems: 'center',
  },
  sliceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  slice: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  sliceText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  legendText: {
    fontSize: 14,
  },
});
