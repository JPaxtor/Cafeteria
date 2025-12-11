// src/components/react/InteractiveMenu.jsx
import React, { useState } from "react";
import { menuCategories } from "../../data/menu";
import ProductGridItem from "./ProductGridItem";

const MenuItem = ({ item }) => (
  <div className="flex items-center space-x-4 p-4 rounded-lg bg-white shadow-md hover:shadow-lg transition duration-300 border border-gray-100">
    {/* Círculo de Imagen CORREGIDO */}
    <div className="flex-shrink-0 w-24 h-24 rounded-full bg-coffee-light flex items-center justify-center overflow-hidden">
      <img
        src={item.image}
        alt={`Imagen de ${item.name}`}
        loading="lazy"
        className="w-full h-full object-cover" // Clases para asegurar que la imagen cubra el círculo
      />
    </div>

    <div className="flex-grow">
      <div className="flex justify-between items-start">
        <h3 className="text-lg font-bold text-text-base">{item.name}</h3>
        <span className="text-xl font-extrabold text-primary ml-4 flex-shrink-0">
          {item.price}
        </span>
      </div>

      <p className="text-gray-600 text-sm mt-1">{item.description}</p>

      <div className="flex flex-wrap gap-1 mt-2">
        {item.tags.map((tag, index) => (
          <span
            key={index}
            className={`px-2 py-0.5 text-xs font-medium rounded-full ${
              tag === "Popular"
                ? "bg-coffee-light text-coffee-dark"
                : tag.includes("Vegano")
                ? "bg-green-100 text-green-700"
                : tag.includes("Sin Gluten")
                ? "bg-yellow-100 text-yellow-700"
                : ""
            }`}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  </div>
);

const InteractiveMenu = () => {
  const [activeCategorySlug, setActiveCategorySlug] = useState(
    menuCategories[0].slug
  );
  const [isNavOpen, setIsNavOpen] = useState(true); // Para el colapso en desktop

  // NUEVO ESTADO: Controla el dropdown en móvil
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const activeCategory = menuCategories.find(
    (cat) => cat.slug === activeCategorySlug
  );

  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);
  };

  const handleCategoryChange = (slug) => {
    setActiveCategorySlug(slug);
    setIsDropdownOpen(false); // Cierra el dropdown al seleccionar
  };

  return (
    <div className="flex flex-col lg:flex-row">
      {/* ========================================================= */}
      {/* 1. NAVEGACIÓN DESKTOP (Barra lateral fija, oculta en móvil) */}
      {/* ========================================================= */}
      <nav
        className={`
                    fixed top-0 left-0 bottom-0 h-screen w-[280px] flex-shrink-0 
                    bg-sidebar-dark text-sidebar-text p-6 z-40
                    transition-transform duration-300 ease-in-out transform 
                    ${isNavOpen ? "translate-x-0" : "-translate-x-full"} 
                    hidden lg:block /* <--- CLAVE: Ocultar en móvil */
                `}
      >
        <div className="pt-20">
          <h2 className="text-2xl font-bold mb-8 text-white border-b border-gray-700 pb-3">
            Menú
          </h2>

          {menuCategories.map((category) => (
            <div key={category.slug} className="mb-2">
              <button
                onClick={() => handleCategoryChange(category.slug)}
                className={`w-full text-left flex items-center space-x-3 text-lg font-medium transition duration-300 p-3 rounded-lg 
                                    ${
                                      activeCategorySlug === category.slug
                                        ? "bg-primary text-white font-bold shadow-md"
                                        : "text-sidebar-text hover:bg-gray-800"
                                    }`}
              >
                <span className="text-2xl">{category.icon}</span>
                <span>{category.name}</span>
              </button>
            </div>
          ))}

          <p className="mt-8 text-xs text-gray-500 italic">
            Precios sujetos a cambio.
          </p>
        </div>
      </nav>

      {/* Botón Flotante (Desktop) */}
      <button
        onClick={toggleNav}
        className={`
                    fixed top-20 bg-coffee-dark text-white p-2 rounded-r-lg shadow-xl 
                    hover:bg-primary transition duration-300 z-50
                    ${isNavOpen ? "left-[280px]" : "left-0"} 
                    transform transition-all duration-300 ease-in-out
                    hidden lg:block
                `}
        aria-label={isNavOpen ? "Ocultar menú lateral" : "Mostrar menú lateral"}
      >
        <svg
          className={`w-6 h-6 transform transition-transform duration-300 ${
            isNavOpen ? "rotate-180" : "rotate-0"
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M15 19l-7-7 7-7"
          ></path>
        </svg>
      </button>

      {/* ========================================================= */}
      {/* 2. NAVEGACIÓN MÓVIL (Dropdown) */}
      {/* ========================================================= */}
      <div className="lg:hidden w-full sticky top-[68px] z-30 bg-bg-base shadow-md">
        <button
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="w-full flex justify-between items-center p-4 border border-gray-300 bg-white rounded-md text-text-base font-semibold"
        >
          <span className="flex items-center space-x-2">
            <span className="text-xl">{activeCategory?.icon}</span>
            <span>{activeCategory?.name || "Seleccionar Categoría"}</span>
          </span>
          {/* Icono de flecha para indicar si está abierto/cerrado */}
          <svg
            className={`w-5 h-5 transition-transform duration-300 ${
              isDropdownOpen ? "rotate-180" : "rotate-0"
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 9l-7 7-7-7"
            ></path>
          </svg>
        </button>

        {/* Contenido del Dropdown */}
        {isDropdownOpen && (
          <div className="absolute w-full mt-1 bg-white border border-gray-300 rounded-md shadow-xl max-h-64 overflow-y-auto z-40">
            {menuCategories.map((category) => (
              <button
                key={category.slug}
                onClick={() => handleCategoryChange(category.slug)}
                className={`w-full text-left flex items-center space-x-3 text-lg p-3 transition duration-300 
                                    ${
                                      activeCategorySlug === category.slug
                                        ? "bg-coffee-light text-coffee-dark font-bold"
                                        : "text-text-base hover:bg-gray-50"
                                    }`}
              >
                <span className="text-xl">{category.icon}</span>
                <span>{category.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 3. Contenedor de Contenido Principal (Productos) */}
      <div
        className={`
                    w-full p-4 sm:p-6 lg:p-8 
                    transition-all duration-300 ease-in-out
                    ${isNavOpen ? "lg:ml-[280px]" : "lg:ml-0"} 
                `}
      >
        {/* Asegura que haya padding debajo del dropdown en móvil */}
        <div className="pt-2 lg:pt-0">
          {activeCategory && (
            <section className="min-h-screen">
              <div className="mb-10 pt-4">
                <h1 className="text-4xl font-extrabold text-text-base mb-2 lg:hidden">
                  Menú
                </h1>
              </div>

              <div className="mb-6 pb-2 border-b-2 border-primary">
                <h2 className="text-3xl font-extrabold text-text-base animate-fade-in">
                  {activeCategory.icon} {activeCategory.name}
                </h2>
                <p className="text-gray-500 mt-1">
                  {activeCategory.description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {activeCategory.items.map((item, index) => (
                  <MenuItem key={item.name + index} item={item} />
                ))}
              </div>
            </section>
          )}

          <div className="p-6 bg-yellow-50 border-l-4 border-yellow-400 text-yellow-800 rounded-lg mt-10">
            <h3 className="font-bold">Nota sobre Dieta:</h3>
            <p className="text-sm">
              Ofrecemos alternativas de leche (almendra, avena, soya) y opciones
              sin gluten y veganas marcadas en el menú. Pregunta a tu barista.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveMenu;
