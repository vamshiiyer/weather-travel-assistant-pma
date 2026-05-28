import axios from 'axios';
import { WeatherData, ForecastData } from '../types/weather';

const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const weatherService = {
  /**
   * Fetch current weather by city name
   */
  async getCurrentWeatherByCity(city: string, apiKey: string): Promise<WeatherData> {
    const response = await axios.get<WeatherData>(`${BASE_URL}/weather`, {
      params: {
        q: city,
        appid: apiKey,
        units: 'metric'
      }
    });
    return response.data;
  },

  /**
   * Fetch 5-day weather forecast by city name
   */
  async getForecastByCity(city: string, apiKey: string): Promise<ForecastData> {
    const response = await axios.get<ForecastData>(`${BASE_URL}/forecast`, {
      params: {
        q: city,
        appid: apiKey,
        units: 'metric'
      }
    });
    return response.data;
  },

  /**
   * Fetch current weather by coordinates (lat, lon)
   */
  async getCurrentWeatherByCoords(lat: number, lon: number, apiKey: string): Promise<WeatherData> {
    const response = await axios.get<WeatherData>(`${BASE_URL}/weather`, {
      params: {
        lat,
        lon,
        appid: apiKey,
        units: 'metric'
      }
    });
    return response.data;
  },

  /**
   * Fetch 5-day weather forecast by coordinates (lat, lon)
   */
  async getForecastByCoords(lat: number, lon: number, apiKey: string): Promise<ForecastData> {
    const response = await axios.get<ForecastData>(`${BASE_URL}/forecast`, {
      params: {
        lat,
        lon,
        appid: apiKey,
        units: 'metric'
      }
    });
    return response.data;
  },
};
