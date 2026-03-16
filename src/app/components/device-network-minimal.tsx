import { motion } from "motion/react";
import { useEffect, useState } from "react";

export function DeviceNetworkMinimal() {
  const [activePulse, setActivePulse] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActivePulse((prev) => (prev + 1) % 4);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full py-24 md:py-32 bg-[#F7F8FA]/50">
      <div className="relative aspect-[21/9] w-full overflow-hidden">
        {/* Subtle Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[600px] bg-blue-500/[0.01] rounded-full blur-[160px]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#0B0B0C03_1px,transparent_1px),linear-gradient(to_bottom,#0B0B0C03_1px,transparent_1px)] bg-[size:10rem_10rem]" />
        </div>

        <svg className="w-full h-full relative z-10 scale-110" viewBox="0 0 100 60" preserveAspectRatio="xMidYMid meet">
          {/* Central Hub */}
          <g>
            <motion.circle
              cx="50"
              cy="30"
              r="6"
              fill="none"
              stroke="#2563EB"
              strokeWidth="0.2"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <circle cx="50" cy="30" r="2.5" fill="#2563EB" />
            
            {/* Hub Label */}
            <text
              x="50"
              y="42"
              textAnchor="middle"
              fill="#0B0B0C"
              fontSize="3"
              opacity="0.8"
              fontWeight="200"
              letterSpacing="0.2em"
            >
              TMS CORTEX
            </text>
          </g>

          {/* Device Nodes */}
          {[
            { x: 15, y: 15, label: "CNC VERTICAL" },
            { x: 85, y: 15, label: "WELDING ROBOT" },
            { x: 15, y: 45, label: "CONVEYOR B1" },
            { x: 85, y: 45, label: "PACKING UNIT" },
            { x: 50, y: 10, label: "POWER METER" },
            { x: 50, y: 50, label: "SENSOR NODE X" },
          ].map((device, idx) => {
            const isActive = activePulse === idx % 4;

            return (
              <g key={idx}>
                {/* Connection Line */}
                <motion.line
                  x1="50"
                  y1="30"
                  x2={device.x}
                  y2={device.y}
                  stroke="#0B0B0C"
                  strokeWidth="0.1"
                  strokeOpacity="0.05"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.5, delay: idx * 0.1 }}
                />

                {/* Active Data Flow Pulse */}
                <motion.circle
                  r="0.4"
                  fill="#2563EB"
                  animate={{
                    cx: [device.x, 50],
                    cy: [device.y, 30],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: idx * 0.5,
                    ease: "linear",
                  }}
                />

                {/* Device Node */}
                <motion.circle
                  cx={device.x}
                  cy={device.y}
                  r="1.2"
                  fill={isActive ? "#2563EB" : "#0B0B0C"}
                  fillOpacity={isActive ? "1" : "0.05"}
                  stroke="#0B0B0C"
                  strokeWidth="0.1"
                  strokeOpacity="0.1"
                />

                {/* Device Label */}
                <text
                  x={device.x}
                  y={device.y > 30 ? device.y + 6 : device.y - 4}
                  textAnchor="middle"
                  fill="#6B6F76"
                  fontSize="2"
                  opacity="0.8"
                  fontWeight="200"
                  letterSpacing="0.1em"
                >
                  {device.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}