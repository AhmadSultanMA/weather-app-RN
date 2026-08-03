import axios from 'axios';

// Default fallback location (Surabaya/Indonesia or Sweden from user prompt example)
export const DEFAULT_LOCATION = {
  lat: -7.2575,
  lng: 112.7521,
  city: 'Surabaya',
  country: 'Indonesia',
};

// Sweden coordinates from prompt example as alternative option
export const SWEDEN_LOCATION = {
  lat: 58.7984,
  lng: 17.8081,
  city: 'Nyköping',
  country: 'Sweden',
};

/**
 * Gets user current geolocation if supported by browser/device
 */
export const getCurrentCoordinates = () => {
  return new Promise((resolve) => {
    if (!navigator?.geolocation) {
      resolve(DEFAULT_LOCATION);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          city: 'Lokasi Anda',
          country: '',
        });
      },
      (error) => {
        console.warn('Geolocation error or permission denied:', error.message);
        resolve(DEFAULT_LOCATION);
      },
      { timeout: 8000, enableHighAccuracy: true }
    );
  });
};

/**
 * Performs reverse geocoding to get City name using BigDataCloud free API
 */
export const getCityName = async (lat, lng) => {
  try {
    const response = await axios.get('https://api.bigdatacloud.net/data/reverse-geocode-client', {
      params: {
        latitude: lat,
        longitude: lng,
        localityLanguage: 'id'
      },
      timeout: 5000,
    });

    const data = response.data;
    const city = data.city || data.locality || data.principalSubdivision || 'Lokasi Terpilih';
    const country = data.countryName || '';
    
    return { city, country };
  } catch (error) {
    console.warn('Reverse geocoding error:', error.message);
    return { city: 'Lokasi Terpilih', country: '' };
  }
};
