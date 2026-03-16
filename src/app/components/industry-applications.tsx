import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { 
  Mountain,
  Boxes,
  Construction,
  Factory,
  Zap,
  Truck,
  Gauge,
  BarChart3,
  TrendingUp,
  Activity
} from "lucide-react";

interface Industry {
  id: string;
  name: string;
  icon: typeof Mountain;
  description: string;
  metrics: { icon: typeof Gauge; label: string }[];
}

const industries: Industry[] = [
  {
    id: "mining",
    name: "Górnictwo odkrywkowe",
    icon: Mountain,
    description: "Optymalizacja procesów wydobywczych i zarządzanie flotą urządzeń",
    metrics: [
      { icon: Gauge, label: "Wydajność wydobycia" },
      { icon: Fuel, label: "Zużycie paliwa" },
      { icon: Activity, label: "Czas pracy maszyn" },
      { icon: TrendingUp, label: "Analiza przestojów" },
    ],
  },
  {
    id: "aggregates",
    name: "Kruszywa",
    icon: Boxes,
    description: "Monitoring kruszenia, sortowania i zarządzania zapasami",
    metrics: [
      { icon: Gauge, label: "Wydajność kruszarki" },
      { icon: BarChart3, label: "Jakość produktu" },
      { icon: Zap, label: "Zużycie energii" },
      { icon: TrendingUp, label: "Przepustowość" },
    ],
  },
  {
    id: "concrete",
    name: "Betoniarnie",
    icon: Construction,
    description: "Zarządzanie produkcją betonu i kontrola jakości",
    metrics: [
      { icon: BarChart3, label: "Receptura betonu" },
      { icon: Activity, label: "Wilgotność mieszanki" },
      { icon: Gauge, label: "Czas mieszania" },
      { icon: TrendingUp, label: "Temperatura" },
    ],
  },
  {
    id: "production",
    name: "Produkcja",
    icon: Factory,
    description: "Kompleksowe monitorowanie linii produkcyjnych",
    metrics: [
      { icon: Gauge, label: "OEE" },
      { icon: TrendingUp, label: "Wydajność linii" },
      { icon: Activity, label: "Czas cyklu" },
      { icon: BarChart3, label: "Jakość wyrobu" },
    ],
  },
  {
    id: "energy",
    name: "Energetyka",
    icon: Zap,
    description: "Monitoring infrastruktury energetycznej i optymalizacja zużycia",
    metrics: [
      { icon: Zap, label: "Pobór mocy" },
      { icon: TrendingUp, label: "Szczytowe obciążenia" },
      { icon: Gauge, label: "Efektywność energetyczna" },
      { icon: BarChart3, label: "Koszty energii" },
    ],
  },
  {
    id: "logistics",
    name: "Logistyka",
    icon: Truck,
    description: "Śledzenie floty i optymalizacja łańcucha dostaw",
    metrics: [
      { icon: Activity, label: "Pozycja GPS" },
      { icon: Fuel, label: "Zużycie paliwa" },
      { icon: TrendingUp, label: "Czasy dostaw" },
      { icon: Gauge, label: "Wykorzystanie floty" },
    ],
  },
];

function Fuel(props: any) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M3 22h12" />
      <path d="M4 9h10" />
      <path d="M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18" />
      <path d="m14 13 5.5-5.5a2.12 2.12 0 0 1 3 3L17 16" />
    </svg>
  );
}

export function IndustryApplications() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

  return (
    <div ref={containerRef} className="relative w-full">
      {/* Industry Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {industries.map((industry, idx) => {
          return (
            <motion.div
              key={industry.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group"
            >
              <div className="relative p-8 rounded-2xl bg-white border border-[#0B0B0C]/10 hover:border-[#2563EB]/30 hover:shadow-lg hover:shadow-[#2563EB]/5 transition-all duration-300 h-full flex flex-col">
                {/* Icon */}
                <div className="mb-6">
                  <div className="w-14 h-14 rounded-xl bg-[#F7F7F8] group-hover:bg-[#2563EB]/10 flex items-center justify-center transition-colors duration-300">
                    <industry.icon className="w-7 h-7 text-[#6B6B6B] group-hover:text-[#2563EB] transition-colors duration-300" />
                  </div>
                </div>

                {/* Industry Name */}
                <h3 className="text-xl font-light mb-3 text-[#0B0B0C] group-hover:text-[#2563EB] transition-colors duration-300">
                  {industry.name}
                </h3>

                {/* Description */}
                <p className="text-sm text-[#6B6B6B] font-light leading-relaxed mb-6 flex-grow">
                  {industry.description}
                </p>

                {/* Metrics List */}
                <div className="space-y-2.5 pt-4 border-t border-[#0B0B0C]/10">
                  {industry.metrics.map((metric, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2.5 text-sm text-[#6B6B6B]"
                    >
                      <metric.icon className="w-4 h-4 text-[#2563EB] flex-shrink-0" />
                      <span className="font-light">{metric.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
