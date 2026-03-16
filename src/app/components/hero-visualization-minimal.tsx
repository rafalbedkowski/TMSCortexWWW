import { motion } from "motion/react";
import { useEffect, useState } from "react";

const nodes = [
  { id: 1, x: 20, y: 30 },
  { id: 2, x: 45, y: 25 },
  { id: 3, x: 70, y: 35 },
  { id: 4, x: 30, y: 60 },
  { id: 5, x: 55, y: 55 },
  { id: 6, x: 80, y: 65 },
];

const connections = [
  { from: 1, to: 2 },
  { from: 2, to: 3 },
  { from: 1, to: 4 },
  { from: 2, to: 5 },
  { from: 3, to: 6 },
  { from: 4, to: 5 },
  { from: 5, to: 6 },
];

export function HeroVisualizationMinimal() {
  const [activeNode, setActiveNode] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveNode((prev) => (prev + 1) % nodes.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full aspect-[16/9] max-w-5xl mx-auto">
      {/* Clean Container */}
      <div className="relative h-full rounded-2xl bg-[#F5F5F7] border border-[#0B0B0C]/10 overflow-hidden p-12">
        {/* Subtle Grid */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#0B0B0C08_1px,transparent_1px),linear-gradient(to_bottom,#0B0B0C08_1px,transparent_1px)] bg-[size:2rem_2rem]" />
        </div>

        {/* Network Visualization */}
        <svg className="w-full h-full relative z-10" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
          {/* Connections */}
          {connections.map((conn, idx) => {
            const fromNode = nodes.find(n => n.id === conn.from);
            const toNode = nodes.find(n => n.id === conn.to);
            if (!fromNode || !toNode) return null;

            return (
              <motion.line
                key={idx}
                x1={fromNode.x}
                y1={fromNode.y}
                x2={toNode.x}
                y2={toNode.y}
                stroke="#0B0B0C"
                strokeWidth="0.15"
                strokeOpacity="0.1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: idx * 0.1 }}
              />
            );
          })}

          {/* Active Data Flow */}
          {connections.map((conn, idx) => {
            const fromNode = nodes.find(n => n.id === conn.from);
            const toNode = nodes.find(n => n.id === conn.to);
            if (!fromNode || !toNode) return null;

            const isActive = activeNode === idx % nodes.length;

            return (
              <motion.line
                key={`active-${idx}`}
                x1={fromNode.x}
                y1={fromNode.y}
                x2={toNode.x}
                y2={toNode.y}
                stroke="#2563EB"
                strokeWidth="0.2"
                strokeOpacity="0.4"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{
                  pathLength: isActive ? [0, 1] : [0, 0],
                  opacity: isActive ? [0, 0.4, 0] : [0, 0, 0],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            );
          })}

          {/* Nodes */}
          {nodes.map((node, idx) => {
            const isActive = activeNode === idx;

            return (
              <g key={node.id}>
                {/* Node Glow */}
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r="2"
                  fill="#2563EB"
                  opacity="0.2"
                  animate={{
                    scale: isActive ? [1, 1.5, 1] : [1, 1, 1],
                    opacity: isActive ? [0.2, 0, 0.2] : [0.1, 0.1, 0.1],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                
                {/* Node Core */}
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r="0.8"
                  fill={isActive ? "#2563EB" : "#0B0B0C"}
                  fillOpacity={isActive ? "1" : "0.3"}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}