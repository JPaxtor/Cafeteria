// src/components/react/OfferCard.jsx
import React from "react";

const OfferCard = ({ offer }) => {
  return (
    <div className="flex-shrink-0 w-full sm:w-80 p-4 border border-coffee-light rounded-xl shadow-lg bg-white transition duration-300 hover:shadow-xl hover:scale-[1.02] cursor-pointer">
      <div className="w-full h-40 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
        <img
          src={offer.image} // ⬅️ Usamos la ruta del objeto 'offer'
          alt={`Imagen de la oferta: ${offer.title}`}
          className="w-full h-full object-cover" // Clases para que la imagen cubra el div contenedor
        />
      </div>

      {offer.isDaily && (
        <span className="inline-block bg-primary text-white text-xs font-semibold px-3 py-1 rounded-full mb-2">
          Oferta del Día
        </span>
      )}

      {/* ... (El resto del código es idéntico) */}

      <h3 className="text-xl font-bold text-text-base mb-1">{offer.title}</h3>
      <p className="text-sm text-gray-500 mb-3">{offer.description}</p>

      <div className="flex justify-between items-center">
        <span className="text-2xl font-extrabold text-coffee-dark">
          {offer.price}
        </span>
        <button className="bg-secondary text-white text-sm px-4 py-2 rounded-full hover:bg-coffee transition duration-300 shadow-md">
          Comprar
        </button>
      </div>
    </div>
  );
};

export default OfferCard;
