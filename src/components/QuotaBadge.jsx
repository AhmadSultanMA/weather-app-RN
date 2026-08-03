import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const QuotaBadge = ({ isCached, requestCount = 0, error }) => {
  const maxQuota = 10;
  const remaining = Math.max(0, maxQuota - requestCount);
  const progressPercent = Math.min(100, (requestCount / maxQuota) * 100);

  return (
    <View style={styles.wrapper}>
      {error ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>⚠️ {error}</Text>
        </View>
      ) : null}

      <View style={styles.container}>
        {/* Mode Indicator */}
        <View style={styles.modeContainer}>
          <View style={[styles.modeTag, isCached ? styles.cacheTag : styles.liveTag]}>
            <Text style={[styles.modeTagText, isCached ? styles.cacheTagText : styles.liveTagText]}>
              {isCached ? '💾 Mode Cache' : '⚡ Mode Live API'}
            </Text>
          </View>
          <Text style={styles.modeDesc}>
            {isCached ? 'Hemat Kuota StormGlass' : 'Data dari StormGlass'}
          </Text>
        </View>

        {/* Quota Progress */}
        <View style={styles.quotaContainer}>
          <Text style={styles.quotaText}>
            Kuota: <Text style={remaining <= 2 ? styles.quotaLow : styles.quotaNormal}>{requestCount}/{maxQuota} Req</Text>
          </Text>
          <View style={styles.barBackground}>
            <View
              style={[
                styles.barFill,
                { width: `${progressPercent}%` },
                requestCount >= 9 ? styles.barDanger : requestCount >= 6 ? styles.barWarn : styles.barOk,
              ]}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    marginBottom: 16,
  },
  errorBox: {
    backgroundColor: 'rgba(234, 88, 12, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(249, 115, 22, 0.4)',
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
  },
  errorText: {
    color: '#ffedd5',
    fontSize: 12,
  },
  container: {
    width: '100%',
    backgroundColor: 'rgba(15, 23, 42, 0.7)',
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
  },
  modeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  modeTag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
  },
  cacheTag: {
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    borderColor: 'rgba(129, 140, 248, 0.4)',
  },
  liveTag: {
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
    borderColor: 'rgba(52, 211, 153, 0.4)',
  },
  modeTagText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  cacheTagText: {
    color: '#a5b4fc',
  },
  liveTagText: {
    color: '#6ee7b7',
  },
  modeDesc: {
    color: '#94a3b8',
    fontSize: 11,
  },
  quotaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  quotaText: {
    color: '#cbd5e1',
    fontSize: 12,
    fontWeight: '600',
  },
  quotaNormal: {
    color: '#38bdf8',
    fontWeight: 'bold',
  },
  quotaLow: {
    color: '#fb7185',
    fontWeight: 'bold',
  },
  barBackground: {
    width: 70,
    height: 8,
    backgroundColor: '#1e293b',
    borderRadius: 4,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 4,
  },
  barOk: {
    backgroundColor: '#38bdf8',
  },
  barWarn: {
    backgroundColor: '#f59e0b',
  },
  barDanger: {
    backgroundColor: '#f43f5e',
  },
});
