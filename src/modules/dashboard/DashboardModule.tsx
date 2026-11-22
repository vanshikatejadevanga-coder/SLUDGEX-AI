import React, { useState, useEffect } from 'react';
import { PlantFacility } from '../../data/demoPlants';
import { PlantTelemetry, TelemetryAlert } from '../../types/telemetry';
import { mockTelemetry } from '../../services/mockTelemetry';
import { MetricCard } from '../../components/common/MetricCard';
import { StatusChip } from '../../components/common/StatusChip';
import {
  Droplets,
  Activity,
  Flame,
  Zap,
  Gauge,
  Layers,
  RotateCw,
  AlertCircle,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';

interface DashboardProps {
  plant: PlantFacility;
}

interface TelemetryPoint {
  time: string;
  moisture: number;
  inflow: number;
  power: number;
}

export const DashboardModule: React.FC<DashboardProps> = ({ plant }) => {
  const [telemetry, setTelemetry] = useState<PlantTelemetry>(mockTelemetry.getCurrentTelemetry());
  const [alerts, setAlerts] = useState<TelemetryAlert[]>([]);
  const [history, setHistory] = useState<TelemetryPoint[]>(() => {
    // 10 initial demo data points
    return Array.from({ length: 12 }, (_, i) => {
      const d = new Date(Date.now() - (12 - i) * 15000);
      return {
        time: d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        moisture: +(63.5 + Math.sin(i * 0.4) * 2.1).toFixed(1),
        inflow: +(21.0 + Math.cos(i * 0.3) * 1.8).toFixed(1),
        power: +(140 + Math.sin(i * 0.2) * 4).toFixed(1),
      };
    });
  });

  useEffect(() => {
    const unsubTelemetry = mockTelemetry.subscribe((data) => {
      setTelemetry(data);
      setHistory((prev) => {
        const next = [
          ...prev.slice(-17),
          {
            time: new Date(data.timestamp).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
            }),
            moisture: data.cakeMoisturePercent,
            inflow: data.inflowRateM3h,
            power: data.powerDrawKw,
          },
        ];
        return next;
      });
    });

    const unsubAlerts = mockTelemetry.subscribeAlerts(setAlerts);

    return () => {
      unsubTelemetry();
      unsubAlerts();
    };
  }, []);

  return (
    <div className="space-y-6">
      {/* Top Banner & Cluster Subtitle */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-industrial-900 p-4 rounded-xl border border-industrial-800">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-bold tracking-tight text-white">{plant.name}</h1>
            <StatusChip
              label={plant.operationalStatus}
              variant={plant.operationalStatus === 'OPTIMAL' ? 'success' : 'warning'}
              pulse
            />
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Cluster: <span className="text-telemetry-cyan font-mono">{plant.cluster}</span> • Daily
            Throughput:{' '}
            <span className="font-mono text-slate-200">
              {plant.currentThroughputM3Day} / {plant.capacityM3Day} m³/day
            </span>
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <div className="text-right">
            <span className="text-[10px] font-mono text-slate-400 uppercase block">
              Dewatering Efficiency
            </span>
            <span className="text-sm font-mono font-bold text-telemetry-teal">
              {telemetry.cakeDrySolidsPercent}% Dry Cake
            </span>
          </div>
          <div className="h-8 w-px bg-industrial-800 mx-1" />
          <div className="text-right">
            <span className="text-[10px] font-mono text-slate-400 uppercase block">
              Filtrate Turbidity
            </span>
            <span className="text-sm font-mono font-bold text-telemetry-cyan">
              {telemetry.filtrateTurbidityNtu} NTU
            </span>
          </div>
        </div>
      </div>

      {/* Primary Key Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard
          title="Sludge Feed Rate"
          value={telemetry.inflowRateM3h}
          unit="m³/h"
          icon={Droplets}
          accentColor="cyan"
          change="+1.4%"
          changeDirection="up"
          targetInfo="Nominal 18.0 - 24.0 m³/h"
        />
        <MetricCard
          title="Cake Moisture"
          value={telemetry.cakeMoisturePercent}
          unit="%"
          icon={Layers}
          accentColor={telemetry.cakeMoisturePercent > 68 ? 'rose' : 'teal'}
          change="-0.8%"
          changeDirection="down"
          targetInfo="KSPCB Limit < 65% for transport"
        />
        <MetricCard
          title="Polymer Dosing"
          value={telemetry.polymerDosingRateLh}
          unit="L/h"
          icon={Activity}
          accentColor="amber"
          change="AI Optimized"
          changeDirection="neutral"
          targetInfo="Cationic PAM (0.15% Sol.)"
        />
        <MetricCard
          title="Plant Energy Draw"
          value={telemetry.powerDrawKw}
          unit="kW"
          icon={Zap}
          accentColor="emerald"
          change="78 kWh/tDS"
          changeDirection="down"
          targetInfo="Specific Energy Index"
        />
      </div>

      {/* Real-time Telemetry Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Cake Moisture Real-Time Trend */}
        <div className="bg-industrial-900 rounded-xl p-4 border border-industrial-800">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-200">
                Cake Moisture Stream vs. Statutory Transport Threshold
              </h3>
              <p className="text-xs text-slate-400">
                Live simulated sensor readings at Belt Filter Press discharge
              </p>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-industrial-850 text-telemetry-teal border border-telemetry-teal/30">
              Target &lt; 65%
            </span>
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={history} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="moistureGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14B8A6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#14B8A6" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#475569" tick={{ fontSize: 10, fill: '#64748B' }} />
                <YAxis domain={[50, 80]} stroke="#475569" tick={{ fontSize: 10, fill: '#64748B' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    borderColor: '#1E293B',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                  itemStyle={{ color: '#2DD4BF' }}
                />
                <Area
                  type="monotone"
                  dataKey="moisture"
                  stroke="#14B8A6"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#moistureGradient)"
                  name="Moisture %"
                  isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Feed Flow & Electrical Power Demand */}
        <div className="bg-industrial-900 rounded-xl p-4 border border-industrial-800">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-200">
                Raw Slurry Feed vs. Electromotive Demand
              </h3>
              <p className="text-xs text-slate-400">
                Correlating pump volumetric flow (m³/h) and total motor draw (kW)
              </p>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-industrial-850 text-telemetry-cyan border border-telemetry-cyan/30">
              Optimal Ratio
            </span>
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={history} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="time" stroke="#475569" tick={{ fontSize: 10, fill: '#64748B' }} />
                <YAxis stroke="#475569" tick={{ fontSize: 10, fill: '#64748B' }} />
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
                  dataKey="inflow"
                  stroke="#06B6D4"
                  strokeWidth={2}
                  dot={false}
                  name="Inflow (m³/h)"
                  isAnimationActive={false}
                />
                <Line
                  type="monotone"
                  dataKey="power"
                  stroke="#F59E0B"
                  strokeWidth={1.5}
                  dot={false}
                  name="Power (kW)"
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Equipment Status & Simulated Telemetry Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Equipment Status HUD */}
        <div className="lg:col-span-2 bg-industrial-900 rounded-xl p-4 border border-industrial-800">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-slate-200">Dewatering Train Equipment HUD</h3>
            <span className="text-xs text-slate-400 font-mono">5 Units Active</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            <div className="p-3 rounded-lg bg-industrial-850 border border-industrial-800">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                <span>Lamella Clarifier</span>
                <span className="text-emerald-400 font-mono">ONLINE</span>
              </div>
              <div className="text-base font-bold font-mono text-slate-100">
                {telemetry.thickenerTorquePercent}%
              </div>
              <div className="text-[11px] text-slate-500">Rake Drive Torque (Normal)</div>
            </div>

            <div className="p-3 rounded-lg bg-industrial-850 border border-industrial-800">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                <span>Decanter Centrifuge</span>
                <span className="text-emerald-400 font-mono">RUNNING</span>
              </div>
              <div className="text-base font-bold font-mono text-slate-100">
                {telemetry.centrifugeSpeedRpm} RPM
              </div>
              <div className="text-[11px] text-slate-500">Bowl G-Force: 2,420 G</div>
            </div>

            <div className="p-3 rounded-lg bg-industrial-850 border border-industrial-800">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                <span>Belt Filter Press</span>
                <span
                  className={`font-mono ${
                    telemetry.beltPressPressureBar > 7.0 ? 'text-rose-400' : 'text-emerald-400'
                  }`}
                >
                  {telemetry.beltPressPressureBar > 7.0 ? 'WARN' : 'ONLINE'}
                </span>
              </div>
              <div className="text-base font-bold font-mono text-slate-100">
                {telemetry.beltPressPressureBar} bar
              </div>
              <div className="text-[11px] text-slate-500">Belt Tensioning Rollers</div>
            </div>

            <div className="p-3 rounded-lg bg-industrial-850 border border-industrial-800">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                <span>Thermal Dryer Chamber</span>
                <span className="text-emerald-400 font-mono">HEATING</span>
              </div>
              <div className="text-base font-bold font-mono text-slate-100">
                {telemetry.thermalDryerTempC} °C
              </div>
              <div className="text-[11px] text-slate-500">Low-temp Condensate Air</div>
            </div>

            <div className="p-3 rounded-lg bg-industrial-850 border border-industrial-800">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                <span>Polymer Dosing Skid</span>
                <span className="text-emerald-400 font-mono">AUTO</span>
              </div>
              <div className="text-base font-bold font-mono text-slate-100">
                {telemetry.polymerDosingRateLh} L/h
              </div>
              <div className="text-[11px] text-slate-500">Zeta Potential Target: -2 mV</div>
            </div>

            <div className="p-3 rounded-lg bg-industrial-850 border border-industrial-800">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                <span>Odor Scrubber Column</span>
                <span className="text-emerald-400 font-mono">STABLE</span>
              </div>
              <div className="text-base font-bold font-mono text-slate-100">
                pH {telemetry.scrubberPh}
              </div>
              <div className="text-[11px] text-slate-500">H₂S & Mercaptan Neutralizer</div>
            </div>
          </div>
        </div>

        {/* Real-time Alerts Ticker */}
        <div className="bg-industrial-900 rounded-xl p-4 border border-industrial-800 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-1.5">
              <AlertCircle className="w-4 h-4 text-amber-400" />
              <h3 className="text-sm font-semibold text-slate-200">Simulated Alerts Ticker</h3>
            </div>
            <span className="text-[10px] font-mono text-slate-500">Auto-Refreshed</span>
          </div>

          <div className="space-y-2.5 overflow-y-auto max-h-72 flex-1 pr-1">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={`p-3 rounded-lg border text-xs ${
                  alert.severity === 'CRITICAL'
                    ? 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                    : alert.severity === 'WARNING'
                    ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                    : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold">{alert.parameter}</span>
                  <span className="font-mono text-[10px] opacity-75">{alert.timestamp}</span>
                </div>
                <p className="text-slate-300 text-[11px] leading-relaxed mb-1.5">
                  {alert.message}
                </p>
                <div className="text-[10px] text-slate-400 flex items-center space-x-1 bg-industrial-950/40 p-1.5 rounded">
                  <span className="text-telemetry-cyan font-medium">Action:</span>
                  <span className="truncate">{alert.suggestedAction}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
