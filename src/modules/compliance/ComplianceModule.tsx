import React, { useState } from 'react';
import { KSPCB_HAZARDOUS_LIMITS } from '../../services/kspcbStandards';
import { DEMO_SLUDGE_BATCHES } from '../../data/demoBatches';
import { StatusChip } from '../../components/common/StatusChip';
import {
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  FileCheck,
  Scale,
  ExternalLink,
  Info,
  CheckCircle,
  XCircle,
} from 'lucide-react';

export const ComplianceModule: React.FC = () => {
  const [selectedBatchId, setSelectedBatchId] = useState<string>(DEMO_SLUDGE_BATCHES[0].id);
  const activeBatch = DEMO_SLUDGE_BATCHES.find((b) => b.id === selectedBatchId) || DEMO_SLUDGE_BATCHES[0];

  // Evaluate compliance parameters
  const complianceChecks = [
    {
      key: 'chromium',
      name: 'Hexavalent Chromium (Cr VI)',
      symbol: 'Cr⁶⁺',
      value: activeBatch.heavyMetals.chromium,
      limit: KSPCB_HAZARDOUS_LIMITS.chromium_hexavalent.maxPermissibleLimitPpm,
      unit: 'ppm',
      rule: 'KSPCB Schedule II Class A',
    },
    {
      key: 'lead',
      name: 'Lead Content',
      symbol: 'Pb',
      value: activeBatch.heavyMetals.lead,
      limit: KSPCB_HAZARDOUS_LIMITS.lead.maxPermissibleLimitPpm,
      unit: 'ppm',
      rule: 'HW Rules 2016 Class B',
    },
    {
      key: 'cadmium',
      name: 'Cadmium Content',
      symbol: 'Cd',
      value: activeBatch.heavyMetals.cadmium,
      limit: KSPCB_HAZARDOUS_LIMITS.cadmium.maxPermissibleLimitPpm,
      unit: 'ppm',
      rule: 'CPCB Toxic Limits',
    },
    {
      key: 'nickel',
      name: 'Nickel Content',
      symbol: 'Ni',
      value: activeBatch.heavyMetals.nickel,
      limit: KSPCB_HAZARDOUS_LIMITS.nickel.maxPermissibleLimitPpm,
      unit: 'ppm',
      rule: 'KSPCB Heavy Metal Rule',
    },
    {
      key: 'moisture',
      name: 'Transport Cake Moisture',
      symbol: 'H₂O',
      value: activeBatch.currentMoisturePercent,
      limit: 65.0,
      unit: '%',
      rule: 'KSPCB Landfill Transport Norm (<65%)',
    },
  ];

  const violations = complianceChecks.filter((c) => c.value > c.limit);
  const complianceScore = Math.round(((complianceChecks.length - violations.length) / complianceChecks.length) * 100);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-industrial-900 p-4 rounded-xl border border-industrial-800">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-bold tracking-tight text-white">
              KSPCB Compliance Guardian
            </h1>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
              Karnataka Hazardous Waste Rules 2016
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time threshold validation, CPCB Red Category limits, and statutory landfill & co-processing guards.
          </p>
        </div>

        {/* Batch Picker */}
        <div className="flex items-center space-x-2 bg-industrial-850 px-3 py-1.5 rounded-lg border border-industrial-700/60">
          <Scale className="w-4 h-4 text-telemetry-cyan" />
          <div className="text-left">
            <label className="text-[10px] text-slate-400 font-mono uppercase block leading-none">
              Evaluating Batch
            </label>
            <select
              value={selectedBatchId}
              onChange={(e) => setSelectedBatchId(e.target.value)}
              className="bg-transparent text-xs font-medium text-slate-200 outline-none cursor-pointer pr-2 font-mono"
            >
              {DEMO_SLUDGE_BATCHES.map((b) => (
                <option key={b.id} value={b.id} className="bg-industrial-900 text-slate-200">
                  {b.batchNumber} ({b.cluster.split(' ')[0]})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Audit Readiness Score + Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Compliance Score Gauge */}
        <div className="bg-industrial-900 rounded-xl p-4 border border-industrial-800 flex items-center space-x-4">
          <div className="relative flex items-center justify-center">
            <div className={`h-20 w-20 rounded-full border-4 flex items-center justify-center font-mono text-xl font-bold ${
              complianceScore >= 80 ? 'border-emerald-500 text-emerald-400' : 'border-rose-500 text-rose-400'
            }`}>
              {complianceScore}%
            </div>
          </div>
          <div>
            <div className="text-xs font-mono text-slate-400 uppercase">Audit Preparedness</div>
            <div className="text-sm font-bold text-white mt-0.5">
              {complianceScore === 100 ? 'Full Compliance Verified' : `${violations.length} Exceedances Flagged`}
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              Evaluated against 5 statutory parameters
            </p>
          </div>
        </div>

        {/* Legal Waste Category */}
        <div className="bg-industrial-900 rounded-xl p-4 border border-industrial-800">
          <div className="text-xs font-mono text-slate-400 uppercase mb-1">KSPCB Regulatory Category</div>
          <div className="flex items-center space-x-2">
            <span className={`text-base font-bold font-mono ${activeBatch.category === 'RED_HAZARDOUS' ? 'text-rose-400' : 'text-emerald-400'}`}>
              {activeBatch.category === 'RED_HAZARDOUS' ? 'RED CATEGORY (HAZARDOUS)' : 'NON-HAZARDOUS RECOVERABLE'}
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            Schedule II, Class A hazardous waste classification under Karnataka SPCB notification.
          </p>
        </div>

        {/* Authorized Route */}
        <div className="bg-industrial-900 rounded-xl p-4 border border-industrial-800">
          <div className="text-xs font-mono text-slate-400 uppercase mb-1">Mandated Legal Disposition</div>
          <div className="text-sm font-bold text-telemetry-cyan font-mono truncate">
            {activeBatch.assignedValorizationRoute}
          </div>
          <div className="flex items-center space-x-1.5 text-[11px] text-slate-400 mt-2">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>Form 10 Manifest Logged: {activeBatch.kspcbForm10Manifest}</span>
          </div>
        </div>
      </div>

      {/* Detailed Threshold Table */}
      <div className="bg-industrial-900 rounded-xl p-5 border border-industrial-800 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-200">
            Statutory Threshold Limit Matrix for {activeBatch.batchNumber}
          </h3>
          <span className="text-[10px] font-mono text-amber-400">
            [SIMULATED LAB MEASUREMENTS]
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs font-mono text-left">
            <thead>
              <tr className="border-b border-industrial-800 text-slate-400 uppercase text-[10px]">
                <th className="py-2.5 px-3">Parameter</th>
                <th className="py-2.5 px-3">Measured Value</th>
                <th className="py-2.5 px-3">KSPCB Limit</th>
                <th className="py-2.5 px-3">Variance</th>
                <th className="py-2.5 px-3">Statutory Rule</th>
                <th className="py-2.5 px-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-industrial-800/60">
              {complianceChecks.map((item) => {
                const isViolation = item.value > item.limit;
                const variance = ((item.value - item.limit) / item.limit) * 100;

                return (
                  <tr key={item.key} className={isViolation ? 'bg-rose-500/5' : 'hover:bg-industrial-850/40'}>
                    <td className="py-3 px-3">
                      <span className="font-semibold text-slate-200 block">{item.name}</span>
                      <span className="text-[10px] text-slate-500">{item.symbol}</span>
                    </td>
                    <td className="py-3 px-3 text-slate-100 font-bold">
                      {item.value} {item.unit}
                    </td>
                    <td className="py-3 px-3 text-slate-400">
                      {item.limit} {item.unit}
                    </td>
                    <td className="py-3 px-3">
                      <span className={isViolation ? 'text-rose-400 font-bold' : 'text-emerald-400'}>
                        {variance > 0 ? `+${variance.toFixed(1)}%` : `${variance.toFixed(1)}%`}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-slate-400 text-[11px]">
                      {item.rule}
                    </td>
                    <td className="py-3 px-3 text-right">
                      {isViolation ? (
                        <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded bg-rose-500/15 text-rose-400 border border-rose-500/30 text-[10px]">
                          <XCircle className="w-3 h-3 mr-0.5" />
                          <span>EXCEEDED</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-[10px]">
                          <CheckCircle className="w-3 h-3 mr-0.5" />
                          <span>PASS</span>
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
