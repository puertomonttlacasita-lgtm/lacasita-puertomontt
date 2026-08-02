import { Producto, whatsappLink } from "../site-config";

export default function ProductoCard({ producto }: { producto: Producto }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition hover:shadow-md">
      <div className="flex h-40 items-center justify-center bg-neutral-100 text-sm text-neutral-400">
        Foto del producto
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-base font-semibold text-neutral-900">
          {producto.nombre}
        </h3>
        <p className="text-sm text-neutral-500">{producto.descripcion}</p>

        <ul className="mt-1 space-y-1 text-xs text-neutral-500">
          {producto.ficha.map((linea) => (
            <li key={linea} className="flex gap-2">
              <span className="text-orange-500">•</span>
              {linea}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="text-sm font-semibold text-neutral-800">
            {producto.precio ? producto.precio : "Precio a cotizar"}
          </span>
          <a
            href={whatsappLink(
              `Hola, quiero cotizar: ${producto.nombre}`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-green-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-green-700"
          >
            Cotizar por WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
