import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from './ThemeContext';

interface VictoryLineChartProps {
  data: { x: string; y: number }[];
  title?: string;
}

export default function VictoryLineChart({ data, title }: VictoryLineChartProps) {
  const { theme } = useTheme();

  const textColor = theme === 'dark' ? '#FFFFFF' : '#000000';
  const gridColor = theme === 'dark' ? '#374151' : '#E5E7EB';
  const lineColor = '#14B8A6';

  // Simple line chart visualization
  const maxY = Math.max(...data.map(d => d.y));
  const minY = Math.min(...data.map(d => d.y));
  const range = maxY - minY || 1;

  return (
    <View style={styles.container}>
      {title && <Text style={[styles.title, { color: textColor }]}>{title}</Text>}
      <View style={[styles.chartContainer, { borderColor: gridColor }]}>
        <View style={styles.lineContainer}>
          {data.map((item, index) => {
            const x = (index / (data.length - 1)) * 280;
            const y = 150 - ((item.y - minY) / range) * 120;

            return (
              <View key={index} style={[styles.point, { left: x, top: y, backgroundColor: lineColor }]}>
                <Text style={[styles.pointLabel, { color: textColor }]}>{item.y}</Text>
              </View>
            );
          })}
          {/* Simple line connecting points */}
          <View style={styles.line}>
            {data.map((item, index) => {
              if (index === 0) return null;
              const prevItem = data[index - 1];
              const x1 = ((index - 1) / (data.length - 1)) * 280;
              const y1 = 150 - ((prevItem.y - minY) / range) * 120;
              const x2 = (index / (data.length - 1)) * 280;
              const y2 = 150 - ((item.y - minY) / range) * 120;

              const length = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
              const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;

              return (
                <View
                  key={`line-${index}`}
                  style={[
                    styles.lineSegment,
                    {
                      left: x1,
                      top: y1,
                      width: length,
                      backgroundColor: lineColor,
                      transform: [{ rotate: `${angle}deg` }],
                    }
                  ]}
                />
              );
            })}
          </View>
        </View>
        {/* X-axis labels */}
        <View style={styles.xAxis}>
          {data.map((item, index) => (
            <Text key={index} style={[styles.xLabel, { color: textColor }]}>
              {item.x}
            </Text>
          ))}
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
    height: 200,
    padding: 16,
    borderWidth: 1,
    borderRadius: 8,
  },
  lineContainer: {
    flex: 1,
    position: 'relative',
  },
  point: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pointLabel: {
    fontSize: 10,
    fontWeight: '600',
    position: 'absolute',
    top: -20,
    left: 10,
  },
  line: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  lineSegment: {
    position: 'absolute',
    height: 2,
    borderRadius: 1,
  },
  xAxis: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 8,
  },
  xLabel: {
    fontSize: 12,
  },
});
