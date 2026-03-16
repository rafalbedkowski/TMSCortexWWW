import { motion } from "motion/react";
import { useState } from "react";
import { 
  Gauge, 
  Zap, 
  Fuel, 
  TrendingUp, 
  Activity,
  BarChart3,
  Database,
  Settings
} from "lucide-react";

const dashboardData = {
  kpis: [
    { label: "OEE", value: "92.4%", trend: "+2.3%", color: "blue" },
    { label: "Energia", value: "847 kW", trend: "-5.1%", color: "purple" },
    { label: "Produkcja", value: "1,247", trend: "+12.4%", color: "pink" },
    { label: "Wydajność", value: "99.8%", trend: "+0.3%", color: "green" },
  ],
  devices: [
    { id: 1, name: "Linia A", status: "active", x: 25, y: 30 },
    { id: 2, name: "Linia B", status: "active", x: 50, y: 25 },
    { id: 3, name: "Linia C", status: "warning", x: 75, y: 35 },
    { id: 4, name: "Magazyn", status: "active", x: 35, y: 60 },
    { id: 5, name: "Pakowanie", status: "active", x: 65, y: 65 },
  ],
  production: [
    { hour: "00", value: 45 },
    { hour: "04", value: 62 },
    { hour: "08", value: 78 },
    { hour: "12", value: 85 },
    { hour: "16", value: 92 },
    { hour: "20", value: 73 },
  ],
};

