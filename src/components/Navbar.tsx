import { ArrowUpRight } from 'lucide-react';
import { INTEREST_FORM_URL } from '../data/fragrances';

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#F8F7F4]/95 backdrop-blur-sm border-b border-[#171614]/10">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-8">
        <a
          href="#"
          className="font-display text-2xl font-medium tracking-tight text-[#171614] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#967032] rounded-sm"
        >
          Maison Nomade
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#524D46]"
        >
          <a
            href="#colecao"
            className="hover:text-[#171614] transition-colors duration-150 whitespace-nowrap shrink-0 hover:underline underline-offset-4 decoration-[#967032]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#967032] rounded-sm"
          >
            Coleção
          </a>
          <a
            href="#piramide"
            className="hover:text-[#171614] transition-colors duration-150 whitespace-nowrap shrink-0 hover:underline underline-offset-4 decoration-[#967032]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#967032] rounded-sm"
          >
            Notas Olfativas
          </a>
          <a
            href="#atelier"
            className="hover:text-[#171614] transition-colors duration-150 whitespace-nowrap shrink-0 hover:underline underline-offset-4 decoration-[#967032]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#967032] rounded-sm"
          >
            O Atelier
          </a>
          <a
            href="#depoimentos"
            className="hover:text-[#171614] transition-colors duration-150 whitespace-nowrap shrink-0 hover:underline underline-offset-4 decoration-[#967032]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#967032] rounded-sm"
          >
            Depoimentos
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href={INTEREST_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2.5 text-sm font-medium bg-[#171614] text-[#F8F7F4] rounded-md hover:bg-[#2B2824] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#967032] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F7F4]"
          >
            <span>Tenho interesse</span>
            <ArrowUpRight className="w-4 h-4 text-[#D6B57B]" strokeWidth={1.75} />
          </a>
        </div>
      </div>
    </header>
  );
}
