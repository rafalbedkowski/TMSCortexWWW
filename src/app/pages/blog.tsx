import { motion, AnimatePresence, useInView } from "motion/react";
import { useState, useRef } from "react";
import { Link } from "react-router";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  featured?: boolean;
  slug: string;
}

const categories = [
  "Wszystkie",
  "Case studies",
  "Analiza operacyjna",
  "Efektywność produkcji",
  "Energia i paliwo",
  "Utrzymanie ruchu",
];

const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Dane nie kłamią — ale mogą milczeć",
    excerpt: "Dlaczego większość zakładów przemysłowych zbiera dane, które nigdy nie stają się wiedzą operacyjną.",
    category: "Analiza operacyjna",
    date: "15 marca 2026",
    readTime: "12 min",
    featured: true,
    slug: "dane-nie-klamia-moga-milczec",
  },
  {
    id: "2",
    title: "Przyszłość utrzymania ruchu",
    excerpt: "Jak predykcja zmienia zasady gry w przemyśle ciężkim.",
    category: "Utrzymanie ruchu",
    date: "12 marca 2026",
    readTime: "8 min",
    slug: "przyszlosc-utrzymania-ruchu-predykcja-przemysl",
  },
  {
    id: "3",
    title: "OEE bez zgadywania",
    excerpt: "Prawdziwe KPI w czasie rzeczywistym.",
    category: "Efektywność produkcji",
    date: "10 marca 2026",
    readTime: "6 min",
    slug: "oee-bez-zgadywania-prawdziwe-kpi",
  },
  {
    id: "4",
    title: "Łączność maszynowa w kopalni",
    excerpt: "Historia 42 maszyn, które zaczęły dostarczać dane operacyjne.",
    category: "Case studies",
    date: "8 marca 2026",
    readTime: "10 min",
    slug: "lacznosc-maszynowa-w-kopalni-transformacja",
  },
  {
    id: "5",
    title: "Redukcja zużycia paliwa o 34%",
    excerpt: "Monitoring w czasie rzeczywistym w niemieckim górnictwie.",
    category: "Energia i paliwo",
    date: "5 marca 2026",
    readTime: "9 min",
    slug: "redukcja-zuzycia-paliwa-gornictwo-case-study",
  },
  {
    id: "6",
    title: "Wzrost OEE z 67% do 86%",
    excerpt: "28 punktów procentowych w 4 miesiące.",
    category: "Case studies",
    date: "3 marca 2026",
    readTime: "11 min",
    slug: "wzrost-oee-zaklad-produkcyjny-case-study",
  },
  {
    id: "7",
    title: "Monitoring energetyczny w czasie rzeczywistym",
    excerpt: "Redukcja kosztów energii o 23% w Austrii.",
    category: "Energia i paliwo",
    date: "1 marca 2026",
    readTime: "7 min",
    slug: "monitoring-energetyczny-redukcja-kosztow",
  },
  {
    id: "8",
    title: "Predykcja awarii: od teorii do praktyki",
    excerpt: "87% mniej przestojów dzięki zaawansowanej analityce.",
    category: "Utrzymanie ruchu",
    date: "28 lutego 2026",
    readTime: "13 min",
    slug: "predykcja-awarii-analityka-przemysl",
  },
  {
    id: "9",
    title: "KPI które naprawdę mają znaczenie",
    excerpt: "15 najważniejszych metryk operacyjnych.",
    category: "Analiza operacyjna",
    date: "26 lutego 2026",
    readTime: "8 min",
    slug: "kpi-ktore-naprawde-maja-znaczenie",
  },
];

function CategoryPlaceholder({ category }: { category: string }) {
  return (
    <div className="w-full h-full bg-[#0B0B0C] relative flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.15),transparent_70%)]" />
      <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:3rem_3rem]" />
      <div className="relative z-10 text-center">
        <span className="text-white/20 text-8xl font-black uppercase tracking-tighter select-none">
          {category.split(' ')[0]}
        </span>
      </div>
    </div>
  );
}

