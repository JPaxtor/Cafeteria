// src/components/react/ProductGridItem.jsx
import React from "react";

const ProductGridItem = ({ item }) => {
  return (
    <div className="flex items-center space-x-4 p-4 rounded-lg bg-white shadow-md hover:shadow-lg transition duration-300 border border-gray-100">
      {/* Círculo de Imagen */}
      <div className="flex-shrink-0 w-24 h-24 rounded-full bg-coffee-light flex items-center justify-center overflow-hidden">
        <p className="text-coffee-dark text-xs font-semibold p-2 text-center">
          IMAGEN: {item.name}
        </p>
      </div>

      {/* Detalles del Producto */}
      <div className="flex-grow">
        <div className="flex justify-between items-start">
          <h3 className="text-lg font-bold text-text-base">{item.name}</h3>
          <span className="text-xl font-extrabold text-primary ml-4 flex-shrink-0">
            {item.price}
          </span>
        </div>

        <p className="text-gray-600 text-sm mt-1">{item.description}</p>

        {/* Etiquetas (Tags) */}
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
};

export default ProductGridItem;
