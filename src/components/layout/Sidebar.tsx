import React from 'react';
import {
  LayoutDashboard,
  FileText,
  Atom,
  FlaskConical,
  SlidersHorizontal,
  ShieldAlert,
  Recycle,
  Box,
  Bot,
  BarChart3,
  ChevronRight,
} from 'lucide-react';

export type ActiveModuleId =
  | 'dashboard'
  | 'passport'
  | 'characterisation'
  | 'treatment'
  | 'simulator'
  | 'compliance'
  | 'valorization'
  | 'digital-twin'
  | 'assistant'
  | 'reports';

interface SidebarProps {
  activeModule: ActiveModuleId;
  onSelectModule: (module: ActiveModuleId) => void;
  isCollapsed?: boolean;
}

interface NavItem {
  id: ActiveModuleId;
  label: string;
  shortLabel: string;
  icon: React.ElementType;
  badge?: string;
  badgeColor?: string;
}

export const navItems: NavItem[] = [
  { id: 'dashboard', label: '1. Plant Intelligence', shortLabel: 'Dashboard', icon: LayoutDashboard },
  { id: 'passport', label: '2. Sludge Passport', shortLabel: 'Passport', icon: FileText, badge: 'Form 10' },
  { id: 'characterisation', label: '3. AI Characterisation', shortLabel: 'AI Char', icon: Atom },
  { id: 'treatment', label: '4. Treatment Intelligence', shortLabel: 'Treatment', icon: FlaskConical },
  { id: 'simulator', label: '5. What-if Simulator', shortLabel: 'Simulator', icon: SlidersHorizontal },
  { id: 'compliance', label: '6. Compliance Guardian', shortLabel: 'Compliance', icon: ShieldAlert, badge: 'KSPCB', badgeColor: 'border-emerald-500/40 text-emerald-400 bg-emerald-500/10' },
  { id: 'valorization', label: '7. Waste-to-Value', shortLabel: 'Circular', icon: Recycle },
  { id: 'digital-twin', label: '8. 3D Digital Twin', shortLabel: '3D Twin', icon: Box, badge: 'Three.js' },
  { id: 'assistant', label: '9. AI Plant Assistant', shortLabel: 'Copilot', icon: Bot, badge: 'Gemini' },
  { id: 'reports', label: '10. Reports & Analytics', shortLabel: 'Reports', icon: BarChart3 },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeModule,
  onSelectModule,
}) => {
  return (
    <aside className="w-64 bg-industrial-900 border-r border-industrial-800 flex flex-col flex-shrink-0 min-h-[calc(100vh-4rem)]">
      {/* Platform Title in Sidebar */}
      <div className="p-4 border-b border-industrial-800/80">
        <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 block mb-1">
          Karnataka Industrial Hub
        </span>
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-200">ETP & CETP Modules</span>
          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-industrial-800 text-telemetry-cyan border border-industrial-700">
            10 Pillars
          </span>
        </div>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeModule === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onSelectModule(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all group ${
                isActive
                  ? 'bg-gradient-to-r from-teal-500/15 to-cyan-500/10 text-telemetry-cyan border border-telemetry-cyan/30 shadow-glow-cyan/10'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-industrial-850 border border-transparent'
              }`}
            >
              <div className="flex items-center space-x-2.5 truncate">
                <Icon
                  className={`w-4 h-4 flex-shrink-0 transition-colors ${
                    isActive ? 'text-telemetry-cyan' : 'text-slate-500 group-hover:text-slate-300'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </div>

              <div className="flex items-center space-x-1.5 flex-shrink-0">
                {item.badge && (
                  <span
                    className={`text-[9px] font-mono px-1.5 py-0.2 rounded border ${
                      item.badgeColor || 'border-industrial-700 text-slate-400 bg-industrial-800'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
                {isActive && <ChevronRight className="w-3.5 h-3.5 text-telemetry-cyan" />}
              </div>
            </button>
          );
        })}
      </nav>

      {/* Environmental & Regulatory Footer */}
      <div className="p-3 border-t border-industrial-800 bg-industrial-950/60">
        <div className="rounded-lg p-2.5 bg-industrial-900 border border-industrial-800 text-[11px]">
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span>Regulatory Norms</span>
            <span className="font-mono text-emerald-400 font-medium">KSPCB 2016</span>
          </div>
          <p className="text-[10px] text-slate-500 leading-tight">
            Hazardous & Other Wastes Rules, Form 10 manifests & ZLD compliance.
          </p>
        </div>
      </div>
    </aside>
  );
};
