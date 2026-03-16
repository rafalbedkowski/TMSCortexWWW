import { motion, useInView } from "motion/react";
import { useRef, useState, useEffect } from "react";
import { 
  Cpu,
  Radio,
  Activity,
  Gauge,
  Truck,
  Factory,
  Construction,
  Drill,
  Server,
  Zap
} from "lucide-react";

// Device types with their positions in a circular layout
const devices = [
  {
    id: 1,
    name: "Koparka KX-142",
    type: "excavator",
    icon: Drill,
    color: "orange",
    angle: 0,
    metrics: ["Temperatura: 87°C", "Obciążenie: 74%", "Prędkość: 1850 RPM"],
    status: "active",
  },
  {
    id: 2,
    name: "Kruszarka C-200",
    type: "crusher",
    icon: Factory,
    color: "red",
    angle: 60,
    metrics: ["Wibracje: 1.2 mm/s", "Moc: 245 kW", "Wydajność: 92%"],
    status: "active",
  },
  {
    id: 3,
    name: "Taśmociąg T-8A",
    type: "conveyor",
    icon: Activity,
    color: "blue",
    angle: 120,
    metrics: ["Prędkość: 2.3 m/s", "Obciążenie: 65%", "Status: OK"],
    status: "active",
  },
  {
    id: 4,
    name: "Betoniarnia BX-500",
    type: "concrete",
    icon: Construction,
    color: "gray",
    angle: 180,
    metrics: ["Mieszanie: Aktywne", "Temp: 23°C", "Wilgotność: 45%"],
    status: "active",
  },
  {
    id: 5,
    name: "Pojazd F-12",
    type: "vehicle",
    icon: Truck,
    color: "green",
    angle: 240,
    metrics: ["Paliwo: 72%", "Prędkość: 24 km/h", "Lokalizacja: GPS"],
    status: "active",
  },
  {
    id: 6,
    name: "Linia produkcyjna P-3",
    type: "production",
    icon: Gauge,
    color: "purple",
    angle: 300,
    metrics: ["OEE: 94%", "Cykl: 2.3s", "Produkcja: 1247/h"],
    status: "warning",
  },
];

// Data packet animation
interface DataPacket {
  id: number;
  deviceId: number;
  angle: number;
  progress: number;
}

