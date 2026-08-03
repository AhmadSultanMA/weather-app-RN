import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  RefreshControl,
  StyleSheet,
  ActivityIndicator,
  StatusBar,
} from 'react-native';
import { Header } from './components/Header';
import { QuotaBadge } from './components/QuotaBadge';
import { WeatherMainCard } from './components/WeatherMainCard';
import { WeatherDetailsGrid } from './components/WeatherDetailsGrid';
import { HourlyForecast } from './components/HourlyForecast';
import { fetchPointWeather, getCachedWeather } from './services/weatherApi';
import { getCurrentCoordinates, getCityName, DEFAULT_LOCATION, SWEDEN_LOCATION } from './services/geocodingApi';

export default function App() {
  const [location, setLocation] = useState(DEFAULT_LOCATION);
  const [weatherData, setWeatherData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [isCached, setIsCached] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [requestCount, setRequestCount] = useState(0);
  const [errorMessage, setErrorMessage] = useState(null);

  // Load Weather Data
  const loadWeatherData = useCallback(async (targetLat, targetLng, forceRefresh = false) => {
    setIsLoading(!forceRefresh);
    if (forceRefresh) setRefreshing(true);
    setErrorMessage(null);

    try {
      getCityName(targetLat, targetLng).then((cityInfo) => {
        setLocation((prev) => ({
          ...prev,
          lat: targetLat,
          lng: targetLng,
          city: cityInfo.city,
          country: cityInfo.country,
        }));
      });

      const result = await fetchPointWeather(targetLat, targetLng, forceRefresh);
      setWeatherData(result.data);
      setIsCached(result.isCached);
      setLastUpdated(result.cachedTime);
      setRequestCount(result.requestCount || 0);

      if (result.error) {
        setErrorMessage(result.error);
      }
    } catch (err) {
      console.error('Weather load error:', err);
      const cached = getCachedWeather();
      if (cached) {
        setWeatherData(cached.data);
        setIsCached(true);
        setLastUpdated(cached.timestamp);
        setErrorMessage('Gagal menghubungi StormGlass API. Menampilkan data tersimpan.');
      } else {
        setErrorMessage('Gagal memuat data cuaca. Periksa koneksi internet atau kunci API.');
      }
    } finally {
      setIsLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    (async () => {
      const coords = await getCurrentCoordinates();
      loadWeatherData(coords.lat, coords.lng, false);
    })();
  }, [loadWeatherData]);

  const handleRefresh = () => {
    loadWeatherData(location.lat, location.lng, true);
  };

  const handleSelectLocation = async (type) => {
    if (type === 'GPS') {
      const coords = await getCurrentCoordinates();
      loadWeatherData(coords.lat, coords.lng, true);
    } else if (type === 'SWEDEN') {
      loadWeatherData(SWEDEN_LOCATION.lat, SWEDEN_LOCATION.lng, true);
    }
  };

  const currentHourData = useMemo(() => {
    if (!weatherData?.hours?.length) return null;
    const currentHour = new Date().getHours();
    return weatherData.hours.find((h) => new Date(h.time).getHours() === currentHour) || weatherData.hours[0];
  }, [weatherData]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#020617" />
      <ScrollView
        contentContainerStyle={styles.container}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor="#38bdf8"
            colors={['#38bdf8']}
          />
        }
      >
        <Header
          location={location}
          onRefresh={handleRefresh}
          isLoading={isLoading || refreshing}
          isCached={isCached}
          lastUpdated={lastUpdated}
          onSelectLocation={handleSelectLocation}
        />

        <QuotaBadge
          isCached={isCached}
          requestCount={requestCount}
          cachedTime={lastUpdated}
          error={errorMessage}
        />

        {isLoading && !weatherData ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#38bdf8" />
            <Text style={styles.loadingText}>Menghubungkan ke StormGlass API...</Text>
          </View>
        ) : (
          <>
            <WeatherMainCard currentHourData={currentHourData} />
            <WeatherDetailsGrid currentHourData={currentHourData} />
            <HourlyForecast hoursData={weatherData?.hours || []} />
          </>
        )}

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            ⚡ StormGlass REST API & Axios • React Native CLI
          </Text>
          <Text style={styles.footerSubText}>
            Dioptimalkan Caching 10 Req/Hari Limit
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#020617',
  },
  container: {
    padding: 16,
  },
  loadingContainer: {
    paddingVertical: 60,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0f172a',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  loadingText: {
    color: '#94a3b8',
    marginTop: 12,
    fontSize: 14,
    fontWeight: '500',
  },
  footer: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.05)',
    alignItems: 'center',
    gap: 4,
  },
  footerText: {
    color: '#64748b',
    fontSize: 12,
    fontWeight: '600',
  },
  footerSubText: {
    color: '#475569',
    fontSize: 10,
  },
});
