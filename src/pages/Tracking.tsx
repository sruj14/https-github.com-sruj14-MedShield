import React, { useState } from 'react';
import { Search, MapPin, Package, History, AlertTriangle, CheckCircle, ArrowRight, Activity, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { cn } from '../lib/utils';

const MOCK_TRACKING_DATA = [
  { stage: 'ORIGIN_MANUFACTURER', status: 'completed', date: '2024-05-10', location: 'Biotech Labs, Berlin' },
  { stage: 'DISTRIBUTION_NODE_ALPHA', status: 'completed', date: '2024-05-11', location: 'Logistics Center, Munich' },
  { stage: 'REGIONAL_WHOLESALE_UNIT', status: 'completed', date: '2024-05-12', location: 'HealthDistrix, Hamburg' },
  { stage: 'FINAL_DISPENSARY_POINT', status: 'pending', date: 'EST_2024-05-13', location: 'City Care Pharmacy, Berlin' },
];

export default function Tracking() {
  const [batchId, setBatchId] = useState('');
  const [activeBatch, setActiveBatch] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const findBatch = async () => {
    if (!batchId) return;
    setLoading(true);
    try {
      const response = await fetch('/api/verify-batch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ batchId, location: 'Tracking_Portal_Audit' })
      });
      const data = await response.json();
      
      setActiveBatch({
        id: data.batchId,
        drug: data.status === 'suspect' ? 'UNIDENTIFIED_SUBSTANCE' : 'MED_GRADE_ANTIBIOTIC_V4',
        risk: data.riskScore > 50 ? 'high' : 'low',
        trustScore: 100 - data.riskScore,
        history: MOCK_TRACKING_DATA,
        timestamp: new Date().toISOString().slice(0, 19).replace('T', ' ')
      });
    } catch (error) {
      console.error("Tracking audit synch failure", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-emerald-600 flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.3)]">
            <Package className="w-9 h-9 text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-black tracking-tight text-white uppercase leading-none mb-2">SUPPLY_CHAIN_TRACER</h2>
            <p className="text-[#5e6c84] text-[10px] uppercase font-bold tracking-[0.4em] flex items-center gap-3">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_#10b981]" />
              Real-time Ledger Interaction // GLOBAL_OPS
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="relative flex-1 group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-emerald-500/50 group-hover:text-emerald-500 transition-colors" />
          <input
            type="text"
            className="w-full bg-black/60 border border-white/10 p-6 pl-16 text-sm font-mono font-black uppercase tracking-[0.3em] focus:outline-none focus:border-emerald-600 text-white placeholder:text-[#a5adba]/20 transition-all shadow-inner"
            placeholder="INPUT_BATCH_SERIAL_IDENTIFIER..."
            value={batchId}
            onChange={(e) => setBatchId(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && findBatch()}
          />
          <div className="absolute right-6 top-1/2 -translate-y-1/2 flex gap-4">
            {['BAT-001', 'BAT-002', 'SUS-FAKE-99'].map(id => (
              <button 
                key={id}
                onClick={() => { setBatchId(id); setTimeout(findBatch, 0); }}
                className="text-[10px] font-mono font-black text-emerald-500/50 hover:text-emerald-400 uppercase tracking-widest transition-colors"
              >
                [{id}]
              </button>
            ))}
          </div>
        </div>
        <button
          onClick={findBatch}
          className="btn-swiss !bg-emerald-600 !px-16 hover:shadow-[0_0_30px_rgba(16,185,129,0.4)] transition-all flex items-center gap-4"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Activity className="w-5 h-5" />}
          {loading ? 'AUDITING...' : 'TRACE_PATH'}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeBatch && !loading && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10"
          >
            <div className="lg:col-span-8 card-swiss !p-0 border-l border-white/5 relative overflow-hidden">
               <div className="absolute inset-0 technical-grid opacity-5 pointer-events-none" />
               <div className="p-10 border-b border-white/5 bg-white/[0.02] flex justify-between items-center relative z-10">
                  <h3 className="text-sm font-black flex items-center gap-4 text-white uppercase tracking-[0.3em]">
                    <History className="w-6 h-6 text-emerald-500" />
                    Path_Integrity_Report
                  </h3>
                  {activeBatch.risk === 'high' ? (
                    <div className="flex items-center gap-3 text-red-500 bg-red-600/10 px-6 py-3 border border-red-500/30 text-[10px] font-black uppercase tracking-[0.2em] shadow-[0_0_20px_rgba(239,68,68,0.1)]">
                      <AlertTriangle className="w-4 h-4" />
                      ANOMALY_DETECTED
                    </div>
                  ) : (
                    <div className="flex items-center gap-3 text-emerald-500 bg-emerald-600/10 px-6 py-3 border border-emerald-500/30 text-[10px] font-black uppercase tracking-[0.2em] shadow-[0_0_20px_rgba(16,185,129,0.1)]">
                      <CheckCircle className="w-4 h-4" />
                      PATH_VERIFIED
                    </div>
                  )}
               </div>
               <div className="p-12 md:p-20 relative z-10">
                  <div className="absolute left-[70px] md:left-[110px] top-20 bottom-20 w-[2px] bg-white/5" />
                  <div className="space-y-20 relative">
                    {activeBatch.history.map((step: any, i: number) => (
                      <motion.div
                        key={step.stage}
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.15, duration: 0.5 }}
                        className="relative pl-24 md:pl-40"
                      >
                        <div className={cn(
                          "absolute left-[-6px] md:left-[104px] top-6 w-3 h-3 rounded-none z-10 rotate-45 border-4 border-black",
                          step.status === 'completed' ? 'bg-emerald-500 shadow-[0_0_15px_#10b981]' : 'bg-white/10'
                        )} />
                        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-8 p-10 bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-emerald-500/30 transition-all group shadow-2xl relative overflow-hidden">
                          <div className="absolute inset-0 blueprint-grid opacity-5" />
                          <div className="relative z-10">
                            <div className="flex items-center gap-5 mb-3">
                               <h4 className="font-black text-sm uppercase tracking-[0.3em] text-white underline decoration-emerald-500/50 underline-offset-8 decoration-2">{step.stage}</h4>
                               {step.status === 'completed' && <ArrowRight className="w-4 h-4 text-emerald-500 group-hover:translate-x-3 transition-transform" /> }
                            </div>
                            <p className="text-xs text-[#5e6c84] flex items-center gap-3 font-black uppercase tracking-widest mt-6">
                              <MapPin className="w-5 h-5 text-emerald-500/50" />
                              {step.location}
                            </p>
                          </div>
                          <div className="text-right relative z-10">
                            <p className="text-[10px] font-mono font-black text-blue-400/50 uppercase tracking-[0.2em]">{step.date}</p>
                            <div className={cn(
                              "text-[10px] font-black uppercase tracking-[0.3em] mt-4 px-5 py-2 inline-block border",
                              step.status === 'completed' 
                                ? 'bg-emerald-600/10 text-emerald-500 border-emerald-500/30' 
                                : 'bg-white/5 text-[#5e6c84] border-white/5'
                            )}>
                              {step.status}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
               </div>
            </div>

            <div className="lg:col-span-4 space-y-10">
              <div className="card-swiss !p-10 space-y-10 bg-white/[0.02] border-t-8 border-t-emerald-600 relative overflow-hidden">
                <div className="absolute inset-0 technical-grid opacity-5 pointer-events-none" />
                <h4 className="label-swiss !text-emerald-500 relative z-10">System_Snapshot</h4>
                <div className="space-y-8 relative z-10">
                  <div className="p-6 bg-black/40 border border-white/5">
                    <label className="text-[10px] font-black block text-[#5e6c84] mb-3 uppercase tracking-[0.4em]">ENTITY_ID</label>
                    <p className="font-black text-white uppercase tracking-tight text-xl">{activeBatch.drug}</p>
                  </div>
                  <div className="p-6 bg-black/40 border border-white/5">
                    <label className="text-[10px] font-black block text-[#5e6c84] mb-3 uppercase tracking-[0.4em]">BATCH_UID</label>
                    <p className="font-mono text-emerald-400 text-sm font-black tracking-[0.1em]">{activeBatch.id}</p>
                  </div>
                  <div className="pt-10 border-t border-white/5">
                    <div className="flex justify-between text-[11px] font-black mb-5 uppercase tracking-[0.3em]">
                      <span className="text-[#5e6c84]">Trust_Factor</span>
                      <span className={activeBatch.risk === 'high' ? 'text-red-500' : 'text-emerald-400'}>
                        {activeBatch.trustScore}.0%
                      </span>
                    </div>
                    <div className="w-full h-3 bg-white/5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${activeBatch.trustScore}%` }}
                        transition={{ duration: 1.5, ease: "circOut" }}
                        className={cn(
                          "h-full shadow-[0_0_15px_rgba(37,99,235,0.5)]",
                          activeBatch.risk === 'high' ? 'bg-red-600' : 'bg-emerald-600'
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="card-swiss !p-10 relative overflow-hidden bg-black/20 border border-white/5">
                <div className="flex items-center justify-between mb-10 relative z-10">
                  <h4 className="label-swiss !mb-0">Node_Latency_Audit</h4>
                  <Activity className="w-6 h-6 text-emerald-600" />
                </div>
                <div className="h-56 relative z-10">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={[
                      { name: 'M1', val: 400 },
                      { name: 'M2', val: 320 },
                      { name: 'HU', val: 550 },
                      { name: 'LO', val: 280 },
                      { name: 'PH', val: 490 },
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                      <Bar dataKey="val" fill="#10b981" radius={[0, 0, 0, 0]} />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={10} fontVariant="mono" stroke="#5e6c84" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-10 pt-8 border-t border-white/5 grid grid-cols-2 gap-6 relative z-10">
                   <div className="text-center">
                     <p className="text-[9px] font-black text-[#5e6c84] uppercase tracking-[0.3em] mb-2">Sync_Rate</p>
                     <p className="text-sm font-black text-white font-mono">12.4ms</p>
                   </div>
                   <div className="text-center border-l border-white/10">
                     <p className="text-[9px] font-black text-[#5e6c84] uppercase tracking-[0.3em] mb-2">G_Nodes</p>
                     <p className="text-sm font-black text-white font-mono">84.2K</p>
                   </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {!activeBatch && !loading && (
        <div className="h-[500px] flex flex-col items-center justify-center card-swiss border-dashed border-2 border-white/10 bg-white/[0.01] opacity-40">
          <Package className="w-24 h-24 mb-10 text-[#5e6c84]/50" />
          <div className="text-center space-y-6">
            <p className="text-2xl font-black uppercase tracking-[0.6em] text-[#5e6c84]">Awaiting_Bridge_Sync</p>
            <p className="text-[11px] font-black text-[#a5adba] uppercase tracking-[0.4em] max-w-sm mx-auto leading-relaxed">
              Initiate supply chain path trace by entering a valid batch identifier from the global registry.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
