import React, { useState } from 'react';
import { 
  ShieldCheck, 
  LayoutDashboard, 
  Search, 
  MapPin, 
  Scan, 
  FileText, 
  AlertCircle,
  Menu,
  X,
  User as UserIcon,
  LogOut
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Dashboard from './pages/Dashboard';
import SafetyChecker from './pages/SafetyChecker';
import Tracking from './pages/Tracking';
import Adulteration from './pages/Adulteration';
import Intelligence from './pages/Intelligence';
import { cn } from './lib/utils';

type Page = 'dashboard' | 'safety' | 'tracking' | 'adulteration' | 'reports';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Command Center', icon: LayoutDashboard },
    { id: 'safety', label: 'Safety Checker', icon: ShieldCheck },
    { id: 'tracking', label: 'Supply Chain', icon: MapPin },
    { id: 'adulteration', label: 'Verify Batch', icon: Scan },
    { id: 'reports', label: 'Intelligence Feed', icon: AlertCircle },
  ];

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard />;
      case 'safety': return <SafetyChecker />;
      case 'tracking': return <Tracking />;
      case 'adulteration': return <Adulteration />;
      case 'reports': return <Intelligence />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0b0d] text-[#e1e4e8] font-sans flex flex-col overflow-hidden relative">
      {/* Background Grid Layer */}
      <div className="absolute inset-0 technical-grid pointer-events-none" />

      {/* Top Header */}
      <nav className="h-20 border-b border-white/5 bg-[#0f1115] flex items-center justify-between px-8 shrink-0 z-50 shadow-2xl">
        <div className="flex items-center gap-6">
          <div className="w-12 h-12 bg-blue-600 flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.3)]">
            <ShieldCheck className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white tracking-widest uppercase leading-none">MED<span className="text-blue-500">SHIELD</span></h1>
            <p className="text-[9px] uppercase font-black tracking-[0.4em] text-[#5e6c84] font-mono mt-1">GLOBAL_INTEGRITY_INDEX_v8.4.2</p>
          </div>
        </div>
        
        <div className="hidden lg:flex items-center gap-10">
          <div className="flex flex-col items-end">
            <span className="text-[9px] text-[#5e6c84] uppercase font-black tracking-[0.2em]">Threat_Vector</span>
            <span className="text-red-500 font-mono font-black uppercase text-xs animate-pulse text-glow-red">ELEVATED: 64.2 [SIGMA]</span>
          </div>
          <div className="h-10 w-[1px] bg-white/10"></div>
          <div className="flex gap-5 items-center">
            <div className="text-right">
              <p className="text-[11px] text-white font-black uppercase tracking-widest">OP_RAO_772</p>
              <p className="text-[9px] text-blue-400 font-mono font-black uppercase tracking-[0.2em]">Senior_Inspector</p>
            </div>
            <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 transition-all cursor-pointer">
              <UserIcon className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-3 bg-white/5 border border-white/10">
          <Menu className="w-7 h-7 text-white" />
        </button>
      </nav>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar / Navigation Rail */}
        <aside className={cn(
          "fixed lg:relative inset-y-0 left-0 w-80 bg-[#0f1115] border-r border-white/5 z-[60] transition-transform duration-300 flex flex-col shadow-2xl",
          !sidebarOpen && "-translate-x-full lg:translate-x-0"
        )}>
          {/* Mobile Sidebar Header */}
          <div className="lg:hidden p-8 border-b border-white/5 flex justify-between items-center bg-black">
            <span className="font-black text-white tracking-[0.5em] uppercase text-xs">NAV_BRIDGE</span>
            <button onClick={() => setSidebarOpen(false)} className="p-2 bg-white/5"><X className="w-6 h-6 text-white" /></button>
          </div>

          <nav className="flex-1 p-8 space-y-2">
            <p className="px-5 text-[10px] font-black uppercase tracking-[0.5em] text-[#5e6c84] mb-8 mt-4">Command_Protocol</p>
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id as Page);
                  setSidebarOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-5 px-6 py-4 transition-all group relative border-l-[3px]",
                  currentPage === item.id 
                    ? "bg-blue-600/10 text-blue-400 border-blue-600" 
                    : "text-[#5e6c84] hover:text-white hover:bg-white/5 border-transparent"
                )}
              >
                <item.icon className={cn(
                  "w-5 h-5 transition-colors",
                  currentPage === item.id ? "text-blue-500" : "group-hover:text-blue-400"
                )} />
                <span className="text-[11px] uppercase font-black tracking-[0.25em]">{item.label}</span>
                {currentPage === item.id && (
                  <div className="absolute right-6 w-1.5 h-1.5 bg-blue-600 rounded-full shadow-[0_0_10px_#2563eb]" />
                )}
              </button>
            ))}
          </nav>

          <div className="p-8 border-t border-white/5 bg-black/40">
             <div className="flex justify-between items-center text-[10px] font-black text-[#5e6c84] uppercase tracking-[0.3em] mb-4">
                <span>Ledger_Health</span>
                <span className="text-emerald-400 animate-pulse">OPTIMAL</span>
             </div>
             <div className="w-full h-1.5 bg-white/5 rounded-none overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "92%" }}
                  transition={{ duration: 2, ease: "easeOut" }}
                  className="h-full bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.5)]" 
                />
             </div>
          </div>
        </aside>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto bg-[#0a0b0d] relative custom-scrollbar">
          <div className="absolute inset-0 technical-grid opacity-5 pointer-events-none" />
          <div className="p-8 lg:p-16 max-w-[1700px] mx-auto pb-40 relative z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, ease: "circOut" }}
              >
                {renderPage()}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>

      {/* Footer Status Bar */}
      <footer className="h-12 bg-[#0f1115] border-t border-white/10 px-8 flex items-center justify-between shrink-0 z-50">
        <div className="flex gap-10">
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 bg-blue-600 rounded-full shadow-[0_0_10px_#2563eb]"></div>
            <span className="text-[10px] font-black text-[#5e6c84] uppercase tracking-[0.3em]">Neural_Mesh // Connected</span>
          </div>
          <div className="h-6 w-[1px] bg-white/10 hidden sm:block"></div>
          <span className="text-[10px] font-black text-[#5e6c84] uppercase tracking-[0.3em] hidden sm:inline">Encryption: AES-4096-QUANTUM</span>
        </div>
        <div className="flex items-center gap-10">
          <span className="text-[10px] text-[#5e6c84] font-mono font-bold uppercase tracking-widest hidden sm:inline">{new Date().toISOString().replace('T', ' ').split('.')[0]}</span>
          <div className="px-4 py-1 bg-blue-600/10 border border-blue-600/30">
            <span className="text-[9px] text-blue-400 font-black uppercase tracking-[0.3em]">PROTOCOL: LEVEL_8_SIGMA</span>
          </div>
        </div>
      </footer>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[55] lg:hidden"
          />
        )}
      </AnimatePresence>
    </div>
  );
}
