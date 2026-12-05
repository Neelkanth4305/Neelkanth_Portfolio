import { Clock, MapPin } from 'lucide-react';
import { portfolioConfig } from '../data/config';
import { useLocalTime } from '../hooks/useLocalTime';

export default function LiveStatusWidget() {
  const { availability, location, timezone } = portfolioConfig.personal;
  const localTime = useLocalTime(timezone);

  return (
    <div
      className="glass-card inline-flex flex-col gap-2.5 rounded-2xl px-4 py-3 text-left transition-transform duration-300 hover:-translate-y-0.5 sm:flex-row sm:items-center sm:gap-5"
      aria-label="Live availability and local time"
    >
      {/* Availability status */}
      <div className="flex items-center gap-2">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </span>
        <span className="text-xs font-medium text-emerald-600 dark:text-emerald-300">
          {availability.status}
        </span>
      </div>

      <span className="hidden h-4 w-px bg-slate-300 dark:bg-white/15 sm:block" />

      {/* Local time */}
      <div className="flex items-center gap-1.5 font-mono text-xs text-slate-600 dark:text-slate-300">
        <Clock className="h-3.5 w-3.5 text-cyan-500 dark:text-cyan-400" aria-hidden="true" />
        <span>{localTime || '--:--'} IST</span>
        <span className="text-slate-400">•</span>
        <MapPin className="h-3.5 w-3.5 text-violet-500 dark:text-violet-400" aria-hidden="true" />
        <span>{location}</span>
      </div>
    </div>
  );
}
