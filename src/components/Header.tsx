import React from 'react';
import { Phone, Mail } from 'lucide-react';
import LanguageToggle from './LanguageToggle';
import { useLanguage } from '../contexts/LanguageContext';
import { t } from '../translations';

const Header = () => {
  const { language } = useLanguage();

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <img 
              src="/logo-peintolux.jpeg" 
              alt="Logo PEINTOLUX" 
              className="h-12 w-12 object-contain rounded-lg"
            />
            <div>
              <h1 className="text-xl font-bold text-gray-900">PEINTOLUX</h1>
              <p className="text-xs text-gray-600">Excellence & Innovation</p>
            </div>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <a href="#accueil" className="text-gray-700 hover:text-blue-700 transition-colors">
              {t('home', language)}
            </a>
            <a href="#leadership" className="text-gray-700 hover:text-blue-700 transition-colors">
              {t('leadership', language)}
            </a>
            <a href="#histoire" className="text-gray-700 hover:text-blue-700 transition-colors">
              {t('history', language)}
            </a>
            <a href="#equipes" className="text-gray-700 hover:text-blue-700 transition-colors">
              {t('teams', language)}
            </a>
            <a href="#realisations" className="text-gray-700 hover:text-blue-700 transition-colors">
              {t('realizations', language)}
            </a>
            <a href="#hse" className="text-gray-700 hover:text-blue-700 transition-colors">
              {t('hse', language)}
            </a>
            <a href="#contact" className="text-gray-700 hover:text-blue-700 transition-colors">
              {t('contact', language)}
            </a>
          </nav>

          <div className="flex items-center space-x-4 text-sm">
            <LanguageToggle />
            <div className="hidden lg:flex items-center space-x-2 text-gray-600">
              <Phone className="h-4 w-4" />
              <span>062-71-96-15</span>
            </div>
            <div className="hidden lg:flex items-center space-x-2 text-gray-600">
              <Mail className="h-4 w-4" />
              <span>contact@peintolux.ga</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;