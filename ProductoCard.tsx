import Link from "next/link";
import { siteConfig, whatsappLink } from "../site-config";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="#inicio" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-600 text-lg font-bold text-white">
            LC
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-lg font-bold text-neutral-900">
              {siteConfig.nombre}
            </span>
            <span className="text-xs text-neutral-500">
              {siteConfig.eslogan}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-neutral-700 md:flex">
          <a href="#categorias" className="hover:text-orange-600">
            Categorías
          </a>
          <a href="#productos" className="hover:text-orange-600">
            Productos
          </a>
          <a href="#nexa" className="hover:text-orange-600">
            Pregúntale a NEXA
          </a>
          <a href="#contacto" className="hover:text-orange-600">
            Contacto
          </a>
        </nav>

        <a
          href={whatsappLink("Hola, quiero cotizar equipamiento gastronómico")}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-full bg-green-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-700 sm:flex"
        >
          WhatsApp
        </a>
      </div>
    </header>
  );
}
