import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export const Header = ({ location, onRefresh, isLoading, lastUpdated, onSelectLocation }) => {
  const formattedTime = lastUpdated
    ? new Date(lastUpdated).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    : '-';

  return (
    <View style={styles.container}>
      {/* Location Info */}
      <View style={styles.locationSection}>
        <View style={styles.iconContainer}>
          <Text style={styles.pinIcon}>📍</Text>
        </View>
        <View>
          <View style={styles.cityRow}>
            <Text style={styles.cityText}>{location.city}</Text>
            {location.country ? (
              <View style={styles.countryBadge}>
                <Text style={styles.countryText}>{location.country}</Text>
              </View>
            ) : null}
          </View>
          <Text style={styles.coordText}>
            {location.lat.toFixed(2)}°, {location.lng.toFixed(2)}°
          </Text>
        </View>
      </View>

      {/* Controls & Quick Select */}
      <View style={styles.controlsRow}>
        <View style={styles.presetGroup}>
          <TouchableOpacity
            style={styles.presetBtn}
            onPress={() => onSelectLocation('GPS')}
          >
            <Text style={styles.presetBtnText}>📍 GPS</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.presetBtn}
            onPress={() => onSelectLocation('SWEDEN')}
          >
            <Text style={styles.presetBtnText}>🌊 Swedia</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.refreshBtn, isLoading && styles.disabledBtn]}
          onPress={onRefresh}
          disabled={isLoading}
        >
          <Text style={styles.refreshBtnText}>
            {isLoading ? '⏳' : '🔄'} Sync ({formattedTime})
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: 'rgba(15, 23, 42, 0.8)',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    marginBottom: 16,
  },
  locationSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: 'rgba(37, 99, 235, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  pinIcon: {
    fontSize: 20,
  },
  cityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cityText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  countryBadge: {
    backgroundColor: '#1e293b',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    marginLeft: 6,
  },
  countryText: {
    color: '#cbd5e1',
    fontSize: 11,
    fontWeight: '600',
  },
  coordText: {
    fontSize: 12,
    color: '#94a3b8',
    marginTop: 2,
  },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.08)',
  },
  presetGroup: {
    flexDirection: 'row',
    backgroundColor: '#1e293b',
    padding: 4,
    borderRadius: 12,
    gap: 4,
  },
  presetBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(51, 65, 85, 0.5)',
  },
  presetBtnText: {
    color: '#e2e8f0',
    fontSize: 12,
    fontWeight: '600',
  },
  refreshBtn: {
    backgroundColor: '#0284c7',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
  },
  disabledBtn: {
    opacity: 0.6,
  },
  refreshBtnText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
