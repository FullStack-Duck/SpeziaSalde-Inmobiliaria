export const coverages = [
  {
    id: "automotor",
    title: "Automotor",
    description: "Protegé tu auto y manejá siempre tranquilo.",
    image: "/images/seguros/automotor.jpg",
    imageAlt: "Vehículo utilitario en una ruta",
    items: ["Responsabilidad civil", "Todo riesgo", "Asistencia al viajero", "Cobertura para terceros"],
  },
  {
    id: "hogar",
    title: "Hogar",
    description: "Tu casa y tu familia, siempre protegidos.",
    image: "/images/seguros/hogar.jpg",
    imageAlt: "Casa moderna con jardín",
    items: ["Incendio y robo", "Daños por agua", "Responsabilidad civil", "Cobertura de contenidos"],
  },
  {
    id: "comercio",
    title: "Comercio",
    description: "Tu negocio seguro para seguir creciendo.",
    image: "/images/seguros/comercio.jpg",
    imageAlt: "Interior de un local comercial",
    items: ["Incendio y robo", "Responsabilidad civil", "Daños a terceros", "Cobertura de mercadería"],
  },
  {
    id: "vida",
    title: "Vida",
    description: "Cuidá lo más importante, siempre.",
    image: "/images/seguros/vida.jpg",
    imageAlt: "Familia al atardecer",
    items: ["Vida individual o familiar", "Invalidez total o parcial", "Cobertura por accidentes", "Planes a tu medida"],
  },
] as const;

export const insuranceFaqs = [
  {
    question: "¿Qué aseguradoras trabajan?",
    answer:
      "Trabajamos con las principales aseguradoras del mercado para armar una cobertura según lo que necesitás.",
  },
  {
    question: "¿Puedo combinar varios seguros?",
    answer:
      "Sí. Podés cotizar automotor, hogar, comercio y vida en conjunto y elegir la combinación que te quede mejor.",
  },
  {
    question: "¿Cuánto tarda la cotización?",
    answer: "Un asesor se contacta a la brevedad para pasarte las opciones. La consulta no tiene costo.",
  },
  {
    question: "¿Qué documentación necesito?",
    answer:
      "Con tus datos de contacto alcanza para empezar. Después te indicamos la documentación según el tipo de seguro.",
  },
] as const;

export const insuranceTypes = ["Automotor", "Hogar", "Comercio", "Vida"] as const;
