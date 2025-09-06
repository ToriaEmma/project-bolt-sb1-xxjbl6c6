import React from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageSquare } from 'lucide-react';

const ContactSection = () => {
  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Siège Social',
      details: ['Zone Portuaire, Port-Bouët', 'Abidjan, Côte d\'Ivoire'],
      color: 'text-blue-600'
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Téléphone',
      details: ['+225 XX XX XX XX', '+225 YY YY YY YY'],
      color: 'text-green-600'
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email',
      details: ['contact@elitrans-ci.com', 'commercial@elitrans-ci.com'],
      color: 'text-blue-600'
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Horaires',
      details: ['Lun - Ven: 07h00 - 18h00', 'Sam: 07h00 - 13h00'],
      color: 'text-green-600'
    }
  ];

  const offices = [
    {
      name: 'Bureau Principal',
      address: 'Zone Portuaire, Port-Bouët',
      phone: '+225 XX XX XX XX',
      services: 'Transit, Import/Export, Conseil'
    },
    {
      name: 'Entrepôt Principal',
      address: 'Zone Industrielle, Yopougon',
      phone: '+225 YY YY YY YY',
      services: 'Stockage, Distribution, Logistique'
    },
    {
      name: 'Bureau Commercial',
      address: 'Plateau, Centre d\'affaires',
      phone: '+225 ZZ ZZ ZZ ZZ',
      services: 'Développement commercial, Partenariats'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-blue-50 to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">
            Contactez-Nous
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Notre équipe d'experts est à votre disposition pour étudier vos besoins 
            et vous proposer les meilleures solutions logistiques.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <div className="flex items-center mb-6">
              <MessageSquare className="w-8 h-8 text-green-600 mr-3" />
              <h3 className="text-2xl font-bold text-blue-900">Envoyez-nous un message</h3>
            </div>
            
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
                    Entreprise
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    placeholder="Nom de votre entreprise"
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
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
              </div>
              
              <div>
                <label className="block text-sm font-medium text-blue-900 mb-2">
                  Sujet *
                </label>
                <select 
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                >
                  <option value="">Sélectionnez un sujet</option>
                  <option value="devis">Demande de devis</option>
                  <option value="transit">Transit douanier</option>
                  <option value="transport">Transport & logistique</option>
                  <option value="entreposage">Entreposage</option>
                  <option value="conseil">Conseil & assistance</option>
                  <option value="partenariat">Partenariat</option>
                  <option value="autre">Autre</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-blue-900 mb-2">
                  Message *
                </label>
                <textarea
                  rows={5}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all resize-none"
                  placeholder="Décrivez votre projet, vos besoins ou posez-nous vos questions..."
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-green-600 to-green-500 text-white py-4 rounded-full text-lg font-semibold hover:from-green-700 hover:to-green-600 transition-all transform hover:scale-105 shadow-lg flex items-center justify-center group"
              >
                Envoyer le message
                <Send className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
                >
                  <div className={`${info.color} mb-3`}>
                    {info.icon}
                  </div>
                  <h4 className="text-lg font-bold text-blue-900 mb-2">{info.title}</h4>
                  <div className="space-y-1">
                    {info.details.map((detail, detailIndex) => (
                      <p key={detailIndex} className="text-gray-600 text-sm">
                        {detail}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Offices */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-blue-900 mb-6">Nos Bureaux</h3>
              <div className="space-y-6">
                {offices.map((office, index) => (
                  <div
                    key={index}
                    className="border-l-4 border-green-500 pl-4 hover:bg-gray-50 p-3 rounded-r-lg transition-colors"
                  >
                    <h4 className="font-bold text-blue-900 mb-1">{office.name}</h4>
                    <p className="text-gray-600 text-sm mb-1">{office.address}</p>
                    <p className="text-green-600 text-sm font-medium mb-1">{office.phone}</p>
                    <p className="text-gray-500 text-xs">{office.services}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-blue-900 mb-6">Localisation</h3>
              <div className="bg-gradient-to-br from-blue-100 to-green-100 h-64 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                  <p className="text-blue-900 font-semibold">Carte Interactive</p>
                  <p className="text-gray-600 text-sm">Zone Portuaire, Port-Bouët, Abidjan</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="mt-16 bg-gradient-to-r from-blue-900 to-green-600 rounded-3xl p-12 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">Urgence 24h/7j</h3>
          <p className="text-xl text-blue-100 mb-6">
            Pour toute urgence logistique, notre équipe d'astreinte est disponible
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="flex items-center bg-white/10 px-6 py-3 rounded-full backdrop-blur-sm">
              <Phone className="w-5 h-5 mr-3" />
              <span className="font-semibold">+225 XX XX XX XX</span>
            </div>
            <div className="flex items-center bg-white/10 px-6 py-3 rounded-full backdrop-blur-sm">
              <Mail className="w-5 h-5 mr-3" />
              <span className="font-semibold">urgence@elitrans-ci.com</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;