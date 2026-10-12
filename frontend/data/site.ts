export const whatsappHref = "https://wa.me/5493511234567";

export const contact = {
  phone: "+54 9 351 123 4567",
  phoneHref: "tel:+5493511234567",
  email: "info@speziasalde.com",
  city: "Córdoba, Argentina",
  street: "Av. Colón 445, Nueva Córdoba",
  hours: "Lunes a Viernes",
  hoursRange: "9:00 a 18:00 hs",
};

export const contactReasons = ["Comprar", "Vender", "Alquilar", "Seguro", "Otra consulta"] as const;

export const navItems = [
  { href: "/", label: "Inicio" },
  { href: "/propiedades", label: "Propiedades" },
  { href: "/seguros", label: "Seguros" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
] as const;
