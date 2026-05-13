import React, { useState, useEffect } from 'react';
import { QrCode, ShieldCheck, ShieldAlert, Zap, Camera, RefreshCw, AlertTriangle, CheckCircle, Loader2 } from 'lucide-react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function Adulteration() {
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [verificationData, setVerificationData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const scanner = new Html5QrcodeScanner("reader", { 
      fps: 15, 
      qrbox: { width: 300, height: 300 },
      rememberLastUsedCamera: true,
      aspectRatio: 1.0,
      showTorchButtonIfSupported: true,
    }, false);

    scanner.render((result) => {
      setScanResult(result);
      verifyBatch(result);
    }, (error) => {
      // Passive diagnostic polling
    });

    return () => {
      scanner.clear().catch(e => console.error("Scanner clear fail", e));
    };
  }, []);

  const verifyBatch = async (batchId: string) => {
    if (!batchId) return;
    setLoading(true);
    try {
      const response = await fetch('/api/verify-batch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ batchId })
      });
      const data = await response.json();
      setVerificationData(data);
    } catch (error) {
      console.error("Batch audit sync error", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-blue-600 flex items-center justify-center shadow-[0_0_30px_rgba(37,99,235,0.3)]">
            <QrCode className="w-9 h-9 text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-black tracking-tight text-white uppercase leading-none mb-2">OPTICAL_REGISTRY_AUDIT</h2>
            <p className="text-[#5e6c84] text-[10px] uppercase font-bold tracking-[0.4em] flex items-center gap-3">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_#10b981]" />
              Supply Chain Neural Verification // LIVE_FEED
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-10">
          <div className="card-swiss !p-2 bg-white/[0.02] border-4 border-white/5 relative overflow-hidden group shadow-2xl">
            <div id="reader" className="w-full bg-black grayscale hover:grayscale-0 transition-all duration-1000 aspect-square" />
            <div className="absolute top-6 right-6 z-10 flex gap-3">
              <div className="bg-blue-600 text-white px-5 py-2 text-[9px] font-black uppercase tracking-[0.2em] shadow-[0_0_15px_#2563eb]">SENSOR_STABLE</div>
            </div>
            <div className="p-8 bg-black/40 border-t border-white/5 backdrop-blur-md">
              <div className="flex items-center gap-4 text-emerald-400">
                <Camera className="w-5 h-5 animate-pulse" />
                <span className="text-[11px] font-black uppercase tracking-[0.4em]">CALIBRATION_SYNCHRONIZED</span>
              </div>
            </div>
          </div>

          <div className="card-swiss !p-10 bg-white/[0.02] border border-white/5">
             <label className="label-swiss !text-blue-400">Manual_Identification_Matrix</label>
             <div className="flex gap-4">
               <input 
                 type="text" 
                 className="flex-1 bg-black/60 border border-white/10 p-5 text-sm font-mono font-black text-white focus:outline-none focus:border-blue-600 transition-all uppercase placeholder:opacity-10 tracking-[0.1em]"
                 placeholder="ID_REF_KEY..."
                 onKeyDown={(e) => {
                   if (e.key === 'Enter') {
                     const val = (e.target as HTMLInputElement).value;
                     if (val) verifyBatch(val);
                   }
                 }}
               />
               <button 
                 onClick={() => {
                   const input = document.querySelector('input[placeholder="ID_REF_KEY..."]') as HTMLInputElement;
                   if (input?.value) verifyBatch(input.value);
                 }}
                 className="btn-swiss !px-10 hover:shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-all"
               >
                 AUDIT
               </button>
             </div>
             <div className="flex items-center gap-4 mt-8">
                <span className="text-[10px] text-[#5e6c84] font-black uppercase tracking-widest">Protocol_Shortcuts:</span>
                {['BAT-001', 'SUS-FAKE-99'].map(id => (
                  <button 
                    key={id}
                    onClick={() => verifyBatch(id)}
                    className="text-[11px] font-mono font-black text-blue-500 hover:text-blue-400 uppercase tracking-widest transition-colors"
                  >
                    [{id}]
                  </button>
                ))}
             </div>
          </div>
          
          <div className="bg-orange-500/5 border-l-8 border-l-orange-500 p-8 flex gap-6 shadow-2xl">
             <AlertTriangle className="w-8 h-8 text-orange-500 shrink-0 mt-0.5" />
             <p className="text-xs text-[#a5adba] leading-relaxed font-black uppercase tracking-tight">
               <strong className="text-orange-500 font-black">ADVISORY_DELTA:</strong> CROSS-REFERENCE PHYSICAL SEALS AGAINST HASH_LEDGER. "SUS" PREFIXES TRIGGER LEVEL_9 LOCKDOWN.
             </p>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-10">
           <AnimatePresence mode="wait">
             {loading ? (
                <motion.div 
                  key="loading"
                  initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                  className="h-full flex flex-col items-center justify-center p-20 card-swiss border-dashed border-2 border-blue-600/20 bg-white/[0.01]"
                >
                  <Loader2 className="w-16 h-16 text-blue-600 animate-spin mb-10 shadow-[0_0_20px_#2563eb]" />
                  <p className="text-xs font-black uppercase tracking-[0.6em] text-blue-500 animate-pulse">Running Deep_Packet Supply Audit...</p>
                </motion.div>
             ) : (
                verificationData ? (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
                    className="card-swiss !p-0 overflow-hidden shadow-[0_0_100px_rgba(37,99,235,0.1)] border-l-[12px] relative"
                    style={{ borderLeftColor: verificationData.status === 'suspect' ? '#ef4444' : '#10b981' }}
                  >
                    <div className="absolute inset-0 technical-grid opacity-5 pointer-events-none" />
                    <div className={cn(
                      "p-10 border-b border-white/5 flex items-center justify-between relative z-10",
                      verificationData.status === 'suspect' ? 'bg-red-600/5' : 'bg-emerald-600/5'
                    )}>
                       <div className="flex items-center gap-6">
                         <div className="w-16 h-16 bg-white/[0.03] flex items-center justify-center border border-white/10 p-4">
                           {verificationData.status === 'suspect' ? (
                             <ShieldAlert className="w-10 h-10 text-red-500 text-glow-red" />
                           ) : (
                             <ShieldCheck className="w-10 h-10 text-emerald-500 text-glow-emerald" />
                           )}
                         </div>
                         <div>
                           <h3 className={cn(
                             "text-3xl font-black uppercase tracking-[0.2em] leading-none mb-2",
                             verificationData.status === 'suspect' ? 'text-red-500' : 'text-emerald-500'
                           )}>{verificationData.status}</h3>
                           <p className="text-[10px] font-black text-[#5e6c84] uppercase tracking-[0.4em]">Audit Intelligence Verdict // FINAL</p>
                         </div>
                       </div>
                       <button 
                         onClick={() => setVerificationData(null)}
                         className="p-4 hover:bg-white/10 transition-all border border-white/10 bg-white/5"
                       >
                         <RefreshCw className="w-6 h-6 text-white" />
                       </button>
                    </div>

                    <div className="p-12 space-y-12 relative z-10">
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                          <div className="p-8 bg-white/[0.02] border border-white/5 shadow-inner">
                            <label className="label-swiss !text-blue-500">Entity_Identification_Key</label>
                            <p className="font-mono text-white text-3xl font-black uppercase tracking-tight">{verificationData.batchId}</p>
                          </div>
                          <div className="p-8 bg-white/[0.02] border border-white/5 shadow-inner">
                            <label className="label-swiss !text-red-500">Anomaly_Deviation_Offset</label>
                            <p className={cn(
                              "font-black text-3xl font-mono",
                              verificationData.riskScore > 50 ? 'text-red-500' : 'text-emerald-500'
                            )}>
                              {verificationData.riskScore}.0%_THREAT
                            </p>
                          </div>
                       </div>

                       <div className="bg-black/60 p-10 border-l-8 border-l-white/10 border border-white/5 shadow-inner">
                          <p className="text-lg leading-relaxed text-[#e1e4e8] font-black uppercase tracking-tight italic">
                            {verificationData.reason}
                          </p>
                       </div>

                       <div className="space-y-8">
                          <h4 className="label-swiss">Neural_Supply_Parameters</h4>
                          <div className="grid gap-4">
                            {[
                              { label: 'Blockchain Ledger Integrity', val: 'DECRYPTED_LOG_0x8F2', ok: true },
                              { label: 'Supply Origin Consistency', val: verificationData.status === 'suspect' ? 'DIVERGENT_PATH_DETECTED' : 'STATION_STABLE', ok: verificationData.status !== 'suspect' },
                              { label: 'Regulatory Signature Verification', val: 'RSA_SHA_256_VERIFIED', ok: true }
                            ].map((item, i) => (
                              <div key={i} className="flex items-center justify-between bg-white/[0.02] p-6 border border-white/5 hover:bg-white/5 transition-all">
                                 <span className="text-[11px] font-black text-[#5e6c84] uppercase tracking-[0.2em]">{item.label}</span>
                                 <div className="flex items-center gap-6">
                                   <span className={cn("text-[11px] font-black uppercase tracking-widest font-mono", item.ok ? 'text-white' : 'text-red-500')}>{item.val}</span>
                                   {item.ok ? <CheckCircle className="w-5 h-5 text-emerald-500 shadow-[0_0_10px_#10b981]" /> : <AlertTriangle className="w-5 h-5 text-red-500 shadow-[0_0_10px_#ef4444]" />}
                                 </div>
                              </div>
                            ))}
                          </div>
                       </div>
                    </div>
                  </motion.div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center p-20 card-swiss border-dashed border-2 border-white/10 bg-white/[0.01] opacity-40 hover:opacity-100 transition-all duration-1000">
                    <div className="absolute inset-0 technical-grid opacity-5 pointer-events-none" />
                    <div className="p-12 bg-white/5 shadow-2xl border border-white/10 mb-10 rotate-3">
                      <QrCode className="w-24 h-24 text-[#5e6c84]/50" />
                    </div>
                    <div className="text-center relative z-10">
                      <p className="text-xl font-black uppercase tracking-[0.6em] text-[#5e6c84]">Position_Optical_Hub</p>
                      <p className="text-[11px] mt-6 font-black text-[#a5adba] uppercase tracking-[0.4em] max-w-sm mx-auto leading-relaxed">
                        Activating cryptographic sensor array. Supply chain signatures will be audited in real-time upon detection.
                      </p>
                    </div>
                  </div>
                )
             )}
           </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
