'use client';

import { useState, useEffect } from 'react';
import { Sun, Cloud, CloudRain, CloudLightning, Snowflake, CloudFog, RefreshCw } from 'lucide-react';
import { WeatherData } from '../types/weather';

interface WeatherCardProps {
  data: WeatherData;
  loading: boolean;
  onRefresh: () => void;
}

function useFormattedDate(timestamp: number) {
  const [formatted, setFormatted] = useState('');

  useEffect(() => {
    const date = new Date(timestamp * 1000);
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFormatted(date.toLocaleDateString('en-US', options));
  }, [timestamp]);

  return formatted;
}

export function WeatherIcon({ iconCode, className = "h-16 w-16" }: { iconCode: string; className?: string }) {
  const mainCode = iconCode.substring(0, 2);
  const isNight = iconCode.endsWith('n');

  switch (mainCode) {
    case '01': // Clear sky
      return isNight 
        ? <Sun className={`${className} text-indigo-200 drop-shadow-[0_0_12px_rgba(199,210,254,0.3)] animate-pulse`} />
        : <Sun className={`${className} text-amber-400 drop-shadow-[0_0_20px_rgba(251,191,36,0.55)] animate-spin-slow`} />;
    case '02': // Few clouds
    case '03': // Scattered clouds
    case '04': // Broken clouds
      return <Cloud className={`${className} text-blue-300 dark:text-slate-300 drop-shadow-[0_0_12px_rgba(147,197,253,0.25)] animate-pulse-slow`} />;
    case '09': // Drizzle
    case '10': // Rain
      return <CloudRain className={`${className} text-sky-400 drop-shadow-[0_0_12px_rgba(56,189,248,0.35)] animate-bounce-slow`} />;
    case '11': // Thunderstorm
      return <CloudLightning className={`${className} text-violet-400 drop-shadow-[0_0_20px_rgba(167,139,250,0.45)] animate-pulse`} />;
    case '13': // Snow
      return <Snowflake className={`${className} text-cyan-200 drop-shadow-[0_0_12px_rgba(165,243,252,0.35)]`} />;
    case '50': // Atmosphere (Mist, smoke, haze, sand, fog)
    default:
      return <CloudFog className={`${className} text-slate-400 dark:text-slate-300`} />;
  }
}

function getWeatherTheme(mainWeather: string) {
  const weather = mainWeather.toLowerCase();
  if (weather.includes('clear')) {
    return {
      cardGlow: 'border-amber-500/10 shadow-amber-500/[0.02]',
      badgeBg: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
      ambientBg: 'weather-theme-sunny'
    };
  }
  if (weather.includes('rain') || weather.includes('drizzle')) {
    return {
      cardGlow: 'border-blue-500/10 shadow-blue-500/[0.02]',
      badgeBg: 'bg-blue-500/10 text-blue-300 border-blue-500/20',
      ambientBg: 'weather-theme-rainy'
    };
  }
  if (weather.includes('thunderstorm')) {
    return {
      cardGlow: 'border-violet-500/10 shadow-violet-500/[0.02]',
      badgeBg: 'bg-violet-500/10 text-violet-300 border-violet-500/20',
      ambientBg: 'weather-theme-stormy'
    };
  }
  if (weather.includes('snow')) {
    return {
      cardGlow: 'border-cyan-500/10 shadow-cyan-500/[0.02]',
      badgeBg: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20',
      ambientBg: 'weather-theme-snowy'
    };
  }
  return {
    cardGlow: 'border-white/10 dark:border-white/8 shadow-black/[0.02]',
    badgeBg: 'bg-white/10 text-white border-white/10',
    ambientBg: ''
  };
}

export default function WeatherCard({ data, loading, onRefresh }: WeatherCardProps) {
  const formattedDate = useFormattedDate(data.dt);
  const mainWeather = data.weather[0]?.main || 'Clear';
  const weatherDesc = data.weather[0]?.description || 'clear sky';
  const weatherIconCode = data.weather[0]?.icon || '01d';
  
  const themeStyles = getWeatherTheme(mainWeather);

  useEffect(() => {
    const body = document.body;
    body.className = body.className.replace(/weather-theme-\w+/g, '').trim();
    if (themeStyles.ambientBg) {
      body.classList.add(themeStyles.ambientBg);
    }
  }, [themeStyles.ambientBg]);

  return (
    <div className={`relative glass-card p-8 flex flex-col justify-between h-full ${themeStyles.cardGlow} overflow-hidden rounded-3xl`}>
      {/* Background Soft Glow */}
      <div className="absolute top-0 right-0 -mt-12 -mr-12 h-36 w-36 rounded-full bg-gradient-to-br from-blue-500/5 to-purple-500/5 blur-3xl pointer-events-none"></div>
      
      <div className="relative flex flex-col h-full justify-between gap-8">
        
        {/* Top Header details */}
        <div className="flex justify-between items-start gap-4">
          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-label">
              Active Dashboard
            </span>
            <h2 className="text-3xl font-extrabold text-primary mt-1 leading-none tracking-tight flex items-center gap-2">
              {data.name}
              {data.sys.country && (
                <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded-full text-secondary font-black tracking-wide uppercase">
                  {data.sys.country}
                </span>
              )}
            </h2>
            <p className="text-xxs font-bold text-muted mt-2">
              {formattedDate}
            </p>
          </div>

          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            className="p-2.5 bg-white/10 hover:bg-white/20 text-white rounded-full transition duration-300 cursor-pointer disabled:opacity-50 border border-white/5 hover:border-white/10 shadow-sm"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin text-blue-400' : ''}`} />
          </button>
        </div>

        {/* Center iOS Weather Presentation */}
        <div className="flex items-center justify-between gap-6 py-4">
          <div className="flex items-start">
            <span className="text-7xl md:text-8xl font-black tracking-tighter text-primary leading-none select-none">
              {Math.round(data.main.temp)}
            </span>
            <span className="text-2xl md:text-3xl font-black text-primary ml-1 mt-1 leading-none select-none">
              °C
            </span>
          </div>

          <div className="relative p-4 bg-white/5 border border-white/5 rounded-3xl shadow-sm">
            <WeatherIcon iconCode={weatherIconCode} className="h-20 w-20 md:h-24 md:w-24" />
          </div>
        </div>

        {/* Dynamic Condition Details */}
        <div className="mt-2">
          <span className={`inline-block px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-full border mb-3 shadow-sm ${themeStyles.badgeBg}`}>
            {mainWeather}
          </span>
          <h3 className="text-base font-extrabold text-primary capitalize select-none">
            {weatherDesc}
          </h3>
          <p className="text-xxs font-bold text-secondary mt-2 leading-relaxed">
            Feels like <strong className="text-primary font-black">{Math.round(data.main.feels_like)}°C</strong>. 
            Expect highs of <strong className="text-primary font-black">{Math.round(data.main.temp_max)}°C</strong> and lows of <strong className="text-primary font-black">{Math.round(data.main.temp_min)}°C</strong> today.
          </p>
        </div>

      </div>

      {/* Styled inline components animations */}
      <style jsx global>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 18s linear infinite;
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
