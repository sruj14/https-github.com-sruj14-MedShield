import React, { useState } from 'react';
import { ShieldAlert, AlertTriangle, CheckCircle, Info, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { cn } from '../lib/utils';
import { analyzeInteractions } from '../services/geminiService';

export default function SafetyChecker() {
  const [drugs, setDrugs] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const checkSafety = async (overrideDrugs?: string) => {
    const input = overrideDrugs || drugs;
    if (!input.trim()) return;
    setDrugs(input);
    setLoading(true);
    setResult(null); 
    try {
      const data = await analyzeInteractions(input);
      setResult(data);
    } catch (error: any) {
      console.error(error);
      setResult({
        riskScore: "ERR",
        severity: "unknown",
        explanation: `### Intelligence Sync Error\n\n${error.message}\n\nPlease verify your **GEMINI_API_KEY** in the environment settings. The manual fallback system also encountered a verification lag.`,
        interactions: ["Network or configuration failure detected."]
      });
    } finally {
      setLoading(false);
    }
  };

  const EXAMPLES = [
    { label: "Standard Pair", val: "Paracetamol + Ibuprofen" },
    { label: "High Risk", val: "Aspirin + Warfarin" },
    { label: "Clinical Hazard", val: "Alcohol + Paracetamol" }
  ];

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-blue-600 flex items-center justify-center shadow-[0_0_30px_rgba(37,99,235,0.3)]">
            <ShieldAlert className="w-9 h-9 text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-black tracking-tight text-white uppercase leading-none mb-2">NEURAL_SAFETY_CORE</h2>
            <p className="text-[#5e6c84] text-[10px] uppercase font-bold tracking-[0.4em] flex items-center gap-3">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_#10b981]" />
              Interaction Heuristics v8.2.1 // LIVE_DB
            </p>
          </div>
        </div>
        <div className="flex gap-3">
           {EXAMPLES.map(ex => (
             <button 
               key={ex.val}
               onClick={() => checkSafety(ex.val)}
               className="px-4 py-2 bg-white/[0.03] border border-white/5 text-[9px] font-black text-blue-400 hover:bg-blue-600 hover:text-white transition-all uppercase tracking-widest shadow-xl"
             >
               {ex.label}
             </button>
           ))}
        </div>
      </div>

      <div className="card-swiss !p-12 relative overflow-hidden">
        <div className="absolute inset-0 technical-grid opacity-5 pointer-events-none" />
        <div className="space-y-8 relative z-10">
          <div className="flex justify-between items-center bg-black/40 p-4 border border-white/5">
            <label className="label-swiss !mb-0 !text-blue-500">Chemical_Registry_Input</label>
            <div className="flex items-center gap-3">
               <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" />
               <span className="text-[9px] font-black text-[#5e6c84] uppercase tracking-widest">Awaiting_Sync</span>
            </div>
          </div>
          <textarea
            className="w-full bg-black/60 border border-white/10 rounded-none p-8 font-mono text-sm focus:outline-none focus:border-blue-600 transition-all min-h-[220px] text-white font-bold custom-scrollbar shadow-inner"
            placeholder="[ E.G. ASPIRIN, WARFARIN, LISINOPRIL ]"
            value={drugs}
            onChange={(e) => setDrugs(e.target.value)}
          />
          <button
            onClick={() => checkSafety()}
            disabled={loading || !drugs}
            className="w-full btn-swiss !py-6 flex items-center justify-center gap-4 text-sm group overflow-hidden relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
            {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <ShieldAlert className="w-6 h-6" />}
            {loading ? "COMMENCING DEEP_PACKET_AUDIT..." : "DEPLOY NEURAL INTERACTION ANALYSIS"}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10"
          >
            <div className="lg:col-span-4 card-swiss !p-12 flex flex-col items-center justify-center space-y-10 relative overflow-hidden border-t-8 border-t-blue-600">
              <div className="absolute inset-0 blueprint-grid opacity-10" />
              <div className="relative w-56 h-56 flex items-center justify-center z-10">
                <svg className="w-full h-full -rotate-90 filter drop-shadow-[0_0_15px_rgba(37,99,235,0.2)]">
                  <circle
                    cx="112" cy="112" r="100"
                    fill="transparent"
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth="16"
                  />
                  <circle
                    cx="112" cy="112" r="100"
                    fill="transparent"
                    stroke={result.severity === 'high' || result.severity === 'critical' || result.riskScore === 'ERR' ? '#ef4444' : '#2563eb'}
                    strokeWidth="16"
                    strokeDasharray={628}
                    strokeDashoffset={result.riskScore === 'ERR' ? 0 : 628 - (628 * result.riskScore) / 100}
                    strokeLinecap="square"
                    className="transition-all duration-[2s] ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <motion.span 
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-6xl font-black font-mono text-white text-glow-blue"
                  >
                    {result.riskScore}
                  </motion.span>
                  <span className="text-[10px] uppercase font-black tracking-[0.4em] text-[#5e6c84] mt-2">Harm_Index</span>
                </div>
              </div>
              <div className={cn(
                "px-10 py-4 text-xs font-black uppercase tracking-[0.4em] border-2 relative z-10 shadow-2xl",
                result.severity === 'high' || result.severity === 'critical' || result.riskScore === 'ERR'
                  ? "bg-red-600/10 text-red-500 border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.1)]" 
                  : "bg-blue-600/10 text-blue-400 border-blue-600 shadow-[0_0_20px_rgba(37,99,235,0.1)]"
              )}>
                {result.severity || "System_Error"} :: PROTOCOL
              </div>
            </div>

            <div className="lg:col-span-8 card-swiss !p-12 space-y-10 relative overflow-hidden border-l-8 border-l-blue-600">
              <div className="absolute inset-0 technical-grid opacity-5 pointer-events-none" />
              <div className="flex items-center gap-5 pb-8 border-b border-white/5 relative z-10">
                <div className="w-12 h-12 bg-white/5 flex items-center justify-center border border-white/10">
                  <Info className="w-6 h-6 text-blue-500" />
                </div>
                <div>
                  <h3 className="font-black text-lg uppercase tracking-widest text-white">Audit Discovery Abstract</h3>
                  <p className="text-[9px] font-black text-[#5e6c84] uppercase tracking-[0.4em] mt-1">Classification: ALPHA_UNRESTRICTED</p>
                </div>
              </div>
              <div className="prose prose-invert prose-sm max-w-none text-[#a5adba] text-[15px] leading-relaxed font-medium uppercase tracking-tight marker:text-blue-500 relative z-10 bg-black/20 p-8 border border-white/5 shadow-inner">
                <ReactMarkdown>{result.explanation}</ReactMarkdown>
              </div>
              
              {result.interactions && result.interactions.length > 0 && (
                <div className="pt-10 border-t border-white/5 mt-10 relative z-10">
                   <h4 className="label-swiss !mb-8">Heuristic Detection Flags</h4>
                   <div className="grid grid-cols-1 gap-6">
                      {result.interactions.map((msg: string, i: number) => (
                        <div key={i} className="flex items-center gap-6 bg-red-600/5 text-red-400 px-8 py-5 border border-red-500/20 text-xs font-black uppercase tracking-tight shadow-xl group hover:bg-red-600/10 transition-colors">
                          <div className="w-10 h-10 bg-red-600/10 flex items-center justify-center shrink-0 border border-red-500/20">
                            <AlertTriangle className="w-5 h-5 text-red-500" />
                          </div>
                          {msg}
                        </div>
                      ))}
                   </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
