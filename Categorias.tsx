import { categorias } from "../site-config";

export default function Categorias() {
  return (
    <section id="categorias" className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-center text-2xl font-bold text-neutral-900 md:text-3xl">
        Categorías
      </h2>
      <p className="mx-auto mt-2 max-w-lg text-center text-sm text-neutral-500">
        Elige una categoría para ver el catálogo completo.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {categorias.map((cat) => (
          <a
            key={cat.id}
            href={`#productos-${cat.id}`}
            className="group rounded-2xl border border-neutral-200 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:border-orange-300 hover:shadow-md"
          >
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-orange-100 text-2xl">
              {cat.emoji}
            </div>
            <h3 className="text-lg font-semibold text-neutral-900 group-hover:text-orange-600">
              {cat.nombre}
            </h3>
            <p className="mt-2 text-sm text-neutral-500">{cat.descripcion}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
