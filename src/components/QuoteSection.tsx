import React, { useState } from 'react';
import { Calculator, Package, MapPin, Truck, Ship, Plane, Clock, ArrowRight } from 'lucide-react';

const QuoteSection = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    serviceType: '',
    transportMode: '',
    origin: '',
    destination: '',
    cargoType: '',
    weight: '',
    dimensions: '',
    urgency: '',
    contact: {
      name: '',
      company: '',
      email: '',
      phone: ''
    },
    additionalInfo: ''
  });

  const serviceTypes = [
    {
      id: 'import',
      title: 'Import',
      description: 'Importation de marchandises',
      icon: <Package className="w-6 h-6" />
    },
    {
      id: 'export',
      title: 'Export',
      description: 'Exportation de marchandises',
      icon: <Package className="w-6 h-6" />
    },
    {
      id: 'transit',
      title: 'Transit',
      description: 'Transit douanier uniquement',
      icon: <Truck className="w-6 h-6" />
    },
    {
      id: 'storage',
      title: 'Entreposage',
      description: 'Stockage et distribution',
      icon: <Package className="w-6 h-6" />
    }
  ];

  const transportModes = [
    {
      id: 'sea',
      title: 'Maritime',
      description: 'Transport par bateau',
      icon: <Ship className="w-8 h-8" />,
      delay: '15-45 jours',
      cost: 'Économique'
    },
    {
      id: 'air',
      title: 'Aérien',
      description: 'Transport par avion',
      icon: <Plane className="w-8 h-8" />,
      delay: '3-7 jours',
      cost: 'Express'
    },
    {
      id: 'road',
      title: 'Routier',
      description: 'Transport par route',
      icon: <Truck className="w-8 h-8" />,
      delay: '5-15 jours',
      cost: 'Flexible'
    }
  ];

  const handleInputChange = (field: string, value: string) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent as keyof typeof prev],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({ ...prev, [field]: value }));
    }
  };

  const nextStep = () => {
    if (step < 3) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <section id="quote" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <Calculator className="w-12 h-12 text-green-600" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">
            Demande de Devis
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Obtenez un devis personnalisé pour vos besoins en logistique et transport international.
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex items-center justify-center">
            {[1, 2, 3].map((stepNumber) => (
              <div key={stepNumber} className="flex items-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold ${
                  step >= stepNumber
                    ? 'bg-gradient-to-r from-green-600 to-green-500 text-white'
                    : 'bg-gray-200 text-gray-500'
                }`}>
                  {stepNumber}
                </div>
                {stepNumber < 3 && (
                  <div className={`w-16 h-1 mx-4 ${
                    step > stepNumber ? 'bg-green-500' : 'bg-gray-200'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-4 space-x-8 text-sm text-gray-600">
            <span className={step >= 1 ? 'text-green-600 font-semibold' : ''}>Service</span>
            <span className={step >= 2 ? 'text-green-600 font-semibold' : ''}>Détails</span>
            <span className={step >= 3 ? 'text-green-600 font-semibold' : ''}>Contact</span>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-3xl p-8 shadow-xl">
          {/* Step 1: Service Selection */}
          {step === 1 && (
            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-blue-900 mb-6 text-center">
                Quel service souhaitez-vous ?
              </h3>
              
              <div className="grid md:grid-cols-2 gap-4">
                {serviceTypes.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => handleInputChange('serviceType', service.id)}
                    className={`p-6 rounded-xl border-2 text-left transition-all transform hover:scale-105 ${
                      formData.serviceType === service.id
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-200 hover:border-green-300'
                    }`}
                  >
                    <div className="flex items-center mb-3">
                      <div className={`${formData.serviceType === service.id ? 'text-green-600' : 'text-gray-500'}`}>
                        {service.icon}
                      </div>
                      <h4 className="text-lg font-bold text-blue-900 ml-3">{service.title}</h4>
                    </div>
                    <p className="text-gray-600">{service.description}</p>
                  </button>
                ))}
              </div>

              <div>
                <h4 className="text-xl font-bold text-blue-900 mb-4">Mode de transport</h4>
                <div className="grid md:grid-cols-3 gap-4">
                  {transportModes.map((mode) => (
                    <button
                      key={mode.id}
                      onClick={() => handleInputChange('transportMode', mode.id)}
                      className={`p-6 rounded-xl border-2 text-center transition-all transform hover:scale-105 ${
                        formData.transportMode === mode.id
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 hover:border-green-300'
                      }`}
                    >
                      <div className={`mb-4 ${formData.transportMode === mode.id ? 'text-green-600' : 'text-gray-500'}`}>
                        {mode.icon}
                      </div>
                      <h5 className="text-lg font-bold text-blue-900 mb-2">{mode.title}</h5>
                      <p className="text-sm text-gray-600 mb-2">{mode.description}</p>
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>{mode.delay}</span>
                        <span>{mode.cost}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Cargo Details */}
          {step === 2 && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-blue-900 mb-6 text-center">
                Détails de votre marchandise
              </h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-blue-900 mb-2">
                    Origine *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.origin}
                    onChange={(e) => handleInputChange('origin', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    placeholder="Ville/Pays d'origine"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-blue-900 mb-2">
                    Destination *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.destination}
                    onChange={(e) => handleInputChange('destination', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    placeholder="Ville/Pays de destination"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-blue-900 mb-2">
                  Type de marchandise *
                </label>
                <select
                  required
                  value={formData.cargoType}
                  onChange={(e) => handleInputChange('cargoType', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                >
                  <option value="">Sélectionnez le type</option>
                  <option value="general">Marchandise générale</option>
                  <option value="food">Produits alimentaires</option>
                  <option value="chemicals">Produits chimiques</option>
                  <option value="machinery">Machines/Équipements</option>
                  <option value="textiles">Textiles</option>
                  <option value="electronics">Électronique</option>
                  <option value="pharmaceutical">Pharmaceutique</option>
                  <option value="other">Autre</option>
                </select>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-blue-900 mb-2">
                    Poids approximatif (kg) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.weight}
                    onChange={(e) => handleInputChange('weight', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    placeholder="ex: 1000 kg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-blue-900 mb-2">
                    Dimensions (L×l×H en cm)
                  </label>
                  <input
                    type="text"
                    value={formData.dimensions}
                    onChange={(e) => handleInputChange('dimensions', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    placeholder="ex: 120×80×100"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-blue-900 mb-2">
                  Urgence *
                </label>
                <div className="grid md:grid-cols-3 gap-4">
                  {['standard', 'urgent', 'express'].map((urgencyLevel) => (
                    <button
                      key={urgencyLevel}
                      onClick={() => handleInputChange('urgency', urgencyLevel)}
                      className={`p-4 rounded-xl border-2 text-center transition-all ${
                        formData.urgency === urgencyLevel
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 hover:border-green-300'
                      }`}
                    >
                      <Clock className={`w-6 h-6 mx-auto mb-2 ${
                        formData.urgency === urgencyLevel ? 'text-green-600' : 'text-gray-500'
                      }`} />
                      <span className="font-medium text-blue-900 capitalize">{urgencyLevel}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Contact Information */}
          {step === 3 && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-blue-900 mb-6 text-center">
                Vos coordonnées
              </h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-blue-900 mb-2">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.contact.name}
                    onChange={(e) => handleInputChange('contact.name', e.target.value)}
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
                    value={formData.contact.company}
                    onChange={(e) => handleInputChange('contact.company', e.target.value)}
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
                    value={formData.contact.email}
                    onChange={(e) => handleInputChange('contact.email', e.target.value)}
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
                    value={formData.contact.phone}
                    onChange={(e) => handleInputChange('contact.phone', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    placeholder="+225 XX XX XX XX"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-blue-900 mb-2">
                  Informations complémentaires
                </label>
                <textarea
                  rows={4}
                  value={formData.additionalInfo}
                  onChange={(e) => handleInputChange('additionalInfo', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all resize-none"
                  placeholder="Détails particuliers, contraintes, délais spécifiques..."
                ></textarea>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={prevStep}
              disabled={step === 1}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                step === 1
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-blue-600 hover:text-blue-800 hover:bg-blue-50'
              }`}
            >
              Précédent
            </button>

            {step < 3 ? (
              <button
                onClick={nextStep}
                className="bg-gradient-to-r from-green-600 to-green-500 text-white px-8 py-3 rounded-full font-semibold hover:from-green-700 hover:to-green-600 transition-all flex items-center group"
              >
                Suivant
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            ) : (
              <button
                type="submit"
                className="bg-gradient-to-r from-green-600 to-green-500 text-white px-8 py-3 rounded-full font-semibold hover:from-green-700 hover:to-green-600 transition-all transform hover:scale-105 shadow-lg"
              >
                Envoyer ma demande
              </button>
            )}
          </div>
        </div>

        {/* Quick Contact */}
        <div className="mt-12 text-center">
          <div className="bg-gradient-to-r from-blue-900 to-green-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Besoin d'aide pour remplir ce formulaire ?</h3>
            <p className="text-blue-100 mb-6">
              Nos experts sont disponibles pour vous accompagner dans votre demande
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+225XXXXXXXX"
                className="bg-white/10 text-white px-6 py-3 rounded-full font-semibold hover:bg-white/20 transition-all backdrop-blur-sm"
              >
                📞 +225 XX XX XX XX
              </a>
              <a
                href="mailto:devis@elitrans-ci.com"
                className="bg-white/10 text-white px-6 py-3 rounded-full font-semibold hover:bg-white/20 transition-all backdrop-blur-sm"
              >
                ✉️ devis@elitrans-ci.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuoteSection;