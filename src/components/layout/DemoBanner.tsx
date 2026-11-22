import React, { useState, useEffect } from 'react';
import { AlertTriangle, Play, Pause, Zap, ShieldAlert } from 'lucide-react';
import { mockTelemetry } from '../../services/mockTelemetry';

export const DemoBanner: React.FC = () => {
  const [isPaused, setIsPaused] = useState(mockTelemetry.getIsPaused());
  const [showControls, setShowControls] = useState(false);

  useEffect(() => {
    const checkStatus = () => setIsPaused(mockTelemetry.getIsPaused());
    const id = setInterval(checkStatus, 1000);
    return () => clearInterval(id);
  }, []);

  const handleTogglePause = () => {
    const newState = mockTelemetry.togglePause();
    setIsPaused(newState);
  };

  const handleInjectMoistureSpike = () => {
    mockTelemetry.triggerDemoAnomaly('MOISTURE_SPIKE');
  };

  const handleInjectPressureSpike = () => {
    mockTelemetry.triggerDemoAnomaly('PRESSURE_OVERLOAD');
  };

  return (
    <div className="bg-industrial-900 border-b border-amber-500/30 px-4 py-2 flex flex-wrap items-center justify-between text-xs text-slate-300">
      <div className="flex items-center space-x-2">
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
        </span>
        <div className="flex items-center space-x-1 font-mono uppercase tracking-wider text-amber-400 font-semibold">
          <AlertTriangle className="w-3.5 h-3.5 mr-1" />
          <span>[SIMULATED DATA / DEMO MODE]</span>
        </div>
        <span className="hidden md:inline text-slate-400">
          • Real-time readings, KSPCB manifests, and chemical values are simulated for the <strong>Build 4 Karnataka</strong> hackathon evaluation.
        </span>
      </div>

      <div className="flex items-center space-x-2 mt-1 sm:mt-0">
        <button
          onClick={handleTogglePause}
          className={`flex items-center space-x-1 px-2.5 py-1 rounded text-xs font-mono transition-colors border ${
            isPaused
              ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 hover:bg-amber-500/30'
              : 'bg-industrial-800 text-slate-300 border-industrial-700 hover:border-slate-500'
          }`}
          title="Pause or resume live deterministic simulation ticker"
        >
          {isPaused ? <Play className="w-3 h-3 text-amber-400" /> : <Pause className="w-3 h-3 text-telemetry-cyan" />}
          <span>{isPaused ? 'Simulation Paused' : 'Simulation Active'}</span>
        </button>

        <div className="relative">
          <button
            onClick={() => setShowControls(!showControls)}
            className="flex items-center space-x-1 px-2.5 py-1 rounded text-xs bg-industrial-850 hover:bg-industrial-800 text-telemetry-cyan border border-telemetry-cyan/30 transition-colors"
          >
            <Zap className="w-3 h-3" />
            <span>Test Anomaly</span>
          </button>

          {showControls && (
            <div className="absolute right-0 mt-2 w-64 bg-industrial-900 border border-industrial-700 rounded-lg shadow-panel p-3 z-50">
              <div className="text-xs font-semibold text-slate-200 mb-2 flex items-center space-x-1">
                <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
                <span>Inject Simulated Anomaly</span>
              </div>
              <p className="text-[11px] text-slate-400 mb-3">
                Simulate critical plant disturbances to inspect automated AI diagnostics:
              </p>
              <div className="space-y-1.5">
                <button
                  onClick={() => {
                    handleInjectMoistureSpike();
                    setShowControls(false);
                  }}
                  className="w-full text-left px-2.5 py-1.5 rounded bg-industrial-800 hover:bg-industrial-700 text-[11px] text-rose-300 border border-rose-500/30 transition-colors"
                >
                  ⚠ Cake Moisture Spike (78.4%)
                </button>
                <button
                  onClick={() => {
                    handleInjectPressureSpike();
                    setShowControls(false);
                  }}
                  className="w-full text-left px-2.5 py-1.5 rounded bg-industrial-800 hover:bg-industrial-700 text-[11px] text-amber-300 border border-amber-500/30 transition-colors"
                >
                  ⚡ Belt Pinch Over-pressure (7.6 bar)
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
