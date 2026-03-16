import { motion } from "motion/react";

export function ChaosToOrderMinimal() {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="grid grid-cols-2 gap-16">
        {/* Before: Chaos */}
        <div className="text-center">
          <p className="text-sm text-[#6B6B6B] font-light mb-8 uppercase tracking-wider">
            Przed
          </p>
          
          <div className="aspect-square rounded-2xl bg-[#F5F5F7] border border-[#0B0B0C]/10 p-12 relative overflow-hidden">
            {/* Random scattered dots */}
            {Array.from({ length: 40 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 rounded-full bg-[#0B0B0C]"
                style={{
                  left: `${Math.random() * 80 + 10}%`,
                  top: `${Math.random() * 80 + 10}%`,
                  opacity: 0.2,
                }}
                animate={{
                  x: [0, (Math.random() - 0.5) * 10, 0],
                  y: [0, (Math.random() - 0.5) * 10, 0],
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>
          
          <p className="text-lg text-[#0B0B0C] font-light mt-6">
            Rozłączone sygnały
          </p>
        </div>

        {/* After: Order */}
        <div className="text-center">
          <p className="text-sm text-[#6B6B6B] font-light mb-8 uppercase tracking-wider">
            Po
          </p>
          
          <div className="aspect-square rounded-2xl bg-white border border-[#0B0B0C]/10 p-12 relative overflow-hidden">
            {/* Organized grid */}
            <svg className="w-full h-full" viewBox="0 0 100 100">
              {Array.from({ length: 6 }).map((_, row) =>
                Array.from({ length: 6 }).map((_, col) => (
                  <motion.circle
                    key={`${row}-${col}`}
                    cx={15 + col * 14}
                    cy={15 + row * 14}
                    r="1.5"
                    fill="#2563EB"
                    opacity="0.3"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 0.3 }}
                    transition={{
                      duration: 0.5,
                      delay: (row + col) * 0.05,
                    }}
                  />
                ))
              )}
              
              {/* Connecting lines */}
              {Array.from({ length: 6 }).map((_, i) => (
                <motion.line
                  key={`h-${i}`}
                  x1="15"
                  y1={15 + i * 14}
                  x2="85"
                  y2={15 + i * 14}
                  stroke="#2563EB"
                  strokeWidth="0.15"
                  opacity="0.15"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: i * 0.1 }}
                />
              ))}
            </svg>
          </div>
          
          <p className="text-lg text-[#0B0B0C] font-light mt-6">
            Połączony system
          </p>
        </div>
      </div>
    </div>
  );
}