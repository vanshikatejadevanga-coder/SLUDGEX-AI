import React, { useState } from 'react';
import {
  SlidersHorizontal,
  TrendingDown,
  Truck,
  Leaf,
  DollarSign,
  Zap,
  Calculator,
  RotateCcw,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

export const SimulatorModule: React.FC = () => {
  const [dailySludgeTonnes, setDailySludgeTonnes] = useState<number>(50); // wet tons / day
  const [haulageDistanceKm, setHaulageDistanceKm] = useState<number>(65); // km to TSDF/Kiln
  const [transportCostPerKmTon, setTransportCostPerKmTon] = useState<number>(8.5); // INR/km-ton
  const [electricityTariffInr, setElectricityTariffInr] = useState<number>(7.2); // INR/kWh

  // Technology Presets
  const techOptions = [
    {
      id: 'centrifuge',
      name: 'Decanter Centrifuge Only',
      cakeMoisture: 72,
      energyKwhTon: 35,
      capexInrLakhs: 45,
    },
    {
      id: 'belt_press',
      name: 'High-Pressure Belt Press',
      cakeMoisture: 62,
      energyKwhTon: 22,
      capexInrLakhs: 60,
    },
    {
      id: 'thermal_dryer',
      name: 'Belt Press + Low-Temp Thermal Dryer',
      cakeMoisture: 15,
      energyKwhTon: 110,
      capexInrLakhs: 140,
    },
  ];

  // Calculate comparisons
  const simulationResults = techOptions.map((tech) => {
    // 50 wet tonnes at 85% initial moisture contains 7.5 dry tonnes
    const dryTonnes = dailySludgeTonnes * 0.15;
    // Final wet mass = dryTonnes / (1 - moisture/100)
    const finalWetTonnesPerDay = +(dryTonnes / (1 - tech.cakeMoisture / 100)).toFixed(1);
    const truckloadsPerMonth = Math.ceil((finalWetTonnesPerDay * 30) / 10); // 10 ton per tipper truck
    const monthlyHaulageCostInr = Math.round(
      finalWetTonnesPerDay * 30 * haulageDistanceKm * transportCostPerKmTon
    );
    const monthlyPowerCostInr = Math.round(
      finalWetTonnesPerDay * 30 * tech.energyKwhTon * electricityTariffInr
    );
    const totalMonthlyOpexInr = monthlyHaulageCostInr + monthlyPowerCostInr;
    // Carbon footprint (transport diesel: 0.15 kg CO2/t-km + grid electricity: 0.82 kg CO2/kWh)
    const monthlyTransportCO2e = (finalWetTonnesPerDay * 30 * haulageDistanceKm * 0.15) / 1000;
    const monthlyPowerCO2e = (finalWetTonnesPerDay * 30 * tech.energyKwhTon * 0.82) / 1000;
    const totalAnnualCO2eTonnes = +((monthlyTransportCO2e + monthlyPowerCO2e) * 12).toFixed(1);

    return {
      name: tech.name.split(' ')[0] + ' ' + (tech.name.split(' ')[1] || ''),
      finalWeight: finalWetTonnesPerDay,
      truckloads: truckloadsPerMonth,
      haulageCost: Math.round(monthlyHaulageCostInr / 1000), // in Thousands INR
      powerCost: Math.round(monthlyPowerCostInr / 1000),
      totalOpex: Math.round(totalMonthlyOpexInr / 1000),
      annualCO2e: totalAnnualCO2eTonnes,
      cakeMoisture: tech.cakeMoisture,
    };
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-industrial-900 p-4 rounded-xl border border-industrial-800">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-bold tracking-tight text-white">
              What-if Scenario & Trade-off Simulator
            </h1>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-telemetry-cyan/15 text-telemetry-cyan border border-telemetry-cyan/30">
              Techno-Economic & Carbon Model
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Simulate operational trade-offs between thermal drying, mechanical pressing, logistics haulage costs, and carbon abatement.
          </p>
        </div>
      </div>

      {/* Main Grid: Knobs + Simulation Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Controls Column */}
        <div className="lg:col-span-4 bg-industrial-900 rounded-xl p-5 border border-industrial-800 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-industrial-800">
            <h3 className="text-xs font-semibold text-slate-200 uppercase font-mono">
              Scenario Variables
            </h3>
            <span className="text-[10px] font-mono text-slate-400">Interactive Knobs</span>
          </div>

          {/* Daily Generation Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Raw Sludge Generation</span>
              <span className="font-mono text-telemetry-cyan font-bold">{dailySludgeTonnes} t/day</span>
            </div>
            <input
              type="range"
              min={10}
              max={150}
              value={dailySludgeTonnes}
              onChange={(e) => setDailySludgeTonnes(Number(e.target.value))}
              className="w-full accent-telemetry-cyan cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>10 Tonnes/day</span>
              <span>150 Tonnes/day</span>
            </div>
          </div>

          {/* Haulage Distance Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Haulage Transit Distance</span>
              <span className="font-mono text-telemetry-teal font-bold">{haulageDistanceKm} km</span>
            </div>
            <input
              type="range"
              min={15}
              max={250}
              value={haulageDistanceKm}
              onChange={(e) => setHaulageDistanceKm(Number(e.target.value))}
              className="w-full accent-telemetry-teal cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>15 km (Local CETP)</span>
              <span>250 km (Bagalkot Cement)</span>
            </div>
          </div>

          {/* Transport Tariff Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Freight Cost Tariff</span>
              <span className="font-mono text-amber-400 font-bold">₹{transportCostPerKmTon} / t-km</span>
            </div>
            <input
              type="range"
              min={5}
              max={15}
              step={0.5}
              value={transportCostPerKmTon}
              onChange={(e) => setTransportCostPerKmTon(Number(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>

          {/* Electricity Tariff */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Grid Power Tariff</span>
              <span className="font-mono text-emerald-400 font-bold">₹{electricityTariffInr} / kWh</span>
            </div>
            <input
              type="range"
              min={5.0}
              max={11.0}
              step={0.2}
              value={electricityTariffInr}
              onChange={(e) => setElectricityTariffInr(Number(e.target.value))}
              className="w-full accent-emerald-400 cursor-pointer"
            />
            <div className="text-[10px] text-slate-500 font-mono text-right">BESCOM Industrial HT Tariff</div>
          </div>
        </div>

        {/* Results Column */}
        <div className="lg:col-span-8 bg-industrial-900 rounded-xl p-5 border border-industrial-800 space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-industrial-800">
            <div>
              <h3 className="text-sm font-bold text-white uppercase font-mono">
                Comparative Technology Matrix
              </h3>
              <p className="text-xs text-slate-400">Evaluating 3 dewatering paradigms under current scenario</p>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-industrial-800 text-amber-400 border border-industrial-700">
              SIMULATED ECONOMIC MODEL
            </span>
          </div>

          {/* Monthly OPEX Chart */}
          <div className="bg-industrial-850 rounded-xl p-4 border border-industrial-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-200">
                Monthly OPEX Breakdown (Thousands ₹)
              </span>
              <span className="text-[10px] font-mono text-telemetry-cyan">
                Haulage vs Electrical Drying
              </span>
            </div>
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={simulationResults} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <XAxis dataKey="name" stroke="#475569" tick={{ fontSize: 10, fill: '#64748B' }} />
                  <YAxis stroke="#475569" tick={{ fontSize: 10, fill: '#64748B' }} unit="k ₹" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0F172A',
                      borderColor: '#1E293B',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
                  <Bar dataKey="haulageCost" name="Haulage Freight (₹k)" fill="#06B6D4" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="powerCost" name="Power OPEX (₹k)" fill="#F59E0B" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Key Simulation Insights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
            <div className="p-3 rounded-lg bg-industrial-850 border border-industrial-800">
              <div className="flex items-center space-x-1.5 text-telemetry-teal mb-1">
                <Truck className="w-4 h-4" />
                <span className="font-bold">Truckload Reduction</span>
              </div>
              <div className="text-lg font-bold text-slate-100">
                {simulationResults[0].truckloads - simulationResults[2].truckloads} Trips / mo
              </div>
              <div className="text-[10px] text-slate-400">
                Thermal drying cuts road trips from {simulationResults[0].truckloads} to {simulationResults[2].truckloads}
              </div>
            </div>

            <div className="p-3 rounded-lg bg-industrial-850 border border-industrial-800">
              <div className="flex items-center space-x-1.5 text-emerald-400 mb-1">
                <Leaf className="w-4 h-4" />
                <span className="font-bold">Carbon Offset</span>
              </div>
              <div className="text-lg font-bold text-slate-100">
                {Math.max(0, Math.round(simulationResults[0].annualCO2e - simulationResults[1].annualCO2e))} tCO₂e / yr
              </div>
              <div className="text-[10px] text-slate-400">
                Fewer diesel logistics trips across Karnataka corridors
              </div>
            </div>

            <div className="p-3 rounded-lg bg-industrial-850 border border-industrial-800">
              <div className="flex items-center space-x-1.5 text-telemetry-cyan mb-1">
                <DollarSign className="w-4 h-4" />
                <span className="font-bold">Net Monthly Delta</span>
              </div>
              <div className="text-lg font-bold text-slate-100">
                ₹{Math.abs(simulationResults[0].totalOpex - simulationResults[1].totalOpex).toLocaleString()}k
              </div>
              <div className="text-[10px] text-slate-400">
                High-pressure belt press operational advantage
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
