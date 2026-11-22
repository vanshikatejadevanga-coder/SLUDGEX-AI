import React, { useState } from 'react';
import { DEMO_SLUDGE_BATCHES } from '../../data/demoBatches';
import { SludgeBatch } from '../../types/sludge';
import {
  Recycle,
  Factory,
  Flame,
  BrickWall,
  DollarSign,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';

export const ValorizationModule: React.FC = () => {
  const [selectedBatch, setSelectedBatch] = useState<SludgeBatch>(DEMO_SLUDGE_BATCHES[1]); // Doddaballapur high-GCV batch

  // Karnataka circular off-taker pathways
  const pathways = [
    {
      id: 'cement',
      title: 'Cement Kiln Co-Processing (AFR)',
      partner: 'Bagalkot / Kalaburagi Cement Cluster',
      icon: Flame,
      criteria: 'GCV > 2,500 kcal/kg, Chlorine < 0.5%, Moisture < 25%',
      isEligible: selectedBatch.calorificValueKcalKg >= 2500 && selectedBatch.currentMoisturePercent <= 30,
      matchScore: Math.min(100, Math.round((selectedBatch.calorificValueKcalKg / 3000) * 100)),
      economicBenefit: 'Avoids ₹1,800/t TSDF fee + ₹650/t fuel credit',
      carbonAbatement: '1.2 kg CO₂e saved per kg coal displaced',
    },
    {
      id: 'pavers',
      title: 'Eco-Pavers & Geopolymer Blocks',
      partner: 'Nelamangala Green Pavers Ltd',
      icon: BrickWall,
      criteria: 'Inorganic solids > 60%, Low leaching (Cr < 50 ppm, Pb < 100 ppm)',
      isEligible: selectedBatch.heavyMetals.chromium <= 50 && selectedBatch.organicFractionPercent < 35,
      matchScore: selectedBatch.organicFractionPercent < 35 ? 88 : 24,
      economicBenefit: 'Raw material sale ₹350/ton + zero landfill fee',
      carbonAbatement: '0.45 kg CO₂e saved per kg Portland cement displaced',
    },
    {
      id: 'biogas',
      title: 'Bio-methanation & Bio-CNG',
      partner: 'Karnataka State Biofuel Development Board Node',
      icon: Recycle,
      criteria: 'Organic Fraction > 65%, Heavy metals sum < 200 ppm, pH 6.8-7.8',
      isEligible: selectedBatch.organicFractionPercent >= 65 && selectedBatch.heavyMetals.chromium < 20,
      matchScore: selectedBatch.organicFractionPercent >= 65 ? 94 : 15,
      economicBenefit: 'Produces ~45 m³ Bio-CNG per wet tonne of biosludge',
      carbonAbatement: 'Eliminates fugitive methane from open disposal',
    },
    {
      id: 'tsdf',
      title: 'Engineered Secured Landfill (TSDF)',
      partner: 'Ramky Dobbaspet Integrated TSDF Facility',
      icon: Factory,
      criteria: 'Mandatory default for high-leachability Red Category waste',
      isEligible: true, // Always available fallback
      matchScore: selectedBatch.category === 'RED_HAZARDOUS' ? 95 : 30,
      economicBenefit: 'Tipping fee payable: ~₹2,200 / tonne + GST',
      carbonAbatement: 'Compliant containment; negative carbon credit',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-industrial-900 p-4 rounded-xl border border-industrial-800">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-bold tracking-tight text-white">
              Waste-to-Value & Circular Economy Matcher
            </h1>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-teal-500/15 text-telemetry-teal border border-teal-500/30">
              Karnataka Industrial Symbiosis
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Matching sludge streams to verified regional off-takers across cement co-processing, geopolymer paver manufacturing, and bio-CNG generation.
          </p>
        </div>

        {/* Batch Selector */}
        <div className="flex items-center space-x-2">
          <label className="text-xs text-slate-400 font-mono">Sample:</label>
          <select
            value={selectedBatch.id}
            onChange={(e) => {
              const b = DEMO_SLUDGE_BATCHES.find((item) => item.id === e.target.value);
              if (b) setSelectedBatch(b);
            }}
            className="bg-industrial-850 text-xs font-mono text-slate-200 border border-industrial-700 px-3 py-2 rounded-lg"
          >
            {DEMO_SLUDGE_BATCHES.map((b) => (
              <option key={b.id} value={b.id}>
                {b.batchNumber} ({b.cluster.split(' ')[0]})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Selected Batch Summary Ribbon */}
      <div className="bg-industrial-850 p-4 rounded-xl border border-industrial-800 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
        <div>
          <span className="text-slate-400 block text-[10px] uppercase">Active Sludge Profile</span>
          <span className="text-white font-bold">{selectedBatch.facilityName}</span>
        </div>
        <div>
          <span className="text-slate-400 block text-[10px] uppercase">Gross Calorific Value</span>
          <span className="text-telemetry-cyan font-bold">{selectedBatch.calorificValueKcalKg} kcal/kg</span>
        </div>
        <div>
          <span className="text-slate-400 block text-[10px] uppercase">Current Moisture</span>
          <span className="text-telemetry-teal font-bold">{selectedBatch.currentMoisturePercent}%</span>
        </div>
        <div>
          <span className="text-slate-400 block text-[10px] uppercase">Organic Fraction</span>
          <span className="text-amber-400 font-bold">{selectedBatch.organicFractionPercent}%</span>
        </div>
        <div>
          <span className="text-slate-400 block text-[10px] uppercase">Hexavalent Cr</span>
          <span className={`font-bold ${selectedBatch.heavyMetals.chromium > 50 ? 'text-rose-400' : 'text-emerald-400'}`}>
            {selectedBatch.heavyMetals.chromium} ppm
          </span>
        </div>
      </div>

      {/* Circular Pathways Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {pathways.map((path) => {
          const Icon = path.icon;
          return (
            <div
              key={path.id}
              className={`p-5 rounded-xl border transition-all flex flex-col justify-between ${
                path.isEligible
                  ? 'bg-industrial-900 border-teal-500/40 shadow-glow-teal/10'
                  : 'bg-industrial-900/60 border-industrial-800 opacity-80'
              }`}
            >
              <div>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2.5 rounded-lg ${path.isEligible ? 'bg-teal-500/20 text-telemetry-teal' : 'bg-industrial-800 text-slate-400'}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">{path.title}</h3>
                      <p className="text-xs text-slate-400">{path.partner}</p>
                    </div>
                  </div>

                  <div className="text-right font-mono">
                    <span className="text-[10px] text-slate-400 block">Match Score</span>
                    <span className={`text-sm font-bold ${path.matchScore > 70 ? 'text-emerald-400' : 'text-slate-400'}`}>
                      {path.matchScore}%
                    </span>
                  </div>
                </div>

                <div className="space-y-2 text-xs my-3">
                  <div className="p-2.5 rounded bg-industrial-850 border border-industrial-800 text-slate-300">
                    <span className="text-[10px] font-mono text-slate-500 block uppercase">Eligibility Criteria:</span>
                    <span>{path.criteria}</span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                    <span>Commercial Impact:</span>
                    <span className="font-mono text-slate-200 font-semibold">{path.economicBenefit}</span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>Decarbonization:</span>
                    <span className="font-mono text-emerald-400">{path.carbonAbatement}</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-industrial-800 flex items-center justify-between">
                <span className="text-xs font-mono">
                  {path.isEligible ? (
                    <span className="text-emerald-400 flex items-center space-x-1">
                      <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                      <span>Direct Off-take Authorized</span>
                    </span>
                  ) : (
                    <span className="text-slate-500 flex items-center space-x-1">
                      <AlertCircle className="w-3.5 h-3.5 mr-1" />
                      <span>Pre-treatment Required</span>
                    </span>
                  )}
                </span>

                <button
                  disabled={!path.isEligible}
                  className={`px-3 py-1.5 rounded text-xs font-mono flex items-center space-x-1 transition-all ${
                    path.isEligible
                      ? 'bg-telemetry-cyan text-industrial-950 font-bold hover:bg-telemetry-cyan/90'
                      : 'bg-industrial-800 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  <span>Dispatch Off-take</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
