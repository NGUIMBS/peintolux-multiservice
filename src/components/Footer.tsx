import React from 'react';
import { MapPin, Phone, Mail, Facebook, Linkedin, Twitter } from 'lucide-react';
import { t } from '../translations';
import { useLanguage } from '../contexts/LanguageContext';

const Footer = () => {
  const { language } = useLanguage();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src="/logo-peintolux.jpeg" 
                alt="Logo PEINTOLUX" 
                className="h-10 w-10 object-contain rounded-lg"
              />
              <div>
                <h3 className="text-xl font-bold">PEINTOLUX</h3>
                <p className="text-sm text-gray-400">Excellence & Innovation</p>
              </div>
            </div>
            <p className="text-gray-300 mb-4">
              {t('footerDesc', language)}
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Linkedin className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Twitter className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">{t('services', language)}</h4>
            <ul className="space-y-2 text-gray-300">
              <li className="hover:text-white cursor-pointer transition-colors">{t('constructionService', language)}</li>
              <li className="hover:text-white cursor-pointer transition-colors">{t('paintingService', language)}</li>
              <li className="hover:text-white cursor-pointer transition-colors">{t('renovationService', language)}</li>
              <li className="hover:text-white cursor-pointer transition-colors">{t('consultingService', language)}</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">{t('company', language)}</h4>
            <ul className="space-y-2 text-gray-300">
              <li className="hover:text-white cursor-pointer transition-colors">{t('about', language)}</li>
              <li className="hover:text-white cursor-pointer transition-colors">{t('ourTeam', language)}</li>
              <li className="hover:text-white cursor-pointer transition-colors">{t('realizations', language)}</li>
              <li className="hover:text-white cursor-pointer transition-colors">{t('careers', language)}</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">{t('contact', language)}</h4>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-orange-500" />
                <span>Port-Gentil, Quartier Cité Otando, Gabon</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-orange-500" />
                <span>062-71-96-15 / 065-03-75-95</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-orange-500" />
                <span>contact@peintolux.ga</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 PEINTOLUX. {t('allRightsReserved', language)}
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0 text-sm text-gray-400">
            <span className="hover:text-white cursor-pointer transition-colors">{t('privacyPolicy', language)}</span>
            <span className="hover:text-white cursor-pointer transition-colors">{t('termsOfUse', language)}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;