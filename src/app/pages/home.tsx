import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import heroVideo from "../../assets/tmscortex.mp4";
import { HeroVisualization } from "../components/hero-visualization";
import { BlogPreviewMinimal } from "../components/blog-preview-minimal";
import { OperationalValueSection } from "../components/operational-value-section";
import { ProductDashboardVisualization } from "../components/product-dashboard-visualization";
import { CaseStudiesMinimal } from "../components/case-studies-minimal";
import { OperationalDashboard } from "../components/operational-dashboard";
import { DeviceNetworkMinimal } from "../components/device-network-minimal";
import { PredictionTimelineMinimal } from "../components/prediction-timeline-minimal";

export function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  return (
    <div className="overflow-hidden bg-white relative">
      {/* Hero - Cinematic Product Reveal */}
      <motion.section
        ref={heroRef}
        style={{ opacity, scale }}
        className="relative h-screen flex flex-col items-center justify-center bg-black"
      >
        <div className="absolute inset-0 overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-60"
          >
            <source src={heroVideo} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(37,99,235,0.15),transparent_70%)]" />
        </div>

        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <h1 className="text-[64px] leading-[1.1] font-extralight tracking-tighter mb-8 text-white max-w-[1000px] mx-auto">
              Operacje, które zaczynają <br />
              <span className="text-[#2563EB] font-normal italic">rozumieć</span> same siebie.
            </h1>
            
            <p className="text-[18px] text-white/80 font-light max-w-2xl mx-auto mb-12 leading-relaxed">
              Każda maszyna zostawia sygnał.
              <br />
              TMS Cortex zamienia je w wiedzę operacyjną,
              <br />
              która pomaga podejmować lepsze decyzje.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link
                to="/platforma"
                className="inline-flex items-center gap-2 px-12 py-5 bg-[#2563EB] text-white rounded-full font-medium hover:bg-[#1d4ed8] transition-all shadow-xl shadow-[#2563EB]/20"
              >
                Poznaj platformę
                <ArrowRight size={20} />
              </Link>
              <Link
                to="/jak-dziala"
                className="px-12 py-5 bg-[#F7F8FA] hover:bg-gray-100 border border-[#0B0B0C]/5 rounded-full font-light transition-all text-[#0B0B0C]"
              >
                Zobacz jak działa
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Hero Visualization Section - Moved below Hero for better storytelling */}
      <section className="relative py-[120px] bg-white">
        <div className="w-full max-w-[1400px] mx-auto px-6 mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <p className="text-[18px] text-[#2563EB] font-medium tracking-[0.2em] uppercase mb-8">
              System, który łączy kropki
            </p>
            <h2 className="text-[40px] leading-[1.05] font-extralight tracking-tight text-[#0B0B0C] mb-8">
              Wizualizacja <span className="text-[#2563EB] italic">Sieci.</span>
            </h2>
            <p className="text-[16px] text-[#6B6F76] font-light max-w-2xl mx-auto leading-relaxed">
              Zrozumienie Twojej operacji zaczyna się od połączenia wszystkich maszyn w jeden, czytelny system wymiany danych.
            </p>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="w-[95%] mx-auto"
        >
          <HeroVisualization />
        </motion.div>
      </section>


      <section className="relative py-[120px] bg-white overflow-hidden">
        <div className="w-full max-w-[1400px] mx-auto px-6 mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-[40px] leading-[1.1] font-extralight tracking-tighter text-[#0B0B0C] mb-8">
              Pełna widoczność <br />
              <span className="text-[#2563EB] font-normal italic">operacji</span> w czasie rzeczywistym.
            </h2>
            <p className="text-[16px] text-[#6B6F76] font-light max-w-2xl mx-auto leading-relaxed">
              Wszystkie kluczowe wskaźniki efektywności w jednym, czytelnym panelu sterowania.
            </p>
          </motion.div>
        </div>
        <ProductDashboardVisualization />
      </section>
      
      {/* Operational Dashboard - Full Screen Impact */}
      <section className="relative py-[120px] bg-[#F7F8FA]">
        <div className="w-full max-w-[1400px] mx-auto px-6 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-center"
          >
            <p className="text-[18px] text-[#2563EB] font-medium tracking-[0.2em] uppercase mb-8">
              Każdy sygnał opowiada historię
            </p>
            <h2 className="text-[64px] leading-[1.05] font-extralight tracking-tight text-[#0B0B0C] mb-8">
              Pełny wgląd
              <br />
              w <span className="text-[#2563EB] italic">wyniki biznesowe.</span>
            </h2>
            <p className="text-[20px] text-[#6B6F76] font-light max-w-2xl mx-auto leading-relaxed">
              Monitoruj efektywność produkcji i zużycie paliwa w czasie rzeczywistym.
            </p>
          </motion.div>
        </div>

        <div className="w-full">
          <OperationalDashboard />
        </div>
      </section>

      {/* Network Layer - Cinematic Reveal */}
      <section className="relative py-[120px] bg-white">
        <div className="w-full max-w-[1400px] mx-auto px-6 mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <p className="text-[18px] text-[#2563EB] font-medium tracking-[0.2em] uppercase mb-8">
              Operacje zaczynają rozumieć same siebie
            </p>
            <h2 className="text-[40px] leading-[1.05] font-extralight tracking-tight text-[#0B0B0C] mb-8">
              Widoczność <span className="text-[#2563EB] italic">Operacyjna.</span>
            </h2>
            <p className="text-[16px] text-[#6B6F76] font-light max-w-2xl mx-auto leading-relaxed">
              Każdy zasób i proces pod kontrolą. System identyfikuje wzorce, których nie widać gołym okiem.
            </p>
          </motion.div>
        </div>

        <div className="w-full">
          <DeviceNetworkMinimal />
        </div>
      </section>

      <OperationalValueSection />

      {/* Prediction - Large Visual */}
      <section className="relative py-[120px] bg-white">
        <div className="w-full max-w-[1400px] mx-auto px-6 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-center"
          >
            <p className="text-[18px] text-[#2563EB] font-medium tracking-[0.2em] uppercase mb-8">
              Predykcja i prewencja
            </p>
            <h2 className="text-[40px] leading-[1.05] font-extralight tracking-tight text-[#0B0B0C] mb-6">
              Inteligencja, która <span className="text-[#2563EB] italic">wyprzedza czas.</span>
            </h2>
            <p className="text-[16px] text-[#6B6F76] font-light max-w-3xl mx-auto leading-relaxed">
              System wykrywa wzorce w danych operacyjnych i wskazuje potencjalne problemy zanim wpłyną na produkcję.
            </p>
          </motion.div>
        </div>

        <div className="w-full">
          <PredictionTimelineMinimal />
        </div>
      </section>

      {/* Trust & Case Studies */}
      <section className="relative py-[120px] bg-[#F7F8FA]">
        <div className="w-full max-w-[1400px] mx-auto px-6 mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-[64px] leading-[1.05] font-extralight tracking-tight text-[#0B0B0C] mb-8">
              Zaufanie budowane na <br />
              <span className="text-[#2563EB] italic">wynikach operacyjnych.</span>
            </h2>
            <p className="text-[20px] text-[#6B6F76] font-light max-w-2xl mx-auto leading-relaxed">
              Zobacz, jak TMS Cortex pomaga firmom optymalizować ich codzienne operacje przemysłowe.
            </p>
          </motion.div>
        </div>
        <div className="w-full max-w-[1400px] mx-auto px-6">
          <CaseStudiesMinimal />
        </div>
      </section>

      {/* Blog/Insights */}
      <section className="relative py-[120px] bg-white">
        <div className="w-full max-w-[1400px] mx-auto px-6 mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-[40px] leading-[1.05] font-extralight tracking-tight text-[#0B0B0C] mb-8">
              Historie ukryte w <span className="text-[#2563EB] italic">danych.</span>
            </h2>
            <p className="text-[16px] text-[#6B6F76] font-light max-w-2xl mx-auto leading-relaxed">
              Dzielimy się wiedzą o tym, jak sygnały operacyjne zmieniają sposób, w jaki myślimy o produkcji.
            </p>
          </motion.div>
        </div>
        <div className="w-full max-w-[1400px] mx-auto px-6">
          <BlogPreviewMinimal />
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-[120px] bg-[#F7F8FA] overflow-hidden">
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-[64px] leading-[0.9] font-extralight tracking-tighter mb-12 text-[#0B0B0C]">
              Zobacz swoją operację <span className="text-[#2563EB]">inaczej.</span>
            </h2>
            
            <p className="text-[18px] text-[#6B6F76] font-light max-w-3xl mx-auto mb-16 leading-relaxed">
              TMS Cortex przekształca dane operacyjne
              <br />
              w wiedzę, która pomaga podejmować lepsze decyzje.
            </p>

            <Link
              to="/kontakt"
              className="inline-flex items-center gap-2 px-16 py-7 bg-[#2563EB] text-white rounded-full text-xl font-medium hover:bg-blue-700 transition-all shadow-xl"
            >
              Umów prezentację platformy
              <ArrowRight size={24} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}