import React, { useState } from 'react';
import { DEMO_SLUDGE_BATCHES } from '../../data/demoBatches';
import { SludgeBatch } from '../../types/sludge';
import {
  Atom,
  Sparkles,
  AlertTriangle,
  Flame,
  Droplets,
  Layers,
  FileCheck2,
  RefreshCw,
  Cpu,
} from 'lucide-react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from 'recharts';

export const CharacterisationModule: React.FC = () => {
  const [selectedBatch, setSelectedBatch] = useState<SludgeBatch>(DEMO_SLUDGE_BATCHES[0]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiReport, setAiReport] = useState<{
    toxicityScore: number;
    leachabilityRisk: 'HIGH' | 'MODERATE' | 'LOW';
    calorificGrade: string;
    primaryHazard: string;
    handlingPrecautions: string[];
    recommendedTreatment: string;
  }>({
    toxicityScore: 84,
    leachabilityRisk: 'HIGH',
    calorificGrade: 'Sub-combustible (950 kcal/kg GCV)',
    primaryHazard: 'Hexavalent Chromium leaching under acidic ambient leachate conditions.',
    handlingPrecautions: [
      'Impervious double-lined containerization required during transit.',
      'Workers must wear nitrile PPE and acid vapor filtration masks.',
      'Strict prohibition from co-mingling with organic biosludge (exothermic risk).',
    ],
    recommendedTreatment: 'Ferrous sulfate chemical reduction to trivalent Cr(III) followed by alkaline precipitation.',
  });

  const radarData = [
    { subject: 'Cr Toxicity', value: Math.min(100, (selectedBatch.heavyMetals.chromium / 50) * 80) },
    { subject: 'Lead Hazard', value: Math.min(100, (selectedBatch.heavyMetals.lead / 100) * 80) },
    { subject: 'Moisture Burden', value: selectedBatch.currentMoisturePercent },
    { subject: 'Combustibility', value: Math.min(100, (selectedBatch.calorificValueKcalKg / 4000) * 100) },
    { subject: 'Volatile Organics', value: selectedBatch.volatileSolidsPercent },
    { subject: 'Acid Volatility', value: Math.abs(7 - selectedBatch.ph) * 20 },
  ];

  const handleRunAiAnalysis = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      // Realistic simulated AI characterisation response
      if (selectedBatch.calorificValueKcalKg > 2500) {
        setAiReport({
          toxicityScore: 32,
          leachabilityRisk: 'LOW',
          calorificGrade: `High Energy Co-processing Fuel (${selectedBatch.calorificValueKcalKg} kcal/kg GCV)`,
          primaryHazard: 'Combustible organic volatiles; low heavy-metal leaching hazard.',
          handlingPrecautions: [
            'Maintain sealed dry hopper storage (<15% moisture) to prevent self-heating.',
            'Spontaneous combustion safety monitoring on storage conveyor.',
            'Transport via sealed pneumatic bulkers directly to cement kiln.',
          ],
          recommendedTreatment: 'Direct thermal drying to 12% moisture followed by pelletization for cement co-processing.',
        });
      } else {
        setAiReport({
          toxicityScore: 84,
          leachabilityRisk: 'HIGH',
          calorificGrade: `Inorganic Slag Potential (${selectedBatch.calorificValueKcalKg} kcal/kg GCV)`,
          primaryHazard: 'Heavy metal migration (Cr/Pb) exceeds CPCB hazardous threshold.',
          handlingPrecautions: [
            'Impervious double-lined containerization required during transit.',
            'Workers must wear nitrile PPE and acid vapor filtration masks.',
            'Strict prohibition from open agricultural application.',
          ],
          recommendedTreatment: 'Chemical stabilization with fly-ash/lime encapsulation before engineered TSDF disposal.',
        });
      }
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-industrial-900 p-4 rounded-xl border border-industrial-800">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-bold tracking-tight text-white">
              AI Sludge Characterisation & Fingerprinting
            </h1>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-teal-500/15 text-telemetry-teal border border-teal-500/30">
              Gemini Multi-Modal Engine
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Automated chemical hazard scoring, leachability prediction, and thermodynamic valorization assessment.
          </p>
        </div>

        {/* Batch Selector */}
        <div className="flex items-center space-x-2">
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
                {b.batchNumber} - {b.cluster.split(' ')[0]}
              </option>
            ))}
          </select>

          <button
            onClick={handleRunAiAnalysis}
            disabled={isAnalyzing}
            className="flex items-center space-x-2 px-3.5 py-2 rounded-lg bg-gradient-to-r from-teal-500 to-cyan-600 text-industrial-950 font-bold text-xs hover:opacity-90 transition-all shadow-glow-cyan"
          >
            <Sparkles className={`w-4 h-4 ${isAnalyzing ? 'animate-spin' : ''}`} />
            <span>{isAnalyzing ? 'Analyzing Fingerprint...' : 'Run AI Analysis'}</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Multi-attribute Radar + AI Characterisation Dossier */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Radar Chart: Sludge Phenotype */}
        <div className="lg:col-span-5 bg-industrial-900 rounded-xl p-4 border border-industrial-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-slate-200">
                Multi-axial Sludge Phenotype Radar
              </h3>
              <span className="text-[10px] font-mono text-slate-500">6 Dimensions</span>
            </div>
            <p className="text-xs text-slate-400">
              Correlating chemical toxicity, water retention, and calorific yield.
            </p>
          </div>

          <div className="h-64 w-full my-2">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                <PolarGrid stroke="#1E293B" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94A3B8', fontSize: 10 }} />
                <PolarRadiusAxis stroke="#334155" domain={[0, 100]} tick={false} />
                <Radar
                  name="Sample Phenotype"
                  dataKey="value"
                  stroke="#06B6D4"
                  fill="#06B6D4"
                  fillOpacity={0.35}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="text-[11px] font-mono text-slate-500 text-center">
            [SIMULATED PHENOTYPIC RADAR — NORMALISED TO 100 SCALE]
          </div>
        </div>

        {/* AI Characterisation Output Dossier */}
        <div className="lg:col-span-7 bg-industrial-900 rounded-xl p-5 border border-industrial-800 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-industrial-800">
            <div className="flex items-center space-x-2">
              <Cpu className="w-5 h-5 text-telemetry-cyan" />
              <div>
                <h3 className="text-sm font-bold text-white uppercase font-mono">
                  Gemini Diagnostic Dossier
                </h3>
                <span className="text-[10px] text-slate-400">Model: Gemini 1.5 Pro Chemical Inspector</span>
              </div>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-industrial-800 text-slate-400 border border-industrial-700">
              Confidence 98.4%
            </span>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-industrial-850 border border-industrial-800">
              <span className="text-[10px] font-mono uppercase text-slate-400 block">Bio-Toxicity Hazard Score</span>
              <div className="flex items-baseline space-x-2 mt-0.5">
                <span className={`text-xl font-bold font-mono ${aiReport.toxicityScore > 50 ? 'text-rose-400' : 'text-emerald-400'}`}>
                  {aiReport.toxicityScore} / 100
                </span>
                <span className="text-[10px] text-slate-400">
                  {aiReport.toxicityScore > 50 ? 'Severe Toxicity' : 'Low Hazard'}
                </span>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-industrial-850 border border-industrial-800">
              <span className="text-[10px] font-mono uppercase text-slate-400 block">Leachability Risk Index</span>
              <div className="flex items-baseline space-x-2 mt-0.5">
                <span className={`text-xl font-bold font-mono ${aiReport.leachabilityRisk === 'HIGH' ? 'text-rose-400' : 'text-emerald-400'}`}>
                  {aiReport.leachabilityRisk}
                </span>
                <span className="text-[10px] text-slate-400">TCLP Leachability</span>
              </div>
            </div>
          </div>

          {/* Primary Chemical Hazard */}
          <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-xs">
            <div className="flex items-center space-x-1.5 text-rose-300 font-semibold mb-1">
              <AlertTriangle className="w-4 h-4" />
              <span>Primary Environmental & Health Hazard</span>
            </div>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              {aiReport.primaryHazard}
            </p>
          </div>

          {/* Handling Precautions */}
          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono">
              Mandatory SOP Handling Protocols
            </span>
            <ul className="space-y-1.5 text-xs text-slate-400">
              {aiReport.handlingPrecautions.map((item, idx) => (
                <li key={idx} className="flex items-start space-x-2 bg-industrial-850/60 p-2 rounded border border-industrial-800/80">
                  <span className="text-telemetry-cyan font-mono font-bold">{idx + 1}.</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatment Prescription */}
          <div className="p-3 rounded-lg bg-teal-500/10 border border-teal-500/30 text-xs">
            <div className="text-telemetry-teal font-semibold mb-1">
              AI Treatment Prescription
            </div>
            <p className="text-slate-300 text-[11px]">
              {aiReport.recommendedTreatment}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
