'use client';

import { Wind, Droplets, Eye, Compass, Sun, Sunrise, Sunset, ShieldAlert } from 'lucide-react';
import { WeatherData } from '../types/weather';

interface WeatherDetailsProps {
  data: WeatherData;
}

function formatTime(timestamp: number) {
  const date = new Date(timestamp * 1000);
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });
}

export default function WeatherDetails({ data }: WeatherDetailsProps) {
  const sunriseTime = formatTime(data.sys.sunrise);
  const sunsetTime = formatTime(data.sys.sunset);

  const isKmh = data.wind.speed > 30;
  const windSpeedKmh = Math.round(isKmh ? data.wind.speed : data.wind.speed * 3.6);

  const getHumidityAdvice = (h: number) => {
    if (h < 30) return 'Dry air';
    if (h > 75) return 'Sticky / Humid';
    return 'Comfortable';
  };

  const getVisibilityRating = (v: number) => {
    const km = v / 1000;
    if (km >= 10) return 'Perfect';
    if (km >= 5) return 'Clear';
    if (km >= 2) return 'Misty';
    return 'Fog warnings';
  };

  const getPressureRating = (p: number) => {
    if (p > 1020) return 'High';
    if (p < 1008) return 'Low';
    return 'Normal';
  };

  const getSimulatedUV = () => {
    const temp = data.main.temp;
    const isClear = data.weather[0]?.main.toLowerCase().includes('clear');
    const isClouds = data.weather[0]?.main.toLowerCase().includes('cloud');
    
    let baseUV = 1;
    if (temp > 35) baseUV = 10;
    else if (temp > 28) baseUV = 8;
    else if (temp > 20) baseUV = 5;
    else if (temp > 10) baseUV = 3;

    if (isClear) baseUV = Math.min(11, baseUV + 2);
    if (isClouds) baseUV = Math.max(1, baseUV - 2);
    if (data.weather[0]?.main.toLowerCase().includes('rain')) baseUV = 1;

    let rating = 'Low';
    let color = 'text-emerald-300 bg-emerald-500/10 border-emerald-500/20';
    
    if (baseUV >= 8) {
      rating = 'Very High';
      color = 'text-red-300 bg-red-500/10 border-red-500/20';
    } else if (baseUV >= 6) {
      rating = 'High';
      color = 'text-orange-300 bg-orange-500/10 border-orange-500/20';
    } else if (baseUV >= 3) {
      rating = 'Moderate';
      color = 'text-amber-300 bg-amber-500/10 border-amber-500/20';
    }

    return { value: baseUV, rating, color };
  };

  const uv = getSimulatedUV();

  const detailsList = [
    {
      title: 'Feels Like',
      value: `${Math.round(data.main.feels_like)}°C`,
      desc: `Real temp: ${Math.round(data.main.temp)}°C`,
      icon: <Sun className="h-4.5 w-4.5 text-amber-400" />,
    },
    {
      title: 'Humidity',
      value: `${data.main.humidity}%`,
      desc: getHumidityAdvice(data.main.humidity),
      icon: <Droplets className="h-4.5 w-4.5 text-blue-400" />,
    },
    {
      title: 'Wind Velocity',
      value: `${windSpeedKmh} km/h`,
      desc: `Bearing: ${data.wind.deg}°`,
      icon: <Wind className="h-4.5 w-4.5 text-sky-400" />,
      extra: (
        <Compass
          style={{ transform: `rotate(${data.wind.deg}deg)` }}
          className="h-3.5 w-3.5 text-sky-400 transition-transform duration-700 inline-block ml-1 align-middle"
        />
      ),
    },
    {
      title: 'UV Radiation',
      value: `${uv.value} / 11`,
      desc: uv.rating,
      icon: <ShieldAlert className="h-4.5 w-4.5 text-purple-400" />,
      badge: uv.color,
    },
    {
      title: 'Visibility',
      value: `${(data.visibility / 1000).toFixed(1)} km`,
      desc: getVisibilityRating(data.visibility),
      icon: <Eye className="h-4.5 w-4.5 text-emerald-400" />,
    },
    {
      title: 'Air Pressure',
      value: `${data.main.pressure} hPa`,
      desc: getPressureRating(data.main.pressure),
      icon: <Compass className="h-4.5 w-4.5 text-indigo-400" />,
    },
  ];

  return (
    <div className="flex flex-col gap-6 h-full justify-between">
      {/* 2x3 grid of standard metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {detailsList.map((item, idx) => (
          <div key={idx} className="glass-card p-5 flex flex-col justify-between border border-white/10 dark:border-white/8 relative overflow-hidden rounded-3xl shadow-sm">
            <div className="flex justify-between items-center w-full">
              <span className="text-[10px] font-black text-label uppercase tracking-widest select-none">
                {item.title}
              </span>
              <div className="p-2 bg-white/5 rounded-full border border-white/5 shadow-inner">
                {item.icon}
              </div>
            </div>
            
            <div className="mt-4">
              <h4 className="text-xl font-black text-primary flex items-center gap-1 select-none">
                {item.value}
                {item.extra}
              </h4>
              
              <p className={`text-[10px] font-bold mt-1 truncate ${
                item.badge ? `px-2 py-0.5 rounded border inline-block ${item.badge}` : 'text-muted'
              }`}>
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Sunrise & Sunset card */}
      <div className="glass-card p-5 border border-white/10 dark:border-white/8 flex flex-col sm:flex-row justify-around items-center gap-6 py-6 rounded-3xl shadow-sm">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-amber-500/15 border border-amber-500/30 rounded-2xl animate-pulse-slow shadow-sm shadow-amber-500/10">
            <Sunrise className="h-6 w-6 text-amber-400" />
          </div>
          <div>
            <span className="text-[10px] font-black text-label uppercase tracking-widest block select-none">
              Sunrise Time
            </span>
            <span suppressHydrationWarning className="text-base font-extrabold text-primary select-none">
              {sunriseTime || '6:12 AM'}
            </span>
          </div>
        </div>

        <div className="hidden sm:block h-10 w-px bg-white/10"></div>

        <div className="flex items-center gap-4">
          <div className="p-3 bg-indigo-500/15 border border-indigo-500/30 rounded-2xl animate-pulse-slow shadow-sm shadow-indigo-500/10">
            <Sunset className="h-6 w-6 text-indigo-400" />
          </div>
          <div>
            <span className="text-[10px] font-black text-label uppercase tracking-widest block select-none">
              Sunset Time
            </span>
            <span suppressHydrationWarning className="text-base font-extrabold text-primary select-none">
              {sunsetTime || '6:45 PM'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
