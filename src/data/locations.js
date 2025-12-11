// src/data/locations.js

export const locations = [
  {
    id: 1,
    name: "Sucursal Central (El Rey)",
    address: "Avenida Principal #123, Zona Centro",
    phone: "+52 55 1234 5678",
    email: "central@cafedereyes.com",
    mapQuery: "Avenida Principal 123, Zona Centro",
    hours: [
      { day: "Lunes - Viernes", time: "7:00 AM - 9:00 PM" },
      { day: "Sábados", time: "8:00 AM - 10:00 PM" },
      { day: "Domingos", time: "9:00 AM - 8:00 PM" },
    ],
    amenities: [
      "Wi-Fi de Alta Velocidad",
      "Terraza al Aire Libre",
      "Estacionamiento Propio",
    ],
  },
  {
    id: 2,
    name: "Sucursal Moderna (El Príncipe)",
    address: "Plaza Comercial, Local 45, Distrito Norte",
    phone: "+52 55 9876 5432",
    email: "moderna@cafedereyes.com",
    mapQuery: "Plaza Comercial, Distrito Norte",
    hours: [
      { day: "Lunes - Jueves", time: "8:00 AM - 8:00 PM" },
      { day: "Viernes - Sábados", time: "8:00 AM - 11:00 PM" },
      { day: "Domingos", time: "Cerrado" },
    ],
    amenities: ["Drive-Thru", "Zona de Coworking", "Pet Friendly"],
  },
];
