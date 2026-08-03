import React, { useState, useEffect, useCallback } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  RefreshControl,
  StyleSheet,
  ActivityIndicator,
  StatusBar,
} from 'react-native';
import { fetchPointWeather, getCachedWeather, getValue } from './services/weatherApi';

/**
 * React Native CLI implementation of Weather App
 */
export default function AppNative() {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [weatherData, setWeatherData] = useState(null);
  const [isCached, setIsCached] = useState(false);
  const [reqCount, setReqCount] = useState(0);
  const [errorMsg, setErrorMsg] = useState(null);

  const loadData = useCallback(async (force = false) => {
    setErrorMsg(null);
    try {
      // Default to Sweden (from user prompt) or GPS lat/lng
      const lat = 58.7984;
      const lng = 17.8081;

      const result = await fetchPointWeather(lat, lng, force);
      setWeatherData(result.data);
      setIsCached(result.isCached);
      setReqCount(result.requestCount || 0);

      if (result.error) {
        setErrorMsg(result.error);
      }
    } catch (e) {
      console.error('RN Weather load error:', e);
      const cached = getCachedWeather();
      if (cached) {
        setWeatherData(cached.data);
        setIsCached(true);
      } else {
        setErrorMsg('Gagal memuat data dari StormGlass API.');
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadData(false);
  }, [loadData]);

  const onRefresh = () => {
    setRefreshing(true);
    loadData(true);
  };

  const currentHour = React.useMemo(() => {
    if (!weatherData?.hours?.length) return null;
    const nowH = new Date().getHours();
    return weatherData.hours.find(h => new Date(h.time).getHours() === nowH) || weatherData.hours[0];
  }, [weatherData]);

  const airTemp = getValue(currentHour?.airTemperature);
  const waterTemp = getValue(currentHour?.waterTemperature);
  const windSpeed = getValue(currentHour?.windSpeed);
  const gust = getValue(currentHour?.gust);
  const waveHeight = getValue(currentHour?.waveHeight);
  const cloudCover = getValue(currentHour?.cloudCover);
  const humidity = getValue(currentHour?.humidity);
  const pressure = getValue(currentHour?.pressure);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#020617" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#38bdf8" />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Nyköping, Swedia</Text>
            <Text style={styles.subtitle}>58.7984° N, 17.8081° E</Text>
          </View>
          <TouchableOpacity style={styles.refreshBtn} onPress={() => onRefresh()}>
            <Text style={styles.refreshBtnText}>🔄 Sync</Text>
          </TouchableOpacity>
        </View>

        {/* Quota Banner */}
        <View style={styles.quotaBanner}>
          <Text style={styles.quotaText}>
            Mode: {isCached ? 'Cache Tersimpan' : 'StormGlass Live API'}
          </Text>
          <Text style={styles.quotaCount}>
            Kuota: {reqCount} / 10 Req
          </Text>
        </View>

        {errorMsg && (
          <View style={styles.errorBanner}>
            <Text style={styles.errorText}>⚠️ {errorMsg}</Text>
          </View>
        )}

        {loading && !weatherData ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color="#38bdf8" />
            <Text style={styles.loadingText}>Menghubungkan ke StormGlass API...</Text>
          </View>
        ) : (
          <>
            {/* Main Hero Card */}
            <View style={styles.heroCard}>
              <Text style={styles.heroBadge}>☀️ StormGlass Real-Time</Text>
              <Text style={styles.heroTemp}>
                {airTemp !== null ? `${Math.round(airTemp)}°C` : '--'}
              </Text>
              <Text style={styles.heroSub}>Suhu Udara Permukaan</Text>

              <View style={styles.tempRow}>
                <View style={styles.tempBox}>
                  <Text style={styles.tempBoxLabel}>Suhu Udara</Text>
                  <Text style={styles.tempBoxVal}>{airTemp ? `${airTemp.toFixed(1)}°C` : 'N/A'}</Text>
                </View>
                <View style={styles.tempBox}>
                  <Text style={styles.tempBoxLabel}>Suhu Laut</Text>
                  <Text style={styles.tempBoxVal}>{waterTemp ? `${waterTemp.toFixed(1)}°C` : 'N/A'}</Text>
                </View>
              </View>
            </View>

            {/* Grid Parameters */}
            <Text style={styles.sectionTitle}>Detail Parameter Cuaca</Text>
            <View style={styles.grid}>
              <View style={styles.card}>
                <Text style={styles.cardLabel}>Kecepatan Angin</Text>
                <Text style={styles.cardVal}>{windSpeed ? `${windSpeed.toFixed(1)} m/s` : '-'}</Text>
              </View>
              <View style={styles.card}>
                <Text style={styles.cardLabel}>Hembusan (Gust)</Text>
                <Text style={styles.cardVal}>{gust ? `${gust.toFixed(1)} m/s` : '-'}</Text>
              </View>
              <View style={styles.card}>
                <Text style={styles.cardLabel}>Tinggi Gelombang</Text>
                <Text style={styles.cardVal}>{waveHeight ? `${waveHeight.toFixed(2)} m` : '-'}</Text>
              </View>
              <View style={styles.card}>
                <Text style={styles.cardLabel}>Tutupan Awan</Text>
                <Text style={styles.cardVal}>{cloudCover ? `${Math.round(cloudCover)}%` : '-'}</Text>
              </View>
              <View style={styles.card}>
                <Text style={styles.cardLabel}>Kelembaban</Text>
                <Text style={styles.cardVal}>{humidity ? `${Math.round(humidity)}%` : '-'}</Text>
              </View>
              <View style={styles.card}>
                <Text style={styles.cardLabel}>Tekanan Udara</Text>
                <Text style={styles.cardVal}>{pressure ? `${Math.round(pressure)} hPa` : '-'}</Text>
              </View>
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
  },
  scrollContent: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#f8fafc',
  },
  subtitle: {
    fontSize: 12,
    color: '#94a3b8',
  },
  refreshBtn: {
    backgroundColor: '#0284c7',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  refreshBtnText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  quotaBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    backgroundColor: '#0f172a',
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  quotaText: {
    color: '#38bdf8',
    fontSize: 12,
    fontWeight: '600',
  },
  quotaCount: {
    color: '#cbd5e1',
    fontSize: 12,
    fontWeight: 'bold',
  },
  errorBanner: {
    padding: 12,
    backgroundColor: '#7c2d12',
    borderRadius: 12,
    marginBottom: 16,
  },
  errorText: {
    color: '#ffedd5',
    fontSize: 12,
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
  },
  loadingText: {
    color: '#cbd5e1',
    marginTop: 12,
    fontSize: 14,
  },
  heroCard: {
    backgroundColor: '#0f172a',
    padding: 24,
    borderRadius: 24,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#1e293b',
  },
  heroBadge: {
    color: '#38bdf8',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  heroTemp: {
    fontSize: 64,
    fontWeight: '800',
    color: '#ffffff',
  },
  heroSub: {
    color: '#94a3b8',
    fontSize: 13,
    marginBottom: 16,
  },
  tempRow: {
    flexDirection: 'row',
    gap: 12,
  },
  tempBox: {
    backgroundColor: '#1e293b',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    minWidth: 110,
  },
  tempBoxLabel: {
    color: '#94a3b8',
    fontSize: 11,
  },
  tempBoxVal: {
    color: '#f8fafc',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 4,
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
    gap: 12,
  },
  card: {
    backgroundColor: '#0f172a',
    padding: 14,
    borderRadius: 16,
    width: '47%',
    borderWidth: 1,
    borderColor: '#1e293b',
  },
  cardLabel: {
    color: '#94a3b8',
    fontSize: 12,
  },
  cardVal: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 6,
  },
});
