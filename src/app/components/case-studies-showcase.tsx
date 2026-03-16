import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { Link } from "react-router";
import { 
  Fuel,
  Gauge,
  Zap,
  AlertTriangle,
  ArrowRight,
  TrendingDown,
  TrendingUp,
  Clock,
  DollarSign
} from "lucide-react";

interface CaseStudy {
  id: string;
  title: string;
  industry: string;
  location: string;
  challenge: string;
  solution: string;
  metric: {
    value: string;
    label: string;
    trend: "down" | "up";
  };
  before: number;
  after: number;
  timeframe: string;
  icon: typeof Fuel;
  color: string;
  gradient: string;
  slug: string;
}

const caseStudies: CaseStudy[] = [
  {
    id: "1",
    title: "Optymalizacja zużycia paliwa",
    industry: "Górnictwo odkrywkowe",
    location: "Niemcy",
    challenge: "Flota 42 maszyn z nieefektywnym zużyciem paliwa i brakiem widoczności operacyjnej",
    solution: "Wdrożenie monitoringu w czasie rzeczywistym i optymalizacji tras",
    metric: {
      value: "-34%",
      label: "redukcja zużycia paliwa",
      trend: "down",
    },
    before: 2847,
    after: 1879,
    timeframe: "6 miesięcy",
    icon: Fuel,
    color: "orange",
    gradient: "from-orange-500/20 to-red-500/20",
    slug: "optymalizacja-zuzycia-paliwa-gornictwo",
  },
  {
    id: "2",
    title: "Wzrost OEE w produkcji",
    industry: "Zakład produkcyjny",
    location: "Polska",
    challenge: "OEE poniżej 70%, częste nieplanowane przestoje, brak danych o przyczynach",
    solution: "Kompleksowy monitoring linii produkcyjnych i analiza wąskich gardeł",
    metric: {
      value: "+28%",
      label: "wzrost OEE",
      trend: "up",
    },
    before: 67,
    after: 86,
    timeframe: "4 miesiące",
    icon: Gauge,
    color: "purple",
    gradient: "from-purple-500/20 to-pink-500/20",
    slug: "wzrost-oee-zaklad-produkcyjny",
  },
  {
    id: "3",
    title: "Redukcja zużycia energii",
    industry: "Instalacja przemysłowa",
    location: "Austria",
    challenge: "Wysokie koszty energii i brak kontroli nad szczytami poboru mocy",
    solution: "Monitoring energetyczny i zarządzanie obciążeniem w czasie rzeczywistym",
    metric: {
      value: "-23%",
      label: "redukcja kosztów energii",
      trend: "down",
    },
    before: 847,
    after: 652,
    timeframe: "5 miesięcy",
    icon: Zap,
    color: "yellow",
    gradient: "from-yellow-500/20 to-orange-500/20",
    slug: "redukcja-zuzycia-energii-instalacja",
  },
  {
    id: "4",
    title: "Predykcja awarii kruszarki",
    industry: "Kruszywa",
    location: "Czechy",
    challenge: "Nieplanowane przestoje kosztujące €12k/dzień, reaktywne utrzymanie ruchu",
    solution: "Wdrożenie zaawansowanej analityki i monitoringu parametrów pracy",
    metric: {
      value: "-87%",
      label: "redukcja nieplanowanych przestojów",
      trend: "down",
    },
    before: 15,
    after: 2,
    timeframe: "8 miesięcy",
    icon: AlertTriangle,
    color: "red",
    gradient: "from-red-500/20 to-pink-500/20",
    slug: "predykcja-awarii-kruszarki",
  },
];

