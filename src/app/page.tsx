'use client';

import { useState, useEffect } from 'react';
import { useWeather } from '../hooks/useWeather';

// Custom Components
import Navbar from '../components/Navbar';
import WeatherCard from '../components/WeatherCard';
import WeatherDetails from '../components/WeatherDetails';
import Forecast from '../components/Forecast';
import ReportExport from '../components/JSONExport';

// Loading Skeletons
import { CardSkeleton, GridSkeleton, ForecastSkeleton } from '../components/Ui/Skeleton';

// Icons
import { AlertCircle } from 'lucide-react';

export default function Home() {
  const {
    weatherData,
    forecastData,
    loading,
    error,
    searchByCity,
    searchByCurrentLocation,
    refresh
  } = useWeather();

  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  // Load and apply theme on mount
  useEffect(() => {
    const localTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (localTheme) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTheme(localTheme);
      if (localTheme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } else {
      document.documentElement.classList.add('dark');
      setTheme('dark');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <main className="min-h-screen w-full relative pb-12 flex flex-col items-center">
      {/* Immersive Glassmorphic floating gradient background orbs */}
      <div className="ambient-background">
        <div className="orb orb-1 animate-pulse-slow"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>

      {/* Main Container */}
      <div className="w-full max-w-[1200px] px-4 md:px-6 flex-grow flex flex-col gap-10">
        {/* Header Navbar */}
        <Navbar
          loading={loading}
          searchByCity={searchByCity}
          searchByCurrentLocation={searchByCurrentLocation}
          theme={theme}
          toggleTheme={toggleTheme}
        />

        {/* Global Notifications/Status Alerts */}
        {error && (
          <div className="w-full glass-panel p-4 border-red-500/20 bg-red-500/5 text-red-400 flex items-center gap-3 text-xs font-semibold rounded-2xl animate-fade-in shadow-sm">
            <AlertCircle className="h-5 w-5 flex-shrink-0 animate-bounce" />
            <div>
              <strong className="font-extrabold text-primary">System Notice:</strong> {error}
            </div>
          </div>
        )}

        {/* Dashboard Content Grid */}
        {loading && !weatherData ? (
          /* Render shimmer skeletons on initial search load */
          <div className="flex-grow flex flex-col gap-10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
              <div className="md:col-span-5">
                <CardSkeleton />
              </div>
              <div className="md:col-span-7 flex flex-col gap-6">
                <GridSkeleton />
                <div className="h-[220px] bg-white/5 border border-white/5 rounded-3xl animate-pulse"></div>
              </div>
            </div>
            <ForecastSkeleton />
          </div>
        ) : (
          /* Render active dashboards */
          weatherData && (
            <div className="flex-grow flex flex-col gap-10 animate-fade-in">
              {/* Upper Section Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                
                {/* Left Column: Core Weather Card */}
                <div className="lg:col-span-5">
                  <WeatherCard
                    data={weatherData}
                    loading={loading}
                    onRefresh={refresh}
                  />
                </div>

                {/* Right Column: Weather Metrics Details */}
                <div className="lg:col-span-7">
                  <WeatherDetails data={weatherData} />
                </div>

              </div>

              {/* Extended Forecast Section */}
              {forecastData && (
                <div>
                  <Forecast data={forecastData} />
                </div>
              )}

              {/* Premium Report Exporter Buttons widget */}
              <div>
                <ReportExport
                  weatherData={weatherData}
                  forecastData={forecastData}
                />
              </div>
            </div>
          )
        )}

        {/* About PM Accelerator Card */}
        <section className="w-full max-w-3xl mx-auto animate-fade-in">
          <div className="glass-panel p-8 md:p-10 border border-white/10 dark:border-white/8 relative overflow-hidden rounded-3xl text-center shadow-lg shadow-black/10">
            {/* Ambient dynamic accent glows inside About card */}
            <div className="absolute top-0 right-0 -mt-16 -mr-16 h-40 w-40 rounded-full bg-gradient-to-br from-indigo-500/10 to-blue-500/10 blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 -mb-16 -ml-16 h-40 w-40 rounded-full bg-gradient-to-br from-purple-500/10 to-pink-500/10 blur-3xl pointer-events-none"></div>

            <h3 className="text-xs font-black uppercase tracking-widest text-indigo-400 select-none">
              ABOUT PM ACCELERATOR
            </h3>
            
            <h4 className="text-xl md:text-2xl font-bold text-primary mt-3 select-none leading-tight">
              Product Management Career Acceleration Platform
            </h4>
            
            <div className="h-px w-16 bg-gradient-to-r from-indigo-500 to-cyan-500 mx-auto my-6"></div>
            
            <p className="text-sm font-medium text-secondary mt-4 leading-relaxed max-w-2xl mx-auto select-none">
              PM Accelerator is a Boston-based product management training and career acceleration platform helping aspiring professionals build real-world PM, AI, leadership, and product innovation skills.
            </p>
            
            <p className="text-sm font-medium text-muted mt-4 leading-relaxed max-w-2xl mx-auto select-none">
              The program empowers aspiring product leaders through mentorship, hands-on projects, AI product strategy, resume support, and career-focused learning experiences.
            </p>
            
            <p className="text-xxs font-semibold text-label mt-8 uppercase tracking-widest select-none">
              Technical Assessment Submission by Ayyavari Vamshi Krishna
            </p>
          </div>
        </section>

        {/* Global Footer credits */}
        <footer className="w-full pt-8 border-t border-white/10 select-none text-muted font-medium text-xs">
          <div className="grid grid-cols-1 md:grid-cols-3 items-start gap-8 max-w-[1200px] mx-auto w-full px-2">
            {/* Left Column: Brand & Location */}
            <div className="flex flex-col gap-2 text-center md:text-left">
              <strong className="text-primary font-bold text-sm tracking-wide">
                PM Accelerator
              </strong>
              <span className="text-label text-xxs font-semibold uppercase tracking-wider">
                Boston, MA
              </span>
            </div>
            
            {/* Center Column: Corporate anchors */}
            <div className="flex flex-col gap-2 text-center">
              <strong className="text-primary font-bold text-xxs uppercase tracking-widest mb-1">
                Corporate
              </strong>
              <a 
                href="https://www.pmaccelerator.io/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-muted hover:text-blue-400 transition-colors duration-300"
              >
                PM Accelerator Website
              </a>
              <a 
                href="https://www.linkedin.com/company/product-manager-accelerator/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-muted hover:text-blue-400 transition-colors duration-300"
              >
                PM Accelerator LinkedIn
              </a>
            </div>
            
            {/* Right Column: Signature & Profile Links */}
            <div className="flex flex-col gap-2 text-center md:text-right">
              <strong className="text-primary font-bold text-xxs uppercase tracking-widest mb-1">
                Developer
              </strong>
              <span className="text-secondary font-medium">
                Built & Designed by <strong className="text-primary font-semibold">Ayyavari Vamshi Krishna</strong>
              </span>
              <div className="flex items-center justify-center md:justify-end gap-4 mt-1">
                <a 
                  href="https://github.com/vamshiiyer" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-muted hover:text-blue-400 transition-colors duration-300"
                >
                  GitHub
                </a>
                <span className="text-white/10">|</span>
                <a 
                  href="https://www.linkedin.com/in/vamshi999/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-muted hover:text-blue-400 transition-colors duration-300"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          <div className="text-[10px] text-center font-bold text-label uppercase tracking-widest pt-8 border-t border-white/5 mt-8">
            Weather Travel Assistant • © {new Date().getFullYear()} PMA • All Rights Reserved
          </div>
        </footer>
      </div>

      {/* Styled system-wide animations injection */}
      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .text-xxs {
          font-size: 0.69rem;
        }
        .text-xxs-bold {
          font-size: 0.69rem;
          font-weight: 700;
        }
        .text-xxs-black {
          font-size: 0.69rem;
          font-weight: 900;
        }
        .text-xxxs {
          font-size: 0.6rem;
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s ease-in-out infinite;
        }
      `}</style>
    </main>
  );
}
