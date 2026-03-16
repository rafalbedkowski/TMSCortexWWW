import { motion } from "motion/react";
import { 
  Gauge, 
  Activity, 
  Zap, 
  Fuel, 
  Clock,
  TrendingUp,
  BarChart3
} from "lucide-react";

export function ProductDashboardVisualization() {
  return (
    <div className="w-full max-w-[1200px] mx-auto px-6 mb-20">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="relative rounded-2xl border border-[#0B0B0C]/5 bg-white shadow-2xl shadow-[#0B0B0C]/5 overflow-hidden"
      >
        {/* Dashboard UI Chrome */}
          <div className="flex items-center justify-between px-8 py-4 border-b border-[#0B0B0C]/5 bg-white/80 backdrop-blur-md sticky top-0 z-50">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400/20 border border-red-400/40" />
              <div className="w-3 h-3 rounded-full bg-amber-400/20 border border-amber-400/40" />
              <div className="w-3 h-3 rounded-full bg-green-400/20 border border-green-400/40" />
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded bg-[#2563EB] flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-white rounded-full" />
              </div>
              <div className="text-[11px] font-bold text-[#0B0B0C] tracking-[0.2em] uppercase">
                TMS Cortex <span className="text-[#6B6F76] font-light">OS v4.2</span>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="hidden md:flex items-center gap-4 text-[10px] font-bold text-[#6B6F76] uppercase tracking-widest">
                <span>Dashboard</span>
                <span className="opacity-20">Analytics</span>
                <span className="opacity-20">Assets</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#2563EB] text-white text-[10px] font-bold uppercase tracking-widest shadow-lg shadow-[#2563EB]/20">
                <div className="w-1 h-1 rounded-full bg-white animate-pulse" />
                Live
              </div>
            </div>
          </div>

          <div className="p-8 lg:p-12 space-y-12">
            {/* Top Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {/* OEE */}
              <div className="group relative p-6 rounded-2xl bg-[#F7F8FA]/50 border border-[#0B0B0C]/5 transition-all duration-300 hover:shadow-xl hover:shadow-[#0B0B0C]/5 hover:-translate-y-1">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-[#6B6F76]">
                    <Gauge size={14} className="text-[#2563EB]" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">OEE</span>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-green-500 shadow-sm shadow-green-500/50" />
                </div>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-4xl font-light text-[#0B0B0C]">92.4</span>
                  <span className="text-lg font-light text-[#6B6F76]">%</span>
                </div>
                <div className="h-1.5 w-full bg-[#0B0B0C]/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "92.4%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                    className="h-full bg-[#2563EB] shadow-[0_0_8px_rgba(37,99,235,0.4)]" 
                  />
                </div>
                <p className="mt-3 text-[10px] text-green-600 font-medium">+2.1% od ostatniej zmiany</p>
              </div>

              {/* Production Output */}
              <div className="group relative p-6 rounded-2xl bg-[#F7F8FA]/50 border border-[#0B0B0C]/5 transition-all duration-300 hover:shadow-xl hover:shadow-[#0B0B0C]/5 hover:-translate-y-1">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-[#6B6F76]">
                    <BarChart3 size={14} className="text-[#2563EB]" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">Output</span>
                  </div>
                </div>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-4xl font-light text-[#0B0B0C]">1,247</span>
                  <span className="text-lg font-light text-[#6B6F76]">/h</span>
                </div>
                <div className="flex items-center gap-1.5 text-green-600 text-[11px] font-medium">
                  <TrendingUp size={12} />
                  <span>112.4% celu</span>
                </div>
              </div>

              {/* Energy Consumption */}
              <div className="group relative p-6 rounded-2xl bg-[#F7F8FA]/50 border border-[#0B0B0C]/5 transition-all duration-300 hover:shadow-xl hover:shadow-[#0B0B0C]/5 hover:-translate-y-1">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-[#6B6F76]">
                    <Zap size={14} className="text-[#2563EB]" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">Energy</span>
                  </div>
                </div>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-4xl font-light text-[#0B0B0C]">847</span>
                  <span className="text-lg font-light text-[#6B6F76]">kW</span>
                </div>
                <div className="text-[11px] text-[#6B6F76] font-medium flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#2563EB]/40" />
                  Optymalizacja: -3.2%
                </div>
              </div>

              {/* Fuel Usage */}
              <div className="group relative p-6 rounded-2xl bg-[#F7F8FA]/50 border border-[#0B0B0C]/5 transition-all duration-300 hover:shadow-xl hover:shadow-[#0B0B0C]/5 hover:-translate-y-1">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-[#6B6F76]">
                    <Fuel size={14} className="text-[#2563EB]" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">Fuel</span>
                  </div>
                </div>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-4xl font-light text-[#0B0B0C]">342</span>
                  <span className="text-lg font-light text-[#6B6F76]">L/h</span>
                </div>
                <div className="text-[11px] text-amber-600 font-medium flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                  Uzupełnienie za 4.5h
                </div>
              </div>

              {/* Machine Uptime */}
              <div className="group relative p-6 rounded-2xl bg-[#F7F8FA]/50 border border-[#0B0B0C]/5 transition-all duration-300 hover:shadow-xl hover:shadow-[#0B0B0C]/5 hover:-translate-y-1">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-[#6B6F76]">
                    <Clock size={14} className="text-[#2563EB]" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">Uptime</span>
                  </div>
                </div>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-4xl font-light text-[#0B0B0C]">99.8</span>
                  <span className="text-lg font-light text-[#6B6F76]">%</span>
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(12)].map((_, i) => (
                    <div key={i} className="flex-1 h-3 rounded-sm bg-[#F7F8FA] overflow-hidden">
                      <div className="w-full h-full bg-green-500 opacity-80" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Main Visual Content */}
            <div className="grid grid-cols-12 gap-8">
              <div className="col-span-12 lg:col-span-8 bg-white rounded-2xl border border-[#0B0B0C]/5 p-8 shadow-sm">
                <div className="flex items-center justify-between mb-12">
                  <div>
                    <h4 className="text-lg font-medium text-[#0B0B0C] tracking-tight">Timeline Wydajności</h4>
                    <p className="text-xs text-[#6B6F76] font-light mt-1">Ostatnie 24 godziny operacji maszynowej</p>
                  </div>
                  <div className="flex gap-6">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#2563EB] shadow-sm shadow-[#2563EB]/40" />
                      <span className="text-[11px] font-medium text-[#6B6F76] uppercase tracking-wider">Aktualne</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#0B0B0C]/10" />
                      <span className="text-[11px] font-medium text-[#6B6F76] uppercase tracking-wider">Prognoza</span>
                    </div>
                  </div>
                </div>
                
                <div className="relative h-[340px] w-full px-2">
                  <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                    {[100, 75, 50, 25, 0].map((val) => (
                      <div key={val} className="flex items-center gap-4 w-full">
                        <span className="text-[10px] font-mono text-[#6B6F76]/50 w-6">{val}%</span>
                        <div className="h-[1px] flex-1 bg-[#0B0B0C]/5" />
                      </div>
                    ))}
                  </div>

                  <svg className="w-full h-full overflow-visible relative z-10 pt-2 pb-2">
                    {/* Main path */}
                    <motion.path
                      d="M 0 200 Q 50 160 100 220 T 200 180 T 300 240 T 400 150 T 500 190 T 600 140 T 700 210 T 800 170 T 900 230 T 1000 180"
                      fill="none"
                      stroke="#2563EB"
                      strokeWidth="3"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 2, ease: "easeInOut" }}
                      style={{ scaleX: "1", originX: 0 }}
                    />

                    {/* Prediction path - dashed */}
                    <motion.path
                      d="M 1000 180 Q 1050 160 1100 200 T 1200 170"
                      fill="none"
                      stroke="#0B0B0C"
                      strokeWidth="2"
                      strokeDasharray="6 4"
                      strokeOpacity="0.2"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 1.5 }}
                    />

                    {/* Gradient area */}
                    <motion.path
                      d="M 0 200 Q 50 160 100 220 T 200 180 T 300 240 T 400 150 T 500 190 T 600 140 T 700 210 T 800 170 T 900 230 T 1000 180 V 340 H 0 Z"
                      fill="url(#gradient-blue-new)"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 0.1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 2, delay: 0.5 }}
                    />

                    <defs>
                      <linearGradient id="gradient-blue-new" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#2563EB" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    {/* Data Points */}
                    <motion.circle
                      cx="400" cy="150" r="4"
                      fill="white" stroke="#2563EB" strokeWidth="2"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ delay: 1.2 }}
                    />
                    <motion.circle
                      cx="600" cy="140" r="4"
                      fill="white" stroke="#2563EB" strokeWidth="2"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ delay: 1.4 }}
                    />
                  </svg>
                </div>
              </div>

              <div className="col-span-12 lg:col-span-4 space-y-8">
                <div className="bg-[#F7F8FA]/50 rounded-2xl border border-[#0B0B0C]/5 p-8">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="p-2 rounded-lg bg-[#2563EB]/10">
                      <Activity size={16} className="text-[#2563EB]" />
                    </div>
                    <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#6B6F76]">Wgląd Operacyjny</h4>
                  </div>
                  <div className="space-y-6">
                    <div className="group p-4 rounded-xl bg-white border border-[#0B0B0C]/5 transition-all hover:shadow-md">
                      <div className="flex items-start gap-4">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#2563EB] mt-1.5 shrink-0 shadow-[0_0_8px_rgba(37,99,235,0.6)]" />
                        <div>
                          <p className="text-sm font-semibold text-[#0B0B0C] mb-1">Anomalia Wydajności</p>
                          <p className="text-[11px] text-[#6B6F76] font-light leading-relaxed">Wykryto spadek o 4% na Linii 3. Rekomendowana rekalibracja za 20 minut.</p>
                        </div>
                      </div>
                    </div>
                    <div className="group p-4 rounded-xl bg-white border border-[#0B0B0C]/5 transition-all hover:shadow-md">
                      <div className="flex items-start gap-4">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 shrink-0 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                        <div>
                          <p className="text-sm font-semibold text-[#0B0B0C] mb-1">Optymalizacja Energii</p>
                          <p className="text-[11px] text-[#6B6F76] font-light leading-relaxed">Aktywne chłodzenie zoptymalizowane. Oszczędność 12kW/h w całym obiekcie.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-[#0B0B0C] rounded-2xl p-8 text-white relative overflow-hidden shadow-2xl shadow-[#0B0B0C]/20">
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-6">
                      <div className="w-2 h-2 rounded-full bg-[#2563EB] animate-pulse" />
                      <p className="text-[10px] font-bold uppercase tracking-widest text-white/50">Predykcja AI</p>
                    </div>
                    <p className="text-xl font-light mb-8 leading-snug">Wydajność na zmianę B wzrośnie o <span className="text-[#2563EB] font-medium italic">5.2%</span> przy obecnych parametrach.</p>
                    <div className="flex items-center justify-between py-4 border-t border-white/10">
                      <div className="space-y-1">
                        <p className="text-[9px] uppercase tracking-tighter text-white/30 font-bold">Pewność</p>
                        <p className="text-xs font-mono">98.4%</p>
                      </div>
                      <div className="space-y-1 text-right">
                        <p className="text-[9px] uppercase tracking-tighter text-white/30 font-bold">Model</p>
                        <p className="text-xs font-mono">CORTEX-V4.2</p>
                      </div>
                    </div>
                  </div>
                  <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#2563EB]/20 blur-[60px] rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
  );
}
