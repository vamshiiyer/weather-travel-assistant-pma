'use client';

import { useState, useEffect, useCallback } from 'react';
import { weatherService } from '../services/weatherService';
import { WeatherData, ForecastData } from '../types/weather';

export function useWeather() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [forecastData, setForecastData] = useState<ForecastData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Retrieve the OpenWeatherMap API key from environment variables
  const apiKey = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY || '';

  // Core fetch weather execution using the weatherService layer
  const fetchWeather = useCallback(async (
    query: string | { lat: number; lon: number }
  ) => {
    setLoading(true);
    setError(null);

    // Enforce environment API key configuration
    if (!apiKey) {
      setError('OpenWeatherMap API Key is missing. Please configure NEXT_PUBLIC_OPENWEATHER_API_KEY in your .env.local file.');
      setLoading(false);
      return;
    }

    try {
      let currentRes: WeatherData;
      let forecastRes: ForecastData;

      if (typeof query === 'string') {
        const cleanedQuery = query.trim();
        if (!cleanedQuery) {
          throw new Error('City name cannot be empty.');
        }
        currentRes = await weatherService.getCurrentWeatherByCity(cleanedQuery, apiKey);
        forecastRes = await weatherService.getForecastByCity(cleanedQuery, apiKey);
      } else {
        const { lat, lon } = query;
        currentRes = await weatherService.getCurrentWeatherByCoords(lat, lon, apiKey);
        forecastRes = await weatherService.getForecastByCoords(lat, lon, apiKey);
      }

      setWeatherData(currentRes);
      setForecastData(forecastRes);
      setError(null);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      console.error('API Query failed:', err);
      
      // Extract clean, human-readable API error messages
      let errorMsg = 'Failed to load weather data. Please check your connection.';
      if (err.response) {
        if (err.response.status === 401) {
          errorMsg = 'Invalid OpenWeatherMap API Key. Please verify your environment configurations.';
        } else if (err.response.status === 404) {
          errorMsg = 'City not found. Please verify the spelled name.';
        } else if (err.response.status === 429) {
          errorMsg = 'OpenWeatherMap API rate limit exceeded. Please try again in a few moments.';
        } else if (err.response.data && err.response.data.message) {
          errorMsg = `API Error: ${err.response.data.message}`;
        }
      } else if (err.message) {
        errorMsg = err.message;
      }
      
      setError(errorMsg);
      // Keep previous data in view to prevent sudden screen flashes, but show the error banner clearly
    } finally {
      setLoading(false);
    }
  }, [apiKey]);

  const searchByCity = useCallback((cityName: string) => {
    if (!cityName.trim()) {
      setError('Please enter a city name.');
      return;
    }
    fetchWeather(cityName);
  }, [fetchWeather]);

  const searchByCoords = useCallback((lat: number, lon: number) => {
    if (isNaN(lat) || isNaN(lon)) {
      setError('Invalid coordinates provided.');
      return;
    }
    fetchWeather({ lat, lon });
  }, [fetchWeather]);

  const searchByCurrentLocation = useCallback(() => {
    if (typeof window === 'undefined' || !navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        searchByCoords(latitude, longitude);
      },
      (err) => {
        console.warn('Geolocation access denied, loading London by default:', err.message);
        fetchWeather('London');
        setError('Geolocation access denied. Loaded London by default.');
      },
      { timeout: 8000, enableHighAccuracy: true }
    );
  }, [searchByCoords, fetchWeather]);

  // Initial load on mount
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchWeather('London');
  }, [fetchWeather]);

  return {
    weatherData,
    forecastData,
    loading,
    error,
    searchByCity,
    searchByCoords,
    searchByCurrentLocation,
    refresh: () => {
      if (weatherData) {
        fetchWeather(weatherData.coord);
      }
    }
  };
}
