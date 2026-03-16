import { Link } from "react-router";
import { Linkedin, Twitter, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#F7F8FA] border-t border-[#0B0B0C]/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-[#2563EB] rounded-lg flex items-center justify-center shadow-lg shadow-[#2563EB]/20">
                <span className="text-white font-bold text-xl">T</span>
              </div>
              <span className="text-xl font-light text-[#0B0B0C]">
                TMS <span className="font-normal">Cortex</span>
              </span>
            </div>
            <p className="text-base text-[#6B6F76] font-light leading-relaxed mb-6">
              Platforma inteligencji operacyjnej wspierająca menedżerów w optymalizacji wydajności i kosztów produkcji.
            </p>
          </div>

          {/* Produkt */}
          <div>
            <h4 className="text-sm font-medium mb-4 text-[#0B0B0C]">Produkt</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/platforma"
                  className="text-sm text-[#6B6F76] hover:text-[#2563EB] transition-colors font-light"
                >
                  Platforma
                </Link>
              </li>
              <li>
                <Link
                  to="/jak-dziala"
                  className="text-sm text-[#6B6F76] hover:text-[#2563EB] transition-colors font-light"
                >
                  Jak działa
                </Link>
              </li>
              <li>
                <Link
                  to="/zastosowania"
                  className="text-sm text-[#6B6F76] hover:text-[#2563EB] transition-colors font-light"
                >
                  Zastosowania
                </Link>
              </li>
              <li>
                <Link
                  to="/case-studies"
                  className="text-sm text-[#6B6F76] hover:text-[#2563EB] transition-colors font-light"
                >
                  Case Studies
                </Link>
              </li>
            </ul>
          </div>

          {/* Firma */}
          <div>
            <h4 className="text-sm font-medium mb-4 text-[#0B0B0C]">Firma</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/blog"
                  className="text-sm text-[#6B6F76] hover:text-[#2563EB] transition-colors font-light"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  to="/o-firmie"
                  className="text-sm text-[#6B6F76] hover:text-[#2563EB] transition-colors font-light"
                >
                  O firmie
                </Link>
              </li>
              <li>
                <Link
                  to="/kontakt"
                  className="text-sm text-[#6B6F76] hover:text-[#2563EB] transition-colors font-light"
                >
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>

          {/* Prawne */}
          <div>
            <h4 className="text-sm font-medium mb-4 text-[#0B0B0C]">Prawne</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-sm text-[#6B6F76] hover:text-[#2563EB] transition-colors font-light"
                >
                  Prywatność
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-[#6B6F76] hover:text-[#2563EB] transition-colors font-light"
                >
                  Regulamin
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-[#6B6F76] hover:text-[#2563EB] transition-colors font-light"
                >
                  Bezpieczeństwo
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-[#0B0B0C]/5 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-sm text-[#6B6F76] font-light">
            © 2026 TMS Cortex. Wszelkie prawa zastrzeżone.
          </p>
          <div className="flex items-center space-x-6">
            <a
              href="#"
              className="text-[#6B6F76] hover:text-[#2563EB] transition-colors"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="#"
              className="text-[#6B6F76] hover:text-[#2563EB] transition-colors"
            >
              <Twitter size={20} />
            </a>
            <a
              href="#"
              className="text-[#6B6F76] hover:text-[#2563EB] transition-colors"
            >
              <Youtube size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}