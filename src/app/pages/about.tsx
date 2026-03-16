import { motion } from "motion/react";
import { Link } from "react-router";
import { ArrowRight, Target, Users, Lightbulb, Globe } from "lucide-react";

export function About() {
  return (
    <div className="overflow-hidden bg-white text-[#0B0B0C]">
      {/* Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 bg-white">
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
              Przemysł, który
              <br />
              <span className="font-normal italic text-[#2563EB]">
                rozumie siebie.
              </span>
            </h1>
            
            <p className="text-[18px] text-[#6B6F76] font-light max-w-3xl mx-auto leading-relaxed mb-16">
              Budujemy inteligencję dla świata, w którym dane z maszyn wspierają ludzi w optymalizacji każdej decyzji operacyjnej.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Misja */}
      <section className="relative py-[120px] bg-[#F7F8FA]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Target className="w-16 h-16 text-[#2563EB] mb-8" />
              <h2 className="text-[40px] leading-[1.05] font-extralight tracking-tight mb-8 text-[#0B0B0C]">
                Nasza
                <br />
                <span className="font-normal italic text-[#2563EB]">misja.</span>
              </h2>
              <p className="text-[16px] text-[#6B6F76] font-light leading-relaxed">
                Przekształcić każdą operację przemysłową w inteligentny, przewidywalny, samooptymalizujący się system.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <p className="text-lg text-[#6B6F76] font-light leading-relaxed">
                Wierzymy, że każda maszyna, każdy czujnik, każdy sygnał ma coś do powiedzenia. Problem w tym, że nikt nie słucha.
              </p>
              <p className="text-lg text-[#6B6F76] font-light leading-relaxed">
                TMS Cortex powstał, aby zmienić tę rzeczywistość. Łączymy integrację maszynową, zaawansowaną analitykę i rzetelne algorytmy, tworząc platformę, która dostarcza konkretną wiedzę zarządczą.
              </p>
              <p className="text-lg text-[#6B6F76] font-light leading-relaxed">
                Naszym celem nie jest tylko monitoring. To wsparcie w procesie decyzyjnym – od reaktywnego gaszenia pożarów do świadomego wyprzedzania zdarzeń.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Wartości */}
      <section className="relative py-[120px] bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-[40px] leading-[1.05] font-extralight tracking-tight mb-8 text-[#0B0B0C]">
              Czym się
              <br />
              <span className="font-normal italic text-[#2563EB]">kierujemy.</span>
            </h2>
            <p className="text-[16px] text-[#6B6F76] font-light max-w-3xl mx-auto leading-relaxed">
              Nasza kultura pracy opiera się na dostarczaniu realnej wartości tam, gdzie technologia spotyka się z przemysłową rzeczywistością.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Lightbulb,
                title: "Prostota w złożoności",
                desc: "Przemysł jest skomplikowany. Nasze rozwiązania nie muszą takie być. Robimy zaawansowaną analitykę dostępną dla każdego."
              },
              {
                icon: Users,
                title: "Partnerstwo, nie vendor",
                desc: "Twój sukces to nasz sukces. Nie sprzedajemy oprogramowania – budujemy długoterminowe relacje i rozwijamy się razem z klientami."
              },
              {
                icon: Target,
                title: "Wyniki, nie funkcje",
                desc: "Nie liczy się ile mamy funkcji, ale ile problemów rozwiązujemy. Skupiamy się na biznesowym wpływie, nie na technical specs."
              }
            ].map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="p-10 rounded-2xl bg-white border border-[#0B0B0C]/10 hover:border-[#2563EB]/30 shadow-sm hover:shadow-lg transition-all"
              >
                <value.icon className="w-12 h-12 text-[#2563EB] mb-6" />
                <h3 className="text-2xl font-light mb-4 text-[#0B0B0C]">{value.title}</h3>
                <p className="text-[#6B6F76] font-light leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Zespół / Doświadczenie */}
      <section className="relative py-[120px] bg-[#F7F8FA]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-[40px] leading-[1.05] font-extralight tracking-tight mb-8 text-[#0B0B0C]">
                Zespół, który
                <br />
                <span className="font-semibold text-[#2563EB]">zna przemysł.</span>
              </h2>
              <p className="text-[16px] text-[#6B6F76] font-light leading-relaxed mb-8">
                Nie jesteśmy startupem technologicznym, który odkrył przemysł wczoraj. Nasz zespół to połączenie doświadczenia operacyjnego z ekspertyzą technologiczną.
              </p>
              <div className="space-y-6">
                <div className="p-6 rounded-2xl bg-white border border-[#0B0B0C]/10 shadow-sm">
                  <h4 className="text-lg font-light mb-2 text-[#0B0B0C]">Doświadczenie operacyjne</h4>
                  <p className="text-[#6B6F76] font-light">Pracowaliśmy w kopalniach, zakładach produkcyjnych, na liniach procesowych. Rozumiemy Twoje wyzwania, bo je przeżyliśmy.</p>
                </div>
                <div className="p-6 rounded-2xl bg-white border border-[#0B0B0C]/10 shadow-sm">
                  <h4 className="text-lg font-light mb-2 text-[#0B0B0C]">Ekspertyza technologiczna</h4>
                  <p className="text-[#6B6F76] font-light">Integracja systemów, bazy szeregów czasowych, analityka predykcyjna i przetwarzanie danych – to nasze codzienne narzędzia.</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-2 gap-6"
            >
              {[
                { value: "15+", label: "lat doświadczenia" },
                { value: "200+", label: "implementacji" },
                { value: "12", label: "krajów" },
                { value: "24/7", label: "wsparcie" }
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 rounded-2xl bg-white border border-[#0B0B0C]/10 text-center shadow-xl shadow-[#0B0B0C]/5"
                >
                  <div className="text-4xl font-extralight text-[#2563EB] mb-3">{stat.value}</div>
                  <p className="text-[#6B6F76] font-light">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Global reach */}
      <section className="relative py-[120px] bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Globe className="w-16 h-16 text-[#2563EB] mx-auto mb-10" />
            <h2 className="text-[40px] leading-[1.05] font-extralight tracking-tight mb-8 text-[#0B0B0C]">
              Lokalna obecność.
              <br />
              <span className="font-semibold text-[#2563EB]">Globalny zasięg.</span>
            </h2>
            <p className="text-[16px] text-[#6B6F76] font-light max-w-3xl mx-auto leading-relaxed mb-12">
              Nasi klienci działają na całym świecie – od Europy Środkowej po Skandynawię, od Niemiec po kraje Beneluksu. Wszędzie tam gdzie ciężki przemysł potrzebuje inteligencji.
            </p>
            <div className="inline-flex flex-wrap justify-center gap-4">
              {["Polska", "Niemcy", "Czechy", "Norwegia", "Belgia", "Holandia"].map((country, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="px-6 py-3 rounded-full bg-[#F7F8FA] border border-[#0B0B0C]/10 text-[#6B6F76] font-light shadow-sm"
                >
                  {country}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Technologia */}
      <section className="relative py-[120px] bg-[#F7F8FA]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-[40px] leading-[1.05] font-extralight tracking-tight mb-8 text-[#0B0B0C]">
              Technologia,
              <br />
              <span className="font-semibold text-[#2563EB]">która się nie starzeje.</span>
            </h2>
            <p className="text-[16px] text-[#6B6F76] font-light max-w-3xl mx-auto">
              Budujemy na fundamentach, które przetrwają test czasu. Open standards, cloud-native architecture, API-first approach.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "Cloud & Edge",
              "MQTT / OPC-UA",
              "Time-series DB",
              "RESTful API",
              "Containerized",
              "HA Architecture",
              "Open Standards",
              "Scalable"
            ].map((tech, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="p-6 rounded-2xl bg-white border border-[#0B0B0C]/10 text-center hover:border-[#2563EB]/30 shadow-sm hover:shadow-lg transition-all"
              >
                <p className="text-[#6B6F76] font-light">{tech}</p>
              </motion.div>
            ))}
          </div>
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
            <h2 className="text-[64px] leading-[1.1] font-extralight tracking-tight mb-12 text-[#0B0B0C]">
              Gotowy na
              <br />
              <span className="font-semibold text-[#2563EB]">współpracę?</span>
            </h2>
            <p className="text-[18px] text-[#6B6F76] font-light mb-12">
              Porozmawiajmy o Twoich wyzwaniach i jak możemy je razem rozwiązać.
            </p>
            <Link
              to="/kontakt"
              className="inline-flex items-center gap-2 px-10 py-5 bg-[#2563EB] text-white rounded-full font-medium text-lg hover:bg-[#1d4ed8] transition-all group shadow-lg shadow-[#2563EB]/20"
            >
              Skontaktuj się z nami
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={24} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
