import { motion, useInView } from "motion/react";
import { useRef, useState, useEffect } from "react";
import { 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  TrendingUp,
  Wrench,
  Bell
} from "lucide-react";

// Timeline events
const timelineEvents = [
  { 
    date: "1 Mar", 
    type: "normal", 
    label: "Normalny tryb pracy",
    risk: 5
  },
  { 
    date: "4 Mar", 
    type: "normal", 
    label: "Parametry w normie",
    risk: 8
  },
  { 
    date: "7 Mar", 
    type: "warning", 
    label: "Wykryto dewiację",
    risk: 25
  },
  { 
    date: "10 Mar", 
    type: "warning", 
    label: "Wzrost temperatury",
    risk: 45
  },
  { 
    date: "13 Mar", 
    type: "critical", 
    label: "Nieprawidłowe wibracje",
    risk: 72
  },
  { 
    date: "16 Mar", 
    type: "intervention", 
    label: "Zalecana interwencja",
    risk: 85
  },
];

// Risk levels over time
const riskData = [
  { day: 1, risk: 5, temp: 72, vibration: 0.2 },
  { day: 4, risk: 8, temp: 74, vibration: 0.3 },
  { day: 7, risk: 25, temp: 78, vibration: 0.5 },
  { day: 10, risk: 45, temp: 85, vibration: 0.8 },
  { day: 13, risk: 72, temp: 92, vibration: 1.4 },
  { day: 16, risk: 85, temp: 98, vibration: 2.1 },
  { day: 19, risk: 95, temp: 105, vibration: 3.2 },
];

// Intervention recommendations
const interventions = [
  {
    priority: "high",
    title: "Wymiana łożyska #A4",
    reason: "Wykryto zwiększone wibracje i temperaturę",
    window: "Optymalne okno: 17-18 marca",
    impact: "Przewidywany czas: 4h, Zapobiega awarii",
  },
  {
    priority: "medium",
    title: "Przegląd układu chłodzenia",
    reason: "Wzrost temperatury poza normę",
    window: "Do 20 marca",
    impact: "Czas: 2h, Przedłuża żywotność o 30%",
  },
  {
    priority: "low",
    title: "Kalibracja czujników",
    reason: "Okresowa konserwacja",
    window: "W ciągu 30 dni",
    impact: "Czas: 1h, Poprawa dokładności pomiarów",
  },
];

