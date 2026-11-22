import React from 'react';
import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon?: LucideIcon;
  change?: string;
  changeDirection?: 'up' | 'down' | 'neutral';
  accentColor?: 'teal' | 'cyan' | 'amber' | 'rose' | 'emerald';
  targetInfo?: string;
  isSimulated?: boolean;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  unit,
  icon: Icon,
  change,
  changeDirection = 'neutral',
  accentColor = 'teal',
  targetInfo,
  isSimulated = true,
}) => {
  const accentClasses = {
    teal: 'border-industrial-800 hover:border-telemetry-teal/40 text-telemetry-teal',
    cyan: 'border-industrial-800 hover:border-telemetry-cyan/40 text-telemetry-cyan',
    amber: 'border-industrial-800 hover:border-telemetry-amber/40 text-telemetry-amber',
    rose: 'border-industrial-800 hover:border-telemetry-rose/40 text-telemetry-rose',
    emerald: 'border-industrial-800 hover:border-telemetry-emerald/40 text-telemetry-emerald',
  };

  const glowClasses = {
    teal: 'group-hover:shadow-glow-teal',
    cyan: 'group-hover:shadow-glow-cyan',
    amber: 'group-hover:shadow-glow-amber',
    rose: 'group-hover:shadow-glow-rose',
    emerald: 'group-hover:shadow-glow-teal',
  };

  return (
    <div
      className={`group relative bg-industrial-900/90 rounded-xl p-4 border transition-all duration-200 ${accentClasses[accentColor]} ${glowClasses[accentColor]}`}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs uppercase tracking-wider text-slate-400 font-mono font-medium truncate">
          {title}
        </span>
        <div className="flex items-center space-x-1.5">
          {isSimulated && (
            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-industrial-800 text-slate-400 border border-industrial-700/60" title="Simulated reading for demo">
              SIM
            </span>
          )}
          {Icon && (
            <div className={`p-1.5 rounded-lg bg-industrial-850 ${accentClasses[accentColor]}`}>
              <Icon className="w-4 h-4" />
            </div>
          )}
        </div>
      </div>

      <div className="flex items-baseline space-x-1.5 my-1">
        <span className="text-2xl font-bold font-mono tracking-tight text-slate-100">
          {value}
        </span>
        {unit && (
          <span className="text-xs font-mono text-slate-400">
            {unit}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between text-xs mt-2 pt-2 border-t border-industrial-800/80">
        {targetInfo ? (
          <span className="text-[11px] text-slate-400 truncate">
            {targetInfo}
          </span>
        ) : <div />}

        {change && (
          <span
            className={`font-mono text-[11px] font-medium flex items-center ${
              changeDirection === 'up'
                ? 'text-telemetry-cyan'
                : changeDirection === 'down'
                ? 'text-telemetry-teal'
                : 'text-slate-400'
            }`}
          >
            {changeDirection === 'up' && '▲ '}
            {changeDirection === 'down' && '▼ '}
            {change}
          </span>
        )}
      </div>
    </div>
  );
};
