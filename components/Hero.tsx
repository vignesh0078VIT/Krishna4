import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="relative bg-stone-900 overflow-hidden">
      <div className="absolute inset-0">
        <img
          className="w-full h-full object-cover opacity-40"
          src="https://images.unsplash.com/photo-1556910103-1c02745a30bf?auto=format&fit=crop&q=80&w=1920"
          alt="Modern Kitchen"
        />
      </div>
      <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Elevate Your <span className="text-amber-500">Culinary Art</span>
        </h1>
        <p className="mt-6 text-xl text-stone-300 max-w-3xl">
          Discover premium kitchenware crafted for performance and elegance. From traditional copper bottoms to modern smart appliances, Krishna Industries brings professional quality to your home.
        </p>
        <div className="mt-10">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-amber-600 border border-transparent rounded-full px-8 py-3 text-base font-medium text-white hover:bg-amber-700 md:py-4 md:text-lg md:px-10 transition-transform hover:scale-105 shadow-xl"
          >
            Shop Collection <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </div>
  );
};
