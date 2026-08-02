import { whatsappLink } from "../site-config";

export default function WhatsappFloat() {
  return (
    <a
      href={whatsappLink("Hola, quiero cotizar equipamiento gastronómico")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Cotizar por WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-2xl text-white shadow-lg transition hover:bg-green-700"
    >
      💬
    </a>
  );
}
