import React from 'react';
import { Calendar, ArrowRight, Truck, Award, Globe } from 'lucide-react';

const NewsSection = () => {
  const news = [
    {
      id: 1,
      title: 'Extension de notre réseau de partenaires en Afrique',
      excerpt: 'ELITRANS-CI renforce sa présence continentale avec de nouveaux partenariats stratégiques.',
      image: 'https://images.pexels.com/photos/8728382/pexels-photo-8728382.jpeg?auto=compress&cs=tinysrgb&w=800',
      date: '15 Mars 2025',
      category: 'Partenariats',
      icon: <Globe className="w-5 h-5" />
    },
    {
      id: 2,
      title: 'Nouveau service de transport express 48h',
      excerpt: 'Lancement de notre service premium pour les livraisons urgentes vers l\'Europe.',
      image: 'https://images.pexels.com/photos/906982/pexels-photo-906982.jpeg?auto=compress&cs=tinysrgb&w=800',
      date: '08 Mars 2025',
      category: 'Services',
      icon: <Truck className="w-5 h-5" />
    },
    {
      id: 3,
      title: 'Certification ISO 14001 obtenue',
      excerpt: 'Notre engagement environnemental reconnu par la certification management environnemental.',
      image: 'https://images.pexels.com/photos/4481326/pexels-photo-4481326.jpeg?auto=compress&cs=tinysrgb&w=800',
      date: '28 Février 2025',
      category: 'Certifications',
      icon: <Award className="w-5 h-5" />
    }
  ];

  const achievements = [
    {
      title: 'Partenariat avec DHL Express',
      description: 'Accord de distribution exclusive pour la région',
      image: 'https://images.pexels.com/photos/4481942/pexels-photo-4481942.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      title: 'Expansion de nos entrepôts',
      description: 'Inauguration de 2000m² supplémentaires',
      image: 'https://images.pexels.com/photos/4481326/pexels-photo-4481326.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      title: 'Prix Excellence Logistique 2024',
      description: 'Récompensés pour notre innovation',
      image: 'https://images.pexels.com/photos/8728380/pexels-photo-8728380.jpeg?auto=compress&cs=tinysrgb&w=600'
    }
  ];

  const tips = [
    {
      title: 'Optimiser vos coûts de transport',
      points: ['Consolidation des envois', 'Choix du bon Incoterm', 'Planification anticipée']
    },
    {
      title: 'Réussir vos formalités douanières',
      points: ['Documentation complète', 'Classification tarifaire', 'Respect des délais']
    },
    {
      title: 'Sécuriser vos expéditions',
      points: ['Emballage adapté', 'Assurance transport', 'Suivi en temps réel']
    }
  ];

  return (
    <section id="news" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">
            Actualités & Réalisations
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Suivez nos dernières actualités, nos réalisations marquantes et découvrez 
            nos conseils d'experts pour optimiser votre logistique.
          </p>
        </div>

        {/* Latest News */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-blue-900 mb-8">Dernières Actualités</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {news.map((article) => (
              <article
                key={article.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2 overflow-hidden group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-gradient-to-r from-blue-600 to-green-600 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
                    {article.icon}
                    <span className="ml-2">{article.category}</span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center text-gray-500 text-sm mb-3">
                    <Calendar className="w-4 h-4 mr-2" />
                    {article.date}
                  </div>
                  
                  <h4 className="text-xl font-bold text-blue-900 mb-3 group-hover:text-green-600 transition-colors">
                    {article.title}
                  </h4>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {article.excerpt}
                  </p>
                  
                  <button className="flex items-center text-green-600 font-semibold hover:text-green-700 transition-colors group">
                    Lire la suite
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-blue-900 mb-8">Nos Réalisations</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all group"
              >
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={achievement.image}
                    alt={achievement.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent"></div>
                </div>
                
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h4 className="text-lg font-bold mb-2">{achievement.title}</h4>
                  <p className="text-blue-100 text-sm">{achievement.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Expert Tips */}
        <div className="bg-white rounded-3xl p-12 shadow-lg">
          <h3 className="text-3xl font-bold text-blue-900 mb-8 text-center">
            Conseils d'Experts
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {tips.map((tip, index) => (
              <div key={index} className="text-center">
                <div className="bg-gradient-to-br from-green-100 to-blue-100 p-6 rounded-2xl">
                  <h4 className="text-xl font-bold text-blue-900 mb-4">{tip.title}</h4>
                  <ul className="space-y-3 text-gray-600">
                    {tip.points.map((point, pointIndex) => (
                      <li key={pointIndex} className="flex items-center justify-center">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-3 flex-shrink-0"></div>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <button className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-8 py-3 rounded-full font-semibold hover:from-blue-700 hover:to-green-700 transition-all transform hover:scale-105 shadow-lg">
              Plus de conseils
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;