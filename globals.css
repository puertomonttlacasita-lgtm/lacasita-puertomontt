"use client";

import { useState } from "react";
import { whatsappLink } from "../site-config";

export default function Nexa() {
  const [pregunta, setPregunta] = useState("");

  const enviar = () => {
    if (!pregunta.trim()) return;
    const link = whatsappLink(`Hola NEXA, tengo una pregunta: ${pregunta}`);
    window.open(link, "_blank", "noopener,noreferrer");
    setPregunta("");
  };

  return (
    <section id="nexa" className="mx-auto max-w-3xl px-4 py-16">
      <div className="rounded-3xl border border-orange-200 bg-orange-50 p-6 md:p-10">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-600 text-white">
            💬
          </span>
          <div>
            <h2 className="text-lg font-bold text-neutral-900">
              Pregúntale a NEXA
            </h2>
            <p className="text-sm text-neutral-500">
              Nuestro asistente te ayuda a elegir el equipo correcto.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <input
            value={pregunta}
            onChange={(e) => setPregunta(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && enviar()}
            placeholder="Ej: ¿Qué horno necesito para una pizzería?"
            className="flex-1 rounded-full border border-neutral-300 bg-white px-5 py-3 text-sm text-neutral-800 outline-none focus:border-orange-500"
          />
          <button
            onClick={enviar}
            className="rounded-full bg-orange-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-700"
          >
            Preguntar
          </button>
        </div>
        <p className="mt-3 text-xs text-neutral-400">
          Por ahora tu pregunta se envía directo a WhatsApp. Cuando conectemos
          NEXA, responderá aquí mismo al instante.
        </p>
      </div>
    </section>
  );
}
