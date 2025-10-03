import React from 'react';
import { Calendar, Users, Award, TrendingUp } from 'lucide-react';
import { t } from '../translations';
import { useLanguage } from '../contexts/LanguageContext';

export default function History() {
  const { language } = useLanguage();

  return (
    <section id="histoire" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {t('historyTitle', language)}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('historySubtitle', language)}
          </p>
        </div>

        {/* Ancienne Direction */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 mb-12">
          <div className="p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              {t('formerManagement', language)}
            </h3>
            
            {/* Ancien DG */}
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="text-center">
                <img
                  src="/ancien-DG peintolux.jpeg"
                  alt="Ancien Directeur Général"
                  className="w-48 h-48 rounded-xl object-cover mx-auto mb-4 shadow-lg"
                />
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  {t('formerGeneralManager', language)}
                </h4>
                <p className="text-gray-600 text-sm">2012-2023</p>
              </div>
              
              <div className="text-center">
                <img
                  src="/ancien directeur commercial peintolux.jpeg"
                  alt="Ancien Directeur Commercial"
                  className="w-48 h-48 rounded-xl object-cover object-top mx-auto mb-4 shadow-lg"
                />
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  {t('formerCommercialManager', language)}
                </h4>
                <p className="text-gray-600 text-sm">2012-2023</p>
              </div>
            </div>
            
            {/* Ancienne équipe administrative */}
            <div className="text-center mb-8">
              <img
                src="/ancienne équipe admin peintolux.jpeg"
                alt="Ancienne équipe administrative"
                className="w-full max-w-2xl mx-auto rounded-xl shadow-lg"
              />
              <h4 className="text-lg font-semibold text-gray-900 mt-4 mb-2">
                {t('formerAdminTeam', language)}
              </h4>
              <p className="text-gray-600 text-sm">
                {t('formerAdminTeamDesc', language)}
              </p>
            </div>
            
            {/* Ancienne comptable */}
            <div className="text-center">
              <img
                src="/ancienne-comptable peintolux.jpeg"
                alt="Ancienne comptable"
                className="w-48 h-48 rounded-xl object-cover mx-auto mb-4 shadow-lg"
              />
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                {t('formerAccountant', language)}
              </h4>
              <p className="text-gray-600 text-sm">2012-2023</p>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Ligne centrale */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-orange-500 to-blue-600"></div>
          
          {/* Étapes */}
          <div className="space-y-12">
            {/* 2012 - Création */}
            <div className="relative flex items-center">
              <div className="flex-1 pr-8 text-right">
                <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="flex items-center justify-end mb-4">
                    <Calendar className="w-6 h-6 text-orange-600 mr-2" />
                    <span className="text-2xl font-bold text-orange-600">2012</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {t('historyCreation', language)}
                  </h3>
                  <p className="text-gray-600">
                    {t('historyCreationDesc', language)}
                  </p>
                </div>
              </div>
              <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-orange-500 rounded-full border-4 border-white shadow-lg"></div>
              <div className="flex-1 pl-8"></div>
            </div>

            {/* 2015 - Expansion */}
            <div className="relative flex items-center">
              <div className="flex-1 pr-8"></div>
              <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-white shadow-lg"></div>
              <div className="flex-1 pl-8">
                <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="flex items-center mb-4">
                    <span className="text-2xl font-bold text-blue-600 mr-2">2015</span>
                    <TrendingUp className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {t('historyExpansion', language)}
                  </h3>
                  <p className="text-gray-600">
                    {t('historyExpansionDesc', language)}
                  </p>
                </div>
              </div>
            </div>

            {/* 2018 - Certification */}
            <div className="relative flex items-center">
              <div className="flex-1 pr-8 text-right">
                <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="flex items-center justify-end mb-4">
                    <Award className="w-6 h-6 text-orange-600 mr-2" />
                    <span className="text-2xl font-bold text-orange-600">2018</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {t('historyCertification', language)}
                  </h3>
                  <p className="text-gray-600">
                    {t('historyCertificationDesc', language)}
                  </p>
                </div>
              </div>
              <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-orange-500 rounded-full border-4 border-white shadow-lg"></div>
              <div className="flex-1 pl-8"></div>
            </div>

            {/* 2024 - Nouvelle Direction */}
            <div className="relative flex items-center">
              <div className="flex-1 pr-8"></div>
              <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-white shadow-lg"></div>
              <div className="flex-1 pl-8">
                <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="flex items-center mb-4">
                    <span className="text-2xl font-bold text-blue-600 mr-2">2024</span>
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {t('historyNewLeadership', language)}
                  </h3>
                  <p className="text-gray-600">
                    {t('historyNewLeadershipDesc', language)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Vision d'avenir */}
        <div className="mt-16 bg-gradient-to-r from-orange-500 to-blue-600 rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">
            {t('historyFuture', language)}
          </h3>
          <p className="text-lg opacity-90 max-w-3xl mx-auto">
            {t('historyFutureDesc', language)}
          </p>
        </div>
      </div>
    </section>
  );
}