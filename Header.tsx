"use client";

import { useState } from "react";
import { siteConfig, whatsappLink } from "../site-config";

export default function Contacto() {
  const [nombre, setNombre] = useState("");
  const [mensaje, setMensaje] = useState("");

  const enviarPorWhatsapp = () => {
    const texto = `Hola, soy ${nombre || "un cliente"}. ${
      mensaje || "Quiero más información."
    }`;
    window.open(whatsappLink(texto), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contacto" className="bg-neutral-900 px-4 py-16 text-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold">Contáctanos</h2>
          <p className="mt-2 text-sm text-neutral-400">
            Cuéntanos qué necesitas y te respondemos a la brevedad.
          </p>

          <div className="mt-6 flex flex-col gap-3">
            <input
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Tu nombre"
              className="rounded-lg border border-neutral-700 bg-neutral-800 px-4 py-3 text-sm outline-none focus:border-orange-500"
            />
            <textarea
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              placeholder="¿Qué equipo estás buscando?"
              rows={4}
              className="rounded-lg border border-neutral-700 bg-neutral-800 px-4 py-3 text-sm outline-none focus:border-orange-500"
            />
            <button
              onClick={enviarPorWhatsapp}
              className="rounded-full bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
            >
              Enviar por WhatsApp
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="overflow-hidden rounded-2xl border border-neutral-700">
            <iframe
              title="Mapa"
              className="h-56 w-full grayscale"
              loading="lazy"
              src={`https://www.google.com/maps?q=${siteConfig.mapaLat},${siteConfig.mapaLng}&z=14&output=embed`}
            />
          </div>

          <div className="space-y-2 text-sm text-neutral-300">
            <p>📍 {siteConfig.direccion}</p>
            <p>🕐 {siteConfig.horario}</p>
            <p>✉️ {siteConfig.email}</p>
          </div>

          <div className="flex gap-4 pt-2 text-sm">
            <a
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-300 hover:text-orange-500"
            >
              Instagram
            </a>
            <a
              href={siteConfig.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-300 hover:text-orange-500"
            >
              Facebook
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
