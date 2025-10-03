import React from 'react';
import { Building, HardHat, Wrench, CheckCircle } from 'lucide-react';
import { t } from '../translations';
import { useLanguage } from '../contexts/LanguageContext';

const Realizations = () => {
  const { language } = useLanguage();
  
  const projects = [
    {
      id: 1,
      titleKey: "constructionProjects",
      descriptionKey: "constructionDesc",
      image: "/realisation.jpeg",
      categoryKey: "construction",
      icon: Building,
      featuresKeys: ["structuralWork", "concreteStructure", "qualityFinishes"]
    },
    {
      id: 2,
      titleKey: "siteWork",
      descriptionKey: "siteWorkDesc",
      image: "/projet-total.jpeg",
      categoryKey: "siteCategory",
      icon: HardHat,
      featuresKeys: ["qualifiedTeams", "reinforcedSafety", "deadlinesRespected"]
    }
  ];

  const stats = [
    { number: "12+", labelKey: "yearsExp" },
    { number: "50+", labelKey: "projectsCompleted" },
    { number: "100%", labelKey: "clientSatisfaction" },
    { number: "0", labelKey: "workAccidents" }
  ];

  return (
    <section id="realisations" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {t('realizationsTitle', language)}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('realizationsSubtitle', language)}
          </p>
        </div>

        {/* Projets principaux */}
        <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto mb-16">
          {projects.map((project) => {
            const IconComponent = project.icon;
            return (
              <div key={project.id} className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={t(project.titleKey, language)}
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <div className="bg-white bg-opacity-90 backdrop-blur-sm px-3 py-1 rounded-full">
                      <span className="text-sm font-semibold text-gray-800">{t(project.categoryKey, language)}</span>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-70 transition-opacity duration-300"></div>
                </div>
                
                <div className="p-8">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <IconComponent className="h-6 w-6 text-blue-700" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">{t(project.titleKey, language)}</h3>
                  </div>
                  
                  <p className="text-gray-600 mb-6">{t(project.descriptionKey, language)}</p>
                  
                  <div className="space-y-2">
                    {project.featuresKeys.map((featureKey, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-gray-700 text-sm">{t(featureKey, language)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Statistiques */}
        <div className="bg-gradient-to-r from-blue-700 to-orange-500 rounded-2xl p-8 text-white">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-2">{t('peintoluxNumbers', language)}</h3>
            <p className="text-white/90">{t('numbersDesc', language)}</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="group">
                <div className="text-3xl md:text-4xl font-bold mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </div>
                <div className="text-white/90 text-sm md:text-base">{t(stat.labelKey, language)}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Engagement qualité */}
        <div className="mt-16 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center justify-center space-x-3 mb-6">
                <Wrench className="h-8 w-8 text-orange-500" />
                <h3 className="text-2xl font-bold text-gray-900">{t('qualityCommitment', language)}</h3>
              </div>
              
              <p className="text-gray-600 text-lg mb-6">
                {t('qualityDesc', language)}
              </p>
              
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="text-blue-700 font-semibold mb-2">{t('technicalExpertise', language)}</div>
                  <p className="text-gray-600 text-sm">{t('technicalDesc', language)}</p>
                </div>
                <div className="p-4 bg-orange-50 rounded-lg">
                  <div className="text-orange-700 font-semibold mb-2">{t('deadlineRespect', language)}</div>
                  <p className="text-gray-600 text-sm">{t('deadlineDesc', language)}</p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <div className="text-green-700 font-semibold mb-2">{t('clientSatisfactionTitle', language)}</div>
                  <p className="text-gray-600 text-sm">{t('clientSatisfactionDesc', language)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Realizations;