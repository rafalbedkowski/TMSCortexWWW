import { motion } from "motion/react";
import { Link } from "react-router";
import { ArrowRight, Gauge, Activity, Zap, TrendingUp, BarChart3, Shield, Database, Cpu, Radio } from "lucide-react";
import { DataVisualization } from "../components/data-visualization";

export function Platform() {
  return (
    <div className="overflow-hidden bg-white">
      {/* Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 pb-32 bg-white">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#0B0B0C08_1px,transparent_1px),linear-gradient(to_bottom,#0B0B0C08_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-[64px] leading-[0.9] font-extralight tracking-tighter mb-12 text-[#0B0B0C]">
              Platforma, która
              <br />
              <span className="text-[#2563EB]">wszystko łączy.</span>
            </h1>
            
            <p className="text-[18px] text-[#6B6B6B] font-light max-w-3xl mx-auto mb-16 leading-relaxed">
              Od sygnału z maszyny do lepszej decyzji menedżerskiej. Jeden ekosystem wsparcia operacyjnego.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Transition Section */}
      <section className="relative py-[120px] bg-[#F7F8FA]">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-[40px] leading-[1.05] font-extralight tracking-tight text-[#0B0B0C] mb-8">
              Trzy warstwy. Jeden system.
            </h2>
            <p className="text-[16px] text-[#6B6B6B] font-light max-w-2xl mx-auto leading-relaxed">
              Kompletna architektura wsparcia operacyjnego od czujnika po wgląd zarządczy.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Architektura */}
      <section className="relative py-[120px] bg-white">
        <div className="w-[85%] mx-auto space-y-12">
          {[
            {
              icon: Radio,
              title: "Warstwa połączeń",
              desc: "Płynna łączność z Twoim parkiem maszynowym. Każde urządzenie i czujnik zintegrowane w czasie rzeczywistym.",
              features: ["MQTT, OPC-UA, Modbus", "Edge computing", "Offline resilience"]
            },
            {
              icon: Database,
              title: "Warstwa danych",
              desc: "Centralne repozytorium. Normalizacja strumieni. Historia i kontekst każdego sygnału.",
              features: ["Time-series database", "Data lake", "Automatic backup"]
            },
            {
              icon: Cpu,
              title: "Warstwa inteligencji",
              desc: "System analizuje wzorce i pomaga przewidywać zdarzenia. Narzędzie, które wspiera Twoje doświadczenie operacyjne.",
              features: ["Pattern recognition", "Anomaly detection", "Predictive analytics"]
            }
          ].map((layer, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="p-12 rounded-3xl bg-white border border-[#0B0B0C]/10 hover:border-[#2563EB]/30 shadow-sm hover:shadow-md transition-all group"
            >
              <div className="flex flex-col md:flex-row gap-10 items-start">
                <div className="w-20 h-20 rounded-2xl bg-[#2563EB]/5 border border-[#2563EB]/20 flex items-center justify-center flex-shrink-0">
                  <layer.icon className="text-[#2563EB] w-10 h-10" />
                </div>
                <div className="flex-1">
                  <h3 className="text-[32px] font-extralight mb-4 text-[#0B0B0C]">{layer.title}</h3>
                  <p className="text-[16px] text-[#6B6B6B] font-light mb-8 leading-relaxed">{layer.desc}</p>
                  <div className="flex flex-wrap gap-3">
                    {layer.features.map((feature, j) => (
                      <span key={j} className="px-5 py-2.5 rounded-full bg-[#F7F8FA] border border-[#0B0B0C]/10 text-sm text-[#6B6F76] font-light">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Transition Section */}
      <section className="relative py-[120px] bg-[#F7F8FA]">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-[40px] leading-[1.05] font-extralight tracking-tight text-[#0B0B0C] mb-8">
              Funkcje, które naprawdę działają.
            </h2>
            <p className="text-[16px] text-[#6B6B6B] font-light max-w-2xl mx-auto leading-relaxed">
              Moduły zaprojektowane z myślą o realnych wyzwaniach menedżerów produkcji i logistyki.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Moduły funkcjonalne */}
      <section className="relative py-[120px] bg-white">
        <div className="w-[85%] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Gauge,
                title: "Dashboardy KPI",
                desc: "Metryki biznesowe aktualizowane na żywo. Dostosuj widoki do swojej roli i odpowiedzialności."
              },
              {
                icon: Activity,
                title: "Analiza OEE",
                desc: "Dostępność, wydajność, jakość. Kompletna analiza efektywności urządzeń."
              },
              {
                icon: Zap,
                title: "Monitoring energii",
                desc: "Zużycie w czasie rzeczywistym. Identyfikacja marnotrawstwa. Optymalizacja kosztów."
              },
              {
                icon: TrendingUp,
                title: "Predykcja awarii",
                desc: "Wczesne wykrywanie degradacji. Planowane naprawy. Koniec z nagłymi przestojami."
              },
              {
                icon: BarChart3,
                title: "Produkcja i wydajność",
                desc: "Przepustowość, cykle, jakość. Wszystkie metryki produkcyjne w jednym miejscu."
              },
              {
                icon: Shield,
                title: "Alerty i notyfikacje",
                desc: "Inteligentne powiadomienia. Tylko to, co wymaga uwagi. Kiedy to wymaga uwagi."
              }
            ].map((module, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 rounded-2xl bg-white border border-[#0B0B0C]/10 hover:border-[#2563EB]/30 shadow-sm hover:shadow-md transition-all group"
              >
                <module.icon className="w-14 h-14 text-[#2563EB] mb-6" />
                <h3 className="text-2xl font-light mb-3 text-[#0B0B0C]">{module.title}</h3>
                <p className="text-[#6B6B6B] font-light leading-relaxed">{module.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Dashboard Demo */}
      <section className="relative py-[120px] bg-[#F7F8FA]">
        <div className="max-w-6xl mx-auto px-6 text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-[40px] leading-[1.1] font-extralight tracking-tight mb-8 text-[#0B0B0C]">
              Dane w ruchu.
              <br />
              <span className="text-[#2563EB]">Wiedza do działania.</span>
            </h2>
            <p className="text-[16px] text-[#6B6B6B] font-light max-w-2xl mx-auto leading-relaxed">
              Zobacz, jak system w czasie rzeczywistym przetwarza sygnały w gotowe scenariusze operacyjne.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="w-[90%] mx-auto"
        >
          <DataVisualization />
        </motion.div>
      </section>

      {/* Konfigurowalność */}
      <section className="relative py-[120px] bg-white">
        <div className="w-[85%] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-[40px] leading-[1.1] font-extralight tracking-tight mb-8 text-[#0B0B0C]">
                Twoja branża.
                <br />
                <span className="text-[#2563EB]">Twoje zasady.</span>
              </h2>
              <p className="text-[16px] text-[#6B6B6B] font-light leading-relaxed mb-10">
                Cortex dostosowuje się do specyfiki Twoich operacji. Konfigurowalne wskaźniki, własne reguły powiadomień, indywidualne widoki zarządcze.
              </p>
              <div className="space-y-5">
                {[
                  "Elastyczne metryki biznesowe",
                  "Konfigurowalne alarmy i progi",
                  "Własne wizualizacje",
                  "Role i uprawnienia"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-2 h-2 rounded-full bg-[#2563EB]" />
                    <p className="text-lg font-light text-[#0B0B0C]">{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl bg-[#F7F8FA] border border-[#0B0B0C]/10 p-12 flex items-center justify-center shadow-xl shadow-[#0B0B0C]/5">
                <div className="text-center">
                  <div className="text-8xl font-extralight text-[#2563EB] mb-6">100%</div>
                  <p className="text-xl text-[#0B0B0C] font-light">konfigurowalności</p>
                  <p className="text-[#6B6F76] font-light mt-2">bez pisania kodu</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-[120px] bg-[#F7F8FA]">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-[64px] leading-[1.1] font-extralight tracking-tight mb-12 text-[#0B0B0C]">
              Gotowy na
              <br />
              <span className="text-[#2563EB]">prawdziwą integrację?</span>
            </h2>
            <p className="text-[18px] text-[#6B6F76] font-light mb-16 leading-relaxed">
              Zobacz jak Cortex wspiera menedżerów w codziennej optymalizacji operacji.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/kontakt"
                className="inline-flex items-center gap-2 px-12 py-6 bg-[#2563EB] text-white rounded-full font-medium text-lg hover:bg-[#1d4ed8] transition-all shadow-lg shadow-[#2563EB]/20 hover:shadow-xl hover:shadow-[#2563EB]/30"
              >
                Umów demo
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={24} />
              </Link>
              <Link
                to="/jak-dziala"
                className="px-12 py-6 bg-white hover:bg-[#F7F8FA] border border-[#0B0B0C]/10 hover:border-[#0B0B0C]/20 rounded-full font-light text-lg transition-all text-[#0B0B0C]"
              >
                Zobacz jak działa
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}