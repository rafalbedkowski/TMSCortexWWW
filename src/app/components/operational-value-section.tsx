import { motion } from "motion/react";
import { Fuel, Gauge, Zap, AlertTriangle } from "lucide-react";

const benefits = [
  {
    title: "Zmniejszone zużycie paliwa",
    explanation: "Optymalizacja tras i pracy silników pozwala na realne oszczędności kosztów operacyjnych.",
    icon: Fuel,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    title: "Wyższe OEE",
    explanation: "Pełna widoczność strat czasu i wydajności pozwala na maksymalizację wykorzystania parku maszynowego.",
    icon: Gauge,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    title: "Niższe koszty energii",
    explanation: "Wykrywanie nieefektywnych procesów i zbędnego poboru mocy w czasie rzeczywistym.",
    icon: Zap,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    title: "Mniej nieoczekiwanych awarii",
    explanation: "Sygnały wczesnego ostrzegania pozwalają na reakcję, zanim problem zatrzyma produkcję.",
    icon: AlertTriangle,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
];

export function OperationalValueSection() {
  return (
    <section className="relative py-[120px] bg-white overflow-hidden">
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6">
        <div className="mb-20 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-[40px] leading-[1.05] font-extralight tracking-tight text-[#0B0B0C] mb-8"
          >
            Lepsze decyzje zaczynają się <br />
            od <span className="text-[#2563EB] italic">widoczności.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-[16px] text-[#6B6F76] font-light max-w-2xl mx-auto leading-relaxed"
          >
            System zbiera sygnały z całej operacji<br />
            i przekształca je w czytelny obraz działania firmy.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8, shadow: "0 20px 40px -20px rgba(0,0,0,0.1)" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group bg-white p-12 rounded-[40px] border border-[#0B0B0C]/5 shadow-sm hover:shadow-2xl hover:border-[#2563EB]/10 transition-all duration-700 ease-out"
            >
              <div className="flex flex-col items-start text-left h-full">
                <div className="mb-12 transition-transform duration-700 group-hover:scale-110">
                  <benefit.icon className="w-16 h-16 text-[#2563EB]" strokeWidth={0.75} />
                </div>
                
                <h3 className="text-[24px] font-light text-[#0B0B0C] leading-snug mb-4">
                  {benefit.title}
                </h3>

                <p className="text-[16px] text-[#6B6F76] font-light leading-relaxed">
                  {benefit.explanation}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
