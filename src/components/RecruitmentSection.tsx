import React from 'react';
import { Briefcase, MapPin, Clock, Users, ArrowRight, Award, TrendingUp } from 'lucide-react';

const RecruitmentSection = () => {
  const positions = [
    {
      title: 'Responsable Transit',
      location: 'Abidjan, Port-Bouët',
      type: 'CDI',
      experience: '3-5 ans',
      description: 'Gestion complète des opérations de transit douanier et supervision des équipes.',
      requirements: ['Bac+3 en commerce international', 'Expérience en transit', 'Maîtrise des procédures douanières'],
      salary: 'Selon profil'
    },
    {
      title: 'Commercial Export',
      location: 'Abidjan, Plateau',
      type: 'CDI',
      experience: '2-4 ans',
      description: 'Développement du portefeuille clients export et prospection commerciale.',
      requirements: ['Formation commerce/logistique', 'Expérience vente B2B', 'Anglais courant'],
      salary: 'Fixe + Commission'
    },
    {
      title: 'Agent de Transit Junior',
      location: 'Abidjan, Zone Portuaire',
      type: 'CDD/CDI',
      experience: 'Débutant accepté',
      description: 'Assistance dans les opérations quotidiennes de transit et formalités.',
      requirements: ['Bac+2 minimum', 'Rigueur et dynamisme', 'Sens du service client'],
      salary: 'Selon convention'
    },
    {
      title: 'Responsable Entrepôt',
      location: 'Abidjan, Zone Industrielle',
      type: 'CDI',
      experience: '3-6 ans',
      description: 'Management des équipes d\'entrepôt et optimisation des flux logistiques.',
      requirements: ['Formation logistique/supply chain', 'Leadership', 'Gestion des stocks'],
      salary: 'À négocier'
    }
  ];

  const benefits = [
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Formation Continue',
      description: 'Programmes de formation et perfectionnement'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Évolution de Carrière',
      description: 'Opportunités d\'avancement et mobilité interne'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Équipe Dynamique',
      description: 'Environnement de travail stimulant et collaboratif'
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: 'Avantages Sociaux',
      description: 'Assurance santé, primes, congés payés'
    }
  ];

  return (
    <section id="recruitment" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">
            Rejoignez Notre Équipe
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            ELITRANS-CI recrute des talents passionnés par la logistique et 
            l'international pour accompagner notre croissance.
          </p>
        </div>

        {/* Why Join Us */}
        <div className="mb-16">
          <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-green-600 rounded-3xl p-12 text-white">
            <h3 className="text-3xl font-bold text-center mb-12">
              Pourquoi Nous Rejoindre ?
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="text-center">
                  <div className="bg-white/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                    <div className="text-green-300">
                      {benefit.icon}
                    </div>
                  </div>
                  <h4 className="text-xl font-bold mb-3">{benefit.title}</h4>
                  <p className="text-blue-100">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Open Positions */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-blue-900 mb-8 text-center">
            Postes Disponibles
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {positions.map((position, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-all transform hover:-translate-y-2 hover:border-green-200"
              >
                <div className="flex items-start justify-between mb-4">
                  <h4 className="text-2xl font-bold text-blue-900">{position.title}</h4>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    position.type === 'CDI' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {position.type}
                  </span>
                </div>
                
                <div className="flex flex-wrap gap-4 mb-4 text-gray-600">
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span className="text-sm">{position.location}</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-2" />
                    <span className="text-sm">{position.experience}</span>
                  </div>
                  <div className="flex items-center">
                    <Briefcase className="w-4 h-4 mr-2" />
                    <span className="text-sm">{position.salary}</span>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {position.description}
                </p>
                
                <div className="mb-6">
                  <h5 className="font-semibold text-blue-900 mb-2">Profil recherché :</h5>
                  <ul className="space-y-1">
                    {position.requirements.map((req, reqIndex) => (
                      <li key={reqIndex} className="flex items-center text-gray-600 text-sm">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-3 flex-shrink-0"></div>
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <button className="w-full bg-gradient-to-r from-green-600 to-green-500 text-white py-3 rounded-full font-semibold hover:from-green-700 hover:to-green-600 transition-all flex items-center justify-center group">
                  Postuler maintenant
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Application Form */}
        <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-3xl p-12">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-3xl font-bold text-blue-900 mb-8 text-center">
              Candidature Spontanée
            </h3>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-blue-900 mb-2">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    placeholder="Votre nom complet"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-blue-900 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    placeholder="votre.email@exemple.com"
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-blue-900 mb-2">
                    Téléphone *
                  </label>
                  <input
                    type="tel"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    placeholder="+225 XX XX XX XX"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-blue-900 mb-2">
                    Poste souhaité
                  </label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all">
                    <option value="">Sélectionnez un poste</option>
                    <option value="transit">Responsable Transit</option>
                    <option value="commercial">Commercial Export</option>
                    <option value="agent">Agent de Transit</option>
                    <option value="entrepot">Responsable Entrepôt</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-blue-900 mb-2">
                  Message / Présentation
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all resize-none"
                  placeholder="Parlez-nous de votre expérience et de vos motivations..."
                ></textarea>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-blue-900 mb-2">
                  CV (PDF, DOC, DOCX)
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-green-500 transition-colors">
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    id="cv-upload"
                  />
                  <label
                    htmlFor="cv-upload"
                    className="cursor-pointer flex flex-col items-center"
                  >
                    <Briefcase className="w-12 h-12 text-gray-400 mb-4" />
                    <span className="text-gray-600">Cliquez pour télécharger votre CV</span>
                    <span className="text-sm text-gray-400 mt-1">Taille max: 5MB</span>
                  </label>
                </div>
              </div>
              
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-green-600 to-green-500 text-white py-4 rounded-full text-lg font-semibold hover:from-green-700 hover:to-green-600 transition-all transform hover:scale-105 shadow-lg"
              >
                Envoyer ma candidature
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RecruitmentSection;