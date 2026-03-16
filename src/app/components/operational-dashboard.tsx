import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { 
  Gauge, 
  Zap, 
  Fuel, 
  TrendingUp,
  AlertCircle,
  Settings,
  Activity
} from "lucide-react";

const mockData = {
  oee: { value: 92.4, trend: "+2.3%", status: "good" },
  production: { value: 1247, trend: "+12.4%", status: "excellent" },
  fuel: { value: 342, trend: "-5.1%", status: "good" },
  energy: { value: 847, trend: "-3.2%", status: "good" },
  downtime: { value: 2.1, trend: "-15.3%", status: "excellent" },
  efficiency: { value: 94.8, trend: "+4.1%", status: "excellent" },
};

const productionData = [
  { time: "00", value: 45, target: 50 },
  { time: "02", value: 52, target: 50 },
  { time: "04", value: 48, target: 50 },
  { time: "06", value: 62, target: 60 },
  { time: "08", value: 68, target: 60 },
  { time: "10", value: 75, target: 70 },
  { time: "12", value: 85, target: 80 },
  { time: "14", value: 92, target: 85 },
  { time: "16", value: 88, target: 85 },
  { time: "18", value: 78, target: 75 },
  { time: "20", value: 65, target: 70 },
  { time: "22", value: 52, target: 60 },
];

const machines = [
  { id: 1, name: "Linia A", x: 15, y: 25, status: "active", oee: 94 },
  { id: 2, name: "Linia B", x: 40, y: 20, status: "active", oee: 91 },
  { id: 3, name: "Linia C", x: 65, y: 30, status: "warning", oee: 76 },
  { id: 4, name: "Linia D", x: 85, y: 25, status: "active", oee: 89 },
  { id: 5, name: "Pakowanie 1", x: 25, y: 60, status: "active", oee: 96 },
  { id: 6, name: "Pakowanie 2", x: 50, y: 65, status: "active", oee: 93 },
  { id: 7, name: "Magazyn", x: 75, y: 70, status: "idle", oee: 0 },
];

export function OperationalDashboard() {
  const [activeMetric, setActiveMetric] = useState<string | null>(null);
  const [liveValue, setLiveValue] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveValue((prev) => (prev + 1) % 100);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full py-12 md:py-24 bg-[#F7F8FA]/50">
      {/* Main Dashboard Container - No card, full width industrial OS feel */}
      <div className="relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-[800px] h-[800px] bg-blue-500/[0.01] rounded-full blur-[120px]" />
          <div className="absolute bottom-1/3 right-1/4 w-[800px] h-[800px] bg-purple-500/[0.01] rounded-full blur-[120px]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#0B0B0C03_1px,transparent_1px),linear-gradient(to_bottom,#0B0B0C03_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        </div>

        {/* Dashboard Header */}
        <div className="relative px-8 pb-12 border-b border-[#0B0B0C]/5">
          <div className="flex items-end justify-between">
            <div>
              <motion.h3 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-5xl font-extralight mb-4 tracking-tighter text-[#0B0B0C]"
              >
                Cortex <span className="text-blue-500">OS</span>
              </motion.h3>
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="flex items-center gap-6 text-sm text-[#6B6F76] font-light tracking-widest uppercase"
              >
                <span>Zakład Produkcyjny Alpha</span>
                <span className="w-1 h-1 rounded-full bg-gray-300" />
                <span>Asystent inteligencji operacyjnej</span>
              </motion.div>
            </div>
            
            <div className="flex items-center gap-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-3 px-6 py-3 rounded-full bg-white border border-[#0B0B0C]/5 shadow-sm shadow-[#0B0B0C]/5"
              >
                <div className="relative w-2.5 h-2.5">
                  <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-20" />
                  <div className="relative bg-green-500 rounded-full w-2.5 h-2.5 shadow-[0_0_10px_rgba(34,197,94,0.3)]" />
                </div>
                <span className="text-sm text-[#6B6F76] font-light tracking-wide">System Online</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="text-right"
              >
                <p className="text-sm text-[#0B0B0C] font-light tracking-tight">16 marca 2026</p>
                <p className="text-xs text-[#6B6F76] font-light">14:23:45 UTC</p>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="relative p-8 lg:p-12 grid grid-cols-12 gap-12">
          {/* Left Column - KPI Cards */}
          <div className="col-span-12 lg:col-span-3 space-y-4">
            {/* OEE Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              onHoverStart={() => setActiveMetric("oee")}
              onHoverEnd={() => setActiveMetric(null)}
              className="p-8 rounded-none border-l-2 border-transparent hover:border-blue-500 hover:bg-black/[0.02] transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 flex items-center justify-center border border-[#0B0B0C]/5 rounded-lg group-hover:border-blue-500/50 transition-colors bg-white shadow-sm">
                  <Gauge className="w-6 h-6 text-blue-500" />
                </div>
                <div className="text-right">
                  <p className="text-xs text-[#6B6F76] font-light mb-2 uppercase tracking-widest">OEE Index</p>
                  <motion.p 
                    className="text-5xl font-thin text-[#0B0B0C] group-hover:text-blue-500 transition-colors"
                    animate={{ scale: activeMetric === "oee" ? 1.05 : 1 }}
                  >
                    {mockData.oee.value}%
                  </motion.p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-green-600 font-light">
                  {mockData.oee.trend}
                </span>
                <div className="flex gap-1">
                  {[85, 78, 92, 88, 94, 92].map((h, i) => (
                    <motion.div
                      key={i}
                      className="w-1.5 rounded-t bg-blue-500/20"
                      initial={{ height: 0 }}
                      animate={{ height: `${h * 0.4}px` }}
                      transition={{ delay: 0.5 + i * 0.05 }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Production Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              onHoverStart={() => setActiveMetric("production")}
              onHoverEnd={() => setActiveMetric(null)}
              className="p-8 rounded-none border-l-2 border-transparent hover:border-purple-500 hover:bg-black/[0.02] transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 flex items-center justify-center border border-[#0B0B0C]/5 rounded-lg group-hover:border-purple-500/50 transition-colors bg-white shadow-sm">
                  <TrendingUp className="w-6 h-6 text-purple-500" />
                </div>
                <div className="text-right">
                  <p className="text-xs text-[#6B6F76] font-light mb-2 uppercase tracking-widest">Produkcja</p>
                  <motion.p 
                    className="text-5xl font-thin text-[#0B0B0C] group-hover:text-purple-500 transition-colors"
                    animate={{ scale: activeMetric === "production" ? 1.05 : 1 }}
                  >
                    {mockData.production.value}
                  </motion.p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-green-600 font-light">
                  {mockData.production.trend}
                </span>
                <span className="text-xs text-[#6B6F76] uppercase tracking-tighter">jednostek / h</span>
              </div>
            </motion.div>

            {/* Fuel Consumption Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              onHoverStart={() => setActiveMetric("fuel")}
              onHoverEnd={() => setActiveMetric(null)}
              className="p-8 rounded-none border-l-2 border-transparent hover:border-orange-500 hover:bg-black/[0.02] transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 flex items-center justify-center border border-[#0B0B0C]/5 rounded-lg group-hover:border-orange-500/50 transition-colors bg-white shadow-sm">
                  <Fuel className="w-6 h-6 text-orange-500" />
                </div>
                <div className="text-right">
                  <p className="text-xs text-[#6B6F76] font-light mb-2 uppercase tracking-widest">Zużycie paliwa</p>
                  <motion.p 
                    className="text-5xl font-thin text-[#0B0B0C] group-hover:text-orange-500 transition-colors"
                    animate={{ scale: activeMetric === "fuel" ? 1.05 : 1 }}
                  >
                    {mockData.fuel.value}
                  </motion.p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-green-600 font-light">
                  {mockData.fuel.trend}
                </span>
                <span className="text-xs text-[#6B6F76] uppercase tracking-tighter">L / h</span>
              </div>
            </motion.div>

            {/* Energy Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              onHoverStart={() => setActiveMetric("energy")}
              onHoverEnd={() => setActiveMetric(null)}
              className="p-8 rounded-none border-l-2 border-transparent hover:border-amber-500 hover:bg-black/[0.02] transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 flex items-center justify-center border border-[#0B0B0C]/5 rounded-lg group-hover:border-amber-500/50 transition-colors bg-white shadow-sm">
                  <Zap className="w-6 h-6 text-amber-500" />
                </div>
                <div className="text-right">
                  <p className="text-xs text-[#6B6F76] font-light mb-2 uppercase tracking-widest">Energia</p>
                  <motion.p 
                    className="text-5xl font-thin text-[#0B0B0C] group-hover:text-amber-500 transition-colors"
                    animate={{ scale: activeMetric === "energy" ? 1.05 : 1 }}
                  >
                    {mockData.energy.value}
                  </motion.p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-green-600 font-light">
                  {mockData.energy.trend}
                </span>
                <span className="text-xs text-[#6B6F76] uppercase tracking-tighter">kW</span>
              </div>
            </motion.div>
          </div>

          {/* Center Column - Main Chart */}
          <div className="col-span-12 lg:col-span-6 space-y-4">
            {/* Production Chart */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
              className="p-12 border border-[#0B0B0C]/5 bg-white h-[500px] relative overflow-hidden group shadow-xl shadow-[#0B0B0C]/5"
            >
              <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
                <Activity className="w-6 h-6 text-blue-500" />
              </div>
              
              <div className="flex items-end justify-between mb-12">
                <div>
                  <h4 className="text-3xl font-extralight mb-2 tracking-tight text-[#0B0B0C]">Efektywność produkcji</h4>
                  <p className="text-sm text-[#6B6F76] font-light tracking-widest uppercase">Analiza w czasie rzeczywistym • 24H</p>
                </div>
                <div className="flex gap-8">
                  <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.3)]" />
                    <span className="text-xs text-[#6B6F76] uppercase tracking-widest">Rzeczywista</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#0B0B0C]/10" />
                    <span className="text-xs text-[#6B6F76] uppercase tracking-widest">Docelowa</span>
                  </div>
                </div>
              </div>

              {/* Chart */}
              <div className="relative h-72">
                <div className="absolute inset-0 flex items-end justify-between gap-4">
                  {productionData.map((item, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-4 h-full">
                      <div className="relative w-full flex items-end justify-center h-full group/bar">
                        {/* Target line */}
                        <motion.div
                          className="absolute w-full h-px bg-[#0B0B0C]/5 z-0"
                          style={{ bottom: `${item.target}%` }}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 1.2 }}
                        />
                        {/* Actual bar */}
                        <motion.div
                          className="w-full bg-blue-500/10 border-t border-blue-500/30 relative z-10 hover:bg-blue-500/20 transition-all cursor-crosshair"
                          initial={{ height: 0 }}
                          animate={{ height: `${item.value}%` }}
                          transition={{ delay: 1 + i * 0.03, duration: 0.8, ease: "circOut" }}
                        >
                          {/* Tooltip */}
                          <div className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 opacity-0 group-hover/bar:opacity-100 transition-all pointer-events-none z-20">
                            <div className="bg-[#0B0B0C] text-white text-[10px] font-bold px-2 py-1 tracking-tighter">
                              {item.value}%
                            </div>
                          </div>
                        </motion.div>
                      </div>
                      <span className="text-[10px] text-[#6B6F76] font-mono tracking-tighter">{item.time}:00</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Machine Efficiency Map */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 }}
              className="p-12 border border-[#0B0B0C]/5 bg-white h-[340px] shadow-xl shadow-[#0B0B0C]/5"
            >
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h4 className="text-2xl font-extralight mb-2 tracking-tight text-[#0B0B0C]">Zasoby operacyjne</h4>
                  <p className="text-sm text-[#6B6F76] font-light tracking-widest uppercase">Aktywne jednostki i procesy</p>
                </div>
              </div>

              {/* Map Container */}
              <div className="relative h-44 bg-[#F7F8FA] border border-[#0B0B0C]/5 overflow-hidden">
                {/* Connection lines */}
                <svg className="absolute inset-0 w-full h-full">
                  {machines.slice(0, -1).map((machine, idx) => {
                    if (idx === machines.length - 2) return null;
                    const nextMachine = machines[idx + 1];
                    return (
                      <motion.line
                        key={idx}
                        x1={`${machine.x}%`}
                        y1={`${machine.y}%`}
                        x2={`${nextMachine.x}%`}
                        y2={`${nextMachine.y}%`}
                        stroke="rgba(37, 99, 235, 0.15)"
                        strokeWidth="1"
                        strokeDasharray="2 2"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ delay: 1 + idx * 0.1, duration: 0.5 }}
                      />
                    );
                  })}
                </svg>

                {/* Machines */}
                {machines.map((machine, idx) => (
                  <motion.div
                    key={machine.id}
                    className="absolute group"
                    style={{
                      left: `${machine.x}%`,
                      top: `${machine.y}%`,
                      transform: "translate(-50%, -50%)",
                    }}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 1.1 + idx * 0.1, type: "spring" }}
                  >
                    {/* Glow */}
                    <div className={`absolute inset-0 w-12 h-12 -ml-4 -mt-4 rounded-full blur-lg ${
                      machine.status === "active" ? "bg-green-400/20" :
                      machine.status === "warning" ? "bg-orange-400/20" :
                      "bg-gray-400/20"
                    }`} />
                    
                    {/* Node */}
                    <div className={`relative w-4 h-4 rounded-full border-2 ${
                      machine.status === "active" ? "bg-green-500/30 border-green-400" :
                      machine.status === "warning" ? "bg-orange-500/30 border-orange-400" :
                      "bg-gray-500/30 border-gray-400"
                    }`}>
                      <div className={`absolute inset-0 rounded-full ${
                        machine.status === "active" ? "bg-green-400" :
                        machine.status === "warning" ? "bg-orange-400" :
                        "bg-gray-400"
                      } animate-ping opacity-75`} />
                    </div>

                    {/* Tooltip */}
                    <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                      <div className="bg-white/90 backdrop-blur-md border border-[#0B0B0C]/5 px-3 py-2 rounded-lg shadow-xl shadow-[#0B0B0C]/5 whitespace-nowrap">
                        <p className="text-xs text-[#0B0B0C] font-light mb-1">{machine.name}</p>
                        {machine.oee > 0 && (
                          <p className="text-[10px] text-[#6B6F76]">OEE: {machine.oee}%</p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column - Status Cards */}
          <div className="col-span-12 lg:col-span-3 space-y-4">
            {/* Downtime Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="p-8 border-r-2 border-transparent hover:border-red-500 hover:bg-black/[0.02] transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 flex items-center justify-center border border-[#0B0B0C]/5 rounded-lg bg-white shadow-sm">
                  <AlertCircle className="w-6 h-6 text-red-500" />
                </div>
                <div className="text-right">
                  <p className="text-xs text-[#6B6F76] font-light mb-2 uppercase tracking-widest">Przestoje</p>
                  <p className="text-5xl font-thin text-[#0B0B0C] group-hover:text-red-500 transition-colors">{mockData.downtime.value}%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-green-600 font-light">
                  {mockData.downtime.trend}
                </span>
                <span className="text-xs text-[#6B6F76] uppercase tracking-widest">vs. target</span>
              </div>
            </motion.div>

            {/* Machine Efficiency Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 }}
              className="p-8 border-r-2 border-transparent hover:border-green-500 hover:bg-black/[0.02] transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 flex items-center justify-center border border-[#0B0B0C]/5 rounded-lg bg-white shadow-sm">
                  <Settings className="w-6 h-6 text-green-500" />
                </div>
                <div className="text-right">
                  <p className="text-xs text-[#6B6F76] font-light mb-2 uppercase tracking-widest">Wyd. Maszyn</p>
                  <p className="text-5xl font-thin text-[#0B0B0C] group-hover:text-green-500 transition-colors">{mockData.efficiency.value}%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-green-600 font-light">
                  {mockData.efficiency.trend}
                </span>
                <span className="text-xs text-[#6B6F76] uppercase tracking-widest">średnia</span>
              </div>
            </motion.div>

            {/* Alerts Panel */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 }}
              className="p-8 border border-[#0B0B0C]/5 bg-white shadow-xl shadow-[#0B0B0C]/5"
            >
              <div className="flex items-center gap-3 mb-6">
                <Activity className="w-5 h-5 text-blue-500" />
                <h4 className="text-sm font-light uppercase tracking-[0.2em] text-[#6B6F76]">Aktywności</h4>
              </div>
              
              <div className="space-y-4">
                {[
                  { text: "Linia C - analiza wydajności", time: "2 min", type: "warning" },
                  { text: "Optymalizacja zużycia paliwa", time: "15 min", type: "info" },
                  { text: "Cel produkcyjny osiągnięty", time: "1 godz", type: "success" },
                ].map((alert, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.2 + i * 0.1 }}
                    className="flex items-start gap-4 pb-4 border-b border-[#0B0B0C]/5 last:border-0 last:pb-0"
                  >
                    <div className={`w-1.5 h-1.5 rounded-full mt-2 ${
                      alert.type === "warning" ? "bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.3)]" :
                      alert.type === "success" ? "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.3)]" :
                      "bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.3)]"
                    }`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-[#0B0B0C] font-light mb-1">{alert.text}</p>
                      <p className="text-[10px] text-[#6B6F76] font-mono">{alert.time} temu</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Live Data Stream */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.1 }}
              className="p-8 bg-blue-600/5 border border-blue-500/10"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
                  <h4 className="text-sm font-light uppercase tracking-widest text-blue-400">Magistrala danych</h4>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <span className="text-xs text-gray-500 uppercase tracking-tighter">Sygnały / s</span>
                  <motion.span 
                    className="text-2xl font-mono text-blue-400"
                    animate={{ opacity: [1, 0.7, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {12847 + (liveValue % 100)}
                  </motion.span>
                </div>
                <div className="h-1 bg-black/40 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                    animate={{ width: ["0%", "100%"] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
