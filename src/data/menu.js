// src/data/menu.js

export const menuCategories = [
  {
    name: "Café Caliente",
    slug: "hot-coffee",
    icon: "",
    description: "Nuestra selección premium, elaborada con granos de origen.",
    items: [
      {
        name: "Espresso",
        price: "Q15.00",
        description: "Doble shot, puro sabor.",
        image: "/assets/menu/espresso.webp",
        tags: [],
      },
      {
        name: "Americano",
        price: "Q18.00",
        description: "Clásico y equilibrado.",
        image: "/assets/menu/americano.webp",
        tags: [],
      },
      {
        name: "Capuccino",
        price: "Q25.00",
        description: "Espuma densa y cremosa.",
        image: "/assets/menu/cappuccino.webp",
        tags: ["Popular"],
      },
      {
        name: "Latte de Vainilla",
        price: "Q28.00",
        description: "Toque dulce y suave.",
        image: "/assets/menu/latte.webp",
        tags: ["Vegano (opcional)"],
      },
    ],
  },
  {
    name: "Café Frío y Bebidas Heladas",
    slug: "iced-drinks",
    icon: "",
    description: "Refrescantes y energizantes, perfectos para el calor.",
    items: [
      {
        name: "Latte Helado de Caramelo",
        price: "Q30.00",
        description: "El favorito: cremoso y dulce.",
        image: "/assets/menu/iced-caramel.webp",
        tags: ["Popular"],
      },
      {
        name: "Cold Brew",
        price: "Q28.00",
        description: "Infusión lenta, sabor intenso y bajo en acidez.",
        image: "/assets/menu/cold-brew.webp",
        tags: [],
      },
      {
        name: "Iced Tea de Frutos Rojos",
        price: "Q22.00",
        description: "Natural y antioxidante.",
        image: "/assets/menu/iced-tea.webp",
        tags: ["Vegano"],
      },
    ],
  },
  {
    name: "Repostería Artesanal",
    slug: "bakery",
    icon: "",
    description: "Hecha en casa diariamente. ¡No te quedes sin probar!",
    items: [
      {
        name: "Croissant de Mantequilla",
        price: "Q15.00",
        description: "Fresco y hojaldrado.",
        image: "/assets/menu/croissant.webp",
        tags: ["Sin Gluten (opcional)"],
      },
      {
        name: "Tarta de Queso",
        price: "Q32.00",
        description: "Receta de la abuela, con base de galleta.",
        image: "/assets/menu/cheesecake.webp",
        tags: ["Popular"],
      },
      {
        name: "Muffin de Chocolate",
        price: "Q20.00",
        description: "Húmedo, con chispas de chocolate belga.",
        image: "/assets/menu/muffin.webp",
        tags: [],
      },
    ],
  },
  {
    name: "Comidas Ligeras / Refacciones",
    slug: "food",
    icon: "",
    description: "Opciones saladas para acompañar tu café o almorzar.",
    items: [
      {
        name: "Tostada de Aguacate",
        price: "Q45.00",
        description: "Pan artesanal, aguacate fresco y semillas.",
        image: "/assets/menu/avocado-toast.webp",
        tags: ["Vegano"],
      },
      {
        name: "Sándwich Caprese",
        price: "Q55.00",
        description: "Tomate, mozzarella, pesto en pan ciabatta.",
        image: "/assets/menu/caprese.webp",
        tags: [],
      },
    ],
  },
];
