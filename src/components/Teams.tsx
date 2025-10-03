import React from 'react';
import { Users, HardHat } from 'lucide-react';
import { t } from '../translations';
import { useLanguage } from '../contexts/LanguageContext';

const Teams = () => {
  const { language } = useLanguage();

  return (
    <section id="equipes" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {t('teamsTitle', language)}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('teamsSubtitle', language)}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Équipe Administrative */}
          <div className="group">
            <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
              <img
                src="/équipe admin.jpeg"
                alt="Équipe Administrative PEINTOLUX"
                className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-70"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-blue-700 p-2 rounded-lg">
                    <Users className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    {t('adminTeam', language)}
                  </h3>
                </div>
                <p className="text-white text-lg mb-4">
                  {t('adminDesc', language)}
                </p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-white/90">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <span>{t('adminFeature1', language)}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-white/90">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <span>{t('adminFeature2', language)}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-white/90">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <span>{t('adminFeature3', language)}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-white/90">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <span>{t('adminFeature4', language)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Équipe Technique */}
          <div className="group">
            <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
              <img
                src="/équipe-chantier.jpeg"
                alt="Équipe Technique PEINTOLUX"
                className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-70"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-orange-500 p-2 rounded-lg">
                    <HardHat className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    {t('techTeam', language)}
                  </h3>
                </div>
                <p className="text-white text-lg mb-4">
                  {t('techDesc', language)}
                </p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-white/90">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span>{t('techFeature1', language)}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-white/90">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span>{t('techFeature2', language)}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-white/90">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span>{t('techFeature3', language)}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-white/90">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span>{t('techFeature4', language)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-700 to-orange-500 rounded-2xl p-8 max-w-4xl mx-auto text-white">
            <h3 className="text-2xl font-bold mb-4">
              {t('unitedTeam', language)}
            </h3>
            <p className="text-lg mb-6">
              {t('unitedDesc', language)}
            </p>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold">12+</div>
                <div className="text-white/90">{t('yearsExp', language)}</div>
              </div>
              <div>
                <div className="text-3xl font-bold">50+</div>
                <div className="text-white/90">{t('projectsCompleted', language)}</div>
              </div>
              <div>
                <div className="text-3xl font-bold">100%</div>
                <div className="text-white/90">{t('clientSatisfaction', language)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Teams;