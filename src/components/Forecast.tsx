'use client';

import { WeatherIcon } from './WeatherCard';
import { ForecastData, ForecastItem } from '../types/weather';

interface ForecastProps {
  data: ForecastData;
}

function getDailyForecasts(list: ForecastItem[]) {
  const dailyMap: { [key: string]: ForecastItem[] } = {};

  list.forEach(item => {
    const date = item.dt_txt.split(' ')[0];
    if (!dailyMap[date]) {
      dailyMap[date] = [];
    }
    dailyMap[date].push(item);
  });

  const dates = Object.keys(dailyMap).sort();
  
  const result = dates.slice(1, 6).map(date => {
    const dayItems = dailyMap[date];
    
    let minTemp = 999;
    let maxTemp = -999;
    dayItems.forEach(item => {
      if (item.main.temp_min < minTemp) minTemp = item.main.temp_min;
      if (item.main.temp_max > maxTemp) maxTemp = item.main.temp_max;
    });

    const middayReport = dayItems.find(item => item.dt_txt.includes('12:00:00')) || dayItems[Math.floor(dayItems.length / 2)];

    return {
      date,
      middayReport,
      minTemp: Math.round(minTemp),
      maxTemp: Math.round(maxTemp)
    };
  });

  return result;
}

const weekdayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function formatDayOfWeek(dateStr: string) {
  const date = new Date(dateStr);
  return weekdayNames[date.getDay()];
}

function formatDateLabel(dateStr: string) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric'
  });
}

export default function Forecast({ data }: ForecastProps) {
  const dailyForecasts = getDailyForecasts(data.list);

  return (
    <div className="glass-panel p-6 border border-white/10 dark:border-white/8 w-full relative overflow-hidden rounded-3xl shadow-lg shadow-black/5">
      {/* Glow Highlight */}
      <div className="absolute bottom-0 left-0 -mb-12 -ml-12 h-36 w-36 rounded-full bg-gradient-to-tr from-blue-500/5 to-purple-500/5 blur-3xl pointer-events-none"></div>

      <div className="flex justify-between items-center mb-6">
        <div>
          <span className="text-[10px] font-black uppercase tracking-widest text-label select-none">
            Extended Outlook
          </span>
          <h3 className="text-xl font-extrabold text-primary mt-0.5 select-none">
            5-Day Weather Forecast
          </h3>
        </div>
        <div className="text-[9px] font-black uppercase tracking-wider text-label border border-white/10 bg-white/5 px-2.5 py-1 rounded-full shadow-sm select-none">
          Midday Averages
        </div>
      </div>

      {/* 5 columns grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {dailyForecasts.map((day, index) => {
          const item = day.middayReport;
          const weatherDesc = item.weather[0]?.description || 'clear';
          const iconCode = item.weather[0]?.icon || '01d';
          const dayName = formatDayOfWeek(day.date);
          const dateLabel = formatDateLabel(day.date);

          return (
            <div
              key={index}
              className="glass-card p-5 border border-white/10 dark:border-white/8 rounded-3xl hover:scale-[1.03] text-center flex flex-col justify-between items-center group relative overflow-hidden transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/[0.01] pointer-events-none"></div>

              <div className="relative">
                <span className="text-xs font-black text-secondary block group-hover:text-blue-400 transition-colors duration-300 select-none">
                  {dayName.substring(0, 3)}
                </span>
                <span className="text-[10px] font-bold text-muted block mt-0.5 select-none">
                  {dateLabel}
                </span>
              </div>

              {/* Weather icon in card center */}
              <div className="my-4 p-2 bg-white/5 border border-white/5 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                <WeatherIcon iconCode={iconCode} className="h-12 w-12" />
              </div>

              {/* Temperature display */}
              <div className="relative">
                <div className="flex justify-center items-baseline gap-2">
                  <span className="text-lg font-black text-primary select-none">
                    {day.maxTemp}°
                  </span>
                  <span className="text-xs font-bold text-muted select-none">
                    {day.minTemp}°
                  </span>
                </div>

                <span className="text-[10px] font-bold text-label block mt-1.5 capitalize truncate max-w-[110px] select-none">
                  {weatherDesc}
                </span>
              </div>

              {/* Hover quick details */}
              <div className="mt-3 w-full border-t border-white/5 pt-2 flex items-center justify-around text-[10px] text-label font-extrabold opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-12 transition-all duration-300">
                <span>💧 {item.main.humidity}%</span>
                <span>💨 {Math.round(item.wind.speed * 3.6)}k</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
