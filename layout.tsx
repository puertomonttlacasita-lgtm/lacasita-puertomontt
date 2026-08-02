import Header from "./components/Header";
import Hero from "./components/Hero";
import Categorias from "./components/Categorias";
import Productos from "./components/Productos";
import Nexa from "./components/Nexa";
import Contacto from "./components/Contacto";
import WhatsappFloat from "./components/WhatsappFloat";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Categorias />
        <Productos />
        <Nexa />
        <Contacto />
      </main>
      <footer className="bg-neutral-950 px-4 py-6 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} La Casita — Equipamiento Gastronómico Puerto Montt
      </footer>
      <WhatsappFloat />
    </>
  );
}
