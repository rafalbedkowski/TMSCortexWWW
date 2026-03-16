import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { 
  ArrowRight, 
  TrendingDown, 
  TrendingUp, 
  Calendar,
  MapPin,
  Building2,
  CheckCircle2,
  AlertTriangle,
  Activity,
  Gauge,
  BarChart3,
  Zap,
  Clock
} from "lucide-react";
import { 
  AreaChart,
  Area,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
} from "recharts";

interface CaseStudyData {
  title: string;
  industry: string;
  location: string;
  timeframe: string;
  date: string;
  
  problemTitle: string;
  problemDescription: string;
  painPoints: Array<{
    title: string;
    description: string;
    icon: typeof AlertTriangle;
  }>;
  
  dataPoints: Array<{
    name: string;
    description: string;
    frequency: string;
  }>;
  
  beforeData: any[];
  afterData: any[];
  patterns: Array<{
    title: string;
    finding: string;
  }>;
  
  solutionSteps: Array<{
    phase: string;
    title: string;
    description: string;
    duration: string;
  }>;
  
  kpis: Array<{
    label: string;
    before: string;
    after: string;
    change: string;
    trend: "up" | "down";
    icon: typeof Gauge;
  }>;
  
  roi: {
    investment: string;
    savings: string;
    payback: string;
  };
  
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
}

interface CaseStudyTemplateProps {
  data: CaseStudyData;
}

function Section({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay }}
    >
      {children}
    </motion.div>
  );
}

