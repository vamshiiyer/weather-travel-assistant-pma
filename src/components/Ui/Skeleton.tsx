'use client';

export function CardSkeleton() {
  return (
    <div className="glass-card p-6 md:p-8 h-full flex flex-col justify-between border border-white/10 animate-pulse min-h-[350px]">
      <div className="space-y-4">
        <div className="flex justify-between items-start">
          <div className="space-y-2">
            <div className="h-3 w-24 bg-gray-300 dark:bg-slate-700 rounded-full"></div>
            <div className="h-8 w-44 bg-gray-300 dark:bg-slate-700 rounded-lg"></div>
            <div className="h-3.5 w-32 bg-gray-300 dark:bg-slate-700 rounded-full"></div>
          </div>
          <div className="h-9 w-9 bg-gray-300 dark:bg-slate-700 rounded-lg"></div>
        </div>
        
        <div className="my-10 flex items-center justify-between gap-6">
          <div className="h-16 w-32 bg-gray-300 dark:bg-slate-700 rounded-lg"></div>
          <div className="h-20 w-20 bg-gray-300 dark:bg-slate-700 rounded-2xl"></div>
        </div>
        
        <div className="space-y-3">
          <div className="h-5 w-20 bg-gray-300 dark:bg-slate-700 rounded-full"></div>
          <div className="h-6 w-36 bg-gray-300 dark:bg-slate-700 rounded-lg"></div>
          <div className="h-4 w-full bg-gray-300 dark:bg-slate-700 rounded-md"></div>
          <div className="h-4 w-5/6 bg-gray-300 dark:bg-slate-700 rounded-md"></div>
        </div>
      </div>
    </div>
  );
}

export function GridSkeleton() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 animate-pulse">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="glass-card p-4 h-[120px] flex flex-col justify-between border border-white/10">
          <div className="flex justify-between items-start">
            <div className="h-3 w-16 bg-gray-300 dark:bg-slate-700 rounded-full"></div>
            <div className="h-7 w-7 bg-gray-300 dark:bg-slate-700 rounded-lg"></div>
          </div>
          <div className="space-y-2">
            <div className="h-6 w-20 bg-gray-300 dark:bg-slate-700 rounded-lg"></div>
            <div className="h-3 w-28 bg-gray-300 dark:bg-slate-700 rounded-full"></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ForecastSkeleton() {
  return (
    <div className="glass-panel p-6 border border-white/10 animate-pulse w-full">
      <div className="flex justify-between items-center mb-6">
        <div className="space-y-2">
          <div className="h-3 w-20 bg-gray-300 dark:bg-slate-700 rounded-full"></div>
          <div className="h-6 w-44 bg-gray-300 dark:bg-slate-700 rounded-lg"></div>
        </div>
        <div className="h-6 w-24 bg-gray-300 dark:bg-slate-700 rounded-lg"></div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="glass-card p-4 h-[180px] flex flex-col justify-between items-center border border-white/10">
            <div className="space-y-2 flex flex-col items-center">
              <div className="h-4 w-12 bg-gray-300 dark:bg-slate-700 rounded-full"></div>
              <div className="h-3 w-8 bg-gray-300 dark:bg-slate-700 rounded-full"></div>
            </div>
            <div className="h-10 w-10 bg-gray-300 dark:bg-slate-700 rounded-xl"></div>
            <div className="space-y-2 flex flex-col items-center w-full">
              <div className="h-5 w-16 bg-gray-300 dark:bg-slate-700 rounded-lg"></div>
              <div className="h-3 w-14 bg-gray-300 dark:bg-slate-700 rounded-full"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
