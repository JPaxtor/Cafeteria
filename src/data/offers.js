// src/data/offers.js

// Data de prueba para las ofertas del día
export const offers = [
  {
    id: 1,
    title: "Cappuccino Clásico + Croissant",
    description:
      "La combinación perfecta para empezar tu día. Válido solo hoy.",
    price: "Q35.00", // Precio de ejemplo
    image: "/assets/offers/offer-cappuccino.webp",
    isDaily: true,
  },
  {
    id: 2,
    title: "Tarta de Queso Artesanal",
    description:
      "Receta secreta de la casa con un toque de vainilla y frutos rojos.",
    price: "Q28.00",
    image: "/assets/offers/offer-cheesecake.webp",
    isDaily: false, // No es oferta del día, pero es destacada
  },
  {
    id: 3,
    title: "Latte Helado de Caramelo",
    description: "Refrescante, dulce y energizante. Pídelo en tamaño Grande.",
    price: "Q30.00",
    image: "/assets/offers/offer-latte.webp",
    isDaily: true,
  },
  {
    id: 4,
    title: "Desayuno Rey",
    description: "Huevos, tostadas de la casa, fruta y café de origen.",
    price: "Q45.00",
    image: "/assets/offers/offer-breakfast.webp",
    isDaily: false,
  },
];