export function CaseStudyTemplate({ data }: CaseStudyTemplateProps) {
  return (
    <div className="relative bg-white">
      {/* Hero */}
      <section className="relative py-40 overflow-hidden bg-white">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#0B0B0C08_1px,transparent_1px),linear-gradient(to_bottom,#0B0B0C08_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#2563EB] opacity-[0.03] blur-3xl rounded-full" />
        </div>

        <div className="max-w-5xl mx-auto px-6 lg:px-8 relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
              <div className="px-4 py-2 rounded-full bg-[#F7F7F8] border border-[#0B0B0C]/10 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#6B6B6B]" />
                <span className="text-sm text-[#6B6B6B] font-light">{data.industry}</span>
              </div>
              <div className="flex items-center gap-2 text-[#6B6B6B]">
                <MapPin className="w-4 h-4" />
                <span className="text-sm font-light">{data.location}</span>
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extralight tracking-tight mb-16 leading-[1.05] text-[#0B0B0C]">
              {data.title}
            </h1>

            <p className="text-xl text-[#6B6B6B] font-light leading-relaxed max-w-3xl mx-auto">
              {data.timeframe} transformacji operacyjnej
            </p>
          </motion.div>
        </div>
      </section>

      {/* Primary KPI */}
      <section className="py-40 bg-[#F7F7F8]">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <Section>
            <div className="text-center">
              <h2 className="text-6xl md:text-8xl font-extralight mb-10 text-[#2563EB]">
                {data.kpis[0].change}
              </h2>
              <p className="text-2xl md:text-3xl font-light text-[#0B0B0C] mb-6">
                {data.kpis[0].label}
              </p>
              <div className="flex items-center justify-center gap-3 text-[#6B6B6B]">
                <span className="text-lg">{data.kpis[0].before}</span>
                <ArrowRight className="w-5 h-5" />
                <span className="text-lg">{data.kpis[0].after}</span>
              </div>
            </div>
          </Section>
        </div>
      </section>

      {/* Problem Introduction */}
      <section className="py-40 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <Section>
            <div className="text-center">
              <p className="text-sm text-[#6B6B6B] font-light mb-10 uppercase tracking-wider">
                Problem
              </p>
              <h2 className="text-4xl md:text-6xl font-extralight tracking-tight mb-10 text-[#0B0B0C]">
                {data.problemTitle}
              </h2>
              <p className="text-xl text-[#6B6B6B] font-light leading-relaxed max-w-3xl mx-auto">
                {data.problemDescription}
              </p>
            </div>
          </Section>
        </div>
      </section>

      {/* Pain Points - Each in separate section */}
      {data.painPoints.map((point, i) => (
        <section key={i} className={`py-40 ${i % 2 === 0 ? 'bg-[#F7F7F8]' : 'bg-white'}`}>
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <Section delay={0.2}>
              <div className="text-center">
                <div className="flex justify-center mb-10">
                  <div className="w-16 h-16 rounded-2xl bg-white border border-[#0B0B0C]/10 flex items-center justify-center">
                    <point.icon className="w-8 h-8 text-[#6B6B6B]" />
                  </div>
                </div>
                <h3 className="text-3xl md:text-5xl font-light text-[#0B0B0C] mb-10">
                  {point.title}
                </h3>
                <p className="text-lg text-[#6B6B6B] font-light leading-relaxed max-w-2xl mx-auto">
                  {point.description}
                </p>
              </div>
            </Section>
          </div>
        </section>
      ))}

      {/* Data Collection Introduction */}
      <section className="py-40 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <Section>
            <div className="text-center">
              <p className="text-sm text-[#6B6B6B] font-light mb-10 uppercase tracking-wider">
                Zbierane dane
              </p>
              <h2 className="text-4xl md:text-6xl font-extralight tracking-tight mb-10 text-[#0B0B0C]">
                Monitoring w czasie rzeczywistym
              </h2>
              <p className="text-xl text-[#6B6B6B] font-light leading-relaxed max-w-3xl mx-auto">
                Wdrożenie kompleksowego systemu zbierania danych z kluczowych punktów operacyjnych.
              </p>
            </div>
          </Section>
        </div>
      </section>

      {/* Data Points - Each in separate section */}
      {data.dataPoints.map((point, i) => (
        <section key={i} className={`py-40 ${i % 2 === 0 ? 'bg-[#F7F7F8]' : 'bg-white'}`}>
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <Section delay={0.2}>
              <div className="text-center">
                <div className="inline-block px-4 py-2 rounded-full bg-white border border-[#0B0B0C]/10 mb-10">
                  <span className="text-sm text-[#6B6B6B] font-light">{point.frequency}</span>
                </div>
                <h3 className="text-3xl md:text-5xl font-light text-[#0B0B0C] mb-10">
                  {point.name}
                </h3>
                <p className="text-lg text-[#6B6B6B] font-light leading-relaxed max-w-2xl mx-auto">
                  {point.description}
                </p>
              </div>
            </Section>
          </div>
        </section>
      ))}

      {/* Analysis Introduction */}
      <section className="py-40 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <Section>
            <div className="text-center">
              <p className="text-sm text-[#6B6B6B] font-light mb-10 uppercase tracking-wider">
                Analiza
              </p>
              <h2 className="text-4xl md:text-6xl font-extralight tracking-tight mb-10 text-[#0B0B0C]">
                Co dane ujawniły
              </h2>
              <p className="text-xl text-[#6B6B6B] font-light leading-relaxed max-w-3xl mx-auto">
                Głęboka analiza zebranych danych ujawniła kluczowe wzorce.
              </p>
            </div>
          </Section>
        </div>
      </section>

      {/* Before Chart */}
      <section className="py-40 bg-[#F7F7F8]">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <Section>
            <div>
              <h3 className="text-2xl md:text-3xl font-light text-center text-[#0B0B0C] mb-16">
                Przed wdrożeniem
              </h3>
              <div className="p-12 rounded-3xl bg-white border border-[#0B0B0C]/10 shadow-lg shadow-black/5">
                <ResponsiveContainer width="100%" height={400}>
                  <AreaChart data={data.beforeData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#0B0B0C10" />
                    <XAxis dataKey="name" stroke="#6B6B6B" style={{ fontSize: 14 }} />
                    <YAxis stroke="#6B6B6B" style={{ fontSize: 14 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "white",
                        border: "1px solid rgba(11, 11, 12, 0.1)",
                        borderRadius: "0.5rem",
                        color: "#0B0B0C",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#6B6B6B"
                      fill="url(#colorBefore)"
                      strokeWidth={2}
                    />
                    <defs>
                      <linearGradient id="colorBefore" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6B6B6B" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#6B6B6B" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Section>
        </div>
      </section>

      {/* After Chart */}
      <section className="py-40 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <Section>
            <div>
              <h3 className="text-2xl md:text-3xl font-light text-center text-[#0B0B0C] mb-16">
                Po wdrożeniu
              </h3>
              <div className="p-12 rounded-3xl bg-[#F7F7F8] border border-[#0B0B0C]/10 shadow-lg shadow-black/5">
                <ResponsiveContainer width="100%" height={400}>
                  <AreaChart data={data.afterData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#0B0B0C10" />
                    <XAxis dataKey="name" stroke="#6B6B6B" style={{ fontSize: 14 }} />
                    <YAxis stroke="#6B6B6B" style={{ fontSize: 14 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "white",
                        border: "1px solid rgba(11, 11, 12, 0.1)",
                        borderRadius: "0.5rem",
                        color: "#0B0B0C",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#2563EB"
                      fill="url(#colorAfter)"
                      strokeWidth={2}
                    />
                    <defs>
                      <linearGradient id="colorAfter" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Section>
        </div>
      </section>

      {/* Patterns - Each in separate section */}
      {data.patterns.map((pattern, i) => (
        <section key={i} className={`py-40 ${i % 2 === 0 ? 'bg-[#F7F7F8]' : 'bg-white'}`}>
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <Section delay={0.2}>
              <div className="text-center">
                <div className="flex justify-center mb-10">
                  <CheckCircle2 className="w-12 h-12 text-[#2563EB]" />
                </div>
                <h3 className="text-3xl md:text-5xl font-light text-[#0B0B0C] mb-10">
                  {pattern.title}
                </h3>
                <p className="text-lg text-[#6B6B6B] font-light leading-relaxed max-w-2xl mx-auto">
                  {pattern.finding}
                </p>
              </div>
            </Section>
          </div>
        </section>
      ))}

      {/* Solution Introduction */}
      <section className="py-40 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <Section>
            <div className="text-center">
              <p className="text-sm text-[#6B6B6B] font-light mb-10 uppercase tracking-wider">
                Rozwiązanie
              </p>
              <h2 className="text-4xl md:text-6xl font-extralight tracking-tight mb-10 text-[#0B0B0C]">
                Plan działania
              </h2>
              <p className="text-xl text-[#6B6B6B] font-light leading-relaxed max-w-3xl mx-auto">
                Strategiczne wdrożenie platformy TMS Cortex w czterech fazach.
              </p>
            </div>
          </Section>
        </div>
      </section>

      {/* Solution Steps - Each in separate section */}
      {data.solutionSteps.map((step, i) => (
        <section key={i} className={`py-40 ${i % 2 === 0 ? 'bg-[#F7F7F8]' : 'bg-white'}`}>
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <Section delay={0.2}>
              <div className="text-center">
                <p className="text-sm text-[#2563EB] font-light mb-6 uppercase tracking-wider">
                  {step.phase} — {step.duration}
                </p>
                <h3 className="text-3xl md:text-5xl font-light text-[#0B0B0C] mb-10">
                  {step.title}
                </h3>
                <p className="text-lg text-[#6B6B6B] font-light leading-relaxed max-w-2xl mx-auto">
                  {step.description}
                </p>
              </div>
            </Section>
          </div>
        </section>
      ))}

      {/* Results Introduction */}
      <section className="py-40 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <Section>
            <div className="text-center">
              <p className="text-sm text-[#6B6B6B] font-light mb-10 uppercase tracking-wider">
                Rezultaty
              </p>
              <h2 className="text-4xl md:text-6xl font-extralight tracking-tight mb-10 text-[#0B0B0C]">
                Mierzalny wpływ
              </h2>
              <p className="text-xl text-[#6B6B6B] font-light leading-relaxed max-w-3xl mx-auto">
                Konkretne rezultaty osiągnięte w okresie {data.timeframe}.
              </p>
            </div>
          </Section>
        </div>
      </section>

      {/* KPIs - Each in separate section */}
      {data.kpis.map((kpi, i) => (
        <section key={i} className={`py-40 ${i % 2 === 0 ? 'bg-[#F7F7F8]' : 'bg-white'}`}>
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <Section delay={0.2}>
              <div className="text-center">
                <div className="flex justify-center mb-10">
                  <div className="w-16 h-16 rounded-2xl bg-white border border-[#0B0B0C]/10 flex items-center justify-center">
                    <kpi.icon className="w-8 h-8 text-[#6B6B6B]" />
                  </div>
                </div>
                <p className="text-lg text-[#6B6B6B] font-light mb-10">
                  {kpi.label}
                </p>
                <div className="flex items-baseline justify-center gap-4 mb-10">
                  <h3 className="text-7xl md:text-9xl font-extralight text-[#2563EB]">
                    {kpi.change}
                  </h3>
                  {kpi.trend === "down" ? (
                    <TrendingDown className="w-12 h-12 text-[#2563EB]" />
                  ) : (
                    <TrendingUp className="w-12 h-12 text-[#2563EB]" />
                  )}
                </div>
                <div className="flex items-center justify-center gap-4 text-[#6B6B6B]">
                  <span className="text-xl">{kpi.before}</span>
                  <ArrowRight className="w-6 h-6" />
                  <span className="text-xl">{kpi.after}</span>
                </div>
              </div>
            </Section>
          </div>
        </section>
      ))}

      {/* ROI */}
      <section className="py-40 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <Section>
            <div className="text-center">
              <h3 className="text-3xl md:text-4xl font-light mb-16 text-[#0B0B0C]">
                Zwrot z inwestycji
              </h3>
              <div className="space-y-12">
                <div>
                  <p className="text-sm text-[#6B6B6B] mb-4">Inwestycja</p>
                  <p className="text-5xl md:text-6xl font-light text-[#0B0B0C]">{data.roi.investment}</p>
                </div>
                <div>
                  <p className="text-sm text-[#6B6B6B] mb-4">Roczne oszczędności</p>
                  <p className="text-5xl md:text-6xl font-light text-[#2563EB]">{data.roi.savings}</p>
                </div>
                <div>
                  <p className="text-sm text-[#6B6B6B] mb-4">Okres zwrotu</p>
                  <p className="text-5xl md:text-6xl font-light text-[#2563EB]">{data.roi.payback}</p>
                </div>
              </div>
            </div>
          </Section>
        </div>
      </section>

      {/* Testimonial */}
      {data.testimonial && (
        <section className="py-40 bg-[#F7F7F8]">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <Section>
              <div className="text-center">
                <p className="text-2xl md:text-4xl font-light italic text-[#0B0B0C] mb-12 leading-relaxed">
                  "{data.testimonial.quote}"
                </p>
                <div>
                  <p className="text-xl font-light text-[#0B0B0C]">{data.testimonial.author}</p>
                  <p className="text-base text-[#6B6B6B] font-light mt-2">{data.testimonial.role}</p>
                </div>
              </div>
            </Section>
          </div>
        </section>
      )}
    </div>
  );
}