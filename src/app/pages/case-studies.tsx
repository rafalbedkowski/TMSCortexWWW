import { motion } from "motion/react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

const caseStudies = [
  {
    company: "Kopalnia w Niemczech",
    industry: "Górnictwo",
    challenge: "Przestoje floty kosztujące €2M rocznie",
    solution: "Predykcyjne utrzymanie ruchu i monitoring real-time",
    results: [
      { metric: "Przestoje", value: "-67%" },
      { metric: "Koszty napraw", value: "-€1.4M" },
      { metric: "Dostępność floty", value: "99.2%" },
    ],
    quote:
      "Cortex przekształcił nasze operacje z reaktywnych na predykcyjne. Teraz zapobiegamy awariom zamiast na nie reagować.",
    author: "Dyrektor Operacyjny",
  },
  {
    company: "Zakład kruszyw Cascade",
    industry: "Kruszywa",
    challenge: "Niestabilna wydajność produkcji i wysokie koszty energii",
    solution: "OEE w czasie rzeczywistym i optymalizacja energii",
    results: [
      { metric: "Wydajność produkcji", value: "+28%" },
      { metric: "Zużycie energii", value: "-19%" },
      { metric: "Koszt na tonę", value: "-€2.15" },
    ],
    quote:
      "Platforma zwróciła się w cztery miesiące. Nigdy wcześniej nie mieliśmy takiej widoczności naszych operacji.",
    author: "Kierownik Zakładu",
  },
  {
    company: "Metro Concrete Solutions",
    industry: "Beton",
    challenge: "Niespójność jakości i marnotrawstwo surowców",
    solution: "Monitoring partii i automatyczna kontrola jakości",
    results: [
      { metric: "Zgodność jakościowa", value: "99.8%" },
      { metric: "Marnotrawstwo materiałów", value: "-24%" },
      { metric: "Reklamacje klientów", value: "-91%" },
    ],
    quote:
      "Każda partia jest teraz śledzona i weryfikowana w czasie rzeczywistym. Nasi klienci zauważyli różnicę.",
    author: "Kierownik Jakości",
  },
  {
    company: "Zakład przetwórczy w Czechach",
    industry: "Przemysł ciężki",
    challenge: "Brak widoczności procesów i nieefektywne planowanie konserwacji",
    solution: "Kompleksowe dashboardy i predykcyjna analityka",
    results: [
      { metric: "OEE", value: "+35%" },
      { metric: "Planowane konserwacje", value: "+89%" },
      { metric: "Zwrot inwestycji", value: "6 mies." },
    ],
    quote:
      "System nie tylko pokazuje co się dzieje, ale przewiduje co się wydarzy. To zmienia wszystko w planowaniu operacji.",
    author: "Menedżer Produkcji",
  },
];

export function CaseStudies() {
  return (
    <div className="pt-20 min-h-screen">
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-b from-black via-blue-950/10 to-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-7xl md:text-8xl font-extralight tracking-tight mb-6">
              Realne operacje.
              <br />
              <span className="font-semibold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Realne wyniki.
              </span>
            </h1>
            <p className="text-xl text-gray-400 font-light max-w-3xl mx-auto">
              Zobacz jak operacje przemysłowe wykorzystują TMS Cortex do przekształcania danych w mierzalne rezultaty.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-24">
          {caseStudies.map((study, i) => (
            <motion.div
              key={study.company}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="relative p-10 md:p-16 rounded-3xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 overflow-hidden"
            >
              {/* Background Glow */}
              <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

              {/* Header */}
              <div className="relative mb-12">
                <div className="flex items-start justify-between flex-wrap gap-4 mb-6">
                  <div>
                    <h2 className="text-4xl md:text-5xl font-light mb-2">
                      {study.company}
                    </h2>
                    <p className="text-gray-400 font-light">{study.industry}</p>
                  </div>
                  <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10">
                    <p className="text-sm text-gray-400 font-light">
                      Case Study
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h3 className="text-sm text-gray-400 font-light mb-2">
                      Wyzwanie
                    </h3>
                    <p className="text-lg font-light">{study.challenge}</p>
                  </div>
                  <div>
                    <h3 className="text-sm text-gray-400 font-light mb-2">
                      Rozwiązanie
                    </h3>
                    <p className="text-lg font-light">{study.solution}</p>
                  </div>
                </div>
              </div>

              {/* Results */}
              <div className="relative mb-12">
                <h3 className="text-sm text-gray-400 font-light mb-6">
                  Rezultaty
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {study.results.map((result) => (
                    <div
                      key={result.metric}
                      className="p-6 rounded-2xl bg-black/20 border border-white/5"
                    >
                      <p className="text-xs text-gray-400 font-light mb-2">
                        {result.metric}
                      </p>
                      <p className="text-4xl font-light text-blue-400">
                        {result.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quote */}
              <div className="relative p-8 rounded-2xl bg-black/20 border border-white/5">
                <p className="text-xl font-light italic mb-4 leading-relaxed">
                  "{study.quote}"
                </p>
                <p className="text-sm text-gray-400 font-light">
                  — {study.author}, {study.company}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-b from-black via-purple-950/10 to-black">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl md:text-7xl font-extralight tracking-tight mb-8">
              Twoja historia
              <br />
              <span className="font-semibold">zaczyna się tutaj.</span>
            </h2>
            <p className="text-xl text-gray-400 font-light mb-12">
              Dołącz do operacji, które przekształcają dane w przewagę konkurencyjną.
            </p>
            <Link
              to="/kontakt"
              className="inline-flex items-center gap-2 px-10 py-5 bg-white text-black rounded-full font-medium text-lg hover:bg-gray-100 transition-all group"
            >
              Rozpocznij swoją podróż
              <ArrowRight
                className="group-hover:translate-x-1 transition-transform"
                size={24}
              />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
