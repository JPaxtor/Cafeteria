// src/components/react/MobileMenu.jsx
import React from "react";

// Opciones de navegación (deben coincidir con las definidas en Header.astro)
const navItems = [
  { name: "Inicio", href: "/" },
  { name: "Menú", href: "/menu" },
  { name: "Quiénes Somos", href: "/nosotros" },
  { name: "Sucursales", href: "/sucursales" },
  { name: "Galería", href: "/galeria" },
];

const MobileMenu = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Overlay Oscuro (Fondo) */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 lg:hidden"
          onClick={onClose} // Cierra al hacer clic fuera del menú
        ></div>
      )}

      {/* Panel Lateral del Menú */}
      <div
        className={`
                    fixed top-0 right-0 h-full w-64 bg-white shadow-2xl z-50 
                    transform transition-transform duration-300 ease-in-out lg:hidden
                    ${isOpen ? "translate-x-0" : "translate-x-full"}
                `}
      >
        {/* Cabecera del Menú Móvil */}
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h3 className="text-xl font-bold text-coffee-dark">Navegación</h3>
          <button
            onClick={onClose}
            className="text-text-base hover:text-coffee-dark transition"
          >
            {/* Icono de Cerrar (X) */}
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
                d="M6 18L18 6M6 6l12 12"
              ></path>
            </svg>
          </button>
        </div>

        {/* Lista de Enlaces */}
        <nav className="p-6 space-y-2">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={onClose} // Cierra al seleccionar un enlace
              className="block text-lg font-medium text-text-base hover:text-primary transition duration-300 p-2 rounded-lg hover:bg-coffee-light/20"
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* CTA en el Menú Móvil */}
        <div className="p-6">
          <a
            href="/menu"
            onClick={onClose}
            className="block text-center bg-coffee-dark text-white px-4 py-2 rounded-full font-medium hover:bg-coffee transition duration-300 shadow-lg"
          >
            Ver Menú
          </a>
        </div>
      </div>
    </>
  );
};

export default MobileMenu;
