import React, { useState } from 'react';
import {
  FlaskConical,
  Sparkles,
  TrendingDown,
  Layers,
  DollarSign,
  Activity,
  CheckCircle,
  BarChart,
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';

export const TreatmentModule: React.FC = () => {
  const [feedTss, setFeedTss] = useState<number>(35); // g/L
  const [feedRate, setFeedRate] = useState<number>(20); // m3/h
  const [organicFraction, setOrganicFraction] = useState<number>(65); // %
  const [polymerType, setPolymerType] = useState<'cationic' | 'ferric' | 'dual'>('cationic');

  // Realistic engineering calculations
  // High organic sludge requires higher cationic PAM dosage
  const baseDoseFactor = polymerType === 'cationic' ? 4.2 : polymerType === 'dual' ? 5.8 : 8.5; // kg/tonne DS
  const calculatedDosingRateKgTds = +(baseDoseFactor * (organicFraction / 60)).toFixed(2);
  const drySolidsTonsPerHour = +((feedRate * feedTss) / 1000).toFixed(2);
  const hourlyChemicalConsumptionKg = +(drySolidsTonsPerHour * calculatedDosingRateKgTds).toFixed(2);
  const chemicalCostPerKg = polymerType === 'cationic' ? 240 : 65; // INR / kg
  const hourlyCostInr = Math.round(hourlyChemicalConsumptionKg * chemicalCostPerKg);
  const predictedMoisture = polymerType === 'dual' ? 61.5 : polymerType === 'cationic' ? 63.8 : 67.2;

  // Dosing curve data points (Polymer dose vs Cake Moisture %)
  const dosingCurveData = [
    { dose: 2.0, moisture: 74.2, cost: 2.0 * chemicalCostPerKg },
    { dose: 3.0, moisture: 69.5, cost: 3.0 * chemicalCostPerKg },
    { dose: 4.0, moisture: 65.1, cost: 4.0 * chemicalCostPerKg },
    { dose: 5.0, moisture: 62.8, cost: 5.0 * chemicalCostPerKg },
    { dose: 6.0, moisture: 61.4, cost: 6.0 * chemicalCostPerKg },
    { dose: 7.0, moisture: 60.9, cost: 7.0 * chemicalCostPerKg }, // Diminishing returns
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-industrial-900 p-4 rounded-xl border border-industrial-800">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-bold tracking-tight text-white">
              Treatment Intelligence & Polymer Dosing Optimizer
            </h1>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-teal-500/15 text-telemetry-teal border border-teal-500/30">
              Colloidal Physics & AI
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Dynamic zeta-potential neutralizing optimizer to minimize chemical OPEX while maximizing cake dryness.
          </p>
        </div>
      </div>

      {/* Main Grid: Dosing Parameters + Real-time Outcome */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Controls Column */}
        <div className="lg:col-span-5 bg-industrial-900 rounded-xl p-5 border border-industrial-800 space-y-4">
          <h3 className="text-sm font-semibold text-slate-200 uppercase font-mono">
            Process Feed Parameters
          </h3>

          {/* Feed TSS Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Slurry Total Suspended Solids (TSS)</span>
              <span className="font-mono text-telemetry-cyan font-bold">{feedTss} g/L</span>
            </div>
            <input
              type="range"
              min={15}
              max={60}
              value={feedTss}
              onChange={(e) => setFeedTss(Number(e.target.value))}
              className="w-full accent-telemetry-cyan cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>15 g/L (Dilute)</span>
              <span>60 g/L (Thickened)</span>
            </div>
          </div>

          {/* Feed Flow Rate Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Inflow Volumetric Feed</span>
              <span className="font-mono text-telemetry-cyan font-bold">{feedRate} m³/h</span>
            </div>
            <input
              type="range"
              min={5}
              max={40}
              value={feedRate}
              onChange={(e) => setFeedRate(Number(e.target.value))}
              className="w-full accent-telemetry-cyan cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>5 m³/h</span>
              <span>40 m³/h</span>
            </div>
          </div>

          {/* Organic Fraction Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Organic Fraction (Volatile Solids %)</span>
              <span className="font-mono text-telemetry-teal font-bold">{organicFraction}%</span>
            </div>
            <input
              type="range"
              min={20}
              max={85}
              value={organicFraction}
              onChange={(e) => setOrganicFraction(Number(e.target.value))}
              className="w-full accent-telemetry-teal cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>20% (Inorganic/Mineral)</span>
              <span>85% (Active Biosludge)</span>
            </div>
          </div>

          {/* Chemical Conditioning Agent */}
          <div className="space-y-1.5 pt-2 border-t border-industrial-800">
            <label className="text-xs text-slate-400 block">Conditioning Formulation</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setPolymerType('cationic')}
                className={`py-2 px-2 rounded text-xs font-mono border transition-all ${
                  polymerType === 'cationic'
                    ? 'bg-telemetry-teal/20 border-telemetry-teal text-telemetry-teal font-bold'
                    : 'bg-industrial-850 border-industrial-800 text-slate-400'
                }`}
              >
                Cationic PAM
              </button>
              <button
                onClick={() => setPolymerType('ferric')}
                className={`py-2 px-2 rounded text-xs font-mono border transition-all ${
                  polymerType === 'ferric'
                    ? 'bg-telemetry-teal/20 border-telemetry-teal text-telemetry-teal font-bold'
                    : 'bg-industrial-850 border-industrial-800 text-slate-400'
                }`}
              >
                FeCl₃ Coagulant
              </button>
              <button
                onClick={() => setPolymerType('dual')}
                className={`py-2 px-2 rounded text-xs font-mono border transition-all ${
                  polymerType === 'dual'
                    ? 'bg-telemetry-teal/20 border-telemetry-teal text-telemetry-teal font-bold'
                    : 'bg-industrial-850 border-industrial-800 text-slate-400'
                }`}
              >
                Dual PAM + PAC
              </button>
            </div>
          </div>
        </div>

        {/* Intelligence Outputs Column */}
        <div className="lg:col-span-7 bg-industrial-900 rounded-xl p-5 border border-industrial-800 space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-industrial-800">
            <div>
              <h3 className="text-sm font-bold text-white uppercase font-mono">
                Prescribed Conditioning Targets
              </h3>
              <p className="text-xs text-slate-400">Calculated via empirical flocculation model</p>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-industrial-800 text-amber-400 border border-industrial-700">
              SIMULATED CALCULATIONS
            </span>
          </div>

          {/* Key Output KPIs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
            <div className="p-3 rounded-lg bg-industrial-850 border border-industrial-800">
              <span className="text-[10px] text-slate-400 uppercase block">Optimal Dosage</span>
              <div className="text-lg font-bold text-telemetry-cyan mt-0.5">
                {calculatedDosingRateKgTds}
              </div>
              <span className="text-[10px] text-slate-500">kg / Tonne DS</span>
            </div>

            <div className="p-3 rounded-lg bg-industrial-850 border border-industrial-800">
              <span className="text-[10px] text-slate-400 uppercase block">Cake Moisture</span>
              <div className="text-lg font-bold text-telemetry-teal mt-0.5">
                {predictedMoisture}%
              </div>
              <span className="text-[10px] text-slate-500">KSPCB Safe &lt;65%</span>
            </div>

            <div className="p-3 rounded-lg bg-industrial-850 border border-industrial-800">
              <span className="text-[10px] text-slate-400 uppercase block">Hourly Dry Cake</span>
              <div className="text-lg font-bold text-slate-200 mt-0.5">
                {drySolidsTonsPerHour}
              </div>
              <span className="text-[10px] text-slate-500">tDS / hour</span>
            </div>

            <div className="p-3 rounded-lg bg-industrial-850 border border-industrial-800">
              <span className="text-[10px] text-slate-400 uppercase block">Chemical OPEX</span>
              <div className="text-lg font-bold text-amber-400 mt-0.5">
                ₹{hourlyCostInr.toLocaleString()}
              </div>
              <span className="text-[10px] text-slate-500">₹/hr operating cost</span>
            </div>
          </div>

          {/* Dosing vs Moisture Curve */}
          <div className="bg-industrial-850 rounded-xl p-4 border border-industrial-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-200">
                Dosage vs. Cake Moisture vs. Cost Curve
              </span>
              <span className="text-[10px] font-mono text-telemetry-teal">
                Optimum: ~4.5 kg/tDS
              </span>
            </div>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={dosingCurveData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid stroke="#1E293B" strokeDasharray="3 3" />
                  <XAxis dataKey="dose" stroke="#475569" tick={{ fontSize: 10, fill: '#64748B' }} unit=" kg" />
                  <YAxis domain={[55, 80]} stroke="#475569" tick={{ fontSize: 10, fill: '#64748B' }} unit="%" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0F172A',
                      borderColor: '#1E293B',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="moisture"
                    stroke="#14B8A6"
                    strokeWidth={2}
                    name="Cake Moisture %"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
