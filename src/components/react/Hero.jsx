// src/components/react/Hero.jsx
import Carousel from "./Carousel";

const Hero = () => {
  return (
    // Sección principal con fondo base y padding, cubriendo toda la pantalla
    <section className="bg-bg-base pt-16 pb-12 sm:pt-24 sm:pb-16 min-h-[80vh] flex flex-col justify-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Título y Breve Introducción */}
        <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight text-text-base mb-4 animate-fade-in">
          <span className="block">La Realeza del Café</span>
          <span className="block text-primary transition duration-500 hover:text-secondary">
            en Cada Taza.
          </span>
        </h1>

        <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-600 sm:mt-5 sm:text-2xl animate-fade-in delay-200">
          Elaboramos el mejor café de especialidad y repostería artesanal, con
          ingredientes frescos y el toque mágico de la casa.
        </p>

        {/* Llamado a la Acción (CTA) */}
        <div className="mt-8 flex justify-center space-x-4 animate-fade-in delay-400">
          <a
            href="/menu"
            className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full shadow-lg text-white bg-coffee-dark hover:bg-primary transition duration-300 transform hover:scale-105"
          >
            Ver Menú
          </a>
          <a
            href="/sucursales" // Enlazamos a la página de sucursales que crearemos
            className="inline-flex items-center justify-center px-8 py-3 border border-coffee-dark text-base font-medium rounded-full text-coffee-dark bg-white hover:bg-coffee-light/30 transition duration-300"
          >
            Encuéntranos
          </a>
        </div>
      </div>

      {/* Carrusel de Ofertas */}
      <div className="max-w-7xl mx-auto mt-12 w-full">
        <Carousel />
      </div>
    </section>
  );
};

export default Hero;
