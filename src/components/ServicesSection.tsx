import React from 'react';
import { Ship, Plane, Truck, Warehouse, FileText, HeadphonesIcon, Shield, Clock } from 'lucide-react';

const ServicesSection = () => {
  const services = [
    {
      icon: <FileText className="w-12 h-12" />,
      title: 'Transit Douanier',
      description: 'Dédouanement rapide et sécurisé de vos marchandises avec notre expertise réglementaire.',
      features: ['Formalités douanières', 'Déclarations en douane', 'Conseils réglementaires', 'Suivi en temps réel'],
      color: 'from-blue-600 to-blue-700'
    },
    {
      icon: <Ship className="w-12 h-12" />,
      title: 'Import / Export',
      description: 'Accompagnement complet pour vos opérations commerciales internationales.',
      features: ['Sourcing international', 'Négociation commerciale', 'Sécurisation des paiements', 'Gestion documentaire'],
      color: 'from-green-600 to-green-700'
    },
    {
      icon: <Truck className="w-12 h-12" />,
      title: 'Transport & Logistique',
      description: 'Solutions multimodales adaptées à vos besoins : routier, maritime, aérien.',
      features: ['Transport routier', 'Fret maritime', 'Fret aérien', 'Logistique intégrée'],
      color: 'from-blue-700 to-green-600'
    },
    {
      icon: <Warehouse className="w-12 h-12" />,
      title: 'Entreposage',
      description: 'Plus de 5 000 m² d\'espaces de stockage sécurisés et climatisés.',
      features: ['Stockage sécurisé', 'Gestion des stocks', 'Préparation commandes', 'Distribution'],
      color: 'from-green-700 to-blue-600'
    },
    {
      icon: <HeadphonesIcon className="w-12 h-12" />,
      title: 'Conseil & Assistance',
      description: 'Expertise et accompagnement personnalisé pour optimiser vos flux logistiques.',
      features: ['Veille réglementaire', 'Optimisation des coûts', 'Formation équipes', 'Support 24/7'],
      color: 'from-blue-800 to-green-500'
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: 'Assurance & Sécurité',
      description: 'Protection complète de vos marchandises avec nos solutions d\'assurance.',
      features: ['Assurance transport', 'Tracking GPS', 'Sécurité renforcée', 'Garanties étendues'],
      color: 'from-green-800 to-blue-500'
    }
  ];

  const advantages = [
    {
      icon: <Clock className="w-8 h-8" />,
      title: 'Rapidité',
      description: 'Traitement express de vos demandes'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Sécurité',
      description: 'Protection optimale de vos marchandises'
    },
    {
      icon: <HeadphonesIcon className="w-8 h-8" />,
      title: 'Support 24/7',
      description: 'Assistance disponible en permanence'
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: 'Transparence',
      description: 'Suivi en temps réel de vos expéditions'
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">
            Nos Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Des solutions logistiques complètes et personnalisées pour accompagner 
            votre développement commercial international.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden"
            >
              <div className={`bg-gradient-to-br ${service.color} p-6 text-white`}>
                <div className="mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-blue-100 leading-relaxed">{service.description}</p>
              </div>
              
              <div className="p-6">
                <h4 className="font-semibold text-blue-900 mb-3">Prestations incluses :</h4>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-600">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3 flex-shrink-0"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Advantages */}
        <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-green-600 rounded-3xl p-12 text-white">
          <h3 className="text-3xl font-bold text-center mb-12">
            Pourquoi Choisir ELITRANS-CI ?
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {advantages.map((advantage, index) => (
              <div key={index} className="text-center">
                <div className="bg-white/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                  <div className="text-green-300">
                    {advantage.icon}
                  </div>
                </div>
                <h4 className="text-xl font-bold mb-2">{advantage.title}</h4>
                <p className="text-blue-100">{advantage.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-green-50 to-blue-50 p-12 rounded-3xl border border-green-100">
            <h3 className="text-3xl font-bold text-blue-900 mb-4">
              Besoin d'une Solution Personnalisée ?
            </h3>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Nos experts étudient vos besoins spécifiques et vous proposent 
              la solution logistique la plus adaptée.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#quote"
                className="bg-gradient-to-r from-green-600 to-green-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-green-700 hover:to-green-600 transition-all transform hover:scale-105 shadow-lg"
              >
                Demander un devis
              </a>
              <a
                href="#contact"
                className="bg-white text-blue-900 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-50 transition-colors border border-blue-200 shadow-lg"
              >
                Nous contacter
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;