export function PlatformDashboardPreview() {
  const [activeView, setActiveView] = useState<"dashboard" | "map" | "flow">("dashboard");

  return (
    <div className="relative w-full max-w-6xl mx-auto">
      {/* View Tabs */}
      <div className="flex items-center justify-center gap-2 mb-8">
        {[
          { id: "dashboard", label: "Dashboard KPI", icon: BarChart3 },
          { id: "map", label: "Mapa operacji", icon: Activity },
          { id: "flow", label: "Przepływ danych", icon: Database },
        ].map((tab) => (
          <motion.button
            key={tab.id}
            onClick={() => setActiveView(tab.id as typeof activeView)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all ${
              activeView === tab.id
                ? "bg-white/10 border-white/20 text-white"
                : "bg-white/5 border-white/10 text-gray-400 hover:text-white"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <tab.icon size={16} />
            <span className="text-sm font-light">{tab.label}</span>
          </motion.button>
        ))}
      </div>

      {/* Main Visualization Container */}
      <div className="relative aspect-[16/10] rounded-3xl bg-gradient-to-br from-white/[0.03] to-white/[0.01] backdrop-blur-2xl border border-white/10 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
        </div>

        {/* Dashboard View */}
        {activeView === "dashboard" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative h-full p-6"
          >
            {/* Top KPI Grid */}
            <div className="grid grid-cols-4 gap-4 mb-6">
              {dashboardData.kpis.map((kpi, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-4 rounded-xl bg-black/30 backdrop-blur-md border border-white/10"
                >
                  <p className="text-xs text-gray-400 font-light mb-2">{kpi.label}</p>
                  <p className={`text-2xl font-light text-${kpi.color}-400 mb-1`}>
                    {kpi.value}
                  </p>
                  <p className={`text-xs font-light ${
                    kpi.trend.startsWith("+") ? "text-green-400" : "text-blue-400"
                  }`}>
                    {kpi.trend}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Main Chart Area */}
            <div className="grid grid-cols-3 gap-4 h-[calc(100%-140px)]">
              {/* Production Chart */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="col-span-2 p-5 rounded-xl bg-black/30 backdrop-blur-md border border-white/10"
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-xs text-gray-400 font-light">Produkcja</p>
                    <p className="text-lg font-light">24h analiza</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-xs text-gray-400">Live</span>
                  </div>
                </div>
                
                <div className="flex items-end justify-between gap-3 h-32">
                  {dashboardData.production.map((item, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2">
                      <motion.div
                        className="w-full rounded-t-lg bg-gradient-to-t from-blue-500/70 to-blue-400/50"
                        initial={{ height: 0 }}
                        animate={{ height: `${item.value}%` }}
                        transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
                      />
                      <span className="text-[10px] text-gray-500">{item.hour}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Side Metrics */}
              <div className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  className="p-4 rounded-xl bg-black/30 backdrop-blur-md border border-white/10"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Fuel className="w-4 h-4 text-orange-400" />
                    <p className="text-xs text-gray-400 font-light">Paliwo</p>
                  </div>
                  <p className="text-2xl font-light text-orange-400 mb-1">342 L/h</p>
                  <div className="flex gap-1 mt-2">
                    {[70, 85, 65, 75, 80, 72].map((h, i) => (
                      <motion.div
                        key={i}
                        className="flex-1 rounded-full bg-gradient-to-t from-orange-500 to-orange-400"
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ delay: 0.7 + i * 0.05 }}
                        style={{ maxHeight: "40px" }}
                      />
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 }}
                  className="p-4 rounded-xl bg-black/30 backdrop-blur-md border border-white/10"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Zap className="w-4 h-4 text-yellow-400" />
                    <p className="text-xs text-gray-400 font-light">Zużycie energii</p>
                  </div>
                  <p className="text-2xl font-light text-yellow-400">847 kW</p>
                  <div className="mt-3 space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-500">Peak</span>
                      <span className="text-gray-300">1,240 kW</span>
                    </div>
                    <div className="w-full h-1.5 bg-black/40 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-yellow-500 to-yellow-400"
                        initial={{ width: 0 }}
                        animate={{ width: "68%" }}
                        transition={{ delay: 0.8, duration: 0.6 }}
                      />
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Map View */}
        {activeView === "map" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative h-full p-8"
          >
            {/* Grid Background */}
            <div className="absolute inset-8 bg-[linear-gradient(to_right,#4f4f4f08_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f08_1px,transparent_1px)] bg-[size:2rem_2rem]" />

            {/* Devices on Map */}
            <svg className="absolute inset-8 w-[calc(100%-4rem)] h-[calc(100%-4rem)]">
              {/* Connection Lines */}
              {dashboardData.devices.slice(0, -1).map((device, idx) => {
                const nextDevice = dashboardData.devices[idx + 1];
                return (
                  <motion.line
                    key={idx}
                    x1={`${device.x}%`}
                    y1={`${device.y}%`}
                    x2={`${nextDevice.x}%`}
                    y2={`${nextDevice.y}%`}
                    stroke="rgba(59, 130, 246, 0.3)"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: idx * 0.2, duration: 0.6 }}
                  />
                );
              })}
            </svg>

            {/* Device Nodes */}
            {dashboardData.devices.map((device, idx) => (
              <motion.div
                key={device.id}
                className="absolute"
                style={{
                  left: `calc(2rem + ${device.x}%)`,
                  top: `calc(2rem + ${device.y}%)`,
                  transform: "translate(-50%, -50%)",
                }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: idx * 0.15, type: "spring" }}
              >
                {/* Node Glow */}
                <motion.div
                  className={`absolute inset-0 w-20 h-20 -ml-6 -mt-6 rounded-full ${
                    device.status === "warning"
                      ? "bg-orange-400/20"
                      : "bg-blue-400/20"
                  } blur-xl`}
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                
                {/* Node */}
                <div className={`relative w-8 h-8 rounded-full border-2 ${
                  device.status === "warning"
                    ? "bg-orange-500/20 border-orange-400"
                    : "bg-blue-500/20 border-blue-400"
                } backdrop-blur-sm flex items-center justify-center`}>
                  <div className={`w-2 h-2 rounded-full ${
                    device.status === "warning" ? "bg-orange-400" : "bg-blue-400"
                  } animate-pulse`} />
                </div>

                {/* Label */}
                <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap">
                  <div className="px-2 py-1 rounded-md bg-black/60 backdrop-blur-md border border-white/10">
                    <p className="text-xs text-white font-light">{device.name}</p>
                  </div>
                </div>

                {/* Status Badge */}
                <div className="absolute -top-2 -right-2">
                  <div className={`w-4 h-4 rounded-full ${
                    device.status === "warning"
                      ? "bg-orange-500"
                      : "bg-green-500"
                  } border-2 border-black/50`} />
                </div>
              </motion.div>
            ))}

            {/* Legend */}
            <div className="absolute bottom-8 left-8 flex gap-4">
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-black/60 backdrop-blur-md border border-white/10">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-xs text-gray-300">Aktywne</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-black/60 backdrop-blur-md border border-white/10">
                <div className="w-2 h-2 rounded-full bg-orange-500" />
                <span className="text-xs text-gray-300">Uwaga</span>
              </div>
            </div>
          </motion.div>
        )}

        {/* Flow View */}
        {activeView === "flow" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative h-full p-8 flex items-center justify-center"
          >
            <div className="relative w-full max-w-4xl">
              {/* Flow Stages */}
              <div className="flex items-center justify-between">
                {[
                  { icon: Database, label: "Zasoby operacyjne", count: "342" },
                  { icon: Settings, label: "Przetwarzanie", count: "Na żywo" },
                  { icon: BarChart3, label: "Analityka", count: "Prognozy" },
                  { icon: Gauge, label: "Dashboard", count: "Widok" },
                ].map((stage, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.2 }}
                    className="relative"
                  >
                    {/* Stage Card */}
                    <div className="relative z-10 p-6 rounded-2xl bg-black/40 backdrop-blur-md border border-white/10 min-w-[140px]">
                      <stage.icon className="w-8 h-8 text-blue-400 mb-3 mx-auto" />
                      <p className="text-sm font-light text-center mb-1">{stage.label}</p>
                      <p className="text-xs text-gray-400 text-center">{stage.count}</p>
                    </div>

                    {/* Connection Arrow */}
                    {idx < 3 && (
                      <motion.div
                        className="absolute top-1/2 -right-8 w-16 h-px bg-gradient-to-r from-blue-400/60 to-purple-400/60"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: idx * 0.2 + 0.3, duration: 0.4 }}
                        style={{ transformOrigin: "left" }}
                      >
                        {/* Arrow Head */}
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-t border-r border-purple-400/60 rotate-45" />
                        
                        {/* Flowing Particles */}
                        <motion.div
                          className="absolute top-1/2 -translate-y-1/2 w-1 h-1 bg-blue-400 rounded-full"
                          animate={{
                            x: [0, 64],
                            opacity: [0, 1, 0],
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            delay: idx * 0.3,
                          }}
                        />
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Bottom Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="mt-12 text-center"
              >
                <p className="text-sm text-gray-400 font-light">
                  Dane przepływają w czasie rzeczywistym przez cały system
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
