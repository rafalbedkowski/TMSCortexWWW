import { motion } from "motion/react";

export function PlatformDashboardMinimal() {
  return (
    <div className="w-full">
      <div className="rounded-3xl bg-black/40 border border-white/5 overflow-hidden backdrop-blur-sm">
        {/* Header */}
        <div className="px-12 py-10 border-b border-white/5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-400 font-light uppercase tracking-[0.3em]">
              Operational Intelligence Center
            </p>
            <div className="flex gap-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-blue-500 opacity-40 animate-pulse"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-16 md:p-24 space-y-20">
          {/* KPI Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              { label: "OEE", value: "94.2%", color: "bg-blue-500" },
              { label: "Uptime", value: "99.8%", color: "bg-indigo-500" },
              { label: "Energy", value: "847 kW", color: "bg-purple-500" }
            ].map((kpi, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                className="relative group"
              >
                <p className="text-xs text-gray-500 font-light mb-6 uppercase tracking-widest group-hover:text-blue-400 transition-colors">
                  {kpi.label}
                </p>
                <div className="flex items-end justify-between mb-4">
                  <span className="text-5xl font-extralight text-white tracking-tighter">{kpi.value}</span>
                  <span className="text-xs text-blue-400 font-light mb-1 tracking-tighter">+2.4%</span>
                </div>
                <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full ${kpi.color}`}
                    initial={{ width: "0%" }}
                    whileInView={{ width: "75%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: idx * 0.1 + 0.5, ease: "easeOut" }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Large Visual Waveform */}
          <div className="aspect-[21/7] relative rounded-2xl overflow-hidden bg-black/20 border border-white/5">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:2rem_2rem]" />
            </div>

            <svg className="w-full h-full relative z-10 p-8" viewBox="0 0 100 30" preserveAspectRatio="none">
              <defs>
                <linearGradient id="waveGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#2563EB" stopOpacity="0" />
                  <stop offset="50%" stopColor="#2563EB" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
                </linearGradient>
              </defs>
              <motion.path
                d="M 0 15 Q 10 5, 20 15 T 40 15 T 60 15 T 80 15 T 100 15"
                fill="none"
                stroke="url(#waveGradient)"
                strokeWidth="0.2"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 3, ease: "linear", repeat: Infinity }}
              />
              <motion.path
                d="M 0 15 Q 10 25, 20 15 T 40 15 T 60 15 T 80 15 T 100 15"
                fill="none"
                stroke="#2563EB"
                strokeWidth="0.1"
                strokeOpacity="0.2"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}