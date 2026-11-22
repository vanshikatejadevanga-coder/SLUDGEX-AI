import React, { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Sidebar, ActiveModuleId } from './components/layout/Sidebar';
import { DemoBanner } from './components/layout/DemoBanner';
import { KARNATAKA_PLANTS, PlantFacility } from './data/demoPlants';

// The 10 Core Modules
import { DashboardModule } from './modules/dashboard/DashboardModule';
import { PassportModule } from './modules/passport/PassportModule';
import { CharacterisationModule } from './modules/characterisation/CharacterisationModule';
import { TreatmentModule } from './modules/treatment/TreatmentModule';
import { SimulatorModule } from './modules/simulator/SimulatorModule';
import { ComplianceModule } from './modules/compliance/ComplianceModule';
import { ValorizationModule } from './modules/valorization/ValorizationModule';
import { DigitalTwinModule } from './modules/digital-twin/DigitalTwinModule';
import { AssistantModule } from './modules/assistant/AssistantModule';
import { ReportsModule } from './modules/reports/ReportsModule';
import { X, Sparkles } from 'lucide-react';

export const App: React.FC = () => {
  const [activeModule, setActiveModule] = useState<ActiveModuleId>('dashboard');
  const [selectedPlant, setSelectedPlant] = useState<PlantFacility>(KARNATAKA_PLANTS[0]);
  const [isCopilotDrawerOpen, setIsCopilotDrawerOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-industrial-950 text-slate-100 flex flex-col font-sans">
      {/* 1. Mandatory Hackathon Demo Notice & Simulation Controller */}
      <DemoBanner />

      {/* 2. Top Navigation Bar */}
      <Navbar
        selectedPlant={selectedPlant}
        onSelectPlant={setSelectedPlant}
        onOpenAssistant={() => setIsCopilotDrawerOpen(true)}
      />

      {/* 3. Main Workspace Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Nav */}
        <Sidebar
          activeModule={activeModule}
          onSelectModule={(id) => {
            setActiveModule(id);
            if (id === 'assistant') {
              setIsCopilotDrawerOpen(false);
            }
          }}
        />

        {/* Dynamic Module Content Viewport */}
        <main className="flex-1 p-4 md:p-6 overflow-y-auto max-h-[calc(100vh-6.5rem)]">
          {activeModule === 'dashboard' && <DashboardModule plant={selectedPlant} />}
          {activeModule === 'passport' && <PassportModule />}
          {activeModule === 'characterisation' && <CharacterisationModule />}
          {activeModule === 'treatment' && <TreatmentModule />}
          {activeModule === 'simulator' && <SimulatorModule />}
          {activeModule === 'compliance' && <ComplianceModule />}
          {activeModule === 'valorization' && <ValorizationModule />}
          {activeModule === 'digital-twin' && <DigitalTwinModule />}
          {activeModule === 'assistant' && <AssistantModule />}
          {activeModule === 'reports' && <ReportsModule />}
        </main>
      </div>

      {/* Slide-over Copilot Drawer (accessible from any module) */}
      {isCopilotDrawerOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsCopilotDrawerOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-xl bg-industrial-900 border-l border-industrial-800 flex flex-col shadow-2xl">
              {/* Drawer Header */}
              <div className="p-4 bg-industrial-850 border-b border-industrial-800 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-industrial-950 font-bold" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-white font-mono">
                      SLUDGEX AI Copilot
                    </h2>
                    <p className="text-[10px] text-slate-400">
                      Real-time Karnataka ETP Operations Assistant
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsCopilotDrawerOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-industrial-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Body: AI Copilot Module */}
              <div className="flex-1 overflow-y-auto p-4">
                <AssistantModule />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
