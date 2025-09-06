import React, { useState, useEffect } from 'react';
import { ChevronRight, Truck, Ship, Plane, Warehouse } from 'lucide-react';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      image: 'https://images.pexels.com/photos/1427107/pexels-photo-1427107.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
      title: 'Transport Maritime International',
      subtitle: 'Solutions logistiques pour vos expéditions mondiales'
    },
    {
      image: 'https://images.pexels.com/photos/906982/pexels-photo-906982.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
      title: 'Fret Aérien Rapide',
      subtitle: 'Livraisons express partout dans le monde'
    },
    {
      image: 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
      title: 'Transport Routier Sécurisé',
      subtitle: 'Votre marchandise en toute sécurité'
    },
    {
      image: 'https://images.pexels.com/photos/4481326/pexels-photo-4481326.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
      title: 'Entreposage Moderne',
      subtitle: '+5 000 m² de stockage sécurisé'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const stats = [
    { number: '500+', label: 'Clients Satisfaits' },
    { number: '14', label: 'Années d\'Expérience' },
    { number: '10K+', label: 'Expéditions Réussies' },
    { number: '5000', label: 'm² d\'Entreposage' }
  ];

  return (
    <section id="home" className="relative h-screen overflow-hidden">
      {/* Background Slider */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-blue-800/60 to-green-600/40"></div>
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
              Votre partenaire de confiance
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 animate-fade-in-delay">
              pour le transit, l'import-export et la logistique mondiale
            </p>
            
            {/* Key Points */}
            <div className="flex flex-wrap gap-6 mb-10 text-white animate-fade-in-delay-2">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                <span className="text-lg">Fiabilité</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                <span className="text-lg">Rapidité</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                <span className="text-lg">Sécurité</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                <span className="text-lg">Compétitivité</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-16 animate-fade-in-delay-3">
              <a
                href="#quote"
                className="bg-gradient-to-r from-green-600 to-green-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-green-700 hover:to-green-600 transition-all transform hover:scale-105 shadow-xl flex items-center justify-center group"
              >
                Demander un devis
                <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#services"
                className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/20 transition-all border border-white/30 flex items-center justify-center"
              >
                Découvrir nos services
              </a>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 animate-fade-in-delay-4">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2 animate-counter">
                    {stat.number}
                  </div>
                  <div className="text-blue-100 text-sm md:text-base">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Services Icons */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 hidden md:flex space-x-8">
        <div className="flex flex-col items-center text-white/80 hover:text-white transition-colors">
          <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-2">
            <Ship size={24} />
          </div>
          <span className="text-sm">Maritime</span>
        </div>
        <div className="flex flex-col items-center text-white/80 hover:text-white transition-colors">
          <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-2">
            <Plane size={24} />
          </div>
          <span className="text-sm">Aérien</span>
        </div>
        <div className="flex flex-col items-center text-white/80 hover:text-white transition-colors">
          <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-2">
            <Truck size={24} />
          </div>
          <span className="text-sm">Routier</span>
        </div>
        <div className="flex flex-col items-center text-white/80 hover:text-white transition-colors">
          <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-2">
            <Warehouse size={24} />
          </div>
          <span className="text-sm">Entreposage</span>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-6 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide ? 'bg-white' : 'bg-white/50'
            }`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;