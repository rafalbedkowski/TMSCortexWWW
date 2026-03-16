import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Link } from "react-router";
import { 
  ArrowRight,
  Calendar,
  Clock,
  Tag,
  TrendingUp
} from "lucide-react";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  gradient: string;
  slug: string;
}

const recentPosts: BlogPost[] = [
  {
    id: "1",
    title: "Przyszłość utrzymania ruchu",
    excerpt: "Jak predykcja zmienia zasady gry w przemyśle ciężkim. Analiza transformacji od reaktywnego do proaktywnego podejścia w zarządzaniu maszynami.",
    date: "15 marca 2026",
    readTime: "8 min",
    category: "Predykcyjne utrzymanie ruchu",
    gradient: "from-blue-500/20 to-cyan-500/20",
    slug: "przyszlosc-utrzymania-ruchu-predykcja-przemysl",
  },
  {
    id: "2",
    title: "OEE bez zgadywania",
    excerpt: "Prawdziwe KPI w czasie rzeczywistym. Dlaczego tradycyjne metody liczenia OEE prowadzą do błędnych decyzji i jak to zmienić.",
    date: "12 marca 2026",
    readTime: "6 min",
    category: "Analityka operacyjna",
    gradient: "from-purple-500/20 to-pink-500/20",
    slug: "oee-bez-zgadywania-prawdziwe-kpi",
  },
  {
    id: "3",
    title: "IoT w górnictwie odkrywkowym",
    excerpt: "Studium przypadku: transformacja kopalni. Historia 42 maszyn, które zaczęły mówić i operacji, która nauczyła się słuchać.",
    date: "8 marca 2026",
    readTime: "10 min",
    category: "Case study",
    gradient: "from-orange-500/20 to-red-500/20",
    slug: "iot-w-gornictwie-transformacja-kopalni",
  },
];

export function BlogPreview() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

  return (
    <div ref={containerRef} className="relative w-full">
      {/* Blog Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {recentPosts.map((post, idx) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            className="group"
          >
            <Link to={`/blog/${post.slug}`} className="block h-full">
              <div className={`relative p-8 rounded-3xl bg-gradient-to-br ${post.gradient} backdrop-blur-2xl border border-white/10 hover:border-white/20 transition-all h-full flex flex-col overflow-hidden`}>
                {/* Background pattern */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:1rem_1rem]" />
                </div>

                {/* Category & Date */}
                <div className="relative flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                    <Tag className="w-3 h-3 text-blue-400" />
                    <span className="text-xs text-gray-400 font-light">
                      {post.category}
                    </span>
                  </div>
                  
                  <motion.div
                    animate={{ x: 0 }}
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", bounce: 0.5 }}
                  >
                    <ArrowRight className="w-5 h-5 text-gray-500 group-hover:text-blue-400 transition-colors" />
                  </motion.div>
                </div>

                {/* Title */}
                <h3 className="relative text-2xl md:text-3xl font-light mb-4 group-hover:text-blue-400 transition-colors">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="relative text-sm text-gray-400 font-light leading-relaxed mb-6 flex-grow">
                  {post.excerpt}
                </p>

                {/* Meta info */}
                <div className="relative flex items-center gap-4 pt-6 border-t border-white/10 text-xs text-gray-500">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{post.readTime} czytania</span>
                  </div>
                </div>

                {/* Hover gradient overlay */}
                <div className="absolute inset-0 rounded-3xl pointer-events-none overflow-hidden">
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: "radial-gradient(circle at center, rgba(59, 130, 246, 0.05), transparent 70%)",
                    }}
                  />
                </div>

                {/* Accent line */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </div>
            </Link>
          </motion.article>
        ))}
      </div>

      {/* Featured Insight */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="mb-12 p-8 rounded-3xl bg-gradient-to-br from-white/[0.08] to-white/[0.03] backdrop-blur-2xl border border-white/20 relative overflow-hidden"
      >
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />
        
        <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-5 h-5 text-blue-400" />
              <span className="text-sm text-blue-400 font-light">Najczęściej czytane</span>
            </div>
            <h3 className="text-3xl md:text-4xl font-light mb-3">
              Dane nie kłamią — ale mogą milczeć
            </h3>
            <p className="text-gray-400 font-light leading-relaxed max-w-3xl">
              Dlaczego większość zakładów przemysłowych zbiera dane, które nigdy nie stają się wiedzą operacyjną. Analiza najczęstszych błędów w implementacji systemów IoT.
            </p>
          </div>
          
          <Link
            to="/blog/dane-nie-klamia-moga-milczec"
            className="flex-shrink-0 px-6 py-3 rounded-xl bg-blue-500/20 hover:bg-blue-500/30 border border-blue-400/30 text-blue-300 font-light transition-all group flex items-center gap-2"
          >
            Czytaj więcej
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </motion.div>

      {/* Stats Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
      >
        {[
          { value: "120+", label: "Artykułów technicznych" },
          { value: "25+", label: "Case studies" },
          { value: "12", label: "Ekspertów branżowych" },
          { value: "2x", label: "Wpisy tygodniowo" },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.9 + i * 0.05 }}
            className="text-center p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10"
          >
            <p className="text-3xl font-light text-blue-400 mb-1">{stat.value}</p>
            <p className="text-xs text-gray-400 font-light">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* CTA Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 1 }}
        className="text-center"
      >
        <Link
          to="/blog"
          className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-white/10 hover:border-blue-400/30 backdrop-blur-sm group transition-all"
        >
          <span className="text-lg font-light text-gray-300 group-hover:text-blue-400 transition-colors">
            Przejdź do bloga
          </span>
          <ArrowRight className="w-5 h-5 text-blue-400 group-hover:translate-x-1 transition-transform" />
        </Link>
      </motion.div>

      {/* Subtle background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-3xl pointer-events-none -z-10" />
    </div>
  );
}