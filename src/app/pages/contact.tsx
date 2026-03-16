import { motion } from "motion/react";
import { Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    industry: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
    console.log("Form submitted:", formData);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="overflow-hidden bg-white">
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center justify-center pt-20 pb-24 bg-white">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#0B0B0C08_1px,transparent_1px),linear-gradient(to_bottom,#0B0B0C08_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-[80px] leading-[1.05] font-extralight tracking-tight mb-10 text-[#0B0B0C]">
              Porozmawiajmy o
              <br />
              <span className="text-[#2563EB]">inteligencji.</span>
            </h1>
            <p className="text-xl text-[#6B6B6B] font-light max-w-3xl mx-auto leading-relaxed">
              Czy jesteś gotowy na transformację operacji, czy dopiero eksplorujemy możliwości – jesteśmy tu, aby pomóc.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-[120px] bg-[#F5F5F7]">
        <div className="w-[85%] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="text-[40px] font-extralight mb-10 text-[#0B0B0C]">Zacznijmy</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm text-[#6B6B6B] font-light mb-2"
                  >
                    Imię i nazwisko
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-6 py-4 rounded-2xl bg-white border border-[#0B0B0C]/10 focus:border-[#2563EB]/50 focus:outline-none font-light transition-all text-[#0B0B0C]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm text-[#6B6B6B] font-light mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-6 py-4 rounded-2xl bg-white border border-[#0B0B0C]/10 focus:border-[#2563EB]/50 focus:outline-none font-light transition-all text-[#0B0B0C]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="company"
                    className="block text-sm text-[#6B6B6B] font-light mb-2"
                  >
                    Firma
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    required
                    className="w-full px-6 py-4 rounded-2xl bg-white border border-[#0B0B0C]/10 focus:border-[#2563EB]/50 focus:outline-none font-light transition-all text-[#0B0B0C]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="industry"
                    className="block text-sm text-[#6B6B6B] font-light mb-2"
                  >
                    Branża
                  </label>
                  <select
                    id="industry"
                    name="industry"
                    value={formData.industry}
                    onChange={handleChange}
                    required
                    className="w-full px-6 py-4 rounded-2xl bg-white border border-[#0B0B0C]/10 focus:border-[#2563EB]/50 focus:outline-none font-light transition-all text-[#0B0B0C]"
                  >
                    <option value="" className="bg-white">Wybierz branżę</option>
                    <option value="mining" className="bg-white">Górnictwo</option>
                    <option value="aggregates" className="bg-white">Kruszywa</option>
                    <option value="concrete" className="bg-white">Beton</option>
                    <option value="manufacturing" className="bg-white">Przemysł ciężki</option>
                    <option value="other" className="bg-white">Inna</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm text-[#6B6B6B] font-light mb-2"
                  >
                    Wiadomość
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-6 py-4 rounded-2xl bg-white border border-[#0B0B0C]/10 focus:border-[#2563EB]/50 focus:outline-none font-light transition-all resize-none text-[#0B0B0C]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-5 bg-[#2563EB] text-white rounded-full font-medium hover:bg-[#1d4ed8] transition-all shadow-lg shadow-[#2563EB]/20"
                >
                  Wyślij wiadomość
                </button>
              </form>
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-[40px] font-extralight mb-6 text-[#0B0B0C]">Lub skontaktuj się bezpośrednio</h2>
                <p className="text-[#6B6B6B] font-light leading-relaxed mb-12">
                  Odpowiadamy zazwyczaj w ciągu 24 godzin. W pilnych sprawach prosimy o kontakt telefoniczny.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4 p-8 rounded-2xl bg-white border border-[#0B0B0C]/10">
                  <div className="w-12 h-12 rounded-full bg-[#2563EB]/5 border border-[#2563EB]/20 flex items-center justify-center flex-shrink-0">
                    <Mail className="text-[#2563EB]" size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-1 text-[#0B0B0C]">Email</h3>
                    <a
                      href="mailto:kontakt@tmscortex.pl"
                      className="text-[#6B6B6B] hover:text-[#2563EB] font-light transition-colors"
                    >
                      kontakt@tmscortex.pl
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-8 rounded-2xl bg-white border border-[#0B0B0C]/10">
                  <div className="w-12 h-12 rounded-full bg-[#2563EB]/5 border border-[#2563EB]/20 flex items-center justify-center flex-shrink-0">
                    <Phone className="text-[#2563EB]" size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-1 text-[#0B0B0C]">Telefon</h3>
                    <a
                      href="tel:+48123456789"
                      className="text-[#6B6B6B] hover:text-[#2563EB] font-light transition-colors"
                    >
                      +48 123 456 789
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-8 rounded-2xl bg-white border border-[#0B0B0C]/10">
                  <div className="w-12 h-12 rounded-full bg-[#2563EB]/5 border border-[#2563EB]/20 flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-[#2563EB]" size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-1 text-[#0B0B0C]">Lokalizacja</h3>
                    <p className="text-[#6B6B6B] font-light">
                      Warszawa
                      <br />
                      Polska
                    </p>
                  </div>
                </div>
              </div>

              {/* Demo CTA */}
              <div className="mt-12 p-10 rounded-2xl bg-white border border-[#0B0B0C]/10">
                <h3 className="text-2xl font-light mb-4 text-[#0B0B0C]">
                  Umów spersonalizowane demo
                </h3>
                <p className="text-[#6B6B6B] font-light mb-6 leading-relaxed">
                  Zobacz TMS Cortex w akcji z demonstracją dostosowaną do Twoich specyficznych potrzeb operacyjnych.
                </p>
                <button className="px-8 py-3 bg-[#F5F5F7] hover:bg-[#0B0B0C]/5 border border-[#0B0B0C]/10 rounded-full font-light transition-all text-[#0B0B0C]">
                  Zarezerwuj demo
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-[180px] bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-[56px] leading-[1.1] font-extralight tracking-tight mb-8 text-[#0B0B0C]">
              Najczęstsze pytania
            </h2>
            <p className="text-xl text-[#6B6B6B] font-light">
              Wszystko, co musisz wiedzieć przed startem.
            </p>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                q: "Ile czasu zajmuje wdrożenie?",
                a: "Większość wdrożeń jest operacyjna w ciągu 2-4 tygodni, w zależności od złożoności operacji i istniejącej infrastruktury.",
              },
              {
                q: "Czy integrujecie się z naszymi obecnymi systemami?",
                a: "Tak. TMS Cortex łączy się z praktycznie każdym urządzeniem przemysłowym, czujnikiem czy protokołem. Pracujemy z Twoją istniejącą infrastrukturą.",
              },
              {
                q: "Jaki rodzaj wsparcia zapewniacie?",
                a: "Wsparcie techniczne 24/7, dedykowany account manager i bieżące konsultacje optymalizacyjne są wliczone w każde wdrożenie.",
              },
              {
                q: "Czy szkolenie jest wliczone?",
                a: "Kompleksowe szkolenie dla Twojego zespołu jest częścią każdej implementacji, z ciągłymi zasobami i wsparciem dostępnym na każdym etapie.",
              },
            ].map((faq, i) => (
              <motion.div
                key={faq.q}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 rounded-2xl bg-white border border-[#0B0B0C]/10 hover:border-[#2563EB]/30 shadow-sm hover:shadow-md transition-all"
              >
                <h3 className="text-xl font-light mb-3 text-[#0B0B0C]">{faq.q}</h3>
                <p className="text-[#6B6B6B] font-light leading-relaxed">
                  {faq.a}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}