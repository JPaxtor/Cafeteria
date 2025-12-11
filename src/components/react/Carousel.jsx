// src/components/react/Carousel.jsx
import React from "react";
import OfferCard from "./OfferCard";
import { offers } from "../../data/offers";

const Carousel = () => {
  const infiniteOffers = [...offers, ...offers];

  return (
    <div className="py-8 overflow-hidden bg-white/50 border-t border-b border-coffee-light">
      <h2 className="text-3xl font-bold text-center text-text-base mb-8">
        Nuestras Ofertas Destacadas
      </h2>

      <div className="w-full">
        <div className="marquee-content flex space-x-10 p-4 whitespace-nowrap">
          {infiniteOffers.map((offer, index) => (
            <div key={`${offer.id}-${index}`} className="flex-shrink-0 w-80">
              <OfferCard offer={offer} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Carousel;
