import React from 'react';
import { useShop } from '../context/ShopContext';
import { Sparkle } from '@phosphor-icons/react';

export const Hero: React.FC = () => {
  const { setCurrentPage } = useShop();

  const collageImages = [
    {
      src: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=400",
      alt: "Linen rack selection"
    },
    {
      src: "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?q=80&w=400",
      alt: "Beige overcoat detail"
    },
    {
      src: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=400",
      alt: "Navy cashmere knitwear"
    },
    {
      src: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=400",
      alt: "Terracotta wrap model"
    }
  ];

  return (
    <section className="relative w-full overflow-hidden bg-[#1D2521] text-white">
      {/* Background Image with warm overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20 pointer-events-none"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1600')` 
        }}
      />
      {/* Dark radial gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-[#1D2521]/90 to-[#1D2521] pointer-events-none" />
      
      {/* Editorial Content Layout */}
      <div className="mx-auto max-w-[1200px] px-4 pt-16 pb-24 md:pt-24 md:pb-36 relative z-10 flex flex-col items-center text-center">
        {/* Welcome Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold uppercase tracking-widest mb-8">
          <Sparkle size={12} weight="fill" className="text-terracotta" />
          <span>Welcome to Malli &amp; Co.</span>
        </div>

        {/* Big Serif Heading */}
        <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight uppercase leading-[1.1] max-w-4xl mb-6">
          <span className="text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.5)]">Discover Your</span> <br />
          <span className="italic font-normal text-secondary drop-shadow-[0_4px_16px_rgba(0,0,0,0.4)]">Signature Style</span>
        </h1>

        {/* Subtext */}
        <p className="text-sm sm:text-base md:text-lg text-secondary/80 max-w-xl font-light leading-relaxed mb-10">
          A careful curation of pure organic linen, soft Mongolian cashmere, and natural fibers tailored for an intentional, slow-fashion lifestyle.
        </p>

        {/* Rounded CTA Button */}
        <button
          onClick={() => setCurrentPage('shop')}
          className="bg-white text-neutral-dark hover:bg-secondary hover:scale-105 active:scale-95 transition-all duration-200 font-semibold text-sm px-10 py-4 rounded-full shadow-lg flex items-center gap-2 mb-16"
        >
          <span>Shop now</span>
          <span>&rarr;</span>
        </button>

        {/* Collage of Floating Editorial Cards */}
        <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 max-w-5xl">
          {collageImages.map((img, index) => (
            <div
              key={index}
              className={`relative bg-white/5 border border-white/10 p-2.5 rounded-card shadow-lg group hover:-translate-y-2 transition-transform duration-300 ${
                index % 2 === 1 ? 'translate-y-4 md:translate-y-6' : ''
              }`}
            >
              <div className="w-full aspect-[3/4] overflow-hidden rounded-md">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
