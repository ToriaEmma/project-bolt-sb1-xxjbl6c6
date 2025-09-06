import React from 'react';
import { MapPin, Phone, Mail, Facebook, Linkedin, Twitter, ChevronRight, Award, Shield, Globe } from 'lucide-react';

const Footer = () => {
  const services = [
    'Transit Douanier',
    'Import / Export',
    'Transport Maritime',
    'Transport Aérien',
    'Transport Routier',
    'Entreposage'
  ];

  const quickLinks = [
    { name: 'À propos', href: '#about' },
    { name: 'Nos services', href: '#services' },
    { name: 'Actualités', href: '#news' },
    { name: 'Recrutement', href: '#recruitment' },
    { name: 'Contact', href: '#contact' },
    { name: 'Devis gratuit', href: '#quote' }
  ];

  const legalLinks = [
    'Mentions légales',
    'Politique de confidentialité',
    'Conditions générales',
    'FAQ'
  ];

  const partners = [
    { name: 'DHL Express', logo: '🚚' },
    { name: 'Maersk Line', logo: '🚢' },
    { name: 'Air France Cargo', logo: '✈️' },
    { name: 'Port Autonome', logo: '⚓' }
  ];

  const certifications = [
    { name: 'ISO 9001', icon: <Award className="w-6 h-6" /> },
    { name: 'IATA Agent', icon: <Globe className="w-6 h-6" /> },
    { name: 'Douanes CI', icon: <Shield className="w-6 h-6" /> }
  ];

  return (
    <footer className="bg-gradient-to-br from-blue-900 via-blue-800 to-green-600 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-white to-green-100 rounded-lg flex items-center justify-center">
                <span className="text-blue-900 font-bold text-xl">E</span>
              </div>
              <div className="ml-3">
                <h3 className="text-2xl font-bold">ELITRANS-CI</h3>
                <p className="text-blue-100 text-sm">Transit & Logistique</p>
              </div>
            </div>
            
            <p className="text-blue-100 mb-6 leading-relaxed">
              Votre partenaire de confiance depuis 2011 pour tous vos besoins en 
              transit, logistique et commerce international.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center">
                <MapPin className="w-5 h-5 mr-3 text-green-300" />
                <span className="text-sm">Zone Portuaire, Port-Bouët, Abidjan</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-green-300" />
                <span className="text-sm">+225 XX XX XX XX</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-green-300" />
                <span className="text-sm">contact@elitrans-ci.com</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xl font-bold mb-6">Nos Services</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index} className="flex items-center group">
                  <ChevronRight className="w-4 h-4 mr-2 text-green-300 group-hover:translate-x-1 transition-transform" />
                  <a 
                    href="#services" 
                    className="text-blue-100 hover:text-white transition-colors text-sm"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-6">Liens Rapides</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index} className="flex items-center group">
                  <ChevronRight className="w-4 h-4 mr-2 text-green-300 group-hover:translate-x-1 transition-transform" />
                  <a 
                    href={link.href} 
                    className="text-blue-100 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            
            <div className="mt-8">
              <h5 className="font-semibold mb-4">Suivez-nous</h5>
              <div className="flex space-x-4">
                <a 
                  href="#" 
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all backdrop-blur-sm"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a 
                  href="#" 
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all backdrop-blur-sm"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a 
                  href="#" 
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all backdrop-blur-sm"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Certifications & Partners */}
          <div>
            <h4 className="text-xl font-bold mb-6">Certifications</h4>
            <div className="space-y-4 mb-8">
              {certifications.map((cert, index) => (
                <div key={index} className="flex items-center bg-white/10 p-3 rounded-lg backdrop-blur-sm">
                  <div className="text-green-300 mr-3">
                    {cert.icon}
                  </div>
                  <span className="font-medium">{cert.name}</span>
                </div>
              ))}
            </div>

            <h5 className="font-semibold mb-4">Partenaires</h5>
            <div className="grid grid-cols-2 gap-3">
              {partners.map((partner, index) => (
                <div key={index} className="bg-white/10 p-3 rounded-lg text-center backdrop-blur-sm">
                  <div className="text-2xl mb-1">{partner.logo}</div>
                  <span className="text-xs text-blue-100">{partner.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="border-t border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white/10 rounded-2xl p-8 backdrop-blur-sm">
            <div className="text-center md:text-left md:flex md:items-center md:justify-between">
              <div className="mb-6 md:mb-0">
                <h4 className="text-2xl font-bold mb-2">Restez informé</h4>
                <p className="text-blue-100">
                  Recevez nos actualités et conseils logistiques
                </p>
              </div>
              <div className="flex max-w-md mx-auto md:mx-0">
                <input
                  type="email"
                  placeholder="Votre adresse email"
                  className="flex-1 px-4 py-3 rounded-l-full bg-white/20 placeholder-blue-200 text-white border-0 focus:ring-2 focus:ring-white/50 backdrop-blur-sm"
                />
                <button className="bg-gradient-to-r from-green-500 to-green-400 px-6 py-3 rounded-r-full font-semibold hover:from-green-600 hover:to-green-500 transition-all">
                  S'abonner
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="md:flex md:items-center md:justify-between">
            <div className="text-center md:text-left">
              <p className="text-blue-100 text-sm">
                © 2025 ELITRANS-CI. Tous droits réservés.
              </p>
            </div>
            <div className="mt-4 md:mt-0 flex flex-wrap justify-center md:justify-end gap-6">
              {legalLinks.map((link, index) => (
                <a
                  key={index}
                  href="#"
                  className="text-blue-100 hover:text-white text-sm transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;