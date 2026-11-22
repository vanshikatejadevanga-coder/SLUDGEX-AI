import React, { useState } from 'react';
import {
  BarChart3,
  Download,
  Printer,
  FileSpreadsheet,
  CheckCircle,
  Calendar,
  Layers,
  TrendingDown,
  TrendingUp,
  Leaf,
  DollarSign,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from 'recharts';

export const ReportsModule: React.FC = () => {
  const [selectedMonth, setSelectedMonth] = useState('November 2026');

  // Simulated 30-day historical audit data points
  const monthlyData = [
    { week: 'Week 1', throughputM3: 6800, dryTonnes: 1020, opexInrK: 320, compliance: 96 },
    { week: 'Week 2', throughputM3: 7200, dryTonnes: 1150, opexInrK: 345, compliance: 94 },
    { week: 'Week 3', throughputM3: 6950, dryTonnes: 1080, opexInrK: 310, compliance: 98 },
    { week: 'Week 4', throughputM3: 7400, dryTonnes: 1190, opexInrK: 330, compliance: 95 },
  ];

  const handleExportCsv = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      'Period,Throughput_m3,Dry_Solids_Tonnes,Chemical_OPEX_INR_k,KSPCB_Compliance_Score\n' +
      monthlyData.map((d) => `${d.week},${d.throughputM3},${d.dryTonnes},${d.opexInrK},${d.compliance}%`).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `SLUDGEX_KSPCB_Audit_${selectedMonth.replace(' ', '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-industrial-900 p-4 rounded-xl border border-industrial-800">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-bold tracking-tight text-white">
              Reports & Environmental Analytics
            </h1>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-teal-500/15 text-telemetry-teal border border-teal-500/30">
              Audit-Ready Intelligence
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Aggregated operational throughput, KSPCB statutory returns (Form 4), chemical cost accounting, and ESG carbon offsets.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-2">
          <button
            onClick={handleExportCsv}
            className="flex items-center space-x-1.5 px-3 py-2 rounded-lg bg-industrial-850 hover:bg-industrial-800 text-slate-200 border border-industrial-700 text-xs font-mono transition-colors"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-telemetry-cyan" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={() => window.print()}
            className="flex items-center space-x-1.5 px-3 py-2 rounded-lg bg-teal-500/20 hover:bg-teal-500/30 text-telemetry-teal border border-teal-500/40 text-xs font-mono font-medium transition-all"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Executive Dossier</span>
          </button>
        </div>
      </div>

      {/* Monthly Audit Pack Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 font-mono">
        <div className="p-4 rounded-xl bg-industrial-900 border border-industrial-800">
          <span className="text-[10px] text-slate-400 uppercase block">Total Slurry Treated</span>
          <div className="text-2xl font-bold text-white mt-1">28,350 m³</div>
          <div className="text-[10px] text-telemetry-cyan mt-1">~4,440 Metric Dry Tonnes</div>
        </div>

        <div className="p-4 rounded-xl bg-industrial-900 border border-industrial-800">
          <span className="text-[10px] text-slate-400 uppercase block">KSPCB Compliance Grade</span>
          <div className="text-2xl font-bold text-emerald-400 mt-1">95.8%</div>
          <div className="text-[10px] text-slate-400 mt-1">Zero Statutory Violations</div>
        </div>

        <div className="p-4 rounded-xl bg-industrial-900 border border-industrial-800">
          <span className="text-[10px] text-slate-400 uppercase block">Polymer OPEX Saved</span>
          <div className="text-2xl font-bold text-amber-400 mt-1">₹1,84,200</div>
          <div className="text-[10px] text-slate-400 mt-1">AI Closed-loop Dosing</div>
        </div>

        <div className="p-4 rounded-xl bg-industrial-900 border border-industrial-800">
          <span className="text-[10px] text-slate-400 uppercase block">Carbon Abatement</span>
          <div className="text-2xl font-bold text-telemetry-teal mt-1">142.5 tCO₂e</div>
          <div className="text-[10px] text-slate-400 mt-1">Diverted from Landfill</div>
        </div>
      </div>

      {/* Throughput & Cost Trend Chart */}
      <div className="bg-industrial-900 rounded-xl p-5 border border-industrial-800 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">
              Weekly Mass Throughput & Conditioning Chemical Expenditure
            </h3>
            <p className="text-xs text-slate-400">Monthly audit tracking across active CETP operations</p>
          </div>
          <span className="text-[10px] font-mono text-amber-400">[SIMULATED AUDIT BENCHMARKS]</span>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid stroke="#1E293B" strokeDasharray="3 3" />
              <XAxis dataKey="week" stroke="#475569" tick={{ fontSize: 10, fill: '#64748B' }} />
              <YAxis stroke="#475569" tick={{ fontSize: 10, fill: '#64748B' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0F172A',
                  borderColor: '#1E293B',
                  borderRadius: '8px',
                  fontSize: '12px',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
              <Bar dataKey="dryTonnes" name="Dry Solids (Tonnes)" fill="#14B8A6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="opexInrK" name="OPEX (₹ Thousands)" fill="#06B6D4" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Statutory Form 4 Annual Log Preview */}
      <div className="bg-industrial-900 rounded-xl p-5 border border-industrial-800 space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-industrial-800">
          <h3 className="text-xs font-semibold text-slate-200 uppercase font-mono">
            KSPCB Form 4 — Annual Returns of Hazardous Waste Disposal Record
          </h3>
          <span className="text-[10px] font-mono text-emerald-400">Automated Filing Generator</span>
        </div>

        <div className="overflow-x-auto text-xs font-mono">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-industrial-800 text-slate-400 uppercase text-[10px]">
                <th className="py-2 px-3">Category Code</th>
                <th className="py-2 px-3">Description of Waste</th>
                <th className="py-2 px-3">Quantity (Tonnes)</th>
                <th className="py-2 px-3">Disposal Method</th>
                <th className="py-2 px-3">Destination Facility</th>
                <th className="py-2 px-3 text-right">Filing Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-industrial-800/60 text-slate-300">
              <tr className="hover:bg-industrial-850/40">
                <td className="py-2.5 px-3 font-bold text-white">Sched II - 35.3</td>
                <td className="py-2.5 px-3">Chemical Sludge from ETP (Peenya)</td>
                <td className="py-2.5 px-3">48.2 t</td>
                <td className="py-2.5 px-3">Secure Landfill (TSDF)</td>
                <td className="py-2.5 px-3 text-slate-400">Dobbaspet TSDF</td>
                <td className="py-2.5 px-3 text-right text-emerald-400">VERIFIED</td>
              </tr>
              <tr className="hover:bg-industrial-850/40">
                <td className="py-2.5 px-3 font-bold text-white">Sched II - 35.1</td>
                <td className="py-2.5 px-3">Biological Sludge (Doddaballapur)</td>
                <td className="py-2.5 px-3">124.0 t</td>
                <td className="py-2.5 px-3">Cement Co-processing</td>
                <td className="py-2.5 px-3 text-slate-400">Bagalkot Cement</td>
                <td className="py-2.5 px-3 text-right text-emerald-400">VERIFIED</td>
              </tr>
              <tr className="hover:bg-industrial-850/40">
                <td className="py-2.5 px-3 font-bold text-white">Sched II - 35.2</td>
                <td className="py-2.5 px-3">Heavy Metal Sludge (Bommasandra)</td>
                <td className="py-2.5 px-3">31.5 t</td>
                <td className="py-2.5 px-3">Pre-treatment & Pyrometallurgy</td>
                <td className="py-2.5 px-3 text-slate-400">Bidadi Hub</td>
                <td className="py-2.5 px-3 text-right text-amber-400">PENDING RECEIPT</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