export function PredictiveMaintenanceTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });
  const [activeEvent, setActiveEvent] = useState(0);

  useEffect(() => {
    if (isInView) {
      const interval = setInterval(() => {
        setActiveEvent((prev) => (prev + 1) % timelineEvents.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isInView]);

  return (
    <div ref={containerRef} className="relative w-full space-y-12">
      {/* Timeline Section */}
      <div className="relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="p-8 rounded-3xl bg-gradient-to-br from-white/[0.05] to-white/[0.02] backdrop-blur-2xl border border-white/10"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-2xl font-light mb-1">Linia czasu maszyny</h3>
              <p className="text-sm text-gray-400 font-light">Linia produkcyjna A • Pompa hydrauliczna #23</p>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/40 backdrop-blur-md border border-white/10">
              <Clock className="w-4 h-4 text-blue-400" />
              <span className="text-sm text-gray-300 font-light">16 marca 2026</span>
            </div>
          </div>

          {/* Timeline Track */}
          <div className="relative">
            {/* Progress Line */}
            <div className="absolute top-8 left-0 right-0 h-0.5 bg-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-green-400 via-yellow-400 to-red-400"
                initial={{ width: 0 }}
                animate={isInView ? { width: "100%" } : {}}
                transition={{ duration: 2, delay: 0.5 }}
              />
            </div>

            {/* Timeline Events */}
            <div className="relative flex justify-between">
              {timelineEvents.map((event, idx) => {
                const isActive = idx === activeEvent;
                const isPast = idx < activeEvent;
                
                return (
                  <motion.div
                    key={idx}
                    className="flex flex-col items-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.7 + idx * 0.1 }}
                  >
                    {/* Event Node */}
                    <motion.div
                      className={`relative w-16 h-16 rounded-2xl border-2 flex items-center justify-center mb-4 ${
                        event.type === "normal"
                          ? "bg-green-500/10 border-green-400/50"
                          : event.type === "warning"
                          ? "bg-yellow-500/10 border-yellow-400/50"
                          : event.type === "critical"
                          ? "bg-red-500/10 border-red-400/50"
                          : "bg-blue-500/10 border-blue-400/50"
                      }`}
                      animate={
                        isActive
                          ? {
                              scale: [1, 1.1, 1],
                              borderColor: [
                                event.type === "intervention" ? "#60a5fa" : "#ef4444",
                                event.type === "intervention" ? "#3b82f6" : "#dc2626",
                                event.type === "intervention" ? "#60a5fa" : "#ef4444",
                              ],
                            }
                          : {}
                      }
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      {/* Glow Effect */}
                      {isActive && (
                        <motion.div
                          className={`absolute inset-0 rounded-2xl ${
                            event.type === "intervention"
                              ? "bg-blue-400/20"
                              : "bg-red-400/20"
                          } blur-xl`}
                          animate={{
                            scale: [1, 1.5, 1],
                            opacity: [0.5, 0, 0.5],
                          }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      )}

                      {/* Icon */}
                      {event.type === "normal" && (
                        <CheckCircle className="w-6 h-6 text-green-400" />
                      )}
                      {event.type === "warning" && (
                        <AlertTriangle className="w-6 h-6 text-yellow-400" />
                      )}
                      {event.type === "critical" && (
                        <AlertTriangle className="w-6 h-6 text-red-400" />
                      )}
                      {event.type === "intervention" && (
                        <Wrench className="w-6 h-6 text-blue-400" />
                      )}
                    </motion.div>

                    {/* Event Label */}
                    <div className="text-center">
                      <p className="text-xs text-gray-500 mb-1">{event.date}</p>
                      <p className={`text-sm font-light ${
                        isActive ? "text-white" : "text-gray-400"
                      }`}>
                        {event.label}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Risk Chart & Intervention Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Risk Growth Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="p-8 rounded-3xl bg-gradient-to-br from-white/[0.05] to-white/[0.02] backdrop-blur-2xl border border-white/10"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-light mb-1">Rosnące ryzyko awarii</h3>
              <p className="text-sm text-gray-400 font-light">Prognoza ML oparta na 12 parametrach</p>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-red-400" />
              <span className="text-lg font-light text-red-400">85%</span>
            </div>
          </div>

          {/* Risk Area Chart */}
          <div className="relative h-64">
            <svg className="absolute inset-0 w-full h-full">
              <defs>
                <linearGradient id="riskGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#ef4444" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#ef4444" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Risk Area */}
              <motion.path
                d={`
                  M 0,${256 - riskData[0].risk * 2.4}
                  ${riskData.map((d, i) => 
                    `L ${(i / (riskData.length - 1)) * 100}%,${256 - d.risk * 2.4}`
                  ).join(' ')}
                  L 100%,256
                  L 0,256
                  Z
                `}
                fill="url(#riskGradient)"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 1, delay: 1.2 }}
              />

              {/* Risk Line */}
              <motion.path
                d={`
                  M 0,${256 - riskData[0].risk * 2.4}
                  ${riskData.map((d, i) => 
                    `L ${(i / (riskData.length - 1)) * 100}%,${256 - d.risk * 2.4}`
                  ).join(' ')}
                `}
                stroke="#ef4444"
                strokeWidth="3"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={isInView ? { pathLength: 1 } : {}}
                transition={{ duration: 2, delay: 1.4 }}
              />

              {/* Data Points */}
              {riskData.map((d, i) => (
                <motion.circle
                  key={i}
                  cx={`${(i / (riskData.length - 1)) * 100}%`}
                  cy={256 - d.risk * 2.4}
                  r="5"
                  fill="#ef4444"
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ delay: 1.6 + i * 0.1 }}
                />
              ))}
            </svg>

            {/* Risk Zones */}
            <div className="absolute right-0 top-0 space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-12 h-0.5 bg-red-400" />
                <span className="text-xs text-gray-400">Krytyczne</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-12 h-0.5 bg-yellow-400" />
                <span className="text-xs text-gray-400">Uwaga</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-12 h-0.5 bg-green-400" />
                <span className="text-xs text-gray-400">Normalne</span>
              </div>
            </div>

            {/* X-axis labels */}
            <div className="absolute bottom-0 left-0 right-0 flex justify-between text-[10px] text-gray-500">
              {riskData.map((d, i) => (
                <span key={i}>Dzień {d.day}</span>
              ))}
            </div>
          </div>

          {/* Additional Metrics */}
          <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-white/10">
            <div>
              <p className="text-xs text-gray-400 mb-1">Temperatura</p>
              <div className="flex items-baseline gap-2">
                <p className="text-2xl font-light text-orange-400">98°C</p>
                <p className="text-xs text-red-400">+26°C</p>
              </div>
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1">Wibracje</p>
              <div className="flex items-baseline gap-2">
                <p className="text-2xl font-light text-purple-400">2.1 mm/s</p>
                <p className="text-xs text-red-400">+1.9</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Intervention Recommendations */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="p-8 rounded-3xl bg-gradient-to-br from-blue-500/[0.08] to-purple-500/[0.05] backdrop-blur-2xl border border-blue-400/20"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
              <Bell className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h3 className="text-xl font-light">Zalecane interwencje</h3>
              <p className="text-sm text-gray-400 font-light">System proponuje działania</p>
            </div>
          </div>

          {/* Intervention Cards */}
          <div className="space-y-4">
            {interventions.map((intervention, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1.4 + idx * 0.15 }}
                className={`p-5 rounded-2xl border ${
                  intervention.priority === "high"
                    ? "bg-red-500/5 border-red-400/30"
                    : intervention.priority === "medium"
                    ? "bg-yellow-500/5 border-yellow-400/30"
                    : "bg-blue-500/5 border-blue-400/30"
                } backdrop-blur-md hover:scale-[1.02] transition-transform cursor-pointer group`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${
                      intervention.priority === "high"
                        ? "bg-red-400"
                        : intervention.priority === "medium"
                        ? "bg-yellow-400"
                        : "bg-blue-400"
                    } animate-pulse`} />
                    <span className={`text-xs uppercase tracking-wider font-light ${
                      intervention.priority === "high"
                        ? "text-red-400"
                        : intervention.priority === "medium"
                        ? "text-yellow-400"
                        : "text-blue-400"
                    }`}>
                      {intervention.priority === "high" ? "Wysoki" : 
                       intervention.priority === "medium" ? "Średni" : "Niski"}
                    </span>
                  </div>
                  <Wrench className={`w-4 h-4 ${
                    intervention.priority === "high"
                      ? "text-red-400"
                      : intervention.priority === "medium"
                      ? "text-yellow-400"
                      : "text-blue-400"
                  }`} />
                </div>

                <h4 className="text-lg font-light mb-2 group-hover:text-blue-400 transition-colors">
                  {intervention.title}
                </h4>
                
                <div className="space-y-2 text-sm text-gray-400 font-light">
                  <p className="flex items-start gap-2">
                    <span className="text-gray-500">Powód:</span>
                    <span className="flex-1">{intervention.reason}</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="text-gray-500">Okno:</span>
                    <span className="flex-1">{intervention.window}</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="text-gray-500">Efekt:</span>
                    <span className="flex-1">{intervention.impact}</span>
                  </p>
                </div>

                {/* Action Button */}
                {intervention.priority === "high" && (
                  <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2 }}
                    className="mt-4 w-full px-4 py-2 rounded-xl bg-blue-500/20 hover:bg-blue-500/30 border border-blue-400/30 text-sm text-blue-300 font-light transition-all"
                  >
                    Zaplanuj interwencję
                  </motion.button>
                )}
              </motion.div>
            ))}
          </div>

          {/* Summary */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 2 }}
            className="mt-6 pt-6 border-t border-white/10 flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-400" />
              <span className="text-sm text-gray-400 font-light">
                Zaplanowane interwencje mogą zapobiec awarii
              </span>
            </div>
            <span className="text-lg font-light text-green-400">-95%</span>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
