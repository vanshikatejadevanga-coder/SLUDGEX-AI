import React, { useState } from 'react';
import { SludgeBatch } from '../../types/sludge';
import { DEMO_SLUDGE_BATCHES } from '../../data/demoBatches';
import { StatusChip } from '../../components/common/StatusChip';
import {
  FileText,
  QrCode,
  ShieldAlert,
  Truck,
  CheckCircle2,
  ExternalLink,
  Printer,
  Sparkles,
  Search,
  Filter,
} from 'lucide-react';

export const PassportModule: React.FC = () => {
  const [batches] = useState<SludgeBatch[]>(DEMO_SLUDGE_BATCHES);
  const [selectedBatch, setSelectedBatch] = useState<SludgeBatch>(DEMO_SLUDGE_BATCHES[0]);
  const [showManifestModal, setShowManifestModal] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredBatches = batches.filter(
    (b) =>
      b.batchNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.facilityName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.cluster.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-industrial-900 p-4 rounded-xl border border-industrial-800">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-bold tracking-tight text-white">
              Sludge Passport & Digital Manifest
            </h1>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-telemetry-cyan/15 text-telemetry-cyan border border-telemetry-cyan/30">
              KSPCB Form 10 Compliant
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            End-to-end chain of custody, heavy metals chemical fingerprint, and verified disposal manifests for Karnataka CETPs.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowManifestModal(true)}
            className="flex items-center space-x-2 px-3.5 py-2 rounded-lg bg-teal-500/20 hover:bg-teal-500/30 text-telemetry-teal border border-teal-500/40 text-xs font-medium transition-all"
          >
            <Printer className="w-4 h-4" />
            <span>Generate KSPCB Form 10</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Batches Table + Passport Detail Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Batches Explorer */}
        <div className="lg:col-span-5 bg-industrial-900 rounded-xl p-4 border border-industrial-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-200">Registered Sludge Batches</h3>
            <span className="text-xs font-mono text-slate-400">
              {filteredBatches.length} Batches
            </span>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search by Batch ID, cluster, or CETP..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-industrial-850 rounded-lg border border-industrial-700 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-telemetry-cyan"
            />
          </div>

          {/* Batches List */}
          <div className="space-y-2.5 overflow-y-auto max-h-[580px] pr-1">
            {filteredBatches.map((batch) => {
              const isSelected = selectedBatch.id === batch.id;
              return (
                <div
                  key={batch.id}
                  onClick={() => setSelectedBatch(batch)}
                  className={`p-3 rounded-lg border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-industrial-850 border-telemetry-cyan shadow-glow-cyan/10'
                      : 'bg-industrial-950/60 border-industrial-800 hover:border-industrial-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-mono font-bold text-slate-100">
                      {batch.batchNumber}
                    </span>
                    <StatusChip
                      label={
                        batch.complianceStatus === 'COMPLIANT'
                          ? 'Compliant'
                          : batch.complianceStatus === 'VIOLATION'
                          ? 'Violation'
                          : 'Warning'
                      }
                      variant={
                        batch.complianceStatus === 'COMPLIANT'
                          ? 'success'
                          : batch.complianceStatus === 'VIOLATION'
                          ? 'danger'
                          : 'warning'
                      }
                    />
                  </div>

                  <div className="text-xs text-slate-300 font-medium truncate mb-1">
                    {batch.facilityName}
                  </div>
                  <div className="text-[11px] text-slate-400 truncate mb-2">
                    {batch.cluster}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-industrial-800/80 text-[11px] font-mono text-slate-400">
                    <span>Vol: {batch.volumeM3} m³</span>
                    <span className="text-telemetry-teal">Moisture: {batch.currentMoisturePercent}%</span>
                    <span className="text-telemetry-cyan">GCV: {batch.calorificValueKcalKg} kcal</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Selected Batch Digital Sludge Passport */}
        <div className="lg:col-span-7 bg-industrial-900 rounded-xl p-5 border border-industrial-800 space-y-5">
          {/* Passport Header with QR Code */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between pb-4 border-b border-industrial-800 gap-4">
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-industrial-800 text-slate-300 border border-industrial-700">
                  DIGITAL SLUDGE PASSPORT
                </span>
                <span className="text-[10px] font-mono text-amber-400">
                  [DEMO VERIFIED]
                </span>
              </div>
              <h2 className="text-xl font-bold font-mono text-white mt-1">
                {selectedBatch.batchNumber}
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Origin: <span className="text-slate-200">{selectedBatch.originProcess}</span>
              </p>
            </div>

            {/* QR Verification Stamp */}
            <div className="flex items-center space-x-3 bg-industrial-950 p-2.5 rounded-lg border border-industrial-800">
              <div className="h-16 w-16 bg-white p-1 rounded flex items-center justify-center">
                {/* Simulated QR Code Icon Graphic */}
                <QrCode className="w-14 h-14 text-industrial-950" />
              </div>
              <div className="text-[10px] font-mono text-slate-400 space-y-0.5">
                <div className="text-slate-200 font-bold">KSPCB SECURE QR</div>
                <div>ID: {selectedBatch.id}</div>
                <div className="text-telemetry-teal">SHA-256 Validated</div>
                <div className="text-slate-500">Scan for Field Inspector</div>
              </div>
            </div>
          </div>

          {/* Key Properties Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-lg bg-industrial-850 border border-industrial-800">
              <div className="text-[10px] font-mono uppercase text-slate-400">Current Moisture</div>
              <div className="text-lg font-bold font-mono text-telemetry-teal mt-0.5">
                {selectedBatch.currentMoisturePercent}%
              </div>
              <div className="text-[10px] text-slate-500">
                Initial: {selectedBatch.initialMoisturePercent}%
              </div>
            </div>

            <div className="p-3 rounded-lg bg-industrial-850 border border-industrial-800">
              <div className="text-[10px] font-mono uppercase text-slate-400">Gross Calorific (GCV)</div>
              <div className="text-lg font-bold font-mono text-telemetry-cyan mt-0.5">
                {selectedBatch.calorificValueKcalKg}
              </div>
              <div className="text-[10px] text-slate-500">kcal/kg (Dry Basis)</div>
            </div>

            <div className="p-3 rounded-lg bg-industrial-850 border border-industrial-800">
              <div className="text-[10px] font-mono uppercase text-slate-400">Batch Volume</div>
              <div className="text-lg font-bold font-mono text-slate-200 mt-0.5">
                {selectedBatch.volumeM3} m³
              </div>
              <div className="text-[10px] text-slate-500">~{Math.round(selectedBatch.volumeM3 * 1.15)} Tonnes</div>
            </div>

            <div className="p-3 rounded-lg bg-industrial-850 border border-industrial-800">
              <div className="text-[10px] font-mono uppercase text-slate-400">Sludge Acidity (pH)</div>
              <div className="text-lg font-bold font-mono text-amber-400 mt-0.5">
                {selectedBatch.ph}
              </div>
              <div className="text-[10px] text-slate-500">Norm: 6.5 - 8.5</div>
            </div>
          </div>

          {/* Heavy Metals Concentration Fingerprint */}
          <div className="bg-industrial-850 rounded-xl p-4 border border-industrial-800">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-1.5">
                <ShieldAlert className="w-4 h-4 text-amber-400" />
                <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider font-mono">
                  Heavy Metals Fingerprint (mg/kg dry) vs KSPCB Limits
                </h4>
              </div>
              <span className="text-[10px] font-mono text-slate-500">ICP-OES Lab Spec</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono">
              <div className={`p-2.5 rounded border ${selectedBatch.heavyMetals.chromium > 50 ? 'bg-rose-500/10 border-rose-500/40 text-rose-300' : 'bg-industrial-900 border-industrial-800 text-slate-300'}`}>
                <div className="text-[10px] text-slate-400">Chromium (Cr)</div>
                <div className="text-sm font-bold">{selectedBatch.heavyMetals.chromium} ppm</div>
                <div className="text-[9px] opacity-75">Limit: 50 ppm</div>
              </div>

              <div className={`p-2.5 rounded border ${selectedBatch.heavyMetals.lead > 100 ? 'bg-rose-500/10 border-rose-500/40 text-rose-300' : 'bg-industrial-900 border-industrial-800 text-slate-300'}`}>
                <div className="text-[10px] text-slate-400">Lead (Pb)</div>
                <div className="text-sm font-bold">{selectedBatch.heavyMetals.lead} ppm</div>
                <div className="text-[9px] opacity-75">Limit: 100 ppm</div>
              </div>

              <div className={`p-2.5 rounded border ${selectedBatch.heavyMetals.cadmium > 50 ? 'bg-rose-500/10 border-rose-500/40 text-rose-300' : 'bg-industrial-900 border-industrial-800 text-slate-300'}`}>
                <div className="text-[10px] text-slate-400">Cadmium (Cd)</div>
                <div className="text-sm font-bold">{selectedBatch.heavyMetals.cadmium} ppm</div>
                <div className="text-[9px] opacity-75">Limit: 50 ppm</div>
              </div>

              <div className={`p-2.5 rounded border ${selectedBatch.heavyMetals.nickel > 500 ? 'bg-rose-500/10 border-rose-500/40 text-rose-300' : 'bg-industrial-900 border-industrial-800 text-slate-300'}`}>
                <div className="text-[10px] text-slate-400">Nickel (Ni)</div>
                <div className="text-sm font-bold">{selectedBatch.heavyMetals.nickel} ppm</div>
                <div className="text-[9px] opacity-75">Limit: 500 ppm</div>
              </div>
            </div>
          </div>

          {/* Chain of Custody & Logistics Routing */}
          <div className="bg-industrial-850 rounded-xl p-4 border border-industrial-800 space-y-3">
            <div className="flex items-center space-x-1.5 text-xs font-semibold text-slate-200 uppercase font-mono">
              <Truck className="w-4 h-4 text-telemetry-cyan" />
              <span>Chain of Custody & Authorized Routing</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-slate-500 uppercase block">KSPCB Form 10 Manifest #</span>
                <span className="font-mono text-slate-200">{selectedBatch.kspcbForm10Manifest}</span>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-slate-500 uppercase block">Authorized Transporter</span>
                <span className="text-slate-200">{selectedBatch.transporterId}</span>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-slate-500 uppercase block">Authorized TSDF / Off-taker</span>
                <span className="text-slate-200 font-medium">{selectedBatch.tsdfDestination}</span>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-slate-500 uppercase block">Circular Valorization Pathway</span>
                <span className="text-telemetry-teal font-medium">{selectedBatch.assignedValorizationRoute}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* KSPCB Form 10 Manifest Modal */}
      {showManifestModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-industrial-900 border border-industrial-700 rounded-xl max-w-2xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-industrial-800">
              <div className="flex items-center space-x-2">
                <div className="h-8 w-8 rounded bg-amber-500/20 text-amber-400 flex items-center justify-center">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    KSPCB FORM 10 — HAZARDOUS WASTE MANIFEST
                  </h3>
                  <p className="text-[11px] text-amber-400 font-mono">
                    [SIMULATED DEMO DOCUMENT — FOR EVALUATION ONLY]
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowManifestModal(false)}
                className="text-slate-400 hover:text-white text-sm font-mono px-2 py-1 rounded bg-industrial-800"
              >
                ✕ Close
              </button>
            </div>

            {/* Manifest Content */}
            <div className="bg-amber-950/20 border border-amber-500/30 rounded-lg p-4 space-y-4 text-xs font-mono text-slate-300">
              <div className="flex justify-between border-b border-amber-500/20 pb-2">
                <div>
                  <span className="text-slate-400 block text-[10px]">MANIFEST SERIAL NUMBER</span>
                  <span className="text-sm font-bold text-amber-300">{selectedBatch.kspcbForm10Manifest}</span>
                </div>
                <div className="text-right">
                  <span className="text-slate-400 block text-[10px]">ISSUE DATE & TIME</span>
                  <span>{new Date(selectedBatch.timestamp).toLocaleString()}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[10px] text-amber-400 font-bold block mb-1">1. SENDER / GENERATOR</span>
                  <p className="text-white font-medium">{selectedBatch.facilityName}</p>
                  <p className="text-slate-400">{selectedBatch.cluster}</p>
                  <p className="text-slate-500 mt-1">Consent No: KSPCB/PCB/BNG/2026/A-9102</p>
                </div>

                <div>
                  <span className="text-[10px] text-amber-400 font-bold block mb-1">2. RECEIVER / TSDF FACILITY</span>
                  <p className="text-white font-medium">{selectedBatch.tsdfDestination}</p>
                  <p className="text-slate-400">Authorized Hazardous Waste Treatment & Disposal Facility</p>
                  <p className="text-slate-500 mt-1">Auth No: KSPCB/TSDF/DOB/AUTH-441</p>
                </div>
              </div>

              <div className="border-t border-amber-500/20 pt-3 grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[10px] text-amber-400 font-bold block mb-1">3. TRANSPORTER</span>
                  <p className="text-white">{selectedBatch.transporterId}</p>
                  <p className="text-slate-400">GPS Tracked Hazardous Waste Carrier</p>
                </div>

                <div>
                  <span className="text-[10px] text-amber-400 font-bold block mb-1">4. WASTE DESCRIPTION</span>
                  <p className="text-white">{selectedBatch.originProcess}</p>
                  <p className="text-slate-400">Net Weight: ~{Math.round(selectedBatch.volumeM3 * 1.15)} Metric Tonnes</p>
                  <p className="text-slate-400">State: Dewatered Cake (Moisture: {selectedBatch.currentMoisturePercent}%)</p>
                </div>
              </div>

              <div className="border-t border-amber-500/20 pt-3 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <div>
                    <span className="text-slate-200 block font-bold">DIGITALLY SIGNED & HASH-VERIFIED</span>
                    <span className="text-[10px] text-slate-500">KSPCB Environmental Officer Node #42</span>
                  </div>
                </div>
                <div className="text-right text-[10px] text-slate-500">
                  Form 10 under Rule 19 of HW Rules 2016
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end space-x-2 pt-2">
              <button
                onClick={() => window.print()}
                className="px-4 py-2 bg-industrial-800 hover:bg-industrial-700 text-slate-200 rounded-lg text-xs font-medium border border-industrial-700"
              >
                Print Manifest
              </button>
              <button
                onClick={() => setShowManifestModal(false)}
                className="px-4 py-2 bg-telemetry-cyan text-industrial-950 font-bold rounded-lg text-xs hover:bg-telemetry-cyan/90"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
