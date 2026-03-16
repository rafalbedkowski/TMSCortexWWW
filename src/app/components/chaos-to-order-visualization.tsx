import { motion, useInView } from "motion/react";
import { useRef, useEffect, useState } from "react";

// Strumienie chaotycznych danych
const dataStreams = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  initialX: Math.random() * 100,
  initialY: Math.random() * 100,
  delay: Math.random() * 2,
}));

export function ChaosToOrderVisualization() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });
  const [phase, setPhase] = useState<"chaos" | "ordering" | "ordered">("chaos");

  useEffect(() => {
    if (isInView) {
      // Chaos phase
      setTimeout(() => setPhase("ordering"), 1000);
      setTimeout(() => setPhase("ordered"), 2500);
    }
  }, [isInView]);

  return (
    <div ref={containerRef} className="relative w-full py-24 bg-white overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[1000px] h-[1000px] bg-red-500/[0.01] rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[1000px] h-[1000px] bg-blue-500/[0.01] rounded-full blur-[150px]" />
      </div>

      <div className="relative aspect-[21/9] mx-auto overflow-hidden">
        {/* Chaotic Data Streams */}
        <div className="absolute inset-0">
          {dataStreams.map((stream) => {
            // Target positions for ordered state
            const targetX = (stream.id % 12) * 8 + 10; // Grid layout
            const targetY = Math.floor(stream.id / 12) * 25 + 20;

            return (
              <motion.div
                key={stream.id}
                className="absolute"
                initial={{
                  x: `${stream.initialX}%`,
                  y: `${stream.initialY}%`,
                  opacity: 0,
                }}
                animate={
                  isInView
                    ? phase === "chaos"
                      ? {
                          x: `${stream.initialX}%`,
                          y: `${stream.initialY}%`,
                          opacity: [0, 0.6, 0.6],
                          scale: [0, 1, 1],
                        }
                      : phase === "ordering"
                      ? {
                          x: `${targetX}%`,
                          y: `${targetY}%`,
                          opacity: 0.8,
                          scale: 1,
                        }
                      : {
                          x: `${targetX}%`,
                          y: `${targetY}%`,
                          opacity: 0,
                          scale: 0.5,
                        }
                    : {}
                }
                transition={{
                  delay: stream.delay,
                  duration: phase === "ordering" ? 1.2 : 0.6,
                  ease: phase === "ordering" ? "easeInOut" : "easeOut",
                }}
              >
                {/* Data Point */}
                <div className="relative w-2 h-2">
                  <motion.div
                    className="w-2 h-2 rounded-full bg-red-400/40"
                    animate={
                      phase === "chaos"
                        ? {
                            scale: [1, 1.5, 1],
                            opacity: [0.4, 0.8, 0.4],
                          }
                        : {}
                    }
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: stream.delay,
                    }}
                  />
                  {/* Glow effect in chaos */}
                  {phase === "chaos" && (
                    <motion.div
                      className="absolute inset-0 rounded-full bg-red-400/40 blur-sm"
                      animate={{
                        scale: [1, 2, 1],
                        opacity: [0.4, 0, 0.4],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: stream.delay,
                      }}
                    />
                  )}
                </div>

                {/* Connection lines during chaos */}
                {phase === "chaos" && stream.id % 5 === 0 && (
                  <motion.div
                    className="absolute top-0 left-0 w-px h-20 bg-gradient-to-b from-red-400/40 to-transparent origin-top"
                    initial={{ scaleY: 0, rotate: Math.random() * 360 }}
                    animate={{ scaleY: [0, 1, 0], rotate: Math.random() * 360 }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: stream.delay,
                    }}
                  />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Dashboard Components - Appear after ordering */}
        {phase === "ordered" && (
          <>
            {/* Top KPI Cards */}
            <div className="absolute top-6 left-6 right-6 grid grid-cols-3 gap-4">
              {[
                { label: "Sygnały/min", value: "12,847", color: "blue" },
                { label: "Urządzenia", value: "342", color: "purple" },
                { label: "Alerty", value: "7", color: "pink" },
              ].map((kpi, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: -20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: idx * 0.15, duration: 0.6 }}
                  className="p-3 rounded-xl bg-white backdrop-blur-md border border-[#0B0B0C]/5 shadow-lg shadow-[#0B0B0C]/5"
                >
                  <p className="text-[10px] text-[#6B6F76] font-light mb-1">
                    {kpi.label}
                  </p>
                  <p
                    className={`text-xl font-light text-[#0B0B0C]`}
                  >
                    {kpi.value}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Main Chart - Center */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="absolute left-6 right-6 top-28 bottom-28 p-6 rounded-2xl bg-white backdrop-blur-md border border-[#0B0B0C]/5 shadow-2xl shadow-[#0B0B0C]/5"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-xs text-[#6B6F76] font-light">
                    Wydajność operacyjna
                  </p>
                  <p className="text-lg font-light text-[#0B0B0C]">
                    Analiza w czasie rzeczywistym
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-xs text-[#6B6F76]">Live</span>
                </div>
              </div>

              {/* Animated Bar Chart */}
              <div className="flex items-end justify-between gap-2 h-32">
                {[45, 62, 38, 75, 55, 82, 68, 91, 73, 85, 78, 94, 81, 88].map(
                  (height, i) => (
                    <motion.div
                      key={i}
                      className="flex-1 rounded-t-lg bg-[#2563EB]/80 relative group"
                      initial={{ height: 0 }}
                      animate={{ height: `${height}%` }}
                      transition={{
                        delay: 0.8 + i * 0.05,
                        duration: 0.5,
                        ease: "easeOut",
                      }}
                    >
                      {/* Hover tooltip */}
                      <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                        <div className="bg-[#0B0B0C] text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                          {height}%
                        </div>
                      </div>
                    </motion.div>
                  )
                )}
              </div>

              {/* Timeline */}
              <div className="flex justify-between mt-3 text-[10px] text-[#6B6F76]">
                <span>00:00</span>
                <span>06:00</span>
                <span>12:00</span>
                <span>18:00</span>
                <span>24:00</span>
              </div>
            </motion.div>

            {/* Bottom Stats */}
            <div className="absolute bottom-6 left-6 right-6 grid grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="p-3 rounded-xl bg-white backdrop-blur-md border border-[#0B0B0C]/5 shadow-lg shadow-[#0B0B0C]/5"
              >
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <p className="text-[10px] text-[#6B6F76] font-light mb-1">
                      OEE
                    </p>
                    <p className="text-2xl font-light text-green-600">92.4%</p>
                  </div>
                  <div className="flex items-end gap-[2px] h-8">
                    {[60, 75, 70, 85, 80, 92].map((h, i) => (
                      <motion.div
                        key={i}
                        className="w-1.5 rounded-full bg-green-500"
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ delay: 1.4 + i * 0.05, duration: 0.3 }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.3, duration: 0.6 }}
                className="p-3 rounded-xl bg-white backdrop-blur-md border border-[#0B0B0C]/5 shadow-lg shadow-[#0B0B0C]/5"
              >
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <p className="text-[10px] text-[#6B6F76] font-light mb-1">
                      Energia
                    </p>
                    <p className="text-2xl font-light text-blue-600">847 kW</p>
                  </div>
                  <div className="flex items-end gap-[2px] h-8">
                    {[85, 70, 78, 65, 72, 68].map((h, i) => (
                      <motion.div
                        key={i}
                        className="w-1.5 rounded-full bg-blue-500"
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ delay: 1.5 + i * 0.05, duration: 0.3 }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Status Indicator */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.6, type: "spring" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              <div className="relative">
                <motion.div
                  className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 border-2 border-blue-400/50 flex items-center justify-center"
                  animate={{
                    scale: [1, 1.1, 1],
                    borderColor: ["rgba(96, 165, 250, 0.5)", "rgba(168, 85, 247, 0.5)", "rgba(96, 165, 250, 0.5)"],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                  }}
                >
                  <svg
                    className="w-8 h-8 text-blue-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <motion.path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ delay: 1.8, duration: 0.6 }}
                    />
                  </svg>
                </motion.div>
                <motion.div
                  className="absolute inset-0 rounded-full bg-blue-400/20"
                  animate={{
                    scale: [1, 1.5, 2],
                    opacity: [0.5, 0.2, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                />
              </div>
            </motion.div>
          </>
        )}

        {/* Phase Labels */}
        <motion.div
          className="absolute top-6 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: phase === "ordered" ? 0 : 1 }}
        >
          <div className="px-4 py-2 rounded-full bg-black/60 backdrop-blur-md border border-white/10">
            <p className="text-xs text-gray-300 font-light">
              {phase === "chaos" && "Chaotyczne strumienie danych"}
              {phase === "ordering" && "Porządkowanie..."}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
