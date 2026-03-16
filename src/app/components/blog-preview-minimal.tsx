import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

interface BlogPost {
  id: string;
  title: string;
  date: string;
  slug: string;
}

const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Jak predykcja zmienia utrzymanie ruchu",
    date: "12 marca 2026",
    slug: "predykcja-utrzymanie-ruchu",
  },
  {
    id: "2",
    title: "OEE powyżej 90% – co naprawdę robi różnicę",
    date: "5 marca 2026",
    slug: "oee-roznica-wynikow",
  },
  {
    id: "3",
    title: "Sygnały których nie widać – wzorce w danych przemysłowych",
    date: "28 lutego 2026",
    slug: "sygnaly-wzorce-danych",
  },
];

export function BlogPreviewMinimal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

  return (
    <div ref={containerRef} className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {blogPosts.map((post, idx) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: idx * 0.1 }}
          >
            <Link
              to={`/blog/${post.slug}`}
              className="group block h-full p-10 rounded-[32px] bg-white border border-[#0B0B0C]/5 hover:border-[#2563EB]/10 transition-all duration-500"
            >
              {/* Date */}
              <p className="text-sm text-[#6B6B6B] font-light mb-6 tracking-wide">
                {post.date}
              </p>

              {/* Title */}
              <h3 className="text-xl font-light mb-10 text-[#0B0B0C] leading-[1.4] group-hover:text-[#2563EB] transition-colors">
                {post.title}
              </h3>

              {/* Arrow */}
              <div className="flex items-center text-[#2563EB] opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                <span className="text-sm font-medium mr-2">Czytaj więcej</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Link to all articles */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-12 text-center"
      >
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-[#6B6B6B] hover:text-[#2563EB] transition-colors font-light"
        >
          Zobacz wszystkie artykuły
          <ArrowRight className="w-5 h-5" />
        </Link>
      </motion.div>
    </div>
  );
}
