import React, { useState, useRef, useEffect } from 'react';
import {
  Bot,
  Send,
  Sparkles,
  User,
  ShieldCheck,
  AlertTriangle,
  Lightbulb,
  CornerDownLeft,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  timestamp: string;
  content: string;
  isSimulatedAi?: boolean;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-01',
    sender: 'assistant',
    timestamp: '08:00 AM',
    content:
      'Namaskara! I am SLUDGEX AI Copilot, your intelligent assistant for Karnataka ETP & CETP sludge management. I have real-time awareness of the Peenya, Doddaballapur, and Bommasandra operational telemetry, KSPCB Hazardous Waste Rules (2016), and polymer conditioning SOPs. How can I assist your plant operations today?',
    isSimulatedAi: true,
  },
];

const SUGGESTED_PROMPTS = [
  'Why is cake moisture rising on Belt Filter Press?',
  'Verify KSPCB Form 10 requirements for Peenya electroplating batch',
  'Optimize cationic PAM dosage for high-COD biosludge',
  'What are the co-processing criteria for Bagalkot cement kilns?',
];

export const AssistantModule: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || inputText;
    if (!query.trim()) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      content: query,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsTyping(true);

    try {
      // Attempt backend proxy endpoint first if running
      const res = await fetch('/api/gemini/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: query }),
      }).catch(() => null);

      if (res && res.ok) {
        const data = await res.json();
        setMessages((prev) => [
          ...prev,
          {
            id: `ai-${Date.now()}`,
            sender: 'assistant',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            content: data.response,
            isSimulatedAi: false,
          },
        ]);
        setIsTyping(false);
        return;
      }
    } catch {
      // Fallback to intelligent local ETP simulated Copilot
    }

    // High-fidelity fallback plant copilot responses tailored for Karnataka hackathon demo
    setTimeout(() => {
      let responseText = '';
      const q = query.toLowerCase();

      if (q.includes('moisture') || q.includes('press')) {
        responseText =
          '**Diagnostic Analysis for Moisture Drift:**\n\n1. **Current Telemetry:** Your Belt Press is operating at 6.2 bar, but cake moisture is fluctuating around 63.8%.\n2. **Likely Root Causes:**\n   - **Flocculation Under-dosing:** Slurry TSS has increased to ~34.5 g/L without a proportional increase in polymer flow.\n   - **Belt Blinding:** Filtrate turbidity is running at 38.5 NTU; periodic high-pressure washwater cycle may be needed.\n3. **Recommended Action:** Increase Cationic PAM flow from 18.2 L/h to 20.5 L/h for 20 minutes, then inspect the drainage zone gravity table.';
      } else if (q.includes('form 10') || q.includes('kspcb') || q.includes('manifest')) {
        responseText =
          '**KSPCB Form 10 Statutory Guidance:**\n\nUnder Rule 19 of the Hazardous and Other Wastes Rules, 2016:\n- **Color Code:** The manifest is issued as a Yellow Document in 7 copies.\n- **Mandatory Disclosures:** Generator Consent number (KSPCB/PCB/BNG), Transporter GPS registration, vehicle registration number, and verified TSDF destination (e.g., Ramky Dobbaspet Integrated TSDF).\n- **Field Verification:** Ensure the digital QR code is printed on Copy 1 & Copy 2 before vehicle departure from Peenya CETP.';
      } else if (q.includes('cement') || q.includes('co-processing') || q.includes('bagalkot')) {
        responseText =
          '**Cement Kiln Co-processing Criteria (CPCB / KSPCB Guidelines):**\n\n- **Gross Calorific Value (GCV):** Minimum 2,500 kcal/kg (dry basis). The Doddaballapur batch KAR-DOD-2026-B204 qualifies with 2,850 kcal/kg.\n- **Chlorine & Sulfur:** Total chlorine must remain strictly < 0.5% to avoid kiln preheater corrosion.\n- **Moisture Threshold:** Pre-treatment thermal drying down to <15% moisture is required before pneumatic kiln injection at Bagalkot/Kalaburagi plants.';
      } else {
        responseText =
          `**SLUDGEX AI Plant Assessment:**\n\nRegarding "${query}":\n\nBased on your active Karnataka facility telemetry, the sludge conditioning train is operating within safe mechanical thresholds. All heavy metal parameters comply with Schedule II baseline standards except Hexavalent Chromium in electroplating batch KAR-PEE-101 (68.4 ppm vs 50 ppm statutory limit).\n\nWould you like me to simulate chemical ferrous sulfate reduction or generate an updated KSPCB Form 10 manifest?`;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: 'assistant',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          content: responseText,
          isSimulatedAi: true,
        },
      ]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-industrial-900 p-4 rounded-xl border border-industrial-800">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-bold tracking-tight text-white">
              AI Plant Assistant & Copilot
            </h1>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-teal-500/15 text-telemetry-teal border border-teal-500/30">
              Gemini 1.5 Industrial Domain Copilot
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Context-aware plant operational intelligence with direct memory of ETP SOPs, chemical dosing physics, and KSPCB regulations.
          </p>
        </div>
      </div>

      {/* Main Chat Interface */}
      <div className="bg-industrial-900 rounded-xl border border-industrial-800 flex flex-col h-[600px] overflow-hidden">
        {/* Chat History Pane */}
        <div className="flex-1 p-4 md:p-6 overflow-y-auto space-y-4">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex items-start space-x-3 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}
              >
                <div
                  className={`h-8 w-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    isUser
                      ? 'bg-industrial-700 text-slate-200'
                      : 'bg-gradient-to-br from-teal-500 to-cyan-600 text-industrial-950 font-bold shadow-glow-cyan/30'
                  }`}
                >
                  {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                <div
                  className={`max-w-2xl rounded-xl p-4 text-xs leading-relaxed space-y-2 ${
                    isUser
                      ? 'bg-industrial-800 text-slate-100 border border-industrial-700'
                      : 'bg-industrial-850 text-slate-200 border border-industrial-700/80 shadow-panel'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] text-slate-400 pb-1 border-b border-industrial-800">
                    <span className="font-mono font-semibold">
                      {isUser ? 'Plant Operator' : 'SLUDGEX AI Copilot'}
                    </span>
                    <span className="font-mono">{msg.timestamp}</span>
                  </div>

                  <div className="whitespace-pre-line text-slate-300 font-sans">
                    {msg.content}
                  </div>

                  {!isUser && msg.isSimulatedAi && (
                    <div className="pt-1 text-[10px] font-mono text-amber-400/80">
                      [SIMULATED COPILOT RESPONSE - FOR DEMO]
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div className="flex items-center space-x-2 text-xs text-telemetry-cyan font-mono pl-11">
              <Sparkles className="w-4 h-4 animate-spin" />
              <span>Synthesizing plant SOPs & statutory guidelines...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Prompts Pills */}
        <div className="px-4 py-2 bg-industrial-950/60 border-t border-industrial-800 flex items-center space-x-2 overflow-x-auto">
          <span className="text-[10px] font-mono uppercase text-slate-500 flex-shrink-0 flex items-center">
            <Lightbulb className="w-3 h-3 mr-1 text-amber-400" />
            Quick Prompts:
          </span>
          {SUGGESTED_PROMPTS.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(prompt)}
              className="text-[11px] text-slate-300 bg-industrial-850 hover:bg-industrial-800 px-2.5 py-1 rounded-full border border-industrial-700 whitespace-nowrap transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-industrial-900 border-t border-industrial-800">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center space-x-2"
          >
            <input
              type="text"
              placeholder="Ask about telemetry spikes, polymer dosing physics, or KSPCB Form 10 rules..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 bg-industrial-850 border border-industrial-700 rounded-lg px-4 py-2.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-telemetry-cyan font-sans"
            />
            <button
              type="submit"
              disabled={!inputText.trim() || isTyping}
              className="px-4 py-2.5 bg-gradient-to-r from-teal-500 to-cyan-600 hover:opacity-90 disabled:opacity-50 text-industrial-950 font-bold rounded-lg text-xs flex items-center space-x-1.5 transition-all shadow-glow-cyan"
            >
              <span>Transmit</span>
              <CornerDownLeft className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
