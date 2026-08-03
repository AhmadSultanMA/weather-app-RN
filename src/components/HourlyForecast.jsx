import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { getValue } from '../services/weatherApi';

export const HourlyForecast = ({ hoursData = [] }) => {
  if (!hoursData || hoursData.length === 0) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>⏰ Prakiraan Per Jam (Hari Ini)</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        {hoursData.map((item, index) => {
          const timeObj = new Date(item.time);
          const hourString = timeObj.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
          const isCurrentHour = new Date().getHours() === timeObj.getHours();

          const temp = getValue(item.airTemperature);
          const wind = getValue(item.windSpeed);
          const precip = getValue(item.precipitation);
          const clouds = getValue(item.cloudCover);

          let icon = '☀️';
          if (precip > 0.5) {
            icon = '🌧️';
          } else if (clouds > 50) {
            icon = '☁️';
          }

          return (
            <View
              key={index}
              style={[
                styles.hourCard,
                isCurrentHour ? styles.activeCard : styles.inactiveCard,
              ]}
            >
              <Text style={[styles.hourText, isCurrentHour && styles.activeText]}>
                {isCurrentHour ? 'Sekarang' : hourString}
              </Text>

              <Text style={styles.icon}>{icon}</Text>

              <Text style={styles.tempText}>
                {temp !== null ? `${Math.round(temp)}°` : '--'}
              </Text>

              <Text style={styles.windText}>
                💨 {wind !== null ? `${Math.round(wind)}m/s` : '-'}
              </Text>
            </View>
          );
        })}
      </ScrollView>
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
  scrollContainer: {
    paddingRight: 16,
    gap: 10,
  },
  hourCard: {
    width: 90,
    padding: 12,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    marginRight: 8,
  },
  inactiveCard: {
    backgroundColor: '#0f172a',
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  activeCard: {
    backgroundColor: '#0284c7',
    borderColor: '#38bdf8',
  },
  hourText: {
    fontSize: 11,
    color: '#94a3b8',
    fontWeight: '600',
  },
  activeText: {
    color: '#e0f2fe',
    fontWeight: 'bold',
  },
  icon: {
    fontSize: 22,
    marginVertical: 6,
  },
  tempText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  windText: {
    fontSize: 10,
    color: '#cbd5e1',
    marginTop: 4,
  },
});
