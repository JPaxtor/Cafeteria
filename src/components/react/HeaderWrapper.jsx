// src/components/react/HeaderWrapper.jsx
import React, { useState } from "react";
import MobileMenu from "./MobileMenu"; // Importamos el menú móvil

// Opciones de navegación (las mismas que usaremos en desktop)
const navItems = [
  { name: "Inicio", href: "/" },
  { name: "Menú", href: "/menu" },
  { name: "Quiénes Somos", href: "/nosotros" },
  { name: "Sucursales", href: "/sucursales" },
  { name: "Galería", href: "/galeria" },
];

const LOGO_PATH = "/assets/logo.svg";

const HeaderWrapper = () => {
  // Estado para controlar la apertura/cierre del menú móvil
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center py-4">
        {/* Logo y Nombre de la Marca */}
        <a href="/" className="flex items-center space-x-2 group">
          <img
            src={LOGO_PATH}
            alt="Logo Café de Reyes"
            className="h-8 w-auto text-coffee-dark"
          />
          <span className="text-xl font-bold tracking-wider text-text-base group-hover:text-coffee transition duration-300">
            Café de Reyes
          </span>
        </a>

        {/* Navegación Principal (Desktop) */}
        <div className="hidden md:flex space-x-6">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-text-base hover:text-coffee transition duration-300 relative group"
            >
              {item.name}
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-coffee-dark scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-in-out"></span>
            </a>
          ))}
        </div>

        {/* Botón de Acción Claro (CTA) */}
        <div className="hidden md:block">
          <a
            href="/menu"
            className="bg-coffee-dark text-white px-4 py-2 rounded-full font-medium hover:bg-coffee transition duration-300 shadow-lg"
          >
            Ver Menú
          </a>
        </div>

        {/* Botón de Menú Móvil (Hamburguesa) - LÓGICA AQUÍ */}
        <button
          className="md:hidden text-text-base hover:text-coffee-dark"
          onClick={() => setIsMenuOpen(true)} // Abre el menú
          aria-label="Abrir menú móvil"
        >
          {/* Icono de Hamburguesa */}
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16m-7 6h7"
            ></path>
          </svg>
        </button>
      </nav>

      {/* Componente del Menú Móvil */}
      <MobileMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)} // Función para cerrar
      />
    </header>
  );
};

export default HeaderWrapper;
