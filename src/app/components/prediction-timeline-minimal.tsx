import { motion } from "motion/react";
import { Activity, AlertTriangle, Clock, ShieldCheck } from "lucide-react";

export function PredictionTimelineMinimal() {
  const steps = [
    {
      title: "Normalna praca",
      status: "System Monitoringu",
      icon: Activity,
      color: "bg-blue-500",
      accent: "text-blue-500",
      delay: 0,
      animation: {
        scale: [1, 1.1, 1],
        opacity: [0.7, 1, 0.7],
      }
    },
    {
      title: "Wykrycie anomalii",
      status: "Analiza Wzorców",
      icon: AlertTriangle,
      color: "bg-amber-500",
      accent: "text-amber-500",
      delay: 0.2,
      animation: {
        rotate: [0, -10, 10, -10, 0],
        scale: [1, 1.2, 1],
      }
    },
    {
      title: "Predykcja zdarzenia",
      status: "Prognoza T+48h",
      icon: Clock,
      color: "bg-[#2563EB]",
      accent: "text-[#2563EB]",
      delay: 0.4,
      animation: {
        rotate: [0, 360],
      }
    },
    {
      title: "Uniknięcie przestoju",
      status: "Akcja Prewencyjna",
      icon: ShieldCheck,
      color: "bg-emerald-500",
      accent: "text-emerald-500",
      delay: 0.6,
      animation: {
        scale: [1, 1.3, 1],
        opacity: [0.8, 1, 0.8],
      }
    },
  ];

  return (
    <div className="w-full py-32 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[400px] bg-blue-50/[0.3] rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-8 relative">
        <div className="relative">
          {/* Horizontal Connection Line */}
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-[#0B0B0C]/5 hidden md:block" />
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: step.delay }}
                className="relative group"
              >
                {/* Visual Step Indicator */}
                <div className="flex flex-col items-center md:items-start">
                  <div className="relative mb-12">
                    {/* Animated Glow */}
                    <motion.div
                      className={`absolute inset-0 rounded-2xl ${step.color} opacity-10 blur-xl`}
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.1, 0.2, 0.1],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        delay: step.delay
                      }}
                    />
                    
                    {/* Icon Container */}
                    <div className="w-24 h-24 bg-white border border-[#0B0B0C]/5 rounded-2xl shadow-sm flex items-center justify-center relative z-10 overflow-hidden group-hover:border-[#2563EB]/20 transition-colors duration-500">
                      <motion.div
                        animate={step.animation}
                        transition={{
                          duration: step.title === "Predykcja zdarzenia" ? 10 : 3,
                          repeat: Infinity,
                          ease: step.title === "Predykcja zdarzenia" ? "linear" : "easeInOut"
                        }}
                        className={`${step.accent}`}
                      >
                        <step.icon size={32} strokeWidth={1.5} />
                      </motion.div>
                    </div>

                    {/* Connective Dot (on the line) */}
                    <div className={`absolute top-1/2 -translate-y-1/2 right-0 translate-x-1/2 w-2 h-2 rounded-full ${step.color} hidden md:block opacity-20`} />
                  </div>

                  {/* Text Content */}
                  <div className="text-center md:text-left">
                    <p className="text-[10px] text-[#6B6F76] font-light mb-3 uppercase tracking-[0.4em]">
                      {step.status}
                    </p>
                    <h3 className="text-2xl font-light text-[#0B0B0C] tracking-tight leading-tight group-hover:text-[#2563EB] transition-colors duration-500">
                      {step.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}