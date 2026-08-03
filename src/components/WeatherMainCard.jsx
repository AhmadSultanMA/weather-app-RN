import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getValue } from '../services/weatherApi';

export const WeatherMainCard = ({ currentHourData }) => {
  if (!currentHourData) return null;

  const airTemp = getValue(currentHourData.airTemperature);
  const waterTemp = getValue(currentHourData.waterTemperature);
  const cloudCover = getValue(currentHourData.cloudCover);
  const precipitation = getValue(currentHourData.precipitation);
  const windSpeed = getValue(currentHourData.windSpeed);

  let conditionText = 'Cerah Berawan';
  let conditionIcon = '☀️';

  if (precipitation > 0.5) {
    conditionText = 'Hujan Berpeluang Tinggi';
    conditionIcon = '🌧️';
  } else if (cloudCover > 60) {
    conditionText = 'Berawan Tebal';
    conditionIcon = '☁️';
  } else if (windSpeed > 8) {
    conditionText = 'Angin Kencang';
    conditionIcon = '💨';
  }

  return (
    <View style={styles.card}>
      {/* Condition Badge */}
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{conditionIcon} {conditionText}</Text>
      </View>

      {/* Hero Temperature */}
      <View style={styles.tempRow}>
        <Text style={styles.mainTemp}>
          {airTemp !== null ? Math.round(airTemp) : '--'}
        </Text>
        <Text style={styles.degreeUnit}>°C</Text>
      </View>
      <Text style={styles.mainSub}>Suhu Udara Real-Time (StormGlass API)</Text>

      {/* Air vs Water Comparison */}
      <View style={styles.comparisonGrid}>
        <View style={styles.compBox}>
          <Text style={styles.compIcon}>🌡️</Text>
          <Text style={styles.compLabel}>Suhu Udara</Text>
          <Text style={styles.compValAir}>
            {airTemp !== null ? `${airTemp.toFixed(1)}°C` : 'N/A'}
          </Text>
        </View>

        <View style={styles.compBox}>
          <Text style={styles.compIcon}>🌊</Text>
          <Text style={styles.compLabel}>Suhu Laut</Text>
          <Text style={styles.compValSea}>
            {waterTemp !== null ? `${waterTemp.toFixed(1)}°C` : 'N/A'}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: '#0f172a',
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    alignItems: 'center',
    marginBottom: 20,
  },
  badge: {
    backgroundColor: 'rgba(56, 189, 248, 0.15)',
    borderColor: 'rgba(56, 189, 248, 0.3)',
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 12,
  },
  badgeText: {
    color: '#38bdf8',
    fontSize: 12,
    fontWeight: 'bold',
  },
  tempRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  mainTemp: {
    fontSize: 72,
    fontWeight: '800',
    color: '#ffffff',
    lineHeight: 76,
  },
  degreeUnit: {
    fontSize: 32,
    fontWeight: '300',
    color: '#38bdf8',
    marginTop: 8,
    marginLeft: 4,
  },
  mainSub: {
    color: '#94a3b8',
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 20,
  },
  comparisonGrid: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
    justifyContent: 'center',
  },
  compBox: {
    flex: 1,
    maxWidth: 160,
    backgroundColor: '#1e293b',
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  compIcon: {
    fontSize: 20,
    marginBottom: 4,
  },
  compLabel: {
    color: '#94a3b8',
    fontSize: 11,
    fontWeight: '500',
  },
  compValAir: {
    color: '#fcd34d',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 4,
  },
  compValSea: {
    color: '#67e8f9',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 4,
  },
});
