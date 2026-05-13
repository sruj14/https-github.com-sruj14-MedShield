import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, ShieldAlert, Activity, Users, ShoppingCart, 
  TrendingUp, AlertCircle, Clock, Zap, Target, X, Cpu, Globe, Database, BarChart3
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, PieChart, Pie, Cell 
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { getClusterAnalysis } from '../services/geminiService';

export default function Dashboard() {
  const [stats, setStats] = useState<any>(null);
  const [showClusterModal, setShowClusterModal] = useState(false);
  const [showDiagnosticsModal, setShowDiagnosticsModal] = useState(false);
  const [clusterData, setClusterData] = useState<any>(null);
  const [diagnosticsData, setDiagnosticsData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch('/api/dashboard-summary')
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(err => console.error(err));
  }, []);

  const fetchClusterReport = async () => {
    setLoading(true);
    setShowClusterModal(true);
    try {
      const data = await getClusterAnalysis();
      setClusterData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchDiagnostics = async () => {
    setLoading(true);
    setShowDiagnosticsModal(true);
    try {
      const res = await fetch('/api/system-diagnostics');
      const data = await res.json();
      setDiagnosticsData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const ALERT_DATA = [
    { id: '1', type: 'interaction', msg: 'Multiple Opioid abuse attempts detected in Sector 4', severity: 'high', time: '2m ago' },
    { id: '2', type: 'adulteration', msg: 'Batch AMX-2024-01 flagged for route inconsistency', severity: 'critical', time: '15m ago' },
    { id: '3', type: 'supply', msg: 'New shipment verified: Biotech Labs -> Global Hub', severity: 'low', time: '1h ago' },
  ];

  const PIE_DATA = [
    { name: 'Verified', value: 85, color: '#10b981' },
    { name: 'Under Review', value: 12, color: '#f59e0b' },
    { name: 'Flagged', value: 3, color: '#ef4444' },
  ];

  if (!stats) return <div className="h-full flex flex-col items-center justify-center p-20 gap-6">
    <div className="w-16 h-16 border-4 border-blue-600/20 border-t-blue-600 animate-spin" />
    <div className="font-mono text-blue-600 animate-pulse uppercase tracking-[0.5em] text-[10px] font-black">ESTABLISHING_NODE_LINK...</div>
  </div>;

  const MOCK_AREA_DATA = [
    { time: '00:00', risk: 30, traffic: 400 },
    { time: '04:00', risk: 45, traffic: 520 },
    { time: '08:00', risk: 25, traffic: 890 },
    { time: '12:00', risk: 65, traffic: 1200 },
    { time: '16:00', risk: 40, traffic: 950 },
    { time: '20:00', risk: 35, traffic: 700 },
    { time: '23:59', risk: 50, traffic: 450 },
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-blue-600 flex items-center justify-center shadow-[0_0_30px_rgba(37,99,235,0.4)]">
            <Globe className="w-10 h-10 text-white" />
          </div>
          <div>
            <h2 className="text-4xl font-black tracking-tight text-white uppercase leading-none mb-2">NEURAL_COMMAND</h2>
            <p className="text-[#5e6c84] text-[10px] uppercase font-bold tracking-[0.4em] flex items-center gap-3">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_#10b981]" />
              Supply Intelligence Protocol 4.8.2 :: OPERATIONAL
            </p>
          </div>
        </div>
        <div className="flex items-center gap-6 bg-[#0f1115] border border-white/5 p-6 shadow-2xl">
           <div className="text-right">
             <p className="text-[9px] font-black text-[#5e6c84] uppercase tracking-widest mb-1">Grid_Latency</p>
             <p className="font-mono text-lg font-bold text-emerald-400">0.024ms</p>
           </div>
           <div className="w-[1px] h-10 bg-white/10" />
           <div className="text-right">
             <p className="text-[9px] font-black text-[#5e6c84] uppercase tracking-widest mb-1">Active_Relays</p>
             <p className="font-mono text-lg font-bold text-blue-400">1,204K</p>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Blockchain Integrity', val: `${stats.integrityIndex}%`, icon: ShieldCheck, color: 'text-emerald-400', bg: 'bg-emerald-400/5', trend: '+0.12%' },
          { label: 'Neural Threat Detection', val: stats.activeAlerts, icon: ShieldAlert, color: 'text-red-400', bg: 'bg-red-400/5', trend: 'CRITICAL' },
          { label: 'Relay Nodes Online', val: stats.nodesMonitored, icon: Activity, color: 'text-blue-400', bg: 'bg-blue-400/5', trend: 'STABLE' },
          { label: 'Deep Packet Audits', val: '1.2M', icon: Database, color: 'text-purple-400', bg: 'bg-purple-400/5', trend: '+14%' },
        ].map((stat, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}
            className="card-swiss group relative overflow-hidden flex flex-col justify-between h-48 border-l-4"
            style={{ borderLeftColor: stat.color === 'text-emerald-400' ? '#10b981' : stat.color === 'text-red-400' ? '#ef4444' : stat.color === 'text-blue-400' ? '#3b82f6' : '#a855f7' }}
          >
            <div className="flex items-center justify-between">
              <div className={cn("p-4 group-hover:scale-110 transition-transform duration-500", stat.bg)}>
                <stat.icon className={cn("w-6 h-6", stat.color)} />
              </div>
              <span className={cn("text-[10px] font-mono font-black uppercase", stat.color)}>{stat.trend}</span>
            </div>
            <div>
              <p className="text-4xl font-black text-white font-mono tracking-tighter leading-none">{stat.val}</p>
              <p className="label-swiss mt-4 mb-0 opacity-80">{stat.label}</p>
            </div>
            <div className="absolute right-[-20%] bottom-[-20%] w-32 h-32 bg-white/5 blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-8 card-swiss flex flex-col h-[520px] relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 blur-[100px]" />
           <div className="absolute left-10 top-10 flex items-center gap-3 z-10">
              <div className="w-1 h-8 bg-blue-600" />
              <div>
                <h3 className="text-sm font-black text-white uppercase tracking-[0.4em]">Audit Velocity Matrix</h3>
                <p className="text-[9px] text-[#5e6c84] uppercase font-bold tracking-widest mt-1">Cross-Sector Telemetry // Node_Alpha_Core</p>
              </div>
           </div>
           
           <div className="flex-1 mt-24 min-h-0 relative z-10 px-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MOCK_AREA_DATA}>
                  <defs>
                    <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorTraffic" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.02)" vertical={false} />
                  <XAxis 
                    dataKey="time" 
                    stroke="#344563" 
                    fontSize={10} 
                    fontFamily="JetBrains Mono" 
                    axisLine={false} 
                    tickLine={false} 
                    dy={15}
                  />
                  <YAxis 
                    stroke="#344563" 
                    fontSize={10} 
                    fontFamily="JetBrains Mono" 
                    axisLine={false} 
                    tickLine={false} 
                    dx={-10}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f1115', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '0', padding: '12px' }}
                    itemStyle={{ fontSize: '11px', fontFamily: 'JetBrains Mono', fontWeight: 'bold', textTransform: 'uppercase' }}
                    cursor={{ stroke: '#3b82f6', strokeWidth: 1 }}
                  />
                  <Area type="stepAfter" dataKey="risk" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#colorRisk)" animationDuration={2000} />
                  <Area type="monotone" dataKey="traffic" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorTraffic)" animationDuration={2500} />
                </AreaChart>
              </ResponsiveContainer>
           </div>
           
           <div className="flex gap-10 mt-10 p-6 bg-white/[0.02] border-t border-white/5 relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-red-500 shadow-[0_0_10px_#ef4444]" />
                <span className="text-[10px] font-black text-[#a5adba] uppercase tracking-widest">Neural Variance</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-blue-500 shadow-[0_0_10px_#3b82f6]" />
                <span className="text-[10px] font-black text-[#a5adba] uppercase tracking-widest">Network Load</span>
              </div>
           </div>
        </div>

        <div className="col-span-12 lg:col-span-4 card-swiss !p-0 flex flex-col h-[520px]">
           <div className="p-8 border-b-2 border-white/5 flex items-center justify-between bg-white/[0.02]">
              <h3 className="text-sm font-black text-white uppercase tracking-[0.3em]">Critical Threat Stream</h3>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-ping"></div>
                <span className="text-red-500 font-black text-[10px] uppercase tracking-widest">ACTUAL_TIME</span>
              </div>
           </div>
           <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
              {ALERT_DATA.map((alert) => (
                <div key={alert.id} className={cn(
                  "p-6 border-l-4 hover:translate-x-1 transition-all cursor-help bg-white/[0.03]",
                  alert.severity === 'critical' ? 'border-red-600 shadow-[inset_10px_0_30px_-10px_rgba(220,38,38,0.1)]' : 
                  alert.severity === 'high' ? 'border-orange-500' : 
                  'border-blue-600'
                )}>
                   <div className="flex justify-between items-center mb-3">
                      <p className={cn(
                        "text-[9px] font-black uppercase tracking-widest px-2 py-0.5 bg-black/40",
                        alert.severity === 'critical' ? 'text-red-500' : 'text-[#a5adba]'
                      )}>{alert.type} // AUDIT</p>
                      <span className="text-[9px] font-mono text-[#5e6c84] font-bold">{alert.time}</span>
                   </div>
                   <p className="text-[13px] text-white leading-relaxed font-bold uppercase tracking-tight">{alert.msg}</p>
                </div>
              ))}
           </div>
           <button className="p-6 bg-white/[0.05] hover:bg-blue-600 hover:text-white transition-all text-[10px] font-black text-white uppercase tracking-[0.4em] w-full">
             Deep Audit Protocols
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
         {/* Trust Distribution */}
         <div className="lg:col-span-4 card-swiss flex flex-col h-[520px]">
            <h3 className="text-sm font-black text-white uppercase tracking-[0.3em] mb-12">Registry Delta Distribution</h3>
            <div className="flex-1 flex flex-col items-center justify-center gap-12 relative overflow-hidden">
               <div className="absolute inset-0 blueprint-grid opacity-10" />
               <div className="w-[280px] h-[280px] shrink-0 relative z-10">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie 
                        data={PIE_DATA} 
                        innerRadius={80} 
                        outerRadius={120} 
                        paddingAngle={8} 
                        dataKey="value" 
                        stroke="none"
                        animationDuration={1500}
                      >
                        {PIE_DATA.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.8} />)}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                     <p className="text-[10px] font-black text-[#5e6c84] uppercase tracking-widest mb-1">TOTAL_REGS</p>
                     <p className="text-3xl font-black text-white font-mono uppercase shadow-lg">842.1K</p>
                  </div>
               </div>
               <div className="grid grid-cols-2 gap-4 w-full relative z-10">
                  {PIE_DATA.map((item) => (
                    <div key={item.name} className="flex flex-col p-4 bg-white/[0.03] border-l-2" style={{ borderLeftColor: item.color }}>
                       <span className="text-[9px] font-black uppercase text-[#5e6c84] tracking-widest mb-1">{item.name}</span>
                       <span className="font-mono text-lg font-bold text-white">{item.value}%</span>
                    </div>
                  ))}
               </div>
            </div>
         </div>

         {/* AI Summary Card */}
         <div className="lg:col-span-8 card-swiss relative overflow-hidden group border-r-8 border-r-blue-600 h-[520px]">
            <div className="absolute inset-0 technical-grid opacity-10" />
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-600 to-transparent" />
            
            <div className="relative z-10 flex flex-col h-full p-6 lg:p-12">
               <div className="flex items-center gap-5 mb-10">
                 <div className="w-16 h-16 bg-blue-600/10 border border-blue-600/30 flex items-center justify-center shadow-inner">
                   <Target className="w-8 h-8 text-blue-500 animate-pulse" />
                 </div>
                 <div>
                   <h4 className="text-[10px] font-black text-blue-400 uppercase tracking-[0.4em]">Neural Core Audit Engine</h4>
                   <p className="text-[9px] text-[#5e6c84] font-bold uppercase mt-1 tracking-widest">Version: 8.42.0 // STATUS: OPTIMAL</p>
                 </div>
                 <div className="ml-auto hidden md:block">
                   <div className="flex items-center gap-2 text-glow-emerald">
                     <Activity className="w-4 h-4 text-emerald-400" />
                     <span className="text-[9px] text-emerald-400 font-bold uppercase tracking-widest font-mono">Synced</span>
                   </div>
                 </div>
               </div>

               <h3 className="text-4xl font-black mb-8 tracking-tight text-white uppercase leading-tight max-w-2xl group-hover:text-blue-400 transition-colors">
                 Self-Healing Supply Path Optimization
               </h3>
               
               <p className="text-[15px] text-[#a5adba] leading-relaxed max-w-3xl mb-12 font-medium uppercase tracking-tighter">
                 The MedShield Neural Mesh has finalized deep packet inspection for Sector 7. Ledger consistency stands at 99.8%. AI predictive models suggest zero threat drift for the next 48 hours. Supply nodes in Berlin and Geneva report 100% cryptographic alignment. 
                 <span className="text-white font-bold ml-2">Recommendation: Scale audit frequency to 10s intervals for verified nodes.</span>
               </p>

               <div className="mt-auto flex flex-col sm:flex-row gap-6">
                 <button 
                  onClick={fetchClusterReport}
                  className="btn-swiss !bg-blue-600 hover:!bg-blue-500 flex items-center justify-center gap-4 !px-12 !py-5 shadow-2xl"
                 >
                   Deploy Vector Report <TrendingUp className="w-5 h-5 shadow-lg" />
                 </button>
                 <button 
                  onClick={fetchDiagnostics}
                  className="btn-outline-swiss hover:text-white hover:border-white !px-12 !py-5"
                 >
                   System Diagnostics
                 </button>
               </div>
            </div>
            <div className="absolute right-[-10%] bottom-[-10%] w-[500px] h-[500px] bg-blue-600/5 blur-[150px] rounded-full pointer-events-none" />
         </div>
      </div>

      {/* Cluster Analysis Modal */}
      <AnimatePresence>
        {showClusterModal && (
          <div className="fixed inset-0 bg-black/95 backdrop-blur-xl z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              className="bg-[#0f1115] border border-white/10 rounded-none overflow-hidden max-w-4xl w-full max-h-[85vh] flex flex-col shadow-[0_0_100px_rgba(37,99,235,0.1)]"
            >
              <div className="p-8 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 bg-blue-600 flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-black text-lg uppercase tracking-widest">Neural Vector Audit</h3>
                    <p className="text-[9px] text-[#5e6c84] font-bold uppercase tracking-[0.4em] mt-1">Classification: ALPHA_RESTRICTED</p>
                  </div>
                </div>
                <button onClick={() => setShowClusterModal(false)} className="p-3 bg-white/5 hover:bg-white/10 transition-colors border border-white/5">
                  <X className="w-6 h-6 text-white" />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-12 custom-scrollbar relative">
                <div className="absolute inset-0 technical-grid opacity-5 pointer-events-none" />
                {loading ? (
                  <div className="h-64 flex flex-col items-center justify-center gap-8">
                    <div className="w-16 h-16 border-4 border-blue-600/20 border-t-blue-600 animate-spin shadow-[0_0_20px_#2563eb]" />
                    <p className="text-[11px] font-black text-blue-400 uppercase tracking-[0.6em] animate-pulse">Reconstructing Vector Clusters...</p>
                  </div>
                ) : clusterData ? (
                  <div className="space-y-12 relative z-10">
                    <div className="p-10 bg-blue-600/5 border-l-8 border-l-blue-600">
                      <h4 className="label-swiss !text-blue-400">Intelligence Synthesis</h4>
                      <p className="text-lg text-white leading-relaxed font-bold uppercase tracking-tight">{clusterData.summary}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {clusterData.clusters?.map((cluster: any, i: number) => (
                        <div key={i} className="bg-white/[0.02] border border-white/5 p-8 hover:bg-white/[0.05] transition-all group">
                          <div className="flex justify-between items-start mb-8">
                            <span className="text-[11px] font-black text-blue-400 uppercase tracking-widest flex items-center gap-2">
                              {i + 1}. {cluster.name}
                            </span>
                            <span className={cn(
                              "px-3 py-1 text-[9px] font-black uppercase tracking-widest",
                              cluster.risk === 'CRITICAL' ? 'bg-red-600 text-white shadow-[0_0_15px_#ef4444]' : 'bg-orange-500 text-white'
                            )}>
                              {cluster.risk}
                            </span>
                          </div>
                          <p className="text-[13px] text-[#a5adba] leading-relaxed font-bold uppercase tracking-tight mb-8">{cluster.findings}</p>
                          <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                             <div className="flex-1 h-1.5 bg-white/5 max-w-[120px]">
                               <div className="h-full bg-blue-600" style={{ width: '92%' }} />
                             </div>
                             <span className="text-[9px] font-black text-[#5e6c84] uppercase tracking-widest">Confidence: 0.9242 [SIGMA]</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="text-[10px] text-[#5e6c84] font-black text-center pt-12 border-t border-white/5 uppercase tracking-[0.8em]">
                      // END_TRANSMISSION // REF: {clusterData.timestamp}
                    </div>
                  </div>
                ) : null}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* System Diagnostics Modal */}
      <AnimatePresence>
        {showDiagnosticsModal && (
          <div className="fixed inset-0 bg-black/95 backdrop-blur-xl z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#0f1115] border border-white/10 rounded-none overflow-hidden max-w-2xl w-full shadow-[0_0_100px_rgba(37,99,235,0.1)]"
            >
              <div className="p-8 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-emerald-500 flex items-center justify-center">
                    <Cpu className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-white font-black text-sm uppercase tracking-[0.3em]">Hardware_Subsystem_Audit</h3>
                </div>
                <button onClick={() => setShowDiagnosticsModal(false)} className="p-3 bg-white/5 hover:bg-white/10 transition-colors border border-white/5">
                  <X className="w-6 h-6 text-white" />
                </button>
              </div>

              <div className="p-12 relative overflow-hidden">
                <div className="absolute inset-0 technical-grid opacity-5 pointer-events-none" />
                {loading ? (
                   <div className="h-48 flex items-center justify-center">
                      <p className="text-[11px] font-black text-emerald-400 uppercase tracking-[0.6em] animate-pulse">Interrogating Remote Nodes...</p>
                   </div>
                ) : diagnosticsData ? (
                  <div className="space-y-10 relative z-10">
                    <div className="grid grid-cols-2 gap-8">
                      <div className="border border-white/5 p-6 bg-white/[0.02] shadow-inner">
                        <p className="label-swiss !text-emerald-400">Core_Engine</p>
                        <p className="text-emerald-400 font-black text-2xl font-mono uppercase text-glow-emerald">{diagnosticsData.status}</p>
                      </div>
                      <div className="border border-white/5 p-6 bg-white/[0.02]">
                        <p className="label-swiss">Node_Uptime</p>
                        <p className="text-blue-400 font-black text-2xl font-mono">{(diagnosticsData.uptime / 60).toFixed(1)}M</p>
                      </div>
                    </div>

                    <div className="border border-white/5 bg-black/40 shadow-inner">
                      {diagnosticsData.subsystems?.map((sys: any, i: number) => (
                        <div key={i} className="p-6 flex items-center justify-between hover:bg-white/[0.03] transition-all border-b border-white/5 last:border-0">
                          <div className="flex items-center gap-5">
                            {sys.name === 'AI_CORE_ENGINE' ? <Target className="w-5 h-5 text-blue-500" /> :
                             sys.name === 'BLOCKCHAIN_LEDGER_SYNC' ? <Activity className="w-5 h-5 text-emerald-500" /> :
                             sys.name === 'VECTOR_DB_CLUSTER' ? <Database className="w-5 h-5 text-purple-500" /> :
                             <Globe className="w-5 h-5 text-orange-500" />}
                            <span className="text-[12px] font-black text-white uppercase tracking-widest">{sys.name}</span>
                          </div>
                          <div className="flex items-center gap-5">
                             <span className="text-[11px] font-bold text-[#5e6c84] font-mono">{sys.latency || sys.precision || sys.index_count || sys.drift}</span>
                             <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_100px_#10b981]" />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-between items-center text-[10px] font-black text-[#5e6c84] uppercase tracking-widest pt-8 border-t border-white/5">
                       <span>Engine_V: {diagnosticsData.version}</span>
                       <span className="font-mono text-blue-400">{diagnosticsData.timestamp}</span>
                    </div>
                  </div>
                ) : null}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
