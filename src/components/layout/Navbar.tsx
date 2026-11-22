import React from 'react';
import { ShieldCheck, Activity, Cpu, Sparkles, MapPin } from 'lucide-react';
import { KARNATAKA_PLANTS, PlantFacility } from '../../data/demoPlants';

interface NavbarProps {
  selectedPlant: PlantFacility;
  onSelectPlant: (plant: PlantFacility) => void;
  onOpenAssistant: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  selectedPlant,
  onSelectPlant,
  onOpenAssistant,
}) => {
  return (
    <header className="h-16 bg-industrial-900 border-b border-industrial-800 px-4 md:px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Brand & Karnataka Cluster Tag */}
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-2">
          <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center shadow-glow-teal">
            <Cpu className="w-5 h-5 text-industrial-950 font-bold" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-mono text-base font-bold tracking-wider text-slate-100">
                SLUDGEX<span className="text-telemetry-cyan font-black">.AI</span>
              </span>
              <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-teal-500/15 text-telemetry-teal border border-teal-500/30">
                Build 4 Karnataka
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans hidden sm:block">
              Intelligent Industrial Sludge & Effluent Valorization Platform
            </p>
          </div>
        </div>
      </div>

      {/* Facility Selector */}
      <div className="flex items-center space-x-3">
        <div className="hidden lg:flex items-center space-x-2 bg-industrial-850 px-3 py-1.5 rounded-lg border border-industrial-700/60">
          <MapPin className="w-4 h-4 text-telemetry-cyan" />
          <div className="text-left">
            <label className="text-[10px] text-slate-400 font-mono uppercase block leading-none">
              Active Facility
            </label>
            <select
              value={selectedPlant.id}
              onChange={(e) => {
                const found = KARNATAKA_PLANTS.find((p) => p.id === e.target.value);
                if (found) onSelectPlant(found);
              }}
              className="bg-transparent text-xs font-medium text-slate-200 outline-none cursor-pointer pr-2"
            >
              {KARNATAKA_PLANTS.map((plant) => (
                <option key={plant.id} value={plant.id} className="bg-industrial-900 text-slate-200">
                  {plant.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Live KSPCB Gateway Status */}
        <div className="hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-industrial-850/80 border border-emerald-500/30">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <div className="text-left">
            <span className="text-[10px] font-mono text-slate-400 uppercase block leading-none">
              KSPCB Consent
            </span>
            <span className="text-xs font-mono font-medium text-emerald-400">
              Valid ({selectedPlant.kspcbConsentValidity})
            </span>
          </div>
        </div>

        {/* Telemetry Stream Health */}
        <div className="hidden sm:flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg bg-industrial-850 border border-industrial-800">
          <Activity className="w-3.5 h-3.5 text-telemetry-teal animate-pulse" />
          <span className="text-xs font-mono text-slate-300">IoT 20 Hz</span>
        </div>

        {/* AI Assistant Button */}
        <button
          onClick={onOpenAssistant}
          className="flex items-center space-x-2 px-3.5 py-2 rounded-lg bg-gradient-to-r from-teal-500/20 to-cyan-500/20 hover:from-teal-500/30 hover:to-cyan-500/30 text-telemetry-cyan border border-telemetry-cyan/40 shadow-glow-cyan/20 transition-all text-xs font-medium"
        >
          <Sparkles className="w-4 h-4 text-telemetry-cyan animate-pulse" />
          <span className="font-mono">AI Plant Copilot</span>
        </button>
      </div>
    </header>
  );
};
