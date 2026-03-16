import { motion, useAnimation } from "motion/react";
import { useEffect, useState, useMemo } from "react";

// Central system
const HUB = { id: "cortex", x: 50, y: 50, label: "TMS CORTEX" };

// Industrial Machine Nodes
const machineNodes = [
  { id: 1, x: 15, y: 25, type: "CNC", status: "Active" },
  { id: 2, x: 85, y: 20, type: "ROBOT", status: "Active" },
  { id: 3, x: 20, y: 75, type: "CONVEYOR", status: "Warning" },
  { id: 4, x: 80, y: 80, type: "SENSOR", status: "Active" },
  { id: 5, x: 50, y: 15, type: "POWER METER", status: "Active" },
  { id: 6, x: 50, y: 85, type: "ASSEMBLY", status: "Active" },
];

export function HeroVisualization() {
  const [pulseScale, setPulseScale] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setPulseScale((prev) => (prev === 1 ? 1.05 : 1));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full max-w-7xl mx-auto aspect-[21/9] md:aspect-[16/7]">
      <div className="relative h-full overflow-hidden">
        {/* Background Glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-blue-600/[0.03] rounded-full blur-[120px]" />
        
        {/* SVG Canvas for Network Connections and Signals */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <radialGradient id="signalGradient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
            </radialGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="1" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Connection Lines from Machines to Hub */}
          {machineNodes.map((machine) => (
            <g key={`conn-${machine.id}`}>
              <motion.line
                x1={`${machine.x}%`}
                y1={`${machine.y}%`}
                x2={`${HUB.x}%`}
                y2={`${HUB.y}%`}
                stroke="rgba(37, 99, 235, 0.12)"
                strokeWidth="1"
                strokeDasharray="4 4"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ 
                  pathLength: 1, 
                  opacity: [0.3, 0.6, 0.3],
                  strokeWidth: [1, 1.5, 1] 
                }}
                transition={{ 
                  pathLength: { duration: 1.5, delay: machine.id * 0.2 },
                  opacity: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                  strokeWidth: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                }}
              />
              
              {/* Data Signal Particles flowing to Hub */}
              {[...Array(4)].map((_, i) => (
                <motion.circle
                  key={`particle-${machine.id}-${i}`}
                  r="2"
                  fill="#2563EB"
                  filter="url(#glow)"
                  initial={{ opacity: 0 }}
                  animate={{
                    cx: [`${machine.x}%`, `${HUB.x}%`],
                    cy: [`${machine.y}%`, `${HUB.y}%`],
                    opacity: [0, 1, 0.8, 0],
                    scale: [0.4, 1.2, 0.6, 0.4],
                  }}
                  transition={{
                    duration: 2.5 + Math.random() * 1.5,
                    repeat: Infinity,
                    delay: machine.id * 0.4 + i * 0.8,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </g>
          ))}
        </svg>

        {/* Machine Nodes */}
        {machineNodes.map((machine) => (
          <motion.div
            key={machine.id}
            className="absolute flex flex-col items-center"
            style={{
              left: `${machine.x}%`,
              top: `${machine.y}%`,
              transform: "translate(-50%, -50%)",
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 + machine.id * 0.1 }}
          >
            {/* Machine Icon/Representation */}
            <div className="relative group">
              <div className="absolute -inset-4 bg-blue-500/[0.03] rounded-full blur-xl group-hover:bg-blue-500/[0.05] transition-all duration-500" />
              <div className={`w-3 h-3 rounded-full border border-[#2563EB]/20 relative z-10 ${
                machine.status === "Warning" ? "bg-amber-500/20 border-amber-400/30" : "bg-blue-500/10"
              }`}>
                <div className={`absolute inset-0 rounded-full animate-ping opacity-10 ${
                  machine.status === "Warning" ? "bg-amber-400" : "bg-blue-400"
                }`} />
              </div>
            </div>
            
            {/* Machine Label */}
            <div className="mt-4 text-center">
              <span className="block text-[10px] tracking-[0.2em] text-[#2563EB]/50 font-medium mb-1 uppercase">
                {machine.type}
              </span>
              <div className="flex items-center gap-1.5 justify-center">
                <span className={`w-1 h-1 rounded-full ${machine.status === "Warning" ? "bg-amber-500" : "bg-[#2563EB]"}`} />
                <span className="text-[10px] text-[#6B6F76] font-light uppercase tracking-wider">
                  {machine.status}
                </span>
              </div>
            </div>
          </motion.div>
        ))}

        {/* CENTRAL HUB - TMS CORTEX */}
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          {/* Complex central visualization */}
          <div className="relative">
            {/* Spinning orbital rings */}
            <motion.div 
              className="absolute -inset-16 border border-[#2563EB]/5 rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
            <motion.div 
              className="absolute -inset-24 border border-[#2563EB]/5 rounded-full border-dashed"
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            />
            
            {/* Core Glow */}
            <div className="absolute inset-0 bg-[#2563EB]/[0.05] rounded-full blur-3xl animate-pulse" />
            
            {/* The Hub Core */}
            <motion.div
              className="relative w-32 h-32 rounded-full bg-white backdrop-blur-3xl border border-[#2563EB]/10 flex items-center justify-center shadow-2xl shadow-[#2563EB]/10"
              animate={{ scale: pulseScale }}
              transition={{ duration: 2, ease: "easeInOut" }}
            >
              <div className="text-center relative z-10">
                <div className="text-[10px] tracking-[0.3em] text-[#2563EB]/80 mb-1 font-bold">TMS</div>
                <div className="text-xl font-light tracking-[0.1em] text-[#0B0B0C]">CORTEX</div>
              </div>
              
              {/* Inner animated hex/grid or similar */}
              <div className="absolute inset-2 rounded-full border border-[#2563EB]/5 overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#2563EB_1px,transparent_1px),linear-gradient(to_bottom,#2563EB_1px,transparent_1px)] bg-[size:10px_10px]" />
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Ambient Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={`ambient-${i}`}
            className="absolute w-1 h-1 bg-[#2563EB]/10 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -40, 0],
              opacity: [0.1, 0.4, 0.1],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>
    </div>
  );
}
