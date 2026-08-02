// ============================================================
// CONFIGURACIÓN DEL SITIO — LA CASITA
// Edita aquí los datos del negocio. No necesitas tocar nada más
// para cambiar el teléfono, dirección, horarios o redes sociales.
// ============================================================

export const siteConfig = {
  nombre: "La Casita",
  eslogan: "Equipamiento Gastronómico Puerto Montt",
  whatsapp: "56983439426", // sin +, sin espacios
  direccion: "Puerto Montt, Región de Los Lagos, Chile",
  horario: "Lunes a Viernes 9:00 - 18:30 · Sábado 9:30 - 13:30",
  email: "contacto@lacasita.cl",
  instagram: "https://instagram.com/lacasita.pm",
  facebook: "https://facebook.com/lacasita.pm",
  // Coordenadas de ejemplo (centro de Puerto Montt) — reemplaza por tu dirección real
  mapaLat: -41.4693,
  mapaLng: -72.9424,
};

export function whatsappLink(mensaje: string) {
  const texto = encodeURIComponent(mensaje);
  return `https://wa.me/${siteConfig.whatsapp}?text=${texto}`;
}

export type Producto = {
  id: string;
  nombre: string;
  categoriaId: string;
  precio?: string; // opcional, déjalo vacío si prefieres "Cotizar"
  descripcion: string;
  ficha: string[];
};

export type Categoria = {
  id: string;
  nombre: string;
  descripcion: string;
  emoji: string;
};

export const categorias: Categoria[] = [
  {
    id: "hornos",
    nombre: "Hornos",
    descripcion: "Hornos convectores, de pizza y panaderos industriales.",
    emoji: "🔥",
  },
  {
    id: "freidoras",
    nombre: "Freidoras",
    descripcion: "Freidoras a gas y eléctricas para alto volumen.",
    emoji: "🍟",
  },
  {
    id: "refrigeracion",
    nombre: "Refrigeración",
    descripcion: "Cámaras, refrigeradores y congeladores comerciales.",
    emoji: "❄️",
  },
];

// Productos de ejemplo — reemplaza por tu catálogo real (fotos, precios, fichas técnicas)
export const productos: Producto[] = [
  {
    id: "horno-convector-10-bandejas",
    nombre: "Horno Convector 10 Bandejas",
    categoriaId: "hornos",
    precio: "",
    descripcion:
      "Horno convector eléctrico de 10 bandejas, ideal para panaderías y pastelerías de mediano volumen.",
    ficha: [
      "Capacidad: 10 bandejas 60x40 cm",
      "Alimentación: eléctrica trifásica",
      "Control: panel digital",
      "Incluye humidificación",
    ],
  },
  {
    id: "horno-pizza-industrial",
    nombre: "Horno de Pizza Industrial",
    categoriaId: "hornos",
    precio: "",
    descripcion:
      "Horno a gas de piso refractario para pizzerías, alta retención de calor.",
    ficha: [
      "Capacidad: 4 pizzas de 30 cm",
      "Alimentación: gas licuado o natural",
      "Piso: refractario",
      "Temperatura máxima: 450°C",
    ],
  },
  {
    id: "freidora-doble-canasto",
    nombre: "Freidora Doble Canasto",
    categoriaId: "freidoras",
    precio: "",
    descripcion:
      "Freidora industrial de dos canastos, pensada para locales de comida rápida.",
    ficha: [
      "Capacidad: 2 x 8 litros de aceite",
      "Alimentación: gas",
      "Termostato de seguridad",
      "Estructura acero inoxidable",
    ],
  },
  {
    id: "freidora-electrica-compacta",
    nombre: "Freidora Eléctrica Compacta",
    categoriaId: "freidoras",
    precio: "",
    descripcion:
      "Freidora eléctrica de un canasto, ideal para espacios reducidos.",
    ficha: [
      "Capacidad: 8 litros",
      "Alimentación: 220V monofásica",
      "Control de temperatura ajustable",
    ],
  },
  {
    id: "camara-refrigerada-modular",
    nombre: "Cámara Refrigerada Modular",
    categoriaId: "refrigeracion",
    precio: "",
    descripcion:
      "Cámara de frío modular, se adapta al espacio disponible en tu local.",
    ficha: [
      "Panel aislante de poliuretano",
      "Unidad condensadora incluida",
      "Rango de temperatura: 0°C a 8°C",
      "Instalación disponible en Puerto Montt",
    ],
  },
  {
    id: "refrigerador-vertical-2-puertas",
    nombre: "Refrigerador Vertical 2 Puertas",
    categoriaId: "refrigeracion",
    precio: "",
    descripcion:
      "Refrigerador de acero inoxidable con dos puertas, para cocinas y restaurantes.",
    ficha: [
      "Capacidad: 1300 litros",
      "Alimentación: 220V",
      "Control digital de temperatura",
      "Estantes regulables en altura",
    ],
  },
];
