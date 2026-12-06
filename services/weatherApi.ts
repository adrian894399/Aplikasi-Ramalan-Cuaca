// services/weatherApi.ts
export interface WeatherData {
  city: string;
  country: string;
  temperature: number;
  windspeed: number;
  weathercode: number;
}

export const fetchWeatherByCity = async (cityName: string): Promise<WeatherData> => {
  // 1. Cari koordinat kota menggunakan Open-Meteo Geocoding API
  const geoRes = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=id&format=json`
  );
  const geoData = await geoRes.json();

  if (!geoData.results || geoData.results.length === 0) {
    throw new Error('Kota tidak ditemukan.');
  }

  const location = geoData.results[0];

  // 2. Ambil data cuaca berdasarkan latitude & longitude
  const weatherRes = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current_weather=true`
  );
  const weatherData = await weatherRes.json();

  return {
    city: location.name,
    country: location.country || '',
    temperature: weatherData.current_weather.temperature,
    windspeed: weatherData.current_weather.windspeed,
    weathercode: weatherData.current_weather.weathercode,
  };
};
