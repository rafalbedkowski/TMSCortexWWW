import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

interface CaseStudy {
  id: string;
  title: string;
  industry: string;
  metric: string;
  slug: string;
}

const caseStudies: CaseStudy[] = [
  {
    id: "1",
    title: "Optymalizacja zużycia paliwa",
    industry: "Górnictwo odkrywkowe",
    metric: "−34% zużycia paliwa",
    slug: "optymalizacja-zuzycia-paliwa-gornictwo",
  },
  {
    id: "2",
    title: "Wzrost OEE w produkcji",
    industry: "Zakład produkcyjny",
    metric: "+28% OEE",
    slug: "wzrost-oee-zaklad-produkcyjny",
  },
  {
    id: "3",
    title: "Redukcja zużycia energii",
    industry: "Instalacja przemysłowa",
    metric: "−23% kosztów energii",
    slug: "redukcja-zuzycia-energii-instalacja",
  },
];

export function CaseStudiesMinimal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

  return (
    <div ref={containerRef} className="w-full">
      <div className="space-y-1">
        {caseStudies.map((study, idx) => (
          <motion.div
            key={study.id}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
          >
            <Link
              to={`/case-studies/${study.slug}`}
              className="group block py-12 border-b border-[#0B0B0C]/5 hover:border-[#2563EB]/20 transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div className="flex-1">
                  <h3 className="text-2xl md:text-3xl font-extralight mb-3 text-[#0B0B0C] group-hover:text-[#2563EB] transition-colors leading-[1.2]">
                    {study.title}
                  </h3>
                  <p className="text-lg text-[#6B6F76] font-light">
                    {study.industry}
                  </p>
                </div>
                
                <div className="flex items-center gap-12">
                  <span className="text-xl md:text-2xl font-extralight text-[#0B0B0C]">
                    {study.metric}
                  </span>
                  <div className="w-12 h-12 rounded-full border border-[#0B0B0C]/5 flex items-center justify-center group-hover:border-[#2563EB]/20 group-hover:bg-[#2563EB]/5 transition-all">
                    <ArrowRight className="w-5 h-5 text-[#6B6B6B] group-hover:text-[#2563EB] group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Simple link to all case studies */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-16 text-center"
      >
        <Link
          to="/case-studies"
          className="inline-flex items-center gap-2 text-lg text-[#6B6B6B] hover:text-[#2563EB] transition-colors font-light"
        >
          Zobacz wszystkie case studies
          <ArrowRight className="w-5 h-5" />
        </Link>
      </motion.div>
    </div>
  );
}
