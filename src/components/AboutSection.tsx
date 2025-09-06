import React from 'react';
import { Award, Users, Globe, Shield, Target, Eye, Heart } from 'lucide-react';

const AboutSection = () => {
  const timeline = [
    {
      year: '2011',
      title: 'Création d\'ELITRANS-CI',
      description: 'Début de nos activités de transit et logistique'
    },
    {
      year: '2015',
      title: 'Expansion des services',
      description: 'Développement de l\'import-export international'
    },
    {
      year: '2018',
      title: 'Modernisation',
      description: 'Agrandissement des entrepôts à 5000m²'
    },
    {
      year: '2025',
      title: 'Leadership régional',
      description: 'Plus de 500 clients et 10 000 expéditions'
    }
  ];

  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Notre Mission',
      description: 'Faciliter les échanges commerciaux internationaux en offrant des solutions logistiques innovantes et fiables.'
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: 'Notre Vision',
      description: 'Devenir le leader incontournable du transit et de la logistique en Afrique de l\'Ouest.'
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Nos Valeurs',
      description: 'Excellence, intégrité, innovation et engagement envers nos clients et partenaires.'
    }
  ];

  const certifications = [
    {
      title: 'Commissionnaire Agréé en Douane',
      description: 'Habilitation officielle pour les formalités douanières',
      icon: <Award className="w-8 h-8" />
    },
    {
      title: 'Certification ISO 9001',
      description: 'Management de la qualité certifié',
      icon: <Shield className="w-8 h-8" />
    },
    {
      title: 'Agrément IATA',
      description: 'Transport aérien international',
      icon: <Globe className="w-8 h-8" />
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">
            À Propos d'ELITRANS-CI
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Depuis 2011, nous accompagnons les entreprises dans leurs défis logistiques 
            avec expertise, fiabilité et innovation.
          </p>
        </div>

        {/* Mission, Vision, Valeurs */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {values.map((value, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2 border border-gray-100"
            >
              <div className="text-green-600 mb-4">{value.icon}</div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">{value.title}</h3>
              <p className="text-gray-600 leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-center text-blue-900 mb-12">
            Notre Parcours
          </h3>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-blue-600 to-green-600"></div>
            
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div
                  key={index}
                  className={`flex items-center ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                      <div className="text-2xl font-bold text-green-600 mb-2">
                        {item.year}
                      </div>
                      <h4 className="text-xl font-semibold text-blue-900 mb-2">
                        {item.title}
                      </h4>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                  
                  <div className="relative flex items-center justify-center w-8 h-8 bg-gradient-to-r from-blue-600 to-green-600 rounded-full border-4 border-white shadow-lg z-10">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div>
          <h3 className="text-3xl font-bold text-center text-blue-900 mb-12">
            Certifications & Agréments
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-900 to-blue-800 p-8 rounded-2xl text-white hover:from-blue-800 hover:to-green-600 transition-all transform hover:scale-105 shadow-xl"
              >
                <div className="text-green-400 mb-4">{cert.icon}</div>
                <h4 className="text-xl font-bold mb-3">{cert.title}</h4>
                <p className="text-blue-100">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Preview */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-blue-900 to-green-600 p-12 rounded-3xl text-white">
            <Users className="w-16 h-16 mx-auto mb-6 text-green-300" />
            <h3 className="text-3xl font-bold mb-4">Une Équipe d'Experts</h3>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8">
              Notre équipe de professionnels expérimentés vous accompagne à chaque étape 
              de vos opérations logistiques.
            </p>
            <button className="bg-white text-blue-900 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
              Rencontrer l'équipe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;