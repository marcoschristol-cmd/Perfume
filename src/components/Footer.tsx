import { INTEREST_FORM_URL } from '../data/fragrances';

export function Footer() {
  return (
    <footer className="bg-[#171614] text-[#C7C1B7] border-t border-[#F8F7F4]/10 py-10">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <span className="font-display text-xl font-medium text-[#F8F7F4]">
            Maison Nomade
          </span>
          <p className="mt-1 text-xs text-[#9E988E]">
            Jardins, São Paulo · Alta Perfumaria em Pequenos Lotes
          </p>
        </div>

        <nav
          aria-label="Links do rodapé"
          className="flex flex-wrap items-center gap-6 text-xs font-medium"
        >
          <a href="#colecao" className="hover:text-[#F8F7F4] transition-colors">
            Coleção
          </a>
          <a href="#piramide" className="hover:text-[#F8F7F4] transition-colors">
            Notas Olfativas
          </a>
          <a href="#atelier" className="hover:text-[#F8F7F4] transition-colors">
            O Atelier
          </a>
          <a
            href={INTEREST_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#D6B57B] hover:text-[#E1C491] transition-colors"
          >
            Tenho interesse
          </a>
        </nav>

        <p className="text-xs text-[#9E988E]">
          © {new Date().getFullYear()} Maison Nomade. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