export function CaseStudiesShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {caseStudies.map((study, idx) => {
          const isHovered = hoveredCard === study.id;
          const improvementData = Array.from({ length: 12 }, (_, i) => {
            const progress = i / 11;
            return study.before + (study.after - study.before) * progress;
          });

          return (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              onHoverStart={() => setHoveredCard(study.id)}
              onHoverEnd={() => setHoveredCard(null)}
              className="group relative"
            >
              <Link to={`/case-studies/${study.slug}`} className="block">
                <div className={`relative p-8 rounded-3xl bg-gradient-to-br ${study.gradient} backdrop-blur-2xl border border-white/10 hover:border-white/20 transition-all overflow-hidden h-full`}>
                  {/* Background glow on hover */}
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className={`absolute inset-0 bg-gradient-to-br ${study.gradient} blur-2xl -z-10`}
                    />
                  )}

                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <motion.div
                        className={`w-14 h-14 rounded-2xl bg-gradient-to-br from-${study.color}-500/30 to-${study.color}-600/20 flex items-center justify-center`}
                        animate={isHovered ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
                        transition={{ type: "spring", bounce: 0.5 }}
                      >
                        <study.icon className={`w-7 h-7 text-${study.color}-400`} />
                      </motion.div>
                      <div>
                        <p className="text-xs text-gray-400 mb-1">{study.industry}</p>
                        <p className="text-xs text-gray-500">{study.location}</p>
                      </div>
                    </div>

                    <motion.div
                      animate={{ x: isHovered ? 5 : 0 }}
                      transition={{ type: "spring", bounce: 0.5 }}
                    >
                      <ArrowRight className="w-5 h-5 text-gray-500 group-hover:text-blue-400 transition-colors" />
                    </motion.div>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl md:text-3xl font-light mb-4 group-hover:text-blue-400 transition-colors">
                    {study.title}
                  </h3>

                  {/* Main Metric */}
                  <div className="mb-6">
                    <motion.div
                      className={`text-6xl font-extralight mb-2 ${
                        study.metric.trend === "down" ? "text-green-400" : "text-blue-400"
                      }`}
                      animate={isHovered ? { scale: 1.05 } : { scale: 1 }}
                    >
                      {study.metric.value}
                    </motion.div>
                    <p className="text-sm text-gray-300 font-light flex items-center gap-2">
                      {study.metric.trend === "down" ? (
                        <TrendingDown className="w-4 h-4 text-green-400" />
                      ) : (
                        <TrendingUp className="w-4 h-4 text-blue-400" />
                      )}
                      {study.metric.label}
                    </p>
                  </div>

                  {/* Mini Chart Visualization */}
                  <div className="mb-6 h-24 relative">
                    <div className="absolute inset-0 flex items-end justify-between gap-[2px]">
                      {improvementData.map((value, i) => {
                        const maxValue = Math.max(study.before, study.after);
                        const minValue = Math.min(study.before, study.after);
                        const normalizedHeight = ((value - minValue) / (maxValue - minValue)) * 100;

                        return (
                          <motion.div
                            key={i}
                            className="flex-1 rounded-t"
                            style={{
                              background: `linear-gradient(to top, ${
                                study.metric.trend === "down"
                                  ? "rgba(34, 197, 94, 0.3)"
                                  : "rgba(59, 130, 246, 0.3)"
                              }, ${
                                study.metric.trend === "down"
                                  ? "rgba(34, 197, 94, 0.6)"
                                  : "rgba(59, 130, 246, 0.6)"
                              })`,
                            }}
                            initial={{ height: 0 }}
                            animate={
                              isInView
                                ? { height: `${normalizedHeight}%` }
                                : { height: 0 }
                            }
                            transition={{ duration: 0.8, delay: idx * 0.15 + i * 0.05 }}
                          />
                        );
                      })}
                    </div>

                    {/* Before/After labels */}
                    <div className="absolute -left-2 top-0 text-xs text-gray-500">
                      {study.before}
                    </div>
                    <div className="absolute -left-2 bottom-0 text-xs text-gray-500">
                      {study.after}
                    </div>
                  </div>

                  {/* Challenge & Solution */}
                  <div className="space-y-3 mb-6">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Wyzwanie</p>
                      <p className="text-sm text-gray-300 font-light leading-relaxed">
                        {study.challenge}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Rozwiązanie</p>
                      <p className="text-sm text-gray-300 font-light leading-relaxed">
                        {study.solution}
                      </p>
                    </div>
                  </div>

                  {/* Footer Stats */}
                  <div className="flex items-center justify-between pt-6 border-t border-white/10">
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Rezultat: {study.timeframe}</span>
                    </div>
                    <div className="text-xs text-blue-400 font-light group-hover:text-blue-300 transition-colors">
                      Pełne case study →
                    </div>
                  </div>

                  {/* Hover overlay effect */}
                  <div className="absolute inset-0 rounded-3xl pointer-events-none overflow-hidden">
                    <motion.div
                      className="absolute inset-0"
                      style={{
                        background: "radial-gradient(circle at center, rgba(59, 130, 246, 0.05), transparent)",
                      }}
                      animate={{
                        opacity: isHovered ? 1 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Summary Stats */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
      >
        {[
          { value: "97", suffix: "%", label: "Średnia satysfakcja klientów" },
          { value: "< 6", suffix: " mies.", label: "Średni czas do ROI" },
          { value: "24/7", suffix: "", label: "Wsparcie techniczne" },
          { value: "100", suffix: "%", label: "Dostosowanie do potrzeb" },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.9 + i * 0.05 }}
            className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
          >
            <div className="flex items-baseline justify-center mb-2">
              <motion.span
                className="text-4xl font-light text-blue-400"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 1 + i * 0.05, duration: 0.5 }}
              >
                {stat.value}
              </motion.span>
              <span className="text-2xl font-light text-blue-400/60">
                {stat.suffix}
              </span>
            </div>
            <p className="text-sm text-gray-400 font-light">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* CTA to all case studies */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 1.2 }}
        className="mt-12 text-center"
      >
        <Link
          to="/case-studies"
          className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-white/10 hover:border-blue-400/30 backdrop-blur-sm group transition-all"
        >
          <span className="text-lg font-light text-gray-300 group-hover:text-blue-400 transition-colors">
            Zobacz wszystkie case studies
          </span>
          <ArrowRight className="w-5 h-5 text-blue-400 group-hover:translate-x-1 transition-transform" />
        </Link>
      </motion.div>

      {/* Visual decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-3xl pointer-events-none -z-10" />
    </div>
  );
}