import { motion } from "motion/react";
import { LineChart, Line, ResponsiveContainer, AreaChart, Area } from "recharts";

const mockData = [
  { value: 30, value2: 20 },
  { value: 45, value2: 35 },
  { value: 35, value2: 45 },
  { value: 60, value2: 50 },
  { value: 50, value2: 55 },
  { value: 75, value2: 65 },
  { value: 65, value2: 70 },
  { value: 85, value2: 75 },
  { value: 70, value2: 80 },
  { value: 90, value2: 85 },
];

export function DataVisualization() {
  return (
    <div className="relative max-w-5xl mx-auto">
      {/* Glassmorphism Container */}
      <div className="relative p-8 md:p-12 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 overflow-hidden">
        {/* Background Glow */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />

        {/* Grid of Metrics */}
        <div className="relative grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8">
          <MetricCard
            label="OEE"
            value="94.2%"
            trend="+2.3%"
            delay={0}
          />
          <MetricCard
            label="Energy"
            value="847 kW"
            trend="-5.1%"
            delay={0.1}
          />
          <MetricCard
            label="Output"
            value="1,247"
            trend="+12.4%"
            delay={0.2}
          />
          <MetricCard
            label="Uptime"
            value="99.8%"
            trend="+0.3%"
            delay={0.3}
          />
        </div>

        {/* Charts Grid */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="p-4 rounded-2xl bg-black/20 border border-white/5"
          >
            <div className="mb-4">
              <p className="text-xs text-gray-400 font-light mb-1">Production Efficiency</p>
              <p className="text-2xl font-light">Real-time</p>
            </div>
            <ResponsiveContainer width="100%" height={120}>
              <AreaChart data={mockData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  fill="url(#colorValue)"
                  animationDuration={2000}
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="p-4 rounded-2xl bg-black/20 border border-white/5"
          >
            <div className="mb-4">
              <p className="text-xs text-gray-400 font-light mb-1">Consumption Analysis</p>
              <p className="text-2xl font-light">Trending</p>
            </div>
            <ResponsiveContainer width="100%" height={120}>
              <AreaChart data={mockData}>
                <defs>
                  <linearGradient id="colorValue2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area
                  type="monotone"
                  dataKey="value2"
                  stroke="#a855f7"
                  strokeWidth={2}
                  fill="url(#colorValue2)"
                  animationDuration={2000}
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Pulse Indicators */}
        <div className="absolute top-4 right-4 flex items-center gap-2">
          <div className="relative flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-xs text-gray-400 font-light">Live</span>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <motion.div
        animate={{
          y: [0, -10, 0],
          rotate: [0, 5, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-8 -left-8 w-16 h-16 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl backdrop-blur-xl border border-white/10"
      />
      <motion.div
        animate={{
          y: [0, 10, 0],
          rotate: [0, -5, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-8 -right-8 w-20 h-20 bg-gradient-to-br from-pink-500/20 to-blue-500/20 rounded-2xl backdrop-blur-xl border border-white/10"
      />
    </div>
  );
}

function MetricCard({
  label,
  value,
  trend,
  delay,
}: {
  label: string;
  value: string;
  trend: string;
  delay: number;
}) {
  const isPositive = trend.startsWith("+");

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.5 }}
      className="p-4 rounded-2xl bg-black/20 border border-white/5 backdrop-blur-sm"
    >
      <p className="text-xs text-gray-400 font-light mb-2">{label}</p>
      <p className="text-2xl md:text-3xl font-light mb-1">{value}</p>
      <p
        className={`text-xs font-light ${
          isPositive ? "text-green-400" : "text-blue-400"
        }`}
      >
        {trend}
      </p>
    </motion.div>
  );
}
