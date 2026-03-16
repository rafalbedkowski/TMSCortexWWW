import { motion } from "motion/react";
import { Link } from "react-router";
import { ArrowRight, Radio, Database, Zap, BarChart3, Bell, TrendingUp } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function HowItWorks() {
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
              Od sygnału
              <br />
              <span className="text-[#2563EB]">do decyzji.</span>
            </h1>
            
            <p className="text-[18px] text-[#6B6B6B] font-light max-w-3xl mx-auto leading-relaxed">
              Pięć kroków, które przekształcają szum maszynowy we wsparcie dla Twoich decyzji.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Transition */}
      <section className="relative py-[120px] bg-[#F7F8FA]">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-[40px] leading-[1.05] font-extralight tracking-tight text-[#0B0B0C] mb-8">
              Uniwersalne połączenie.
            </h2>
            <p className="text-[16px] text-[#6B6B6B] font-light max-w-2xl mx-auto leading-relaxed">
              Eliminujemy bariery technologiczne, łącząc się z każdym typem maszyny i sterownika.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Krok 1: Połączenie */}
      <section className="relative py-[120px] bg-white">
        <div className="w-[85%] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#2563EB]/5 border border-[#2563EB]/20 mb-8">
                <Radio className="text-[#2563EB] w-5 h-5" />
                <span className="text-sm font-light text-[#2563EB]">Krok 1</span>
              </div>
              <h2 className="text-[40px] leading-[1.05] font-extralight tracking-tight mb-8 text-[#0B0B0C]">
                Każde urządzenie.
                <br />
                <span className="text-[#2563EB]">Każdy protokół.</span>
              </h2>
              <p className="text-[16px] text-[#6B6B6B] font-light leading-relaxed mb-10">
                Cortex komunikuje się z każdym urządzeniem przemysłowym. MQTT, OPC-UA, Modbus, REST API – bez względu na protokół, wiek czy producenta sprzętu.
              </p>
              <div className="space-y-5">
                {[
                  "Plug & play dla nowoczesnych urządzeń",
                  "Kompatybilność wsteczna ze starszymi systemami",
                  "Edge computing dla lokalnej niezawodności",
                  "Automatyczna konfiguracja połączeń"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-2 h-2 rounded-full bg-[#2563EB] mt-2 flex-shrink-0" />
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
              <div className="aspect-[4/3] rounded-3xl overflow-hidden border border-[#0B0B0C]/10 bg-[#0B0B0C] relative flex items-center justify-center">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.1),transparent_70%)]" />
              <Radio className="w-20 h-20 text-[#2563EB] opacity-40" />
            </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Transition */}
      <section className="relative py-[120px] bg-[#F7F8FA]">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-[40px] leading-[1.05] font-extralight tracking-tight text-[#0B0B0C] mb-8">
              Zbieranie bez limitu.
            </h2>
            <p className="text-[16px] text-[#6B6B6B] font-light max-w-2xl mx-auto leading-relaxed">
              Skalowalność, która pozwala na obsługę milionów sygnałów z całej Twojej infrastruktury.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Krok 2: Zbieranie */}
      <section className="relative py-[120px] bg-white">
        <div className="w-[85%] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative lg:order-1 order-2"
            >
              <div className="aspect-square rounded-3xl bg-[#F7F8FA] border border-[#0B0B0C]/10 p-12 flex flex-col justify-center shadow-xl shadow-[#0B0B0C]/5">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <Database className="w-10 h-10 text-[#2563EB]" />
                    <div className="text-4xl font-extralight text-[#2563EB]">10M+</div>
                  </div>
                  <p className="text-[20px] text-[#0B0B0C] font-light">punktów danych na sekundę</p>
                  <div className="h-px bg-[#0B0B0C]/10 my-6" />
                  <div className="space-y-3">
                    <p className="text-[#6B6F76] font-light">• Szeregi czasowe</p>
                    <p className="text-[#6B6F76] font-light">• Automatyczna normalizacja</p>
                    <p className="text-[#6B6F76] font-light">• Kompresja inteligentna</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:order-2 order-1"
            >
              <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#2563EB]/5 border border-[#2563EB]/20 mb-8">
                <Database className="text-[#2563EB] w-5 h-5" />
                <span className="text-sm font-light text-[#2563EB]">Krok 2</span>
              </div>
              <h2 className="text-[48px] leading-[1.1] font-extralight tracking-tight mb-8 text-[#0B0B0C]">
                Wszystkie sygnały.
                <br />
                <span className="text-[#2563EB]">Jeden kontekst.</span>
              </h2>
              <p className="text-[20px] text-[#6B6B6B] font-light leading-relaxed mb-8">
                Miliony sygnałów na sekundę. Wszystkie znormalizowane, otagowane kontekstem i zapisane w efektywnej bazie szeregów czasowych.
              </p>
              <p className="text-[#6B6B6B] font-light leading-relaxed">
                System automatycznie rozpoznaje typy danych, jednostki, relacje między sygnałami. Tworzy semantyczną mapę Twoich operacji.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Transition */}
      <section className="relative py-[120px] bg-[#F7F8FA]">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-[40px] leading-[1.05] font-extralight tracking-tight text-[#0B0B0C] mb-8">
              Wzorce, które się wyłaniają.
            </h2>
            <p className="text-[16px] text-[#6B6B6B] font-light max-w-2xl mx-auto leading-relaxed">
              Analiza danych, która pomaga dostrzec relacje między pozornie niezależnymi zdarzeniami.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Krok 3: Analiza */}
      <section className="relative py-[120px] bg-white">
        <div className="w-[85%] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#2563EB]/5 border border-[#2563EB]/20 mb-8">
                <BarChart3 className="text-[#2563EB] w-5 h-5" />
                <span className="text-sm font-light text-[#2563EB]">Krok 3</span>
              </div>
              <h2 className="text-[40px] leading-[1.05] font-extralight tracking-tight mb-8 text-[#0B0B0C]">
                System obserwuje.
                <br />
                <span className="text-[#2563EB]">Pomaga zrozumieć.</span>
              </h2>
              <p className="text-[16px] text-[#6B6B6B] font-light leading-relaxed mb-10">
                System identyfikuje wzorce normalnej pracy i wykrywa korelacje między sygnałami, budując rzetelny model Twoich operacji.
              </p>
              <div className="space-y-6">
                <div className="p-8 rounded-2xl bg-[#F7F8FA] border border-[#0B0B0C]/10">
                  <h4 className="text-lg font-light mb-2 text-[#0B0B0C]">Rozpoznawanie wzorców</h4>
                  <p className="text-[#6B6F76] font-light">Identyfikacja powtarzalnych sekwencji i anomalii</p>
                </div>
                <div className="p-8 rounded-2xl bg-[#F7F8FA] border border-[#0B0B0C]/10">
                  <h4 className="text-lg font-light mb-2 text-[#0B0B0C]">Analiza korelacji</h4>
                  <p className="text-[#6B6F76] font-light">Odkrywa ukryte powiązania między procesami</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-3xl overflow-hidden border border-[#0B0B0C]/10 bg-[#0B0B0C] relative flex items-center justify-center">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.1),transparent_70%)]" />
              <BarChart3 className="w-20 h-20 text-[#2563EB] opacity-40" />
            </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Transition */}
      <section className="relative py-[120px] bg-[#F7F8FA]">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-[40px] leading-[1.05] font-extralight tracking-tight text-[#0B0B0C] mb-8">
              Przyszłość, zanim się wydarzy.
            </h2>
            <p className="text-[16px] text-[#6B6B6B] font-light max-w-2xl mx-auto leading-relaxed">
              Wyprzedzamy fakty, dając Ci czas na reakcję i uniknięcie kosztownych błędów.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Krok 4: Predykcja */}
      <section className="relative py-[120px] bg-white">
        <div className="w-[85%] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative lg:order-1 order-2"
            >
              <div className="aspect-square rounded-3xl bg-[#F7F8FA] border border-[#0B0B0C]/10 p-12 shadow-xl shadow-[#0B0B0C]/5">
                <div className="h-full flex flex-col justify-between">
                  <div>
                    <TrendingUp className="w-12 h-12 text-[#2563EB] mb-6" />
                    <h4 className="text-3xl font-light mb-4 text-[#0B0B0C]">Horyzont predykcji</h4>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-5 rounded-xl bg-white border border-[#0B0B0C]/10">
                      <span className="text-[#6B6F76]">Awarie krytyczne</span>
                      <span className="text-[#2563EB] font-light">7-14 dni</span>
                    </div>
                    <div className="flex justify-between items-center p-5 rounded-xl bg-white border border-[#0B0B0C]/10">
                      <span className="text-[#6B6F76]">Degradacja</span>
                      <span className="text-[#2563EB] font-light">24-48h</span>
                    </div>
                    <div className="flex justify-between items-center p-5 rounded-xl bg-white border border-[#0B0B0C]/10">
                      <span className="text-[#6B6F76]">Anomalie</span>
                      <span className="text-[#2563EB] font-light">real-time</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:order-2 order-1"
            >
              <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#2563EB]/5 border border-[#2563EB]/20 mb-8">
                <TrendingUp className="text-[#2563EB] w-5 h-5" />
                <span className="text-sm font-light text-[#2563EB]">Krok 4</span>
              </div>
              <h2 className="text-[48px] leading-[1.1] font-extralight tracking-tight mb-8 text-[#0B0B0C]">
                Awarie przestają być
                <br />
                <span className="text-[#2563EB]">niespodzianką.</span>
              </h2>
              <p className="text-[20px] text-[#6B6B6B] font-light leading-relaxed mb-8">
                Na podstawie historycznych wzorców system przewiduje prawdopodobne zdarzenia dni lub tygodnie wcześniej.
              </p>
              <p className="text-[#6B6B6B] font-light mb-8 leading-relaxed">
                Algorytmy predykcyjne analizują miliardy punktów danych, szukając sygnałów degradacji.
              </p>
              <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#2563EB]/5 border border-[#2563EB]/20">
                <span className="text-sm font-light text-[#2563EB]">95% skuteczność predykcji</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Transition */}
      <section className="relative py-[120px] bg-[#F7F8FA]">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-[64px] leading-[1.05] font-extralight tracking-tight text-[#0B0B0C] mb-8">
              Decyzje w odpowiednim momencie.
            </h2>
            <p className="text-[20px] text-[#6B6B6B] font-light max-w-2xl mx-auto leading-relaxed">
              Precyzyjne wsparcie dla Twojego zespołu tam, gdzie ma ono największy wpływ na wynik.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Krok 5: Akcja */}
      <section className="relative py-[120px] bg-white">
        <div className="w-[85%] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#2563EB]/5 border border-[#2563EB]/20 mb-8">
                <Bell className="text-[#2563EB] w-5 h-5" />
                <span className="text-sm font-light text-[#2563EB]">Krok 5</span>
              </div>
              <h2 className="text-[40px] leading-[1.05] font-extralight tracking-tight mb-8 text-[#0B0B0C]">
                Właściwe informacje.
                <br />
                <span className="text-[#2563EB]">Właściwe osoby.</span>
              </h2>
              <p className="text-[16px] text-[#6B6B6B] font-light leading-relaxed mb-10">
                System dostarcza insighty dokładnie wtedy, kiedy są potrzebne. Alerty idą do właściwych osób. Dashboardy pokazują to, co wymaga uwagi.
              </p>
              <div className="space-y-5">
                {[
                  "Inteligentne notyfikacje (SMS, email, push)",
                  "Priorytetyzacja według krytyczności",
                  "Workflow eskalacji",
                  "Integracja z systemami maintenance"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-2 h-2 rounded-full bg-[#2563EB] mt-2 flex-shrink-0" />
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
              <div className="space-y-4">
                {[
                  { severity: "Krytyczny", message: "Pompa #3: nadmierna wibracja wykryta", time: "teraz" },
                  { severity: "Ostrzeżenie", message: "Konwejer B: predykcja awarii za 72h", time: "5 min temu" },
                  { severity: "Info", message: "Zmiana OEE +3.2% w sektorze A", time: "1h temu" }
                ].map((alert, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                    className="p-8 rounded-2xl bg-white border border-[#0B0B0C]/10 hover:border-[#2563EB]/30 shadow-sm hover:shadow-md transition-all"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <span className={`px-4 py-1.5 rounded-full text-xs font-light ${
                        alert.severity === "Krytyczny" ? "bg-red-50 text-red-600 border border-red-200" :
                        alert.severity === "Ostrzeżenie" ? "bg-yellow-50 text-yellow-600 border border-yellow-200" :
                        "bg-blue-50 text-[#2563EB] border border-blue-200"
                      }`}>
                        {alert.severity}
                      </span>
                      <span className="text-xs text-[#6B6B6B]">{alert.time}</span>
                    </div>
                    <p className="text-[#0B0B0C] font-light">{alert.message}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* System uczy się */}
      <section className="relative py-[120px] bg-[#F7F8FA]">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Zap className="w-16 h-16 text-[#2563EB] mx-auto mb-10" />
            <h2 className="text-[64px] leading-[1.1] font-extralight tracking-tight mb-10 text-[#0B0B0C]">
              System, który
              <br />
              <span className="text-[#2563EB]">nigdy nie przestaje się uczyć.</span>
            </h2>
            <p className="text-[20px] text-[#6B6F76] font-light max-w-3xl mx-auto leading-relaxed">
              Z każdym sygnałem i zdarzeniem system dostarcza coraz precyzyjniejszych informacji, wspierając Twój zespół w osiąganiu lepszych wyników.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-[120px] bg-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-[64px] leading-[1.1] font-extralight tracking-tight mb-12 text-[#0B0B0C]">
              Gotowy zobaczyć
              <br />
              <span className="text-[#2563EB]">jak to działa?</span>
            </h2>
            <p className="text-[20px] text-[#6B6B6B] font-light mb-16 leading-relaxed">
              Pokażemy Ci system w akcji. Na Twoich danych.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/kontakt"
                className="inline-flex items-center gap-2 px-12 py-6 bg-[#2563EB] text-white rounded-full font-medium text-lg hover:bg-[#1d4ed8] transition-all shadow-lg shadow-[#2563EB]/20 hover:shadow-xl hover:shadow-[#2563EB]/30"
              >
                Umów demonstrację
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={24} />
              </Link>
              <Link
                to="/platforma"
                className="px-12 py-6 bg-white hover:bg-[#F7F8FA] border border-[#0B0B0C]/10 hover:border-[#0B0B0C]/20 rounded-full font-light text-lg transition-all text-[#0B0B0C]"
              >
                Poznaj platformę
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
