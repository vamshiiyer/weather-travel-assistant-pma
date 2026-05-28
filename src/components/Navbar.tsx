'use client';

import { useState } from 'react';
import { Search, MapPin, Sun, Moon } from 'lucide-react';

interface NavbarProps {
  loading: boolean;
  searchByCity: (city: string) => void;
  searchByCurrentLocation: () => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export default function Navbar({
  loading,
  searchByCity,
  searchByCurrentLocation,
  theme,
  toggleTheme
}: NavbarProps) {
  const [searchVal, setSearchVal] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchVal.trim()) {
      searchByCity(searchVal);
    }
  };

  return (
    <nav className="sticky top-4 z-40 w-full glass-panel px-6 py-4 flex flex-col lg:flex-row items-center justify-between gap-4 border border-white/10 dark:border-white/8 rounded-3xl mb-8 shadow-lg shadow-black/30 animate-fade-in">
      {/* Brand Logo & Name */}
      <div className="flex items-center gap-3 w-full lg:w-auto select-none">
        <div className="relative flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-blue-500 to-indigo-600 shadow-md text-white font-bold text-xl">
          ⛅
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-primary drop-shadow-sm select-none">
            Weather Travel Assistant
          </h1>
          <p className="text-xs text-muted font-medium mt-0.5 select-none">
            AI/ML Engineering Technical Assessment
          </p>
        </div>
      </div>

      {/* Search Bar & GPS */}
      <form onSubmit={handleSubmit} className="w-full lg:w-auto max-w-md flex items-center gap-2">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/50 pointer-events-none" />
          <input
            type="text"
            placeholder="Search by city (e.g. London)..."
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            className="w-full lg:w-64 xl:w-72 pl-9 pr-4 py-2 text-xs rounded-full glass-input text-primary font-semibold"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="px-5 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-black text-[10px] uppercase tracking-widest rounded-full transition duration-300 cursor-pointer disabled:opacity-50 flex items-center gap-1 shadow-md hover:scale-[1.03] active:scale-95 border border-white/10"
        >
          Search
        </button>
        
        <button
          type="button"
          onClick={searchByCurrentLocation}
          title="Use current GPS location"
          disabled={loading}
          className="p-2.5 bg-white/10 hover:bg-white/20 text-white rounded-full transition duration-300 cursor-pointer disabled:opacity-50 border border-white/5 hover:border-white/10 shadow-sm"
        >
          <MapPin className={`h-4.5 w-4.5 ${loading ? 'animate-spin text-blue-400' : ''}`} />
        </button>
      </form>

      {/* Connection and Theme Controls */}
      <div className="flex items-center justify-between lg:justify-end w-full lg:w-auto gap-4 border-t lg:border-t-0 border-white/5 pt-3 lg:pt-0">
        <div className="flex items-center gap-1.5 px-3 py-1.5 border border-emerald-500/30 bg-emerald-500/10 text-[9px] font-black uppercase tracking-widest text-emerald-300 rounded-full select-none shadow-sm">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
          </span>
          Real API Active
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          title="Toggle Light/Dark Theme"
          className="p-2.5 bg-white/10 hover:bg-white/20 text-white cursor-pointer border border-white/5 rounded-full transition duration-300"
        >
          {theme === 'dark' ? <Sun className="h-4.5 w-4.5 text-amber-400 animate-pulse" /> : <Moon className="h-4.5 w-4.5 text-indigo-400" />}
        </button>
      </div>
    </nav>
  );
}