function PostCard({ post, index }: { post: BlogPost; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className="py-[120px]"
    >
      <Link to={`/blog/${post.slug}`} className="block group">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          {/* Visual Element */}
          <div className="relative aspect-[21/9] rounded-3xl overflow-hidden mb-12 border border-[#0B0B0C]/5 shadow-xl shadow-[#0B0B0C]/5">
            <CategoryPlaceholder category={post.category} />
          </div>

          {/* Category */}
          <div className="flex justify-center mb-8">
            <div className="px-4 py-2 rounded-full bg-[#F7F8FA] border border-[#0B0B0C]/10">
              <span className="text-sm text-[#6B6F76] font-light">{post.category}</span>
            </div>
          </div>

          {/* Content */}
          <div className="text-center">
            <h2 className="text-[40px] font-extralight mb-12 text-[#0B0B0C] group-hover:text-[#2563EB] transition-colors leading-[1.05] tracking-tight">
              {post.title}
            </h2>
            
            <p className="text-[16px] text-[#6B6B6B] font-light leading-relaxed mb-12 max-w-3xl mx-auto">
              {post.excerpt}
            </p>

            {/* Meta */}
            <div className="flex items-center justify-center gap-6 text-sm text-[#6B6B6B] font-light">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{post.readTime} czytania</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

export function Blog() {
  const [selectedCategory, setSelectedCategory] = useState("Wszystkie");

  const filteredPosts = selectedCategory === "Wszystkie" 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  return (
    <div className="pt-20 min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-[120px] overflow-hidden bg-white">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0B0B0C08_1px,transparent_1px),linear-gradient(to_bottom,#0B0B0C08_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
        
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-[64px] leading-[0.9] font-extralight tracking-tighter mb-12 text-[#0B0B0C]">
              Historie ukryte
              <br />
              w <span className="text-[#2563EB]">danych.</span>
            </h1>
            
            <p className="text-[18px] text-[#6B6B6B] font-light max-w-3xl mx-auto leading-relaxed">
              Wiedza z pierwszej linii przemysłu. Artykuły o tym, jak sygnały operacyjne zmieniają sposób, w jaki zarządzamy produkcją i logistyką.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="sticky top-20 z-40 bg-white/80 backdrop-blur-xl border-b border-[#0B0B0C]/10 py-8">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2.5 rounded-full text-sm font-light whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? "bg-[#2563EB] text-white shadow-lg shadow-[#2563EB]/20"
                    : "bg-[#F7F8FA] text-[#6B6F76] hover:bg-[#0B0B0C]/5 border border-[#0B0B0C]/10 hover:border-[#0B0B0C]/20"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedCategory}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          {filteredPosts.map((post, idx) => (
            <PostCard key={post.id} post={post} index={idx} />
          ))}

          {filteredPosts.length === 0 && (
            <div className="py-40 text-center">
              <p className="text-xl text-[#6B6B6B] font-light">
                Brak artykułów w tej kategorii.
              </p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Newsletter Section */}
      <section className="relative py-[120px] overflow-hidden bg-[#F7F8FA]">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#2563EB] opacity-[0.02] rounded-full blur-3xl" />
        </div>

        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-[40px] font-extralight tracking-tight mb-10 text-[#0B0B0C] leading-[1.1]">
              Otrzymuj insighty
              <br />
              <span className="text-[#2563EB]">bezpośrednio.</span>
            </h2>
            
            <p className="text-[16px] text-[#6B6F76] font-light leading-relaxed mb-16">
              Bez szumu marketingowego. Konkretna wiedza o optymalizacji operacji przemysłowych prosto na Twoją skrzynkę.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto mb-8">
              <input
                type="email"
                placeholder="Twój email"
                className="flex-1 px-6 py-4 rounded-full bg-white border border-[#0B0B0C]/10 focus:border-[#2563EB]/50 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/10 font-light text-[#0B0B0C] placeholder:text-[#6B6F76] transition-all"
              />
              <button className="px-8 py-4 bg-[#2563EB] text-white rounded-full font-medium hover:bg-[#1d4ed8] transition-all flex items-center justify-center gap-2 group shadow-lg shadow-[#2563EB]/20 hover:shadow-xl hover:shadow-[#2563EB]/30">
                <span>Subskrybuj</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <p className="text-sm text-[#6B6F76] font-light">
              2 artykuły tygodniowo. Możesz zrezygnować w każdej chwili.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}