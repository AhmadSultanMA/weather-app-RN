import axios from 'axios';

// Get API Key strictly from environment variables (.env)
const getApiKey = () => {
  if (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_KEY) {
    return import.meta.env.VITE_API_KEY;
  }
  if (typeof process !== 'undefined' && (process.env?.api_key || process.env?.API_KEY)) {
    return process.env.api_key || process.env.API_KEY;
  }
  console.warn('⚠️ API Key tidak ditemukan di .env!');
  return '';
};

const API_KEY = getApiKey();
const BASE_URL = 'https://api.stormglass.io/v2';

const CACHE_KEY = 'weather_app_cached_data';
const REQUEST_COUNT_KEY = 'weather_app_req_count';

// Selected parameters to fetch (optimizing to stay well within 10 req/day limit)
export const SELECTED_PARAMS = [
  'airTemperature',
  'waterTemperature',
  'windSpeed',
  'windDirection',
  'gust',
  'waveHeight',
  'cloudCover',
  'precipitation',
  'humidity',
  'pressure'
];

/**
 * Utility to extract numeric value from StormGlass param object (e.g., { sg: 24.5, noaa: 24.1 })
 */
export const getValue = (paramObj) => {
  if (!paramObj) return null;
  if (typeof paramObj === 'number') return paramObj;
  if (paramObj.sg !== undefined && paramObj.sg !== null) return paramObj.sg;
  const values = Object.values(paramObj).filter(v => typeof v === 'number');
  if (values.length > 0) return values[0];
  return null;
};

/**
 * Helper to get local cache
 */
export const getCachedWeather = () => {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.warn('Failed to read weather cache', e);
  }
  return null;
};

/**
 * Helper to set local cache
 */
export const setCachedWeather = (data, locationInfo) => {
  try {
    const cacheObject = {
      timestamp: Date.now(),
      data,
      locationInfo,
    };
    localStorage.setItem(CACHE_KEY, JSON.stringify(cacheObject));
  } catch (e) {
    console.warn('Failed to save weather cache', e);
  }
};

/**
 * Gets daily request counter stored locally
 */
export const getDailyRequestCounter = () => {
  try {
    const raw = localStorage.getItem(REQUEST_COUNT_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const today = new Date().toISOString().split('T')[0];
      if (parsed.date === today) {
        return parsed.count;
      }
    }
  } catch (e) {
    // ignore
  }
  return 0;
};

/**
 * Increment local request counter
 */
const incrementRequestCounter = () => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const current = getDailyRequestCounter();
    localStorage.setItem(REQUEST_COUNT_KEY, JSON.stringify({
      date: today,
      count: current + 1
    }));
  } catch (e) {
    // ignore
  }
};

/**
 * Fetch Point Weather Data from StormGlass API using Axios
 */
export const fetchPointWeather = async (lat, lng, forceRefresh = false) => {
  // Check cache first if not forcing refresh
  const cached = getCachedWeather();
  const now = Date.now();
  const CACHE_TTL = 30 * 60 * 1000; // 30 minutes cache duration to preserve quota

  if (!forceRefresh && cached && (now - cached.timestamp < CACHE_TTL)) {
    return {
      data: cached.data,
      isCached: true,
      cachedTime: cached.timestamp,
      requestCount: getDailyRequestCounter(),
    };
  }

  // Calculate start & end times (today's 24-hour range)
  const startDate = new Date();
  startDate.setHours(0, 0, 0, 0);
  const endDate = new Date();
  endDate.setHours(23, 59, 59, 999);

  const startTimestamp = Math.floor(startDate.getTime() / 1000);
  const endTimestamp = Math.floor(endDate.getTime() / 1000);

  try {
    const response = await axios.get(`${BASE_URL}/weather/point`, {
      params: {
        lat,
        lng,
        params: SELECTED_PARAMS.join(','),
        start: startTimestamp,
        end: endTimestamp,
      },
      headers: {
        'Authorization': API_KEY,
      },
      timeout: 10000,
    });

    incrementRequestCounter();

    const data = response.data;
    setCachedWeather(data, { lat, lng });

    return {
      data,
      isCached: false,
      cachedTime: Date.now(),
      requestCount: getDailyRequestCounter(),
      meta: data.meta || {}
    };
  } catch (error) {
    console.error('StormGlass API error:', error?.response?.data || error.message);
    
    // If API error occurs (e.g. 429 Limit Exceeded), fallback to cache if available
    if (cached) {
      return {
        data: cached.data,
        isCached: true,
        cachedTime: cached.timestamp,
        error: error?.response?.data?.message || 'Gagal memperbarui data dari API. Menampilkan data tersimpan.',
        requestCount: getDailyRequestCounter(),
      };
    }
    
    throw error;
  }
};
