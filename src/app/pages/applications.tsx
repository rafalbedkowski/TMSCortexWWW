import { motion } from "motion/react";
import { Link } from "react-router";
import { ArrowRight, Mountain, Truck, Building2, Factory, Gauge, TrendingUp, Zap, Shield } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function Applications() {
  const industries = [
    {
      icon: Mountain,
      name: "Górnictwo",
      tagline: "Gdzie każda sekunda ma znaczenie.",
      description: "Od wydobycia po transport. Monitorowanie krytycznego sprzętu, predykcja awarii, optymalizacja wydajności w najtrudniejszych warunkach.",
      useCases: [
        "Monitoring floty maszyn wydobywczych",
        "Predykcja awarii krytycznych systemów",
        "Optymalizacja zużycia energii",
        "Bezpieczeństwo i compliance"
      ],
      metrics: { value: "-38%", label: "przestojów" }
    },
    {
      icon: Truck,
      name: "Kruszywa",
      tagline: "Przepływ bez przestojów.",
      description: "Produkcja kruszyw wymaga synchronizacji dziesiątek urządzeń. Cortex zapewnia pełną widoczność operacji i eliminuje wąskie gardła.",
      useCases: [
        "OEE linii produkcyjnych",
        "Monitoring kruszarek i przesiewaczy",
        "Zarządzanie flotą transportową",
        "Kontrola jakości w czasie rzeczywistym"
      ],
      metrics: { value: "+32%", label: "wydajności" }
    },
    {
      icon: Building2,
      name: "Beton",
      tagline: "Precyzja w każdej mieszance.",
      description: "Produkcja betonu to balans między czasem, temperaturą i proporcjami. System monitoruje wszystkie parametry i gwarantuje konsystentną jakość.",
      useCases: [
        "Kontrola mieszanek i receptur",
        "Monitoring węzłów betoniarskich",
        "Śledzenie floty betonomieszarek",
        "Optymalizacja zużycia surowców"
      ],
      metrics: { value: "99.7%", label: "zgodność jakościowa" }
    },
    {
      icon: Factory,
      name: "Przemysł ciężki",
      tagline: "Skala, która wymaga inteligencji.",
      description: "Wielkie zakłady produkcyjne, złożone procesy, setki zmiennych. Cortex tworzy kompleksowy obraz operacji i ujawnia możliwości optymalizacji.",
      useCases: [
        "Kompleksowe dashboardy KPI",
        "Cross-process analytics",
        "Predykcyjne utrzymanie ruchu",
        "Energy management"
      ],
      metrics: { value: "€2.4M", label: "oszczędności rocznie" }
    }
  ];

  const commonCapabilities = [
    {
      icon: Gauge,
      title: "Real-time KPI",
      desc: "Wszystkie metryki biznesowe w czasie rzeczywistym"
    },
    {
      icon: TrendingUp,
      title: "Analiza OEE",
      desc: "Dostępność, wydajność, jakość – pełna analiza"
    },
    {
      icon: Zap,
      title: "Predykcja awarii",
      desc: "Wykrywanie problemów zanim wpłyną na produkcję"
    },
    {
      icon: Shield,
      title: "Compliance",
      desc: "Automatyczne raporty i audyt operacji"
    }
  ];

  return (
    <div className="overflow-hidden bg-white text-[#0B0B0C]">
      {/* Hero */}
      <section className="relative min-h-[80vh] flex items-center justify-center pt-[160px] pb-[160px] bg-white">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#0B0B0C08_1px,transparent_1px),linear-gradient(to_bottom,#0B0B0C08_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-[64px] leading-[0.9] font-extralight tracking-tighter mb-12 text-[#0B0B0C]">
              Tam gdzie maszyny
              <br />
              <span className="font-normal italic text-[#2563EB]">
                pracują bez przerwy.
              </span>
            </h1>
            
            <p className="text-[18px] text-[#6B6F76] font-light max-w-3xl mx-auto leading-relaxed">
              Cortex rozumie specyfikę Twoich operacji. Konfigurowalne wskaźniki, dedykowane widoki, analityka wspierająca Twoje cele biznesowe.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Industries sections */}
      {industries.map((industry, index) => (
        <section
          key={industry.name}
          className={`relative py-[120px] ${
            index % 2 === 0 ? 'bg-[#F7F8FA]' : 'bg-white'
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${
              index % 2 === 0 ? '' : 'lg:flex-row-reverse'
            }`}>
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={index % 2 === 0 ? '' : 'lg:order-2'}
              >
                <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#2563EB]/5 border border-[#2563EB]/10 mb-6">
                  <industry.icon className="text-[#2563EB] w-5 h-5" />
                  <span className="text-sm font-light text-[#2563EB]">{industry.name}</span>
                </div>
                
                <h2 className="text-[40px] font-extralight tracking-tight mb-8 leading-[1.05] text-[#0B0B0C]">
                  {industry.tagline.split(' ').slice(0, -2).join(' ')}
                  <br />
                  <span className="font-normal italic text-[#2563EB]">
                    {industry.tagline.split(' ').slice(-2).join(' ')}
                  </span>
                </h2>
                
                <p className="text-[16px] text-[#6B6F76] font-light leading-relaxed mb-8">
                  {industry.description}
                </p>

                <div className="space-y-3 mb-8">
                  {industry.useCases.map((useCase, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-[#2563EB] mt-2 flex-shrink-0" />
                      <p className="text-[#6B6F76] font-light">{useCase}</p>
                    </div>
                  ))}
                </div>

                <div className="inline-flex items-center gap-6 p-6 rounded-2xl bg-white border border-[#0B0B0C]/10 shadow-sm">
                  <div>
                    <div className="text-4xl font-extralight text-[#2563EB]">{industry.metrics.value}</div>
                    <p className="text-[#6B6F76] font-light mt-1">{industry.metrics.label}</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? 60 : -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`relative ${index % 2 === 0 ? '' : 'lg:order-1'}`}
              >
                <div className="aspect-[4/3] rounded-3xl overflow-hidden border border-[#0B0B0C]/5 bg-white shadow-2xl shadow-[#0B0B0C]/10 flex items-center justify-center relative">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.05),transparent_70%)]" />
                  <industry.icon className="w-24 h-24 text-[#2563EB] opacity-10" />
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      {/* Common capabilities */}
      <section className="relative py-[120px] bg-[#F7F8FA]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-[40px] font-extralight tracking-tight mb-8 leading-[1.1] text-[#0B0B0C]">
              Wsparcie operacyjne
              <br />
              <span className="font-semibold text-[#2563EB]">dla każdej branży.</span>
            </h2>
            <p className="text-[16px] text-[#6B6F76] font-light max-w-3xl mx-auto leading-relaxed">
              Niezależnie od specyfiki Twojego przemysłu, Cortex dostarcza te same potężne narzędzia analityczne wspierające Twoje codzienne decyzje.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {commonCapabilities.map((capability, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-white border border-[#0B0B0C]/10 hover:border-[#2563EB]/30 shadow-sm hover:shadow-lg transition-all"
              >
                <capability.icon className="w-12 h-12 text-[#2563EB] mb-6" />
                <h3 className="text-xl font-light mb-3 text-[#0B0B0C]">{capability.title}</h3>
                <p className="text-[#6B6F76] font-light text-sm">{capability.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Konfigurowalne dla Twoich potrzeb */}
      <section className="relative py-[120px] bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-[40px] font-extralight tracking-tight mb-8 leading-[1.1] text-[#0B0B0C]">
              Nie ma dwóch
              <br />
              <span className="font-semibold text-[#2563EB]">identycznych operacji.</span>
            </h2>
            <p className="text-[16px] text-[#6B6F76] font-light max-w-3xl mx-auto leading-relaxed mb-20">
              Dlatego Cortex jest w 100% konfigurowalny. Twoje wskaźniki, Twoje widoki, Twoje reguły operacyjne. System dostosowuje się do Twojego sposobu zarządzania.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {[
                { value: "∞", label: "możliwych konfiguracji" },
                { value: "0", label: "linii kodu do pisania" },
                { value: "100%", label: "Twoja specyfika" }
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 rounded-2xl bg-white border border-[#0B0B0C]/10 shadow-sm"
                >
                  <div className="text-5xl font-extralight text-[#2563EB] mb-3">{stat.value}</div>
                  <p className="text-[#6B6F76] font-light">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-[120px] bg-[#F7F8FA]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-[64px] font-extralight tracking-tight mb-8 leading-[1.1] text-[#0B0B0C]">
              Gotowy na
              <br />
              <span className="font-semibold text-[#2563EB]">
                wsparcie operacyjne?
              </span>
            </h2>
            <p className="text-[18px] text-[#6B6F76] font-light mb-12">
              Porozmawiajmy o Twojej branży, Twoich wyzwaniach, Twoich celach.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/kontakt"
                className="inline-flex items-center gap-2 px-10 py-5 bg-[#2563EB] text-white rounded-full font-medium lg text-lg hover:bg-[#1d4ed8] transition-all group shadow-lg shadow-[#2563EB]/20"
              >
                Porozmawiajmy
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={24} />
              </Link>
              <Link
                to="/case-studies"
                className="px-10 py-5 bg-white border border-[#0B0B0C]/10 rounded-full font-light text-lg transition-all text-[#0B0B0C] hover:bg-[#F7F8FA]"
              >
                Zobacz case studies
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