export function DeviceNetwork() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });
  const [activeDevice, setActiveDevice] = useState<number | null>(null);
  const [dataPackets, setDataPackets] = useState<DataPacket[]>([]);
  const [packetCounter, setPacketCounter] = useState(0);

  // Generate data packets
  useEffect(() => {
    if (!isInView) return;

    const interval = setInterval(() => {
      const randomDevice = devices[Math.floor(Math.random() * devices.length)];
      
      setDataPackets(prev => [
        ...prev.filter(p => p.progress < 100),
        {
          id: packetCounter,
          deviceId: randomDevice.id,
          angle: randomDevice.angle,
          progress: 0,
        }
      ]);

      setPacketCounter(prev => prev + 1);
    }, 800);

    return () => clearInterval(interval);
  }, [isInView, packetCounter]);

  // Animate packets
  useEffect(() => {
    if (!isInView) return;

    const animationInterval = setInterval(() => {
      setDataPackets(prev => 
        prev.map(packet => ({
          ...packet,
          progress: packet.progress + 2
        })).filter(p => p.progress < 100)
      );
    }, 30);

    return () => clearInterval(animationInterval);
  }, [isInView]);

  const radius = 280;
  const centerX = 50;
  const centerY = 50;

  return (
    <div ref={containerRef} className="relative w-full">
      {/* Main Network Container */}
      <div className="relative aspect-square max-w-5xl mx-auto">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-3xl" />
        </div>

        {/* SVG for connections and data flow */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
          <defs>
            {/* Gradient for data lines */}
            <linearGradient id="dataLineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
              <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#ec4899" stopOpacity="0" />
            </linearGradient>

            {/* Glow filter */}
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Connection lines from devices to center */}
          {devices.map((device, idx) => {
            const x = centerX + Math.cos((device.angle - 90) * Math.PI / 180) * (radius / 5);
            const y = centerY + Math.sin((device.angle - 90) * Math.PI / 180) * (radius / 5);

            return (
              <motion.line
                key={device.id}
                x1={centerX}
                y1={centerY}
                x2={x}
                y2={y}
                stroke="url(#dataLineGradient)"
                strokeWidth="0.3"
                strokeDasharray="2 2"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={isInView ? { pathLength: 1, opacity: 0.4 } : {}}
                transition={{ duration: 1.5, delay: idx * 0.1 }}
              />
            );
          })}

          {/* Animated data packets */}
          {dataPackets.map(packet => {
            const device = devices.find(d => d.id === packet.deviceId);
            if (!device) return null;

            const progress = packet.progress / 100;
            const startX = centerX + Math.cos((device.angle - 90) * Math.PI / 180) * (radius / 5);
            const startY = centerY + Math.sin((device.angle - 90) * Math.PI / 180) * (radius / 5);
            const currentX = startX + (centerX - startX) * progress;
            const currentY = startY + (centerY - startY) * progress;

            return (
              <motion.circle
                key={packet.id}
                cx={currentX}
                cy={currentY}
                r="0.8"
                fill="#60a5fa"
                filter="url(#glow)"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 1, 0] }}
                transition={{ duration: 2 }}
              />
            );
          })}

          {/* Orbital rings */}
          <motion.circle
            cx={centerX}
            cy={centerY}
            r={radius / 5}
            fill="none"
            stroke="rgba(59, 130, 246, 0.1)"
            strokeWidth="0.2"
            initial={{ scale: 0, opacity: 0 }}
            animate={isInView ? { scale: 1, opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
          />
          <motion.circle
            cx={centerX}
            cy={centerY}
            r={radius / 5 + 5}
            fill="none"
            stroke="rgba(139, 92, 246, 0.1)"
            strokeWidth="0.2"
            strokeDasharray="2 2"
            initial={{ scale: 0, opacity: 0 }}
            animate={isInView ? { scale: 1, opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.6 }}
          />
        </svg>

        {/* Central Platform Hub */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
          initial={{ scale: 0, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3, type: "spring" }}
        >
          <div className="relative">
            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/30 via-purple-500/30 to-pink-500/30 rounded-3xl blur-2xl" />
            
            {/* Main hub */}
            <div className="relative w-40 h-40 rounded-3xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-2xl border border-white/20 flex flex-col items-center justify-center p-6">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mb-3"
              >
                <Server className="w-8 h-8 text-white" />
              </motion.div>
              
              <h3 className="text-sm font-light text-center mb-1">TMS Cortex</h3>
              <p className="text-[10px] text-gray-400 text-center">Central Hub</p>
              
              {/* Pulsing indicator */}
              <div className="absolute -top-2 -right-2">
                <div className="relative w-4 h-4">
                  <div className="absolute inset-0 bg-green-400 rounded-full animate-ping" />
                  <div className="relative bg-green-400 rounded-full w-4 h-4 border-2 border-black" />
                </div>
              </div>

              {/* Data counter */}
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/10">
                <div className="flex items-center gap-1.5">
                  <Radio className="w-3 h-3 text-blue-400" />
                  <motion.span 
                    className="text-[10px] text-blue-400 font-mono"
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {(packetCounter * 127).toLocaleString()} signals/s
                  </motion.span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Device Nodes */}
        {devices.map((device, idx) => {
          const x = centerX + Math.cos((device.angle - 90) * Math.PI / 180) * (radius / 5);
          const y = centerY + Math.sin((device.angle - 90) * Math.PI / 180) * (radius / 5);
          const isActive = activeDevice === device.id;

          return (
            <motion.div
              key={device.id}
              className="absolute z-10 group"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                transform: "translate(-50%, -50%)",
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={isInView ? { scale: 1, opacity: 1 } : {}}
              transition={{ delay: 0.5 + idx * 0.1, type: "spring" }}
              onHoverStart={() => setActiveDevice(device.id)}
              onHoverEnd={() => setActiveDevice(null)}
            >
              {/* Device Card */}
              <div className="relative">
                {/* Glow on hover */}
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className={`absolute inset-0 bg-${device.color}-400/30 rounded-2xl blur-xl`}
                  />
                )}

                {/* Main device node */}
                <div className={`relative w-28 h-28 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl border ${
                  device.status === "warning" ? "border-yellow-400/40" : "border-white/20"
                } flex flex-col items-center justify-center p-3 transition-all hover:scale-110 cursor-pointer`}>
                  
                  {/* Icon */}
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br from-${device.color}-500/30 to-${device.color}-600/20 flex items-center justify-center mb-2`}>
                    <device.icon className={`w-5 h-5 text-${device.color}-400`} />
                  </div>

                  {/* Name */}
                  <p className="text-[10px] text-center font-light mb-1 leading-tight">{device.name}</p>

                  {/* Status indicator */}
                  <div className="flex items-center gap-1">
                    <div className={`w-1.5 h-1.5 rounded-full ${
                      device.status === "active" ? "bg-green-400" : "bg-yellow-400"
                    } ${device.status === "active" ? "animate-pulse" : ""}`} />
                    <span className="text-[8px] text-gray-400">
                      {device.status === "active" ? "Online" : "Alert"}
                    </span>
                  </div>

                  {/* Data transmission indicator */}
                  <div className="absolute -top-1 -right-1">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-3 h-3 rounded-full bg-blue-400 border border-black"
                    />
                  </div>
                </div>

                {/* Metrics Tooltip */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 10 }}
                  className="absolute top-full mt-2 left-1/2 -translate-x-1/2 pointer-events-none whitespace-nowrap z-30"
                >
                  <div className="bg-black/95 backdrop-blur-md border border-white/20 rounded-xl px-4 py-3 min-w-[200px]">
                    <p className="text-xs font-light mb-2 text-gray-300">{device.name}</p>
                    <div className="space-y-1">
                      {device.metrics.map((metric, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <Zap className="w-3 h-3 text-blue-400" />
                          <p className="text-[10px] text-gray-400">{metric}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          );
        })}

        {/* Stats Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.5 }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full mt-12"
        >
          <div className="flex gap-8 px-8 py-4 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl border border-white/10">
            {[
              { label: "Połączone urządzenia", value: devices.length },
              { label: "Sygnały/minutę", value: "~42,000" },
              { label: "Punkty danych", value: "342" },
              { label: "Uptime", value: "99.94%" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-2xl font-light text-blue-400 mb-1">{stat.value}</p>
                <p className="text-xs text-gray-400 font-light">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Device Types Legend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 2 }}
        className="mt-32 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
      >
        {devices.map((device, idx) => (
          <motion.div
            key={device.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 2 + idx * 0.05 }}
            className="p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all group cursor-pointer"
            onHoverStart={() => setActiveDevice(device.id)}
            onHoverEnd={() => setActiveDevice(null)}
          >
            <div className={`w-8 h-8 rounded-lg bg-gradient-to-br from-${device.color}-500/20 to-${device.color}-600/10 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform`}>
              <device.icon className={`w-4 h-4 text-${device.color}-400`} />
            </div>
            <p className="text-xs font-light text-gray-300 group-hover:text-blue-400 transition-colors">
              {device.type === "excavator" ? "Koparki" :
               device.type === "crusher" ? "Kruszarki" :
               device.type === "conveyor" ? "Taśmociągi" :
               device.type === "concrete" ? "Betoniarnie" :
               device.type === "vehicle" ? "Pojazdy" :
               "Linie produkcyjne"}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
