import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getValue } from '../services/weatherApi';

export const WeatherDetailsGrid = ({ currentHourData }) => {
  if (!currentHourData) return null;

  const windSpeed = getValue(currentHourData.windSpeed);
  const windDir = getValue(currentHourData.windDirection);
  const gust = getValue(currentHourData.gust);
  const waveHeight = getValue(currentHourData.waveHeight);
  const cloudCover = getValue(currentHourData.cloudCover);
  const precipitation = getValue(currentHourData.precipitation);
  const humidity = getValue(currentHourData.humidity);
  const pressure = getValue(currentHourData.pressure);

  const metrics = [
    {
      id: 'wind',
      label: 'Kecepatan Angin',
      value: windSpeed !== null ? `${windSpeed.toFixed(1)} m/s` : 'N/A',
      icon: '💨',
      subtitle: windDir !== null ? `Arah ${Math.round(windDir)}°` : null,
    },
    {
      id: 'gust',
      label: 'Hembusan (Gust)',
      value: gust !== null ? `${gust.toFixed(1)} m/s` : 'N/A',
      icon: '🧭',
      subtitle: 'Hembusan puncak',
    },
    {
      id: 'wave',
      label: 'Tinggi Gelombang',
      value: waveHeight !== null ? `${waveHeight.toFixed(2)} m` : 'N/A',
      icon: '🌊',
      subtitle: 'Tinggi gelombang laut',
    },
    {
      id: 'cloud',
      label: 'Tutupan Awan',
      value: cloudCover !== null ? `${Math.round(cloudCover)}%` : 'N/A',
      icon: '☁️',
      subtitle: 'Tutupan langit',
    },
    {
      id: 'precipitation',
      label: 'Curah Hujan',
      value: precipitation !== null ? `${precipitation.toFixed(1)} mm/h` : '0 mm/h',
      icon: '🌧️',
      subtitle: 'Intensitas hujan',
    },
    {
      id: 'humidity',
      label: 'Kelembaban',
      value: humidity !== null ? `${Math.round(humidity)}%` : 'N/A',
      icon: '💧',
      subtitle: 'Kelembaban relatif',
    },
    {
      id: 'pressure',
      label: 'Tekanan Udara',
      value: pressure !== null ? `${Math.round(pressure)} hPa` : 'N/A',
      icon: '⏲️',
      subtitle: 'Tekanan permukaan',
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Detail Parameter Cuaca & Maritim</Text>

      <View style={styles.grid}>
        {metrics.map((item) => (
          <View key={item.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardLabel}>{item.label}</Text>
              <Text style={styles.cardIcon}>{item.icon}</Text>
            </View>

            <Text style={styles.cardValue}>{item.value}</Text>
            {item.subtitle ? (
              <Text style={styles.cardSub}>{item.subtitle}</Text>
            ) : null}
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  card: {
    width: '48%',
    backgroundColor: '#0f172a',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    justifyContent: 'space-between',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardLabel: {
    fontSize: 11,
    color: '#94a3b8',
    fontWeight: '500',
    flex: 1,
  },
  cardIcon: {
    fontSize: 16,
  },
  cardValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  cardSub: {
    fontSize: 10,
    color: '#64748b',
    marginTop: 2,
  },
});
