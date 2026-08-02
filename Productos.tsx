import { categorias, productos } from "../site-config";
import ProductoCard from "./ProductoCard";

export default function Productos() {
  return (
    <section id="productos" className="bg-neutral-50 px-4 py-16">
      <div className="mx-auto max-w-6xl">
        {categorias.map((cat) => {
          const productosCategoria = productos.filter(
            (p) => p.categoriaId === cat.id
          );
          if (productosCategoria.length === 0) return null;

          return (
            <div key={cat.id} id={`productos-${cat.id}`} className="mb-16 last:mb-0">
              <div className="mb-6 flex items-center gap-3">
                <span className="text-2xl">{cat.emoji}</span>
                <h2 className="text-xl font-bold text-neutral-900 md:text-2xl">
                  {cat.nombre}
                </h2>
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {productosCategoria.map((producto) => (
                  <ProductoCard key={producto.id} producto={producto} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
