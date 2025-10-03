import React from 'react';
import { Target, Lightbulb, Users } from 'lucide-react';
import { t } from '../translations';
import { useLanguage } from '../contexts/LanguageContext';

const Leadership = () => {
  const { language } = useLanguage();

  return (
    <section id="leadership" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {t('leadershipTitle', language)}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('leadershipSubtitle', language)}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Fondateur */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <div className="p-8">
              <div className="flex items-start space-x-6">
                <img
                  src="/fondateur-peintolux.jpeg"
                  alt="Claude NKOLO LUNAND"
                  className="w-32 h-32 rounded-xl object-cover flex-shrink-0"
                />
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Claude NKOLO LUNAND
                  </h3>
                  <p className="text-orange-600 font-semibold mb-4">
                    {t('founder', language)}
                  </p>
                  <p className="text-gray-600 text-sm">
                    {t('founderSince', language)}
                  </p>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-100">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">
                  {t('founderVision', language)}
                </h4>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Target className="h-6 w-6 text-blue-700 flex-shrink-0 mt-1" />
                    <div>
                      <h5 className="font-semibold text-gray-800">{t('heritage', language)}</h5>
                      <p className="text-gray-600 text-sm">
                        {t('heritageDesc', language)}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <Lightbulb className="h-6 w-6 text-orange-500 flex-shrink-0 mt-1" />
                    <div>
                      <h5 className="font-semibold text-gray-800">{t('excellence', language)}</h5>
                      <p className="text-gray-600 text-sm">
                        {t('excellenceDesc', language)}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <Users className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                    <div>
                      <h5 className="font-semibold text-gray-800">{t('innovation', language)}</h5>
                      <p className="text-gray-600 text-sm">
                        {t('innovationDesc', language)}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-gray-700 italic">
                    "{t('founderQuote', language)}"
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Directeur Général */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <div className="p-8">
              <div className="flex items-start space-x-6">
                <img
                  src="/DG-peintolux.jpeg"
                  alt="Franck Mihindou Mbina"
                  className="w-32 h-32 rounded-xl object-cover flex-shrink-0"
                />
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Franck Lionel MIHINDOU MBINAH
                  </h3>
                  <p className="text-orange-600 font-semibold mb-4">
                    {t('generalManager', language)}
                  </p>
                  <p className="text-gray-600 text-sm">
                    {t('gmLeader', language)}
                  </p>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-100">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">
                  {t('gmVision', language)}
                </h4>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Target className="h-6 w-6 text-blue-700 flex-shrink-0 mt-1" />
                    <div>
                      <h5 className="font-semibold text-gray-800">{t('gmExcellence', language)}</h5>
                      <p className="text-gray-600 text-sm">
                        {t('gmExcellenceDesc', language)}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <Lightbulb className="h-6 w-6 text-orange-500 flex-shrink-0 mt-1" />
                    <div>
                      <h5 className="font-semibold text-gray-800">{t('gmInnovation', language)}</h5>
                      <p className="text-gray-600 text-sm">
                        {t('gmInnovationDesc', language)}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <Users className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                    <div>
                      <h5 className="font-semibold text-gray-800">{t('gmImpact', language)}</h5>
                      <p className="text-gray-600 text-sm">
                        {t('gmImpactDesc', language)}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 p-4 bg-orange-50 rounded-lg">
                  <p className="text-sm text-gray-700 italic">
                    "{t('gmQuote', language)}"
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Comptable Actuelle */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <div className="p-8">
              <div className="flex items-start space-x-6">
                <img
                  src="/comptable.jpeg"
                  alt="Comptable PEINTOLUX"
                  className="w-32 h-32 rounded-xl object-cover flex-shrink-0"
                />
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {t('currentAccountant', language)}
                  </h3>
                  <p className="text-green-600 font-semibold mb-4">
                    {t('accountantTitle', language)}
                  </p>
                  <p className="text-gray-600 text-sm">
                    {t('accountantRole', language)}
                  </p>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-100">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">
                  {t('accountantResponsibilities', language)}
                </h4>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Target className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                    <div>
                      <h5 className="font-semibold text-gray-800">{t('accountantFeature1', language)}</h5>
                      <p className="text-gray-600 text-sm">
                        {t('accountantFeature1Desc', language)}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <Lightbulb className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                    <div>
                      <h5 className="font-semibold text-gray-800">{t('accountantFeature2', language)}</h5>
                      <p className="text-gray-600 text-sm">
                        {t('accountantFeature2Desc', language)}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <Users className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                    <div>
                      <h5 className="font-semibold text-gray-800">{t('accountantFeature3', language)}</h5>
                      <p className="text-gray-600 text-sm">
                        {t('accountantFeature3Desc', language)}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 p-4 bg-green-50 rounded-lg">
                  <p className="text-sm text-gray-700 italic text-center">
                    "{t('accountantQuote', language)}"
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Responsable HSE */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <div className="p-8">
              <div className="flex items-start space-x-6">
                <img
                  src="/Hse.jpeg"
                  alt="Moussounda Mouloungui Sandy"
                  className="w-32 h-32 rounded-xl object-cover flex-shrink-0"
                />
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Moussounda MOULOUNGUI Sandy
                  </h3>
                  <p className="text-green-600 font-semibold mb-4">
                    {t('hseManager', language)}
                  </p>
                  <p className="text-gray-600 text-sm">
                    {t('hseGuardian', language)}
                  </p>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-100">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">
                  {t('hseCommitment', language)}
                </h4>
                <p className="text-gray-600 mb-6">
                  {t('hseDescription', language)}
                </p>
                
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-white font-bold text-lg">H</span>
                    </div>
                    <h5 className="font-semibold text-gray-800 mb-2">{t('hygiene', language)}</h5>
                    <p className="text-gray-600 text-sm">
                      {t('hygieneDesc', language)}
                    </p>
                  </div>
                  
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-white font-bold text-lg">S</span>
                    </div>
                    <h5 className="font-semibold text-gray-800 mb-2">{t('security', language)}</h5>
                    <p className="text-gray-600 text-sm">
                      {t('securityDesc', language)}
                    </p>
                  </div>
                  
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-white font-bold text-lg">E</span>
                    </div>
                    <h5 className="font-semibold text-gray-800 mb-2">{t('environment', language)}</h5>
                    <p className="text-gray-600 text-sm">
                      {t('environmentDesc', language)}
                    </p>
                  </div>
                </div>
                
                <div className="mt-6 p-4 bg-green-50 rounded-lg">
                  <p className="text-sm text-gray-700 italic text-center">
                    "{t('hseQuote', language)}"
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Leadership;