import React, { useState, useEffect } from 'react';
import { 
  AlertCircle, ShieldAlert, TrendingUp, MapPin, 
  Search, Filter, ExternalLink, Send, Info, X, Loader2, Activity, Zap, ArrowRight, RefreshCw
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function Intelligence() {
  const [showReportForm, setShowReportForm] = useState(false);
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/reports');
      const data = await res.json();
      setReports(data);
    } catch (err) {
      console.error("Intelligence fetch failure", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const payload = {
      type: formData.get('type'),
      drug: formData.get('drug'),
      msg: formData.get('msg'),
      location: 'Geneva, CH' // Aesthetic default
    };

    try {
      await fetch('/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      setShowReportForm(false);
      fetchReports();
    } catch (err) {
      console.error("Submission sequence break", err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-blue-600 flex items-center justify-center shadow-[0_0_30px_rgba(37,99,235,0.3)]">
            <ShieldAlert className="w-9 h-9 text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-black tracking-tight text-white uppercase leading-none mb-2">OPERATIONAL_FEED</h2>
            <p className="text-[#5e6c84] text-[10px] uppercase font-bold tracking-[0.4em] flex items-center gap-3">
              <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse shadow-[0_0_10px_#2563eb]" />
              Regional Field Monitoring // DELTA_OPS
            </p>
          </div>
        </div>
        <button 
          onClick={() => setShowReportForm(true)}
          className="btn-swiss !bg-blue-600 flex items-center gap-4 px-10 shadow-2xl hover:shadow-[0_0_30px_rgba(37,99,235,0.4)] transition-all"
        >
          <Send className="w-5 h-5" />
          TRANSMIT_FIELD_SIGNAL
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-10">
           <div className="card-swiss !p-0 border-l border-white/5 relative overflow-hidden shadow-2xl">
              <div className="p-10 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
                 <h3 className="text-sm font-black flex items-center gap-4 text-white uppercase tracking-[0.3em]">
                   <TrendingUp className="w-6 h-6 text-blue-500" />
                   Anomaly_Sequence_Buffer
                 </h3>
                 <div className="flex gap-4">
                    <button className="p-3 bg-white/5 border border-white/10 hover:bg-blue-600 transition-all group"><Filter className="w-4 h-4 text-[#5e6c84] group-hover:text-white" /></button>
                    <button className="p-3 bg-white/5 border border-white/10 hover:bg-blue-600 transition-all group"><Search className="w-4 h-4 text-[#5e6c84] group-hover:text-white" /></button>
                 </div>
              </div>
              <div className="divide-y divide-white/5 bg-black/20">
                 {loading ? (
                   <div className="p-40 flex flex-col items-center justify-center gap-8 relative overflow-hidden">
                      <div className="absolute inset-0 technical-grid opacity-5 pointer-events-none" />
                      <LoadingSpinner />
                      <p className="text-xs font-black uppercase tracking-[0.6em] text-blue-500 animate-pulse">Synchronizing_Sub_Nodes...</p>
                   </div>
                 ) : reports.length > 0 ? (
                   reports.map((report) => (
                     <motion.div 
                      key={report.id} 
                      initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                      className="p-10 flex gap-10 hover:bg-white/[0.03] transition-all cursor-pointer group border-l-4 border-l-transparent hover:border-l-blue-600 relative overflow-hidden"
                     >
                        <div className="absolute inset-0 blueprint-grid opacity-0 group-hover:opacity-5 transition-opacity" />
                        <div className="w-20 h-20 bg-white/[0.02] border border-white/10 flex items-center justify-center shrink-0 group-hover:border-blue-600/50 transition-all shadow-inner">
                           <AlertCircle className={cn(
                             "w-10 h-10",
                             report.type.includes('Misuse') ? 'text-orange-500 text-glow-orange' : 'text-red-500 text-glow-red'
                           )} />
                        </div>
                        <div className="flex-1 min-w-0 relative z-10">
                           <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-4">
                              <h4 className="font-black text-xl text-white uppercase tracking-tight flex items-center gap-5">
                                {report.drug} 
                                <span className="text-blue-500 text-[10px] uppercase font-mono font-black tracking-widest bg-blue-600/10 px-4 py-1.5 border border-blue-500/20 shadow-xl">{report.type}</span>
                              </h4>
                              <span className="text-[10px] font-black font-mono text-[#5e6c84] uppercase tracking-widest bg-black/40 px-3 py-1 border border-white/5">{report.time}</span>
                           </div>
                           <p className="text-lg text-[#a5adba] font-black leading-relaxed max-w-3xl uppercase tracking-tighter opacity-90 group-hover:text-white transition-colors underline decoration-white/10 underline-offset-[12px]">{report.msg}</p>
                           <div className="flex flex-wrap items-center gap-10 mt-10">
                              <span className="text-[10px] flex items-center gap-3 text-[#5e6c84] uppercase font-black tracking-[0.2em] bg-white/[0.02] px-4 py-2 border border-white/5">
                                <MapPin className="w-4 h-4 text-blue-500" /> {report.location}
                              </span>
                              <span className="text-[10px] font-mono font-black text-[#5e6c84] uppercase tracking-widest">
                                NODE_PTR: <span className="text-blue-500">{report.id}</span>
                              </span>
                           </div>
                        </div>
                        <div className="w-16 flex items-center justify-center relative z-10">
                          <ExternalLink className="w-7 h-7 text-white/10 group-hover:text-blue-500 transition-all group-hover:scale-125" />
                        </div>
                     </motion.div>
                   ))
                 ) : (
                   <div className="p-40 text-center relative overflow-hidden">
                      <div className="absolute inset-0 technical-grid opacity-5 pointer-events-none" />
                      <Zap className="w-20 h-20 text-white/5 mx-auto mb-10" />
                      <p className="text-sm font-black uppercase tracking-[0.6em] text-[#5e6c84] animate-pulse">Operational_Vacuum :: No_Anomalies_Detected</p>
                   </div>
                 )}
              </div>
           </div>
        </div>

        <div className="lg:col-span-4 space-y-10">
           <div className="card-swiss bg-blue-600/5 border border-blue-500/10 !p-10 relative overflow-hidden shadow-2xl group">
              <div className="technical-grid absolute inset-0 opacity-10" />
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-blue-600/10 rounded-full blur-[100px] group-hover:bg-blue-600/20 transition-all duration-1000" />
              <h4 className="label-swiss flex items-center gap-4 !mb-10 !text-blue-400 relative z-10">
                <Info className="w-6 h-6" />
                Global_Risk_Delta
              </h4>
              <div className="space-y-6 relative z-10">
                 {[
                   { label: 'Misuse Probability', val: 'LOW_DEV', status: 'STABLE' },
                   { label: 'Counterfeit Pressure', val: 'MODERATE_ACT', status: 'ELEVATED' },
                   { label: 'Supply Ledger Integrity', val: '98.42%', status: 'OPTIMAL' }
                 ].map((stat, i) => (
                   <div key={i} className="flex justify-between items-center bg-black/40 p-6 border border-white/5 group hover:border-blue-600/50 transition-all shadow-inner">
                      <span className="text-[10px] uppercase font-black tracking-[0.2em] text-[#5e6c84]">{stat.label}</span>
                      <div className="text-right">
                        <span className="text-sm font-black font-mono block text-white text-glow-blue">{stat.val}</span>
                        <span className={cn(
                          "text-[9px] font-black uppercase leading-none mt-2 block",
                          stat.status === 'ELEVATED' ? 'text-red-500' : 'text-blue-500'
                        )}>{stat.status}</span>
                      </div>
                   </div>
                 ))}
              </div>
              <div className="mt-12 pt-10 border-t border-blue-500/10 text-center relative z-10">
                 <p className="text-[10px] text-blue-500/40 leading-relaxed uppercase tracking-[0.5em] font-black">
                   NEURAL_CORE_v8.4.2 // OK
                 </p>
              </div>
           </div>

           <div className="card-swiss !p-10 bg-white/[0.02] border border-white/5 relative overflow-hidden">
              <div className="absolute inset-0 technical-grid opacity-5 pointer-events-none" />
              <div className="flex items-center justify-between mb-10 relative z-10">
                <h4 className="label-swiss !mb-0 !text-white">Threat_Watchlist</h4>
                <Activity className="w-6 h-6 text-blue-600" />
              </div>
              <div className="space-y-4 relative z-10">
                 {['BATCH_SIG_S-492', 'ENTITY_BIO_Z_INC', 'VEC_ASIA_EU_01', 'SUBSTANCE_ALPHA_PX'].map((item, i) => (
                   <div key={i} className="flex items-center justify-between p-5 bg-black/40 border border-white/5 group hover:border-blue-600 transition-all cursor-crosshair shadow-inner">
                      <div className="flex items-center gap-5">
                        <div className="w-2.5 h-2.5 bg-red-600 animate-pulse rounded-full shadow-[0_0_10px_#ef4444]" />
                        <span className="text-[#a5adba] group-hover:text-white transition-colors uppercase font-black font-mono text-xs tracking-widest">{item}</span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-white/10 group-hover:text-blue-500 transition-all group-hover:translate-x-2" />
                   </div>
                 ))}
              </div>
              <button className="w-full mt-10 py-5 bg-blue-600/5 border border-blue-600/20 font-black text-[10px] uppercase tracking-[0.4em] text-blue-400 hover:bg-blue-600 hover:text-white transition-all shadow-2xl">
                ACCESS_RESTRICTED_ROOT
              </button>
           </div>
        </div>
      </div>

      <AnimatePresence>
        {showReportForm && (
          <div className="fixed inset-0 bg-black/95 backdrop-blur-xl z-[100] flex items-center justify-center p-6 sm:p-12">
             <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 100 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 100 }}
              className="bg-[#0f1115] border border-white/10 p-16 max-w-3xl w-full shadow-[0_0_150px_rgba(37,99,235,0.15)] relative overflow-hidden"
             >
                <div className="absolute inset-0 technical-grid pointer-events-none opacity-5" />
                <div className="relative z-10">
                  <div className="flex justify-between items-center mb-16">
                     <div>
                       <h3 className="text-4xl font-black tracking-tighter text-white uppercase mb-2">SIGNAL_TRANSMISSION</h3>
                       <p className="text-[10px] font-black text-blue-500 uppercase tracking-[0.5em]">Global Operational Registry Bridge [GORB]</p>
                     </div>
                     <button onClick={() => setShowReportForm(false)} className="p-4 bg-white/5 hover:bg-red-600 transition-all border border-white/10 group">
                       <X className="w-8 h-8 text-white group-hover:scale-110 transition-transform" />
                     </button>
                  </div>

                  <form className="space-y-10" onSubmit={handleSubmit}>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                       <div className="space-y-4">
                          <label className="label-swiss !text-blue-500">Anomaly_Clasification</label>
                          <select 
                            name="type"
                            className="w-full bg-black/60 border border-white/10 p-5 text-sm text-white uppercase font-black focus:outline-none focus:border-blue-600 transition-all appearance-none tracking-[0.1em]"
                          >
                             <option value="Side Effect_Audit">Side_Effect_Audit</option>
                             <option value="Packaging_Anomaly">Packaging_Anomaly</option>
                             <option value="Fraud_Detection">Fraud_Signal</option>
                             <option value="Theft_Signal">Illicit_Theft_Signal</option>
                          </select>
                       </div>
                       <div className="space-y-4">
                          <label className="label-swiss !text-blue-500">Medical_Entity_UID</label>
                          <input 
                            name="drug"
                            className="w-full bg-black/60 border border-white/10 p-5 text-sm text-white uppercase font-black focus:outline-none focus:border-blue-600 transition-all placeholder:text-[#5e6c84]/20 tracking-[0.1em]" 
                            placeholder="ENTITY_DESC..." 
                            required
                          />
                       </div>
                     </div>
                     <div className="space-y-4">
                        <label className="label-swiss !text-blue-500">Heuristic_Observation_Buffer</label>
                        <textarea 
                          name="msg"
                          className="w-full bg-black/60 border border-white/10 p-6 text-sm text-white uppercase font-black min-h-[180px] focus:outline-none focus:border-blue-600 transition-all placeholder:text-[#5e6c84]/20 tracking-[0.15em] custom-scrollbar" 
                          placeholder="DETAILED_ANOMALY_LOGGING_DATA..." 
                          required
                        />
                     </div>
                     <button 
                       disabled={submitting}
                       className="w-full py-8 bg-blue-600 text-white font-black hover:bg-blue-700 transition-all flex items-center justify-center gap-6 uppercase text-sm tracking-[0.5em] disabled:opacity-50 relative group overflow-hidden"
                     >
                        <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[0%] transition-transform duration-500" />
                        <div className="relative z-10 flex items-center gap-6">
                          {buttonIcon(submitting)}
                          {submitting ? 'Transmitting_Data_Packet...' : 'Broadcast_Encrypted_Signal'}
                        </div>
                     </button>
                  </form>
                </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function LoadingSpinner() {
  return (
    <div className="relative w-12 h-12">
      <div className="absolute inset-0 border-4 border-[#0d21a1]/20" />
      <div className="absolute inset-0 border-4 border-t-[#0d21a1] animate-spin" />
    </div>
  );
}

function buttonIcon(loading: boolean) {
  if (loading) return <Loader2 className="w-5 h-5 animate-spin" />;
  return <Zap className="w-5 h-5 shadow-[0_0_15px_rgba(255,255,255,0.5)]" />;
}
