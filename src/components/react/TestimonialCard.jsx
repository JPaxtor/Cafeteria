// src/components/react/TestimonialCard.jsx
import React from "react";

// Componente simple para renderizar estrellas de rating
const StarRating = ({ rating }) => {
  const maxStars = 5;
  const stars = Array(maxStars)
    .fill(null)
    .map((_, index) => (
      <svg
        key={index}
        className={`w-5 h-5 ${
          index < rating ? "text-coffee" : "text-gray-300"
        }`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.968 6.046h6.38c.969 0 1.371 1.24.588 1.81l-5.185 3.774 1.968 6.046c.3.921-.755 1.688-1.543 1.118l-5.185-3.774-5.185 3.774c-.788.57-1.843-.197-1.543-1.118l1.968-6.046-5.185-3.774c-.783-.57-.381-1.81.588-1.81h6.38l1.968-6.046z" />
      </svg>
    ));
  return <div className="flex justify-center mb-3">{stars}</div>;
};

const TestimonialCard = ({ testimonial }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-coffee-light/50 h-full flex flex-col justify-between transition duration-300 hover:shadow-xl">
      <div>
        <StarRating rating={testimonial.rating} />
        <p className="italic text-gray-700 mb-4 line-clamp-4">
          "{testimonial.quote}"
        </p>
      </div>
      <div className="text-center pt-2 border-t border-gray-100">
        <p className="font-semibold text-coffee-dark">{testimonial.name}</p>
        <p className="text-sm text-gray-400">{testimonial.role}</p>
      </div>
    </div>
  );
};

export default TestimonialCard;
