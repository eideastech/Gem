import { useTranslation } from "react-i18next";
import { Gem, Award, Globe, Heart, Shield, Sparkles } from "lucide-react";

export default function About() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white">
      <div className="relative bg-gradient-to-br from-sapphire via-emerald to-gold text-white py-24">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-center" data-testid="about-title">
            {t('about.title')}
          </h1>
          <p className="text-xl text-center max-w-3xl mx-auto text-white/90" data-testid="about-subtitle">
            {t('about.subtitle')}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <h2 className="text-4xl font-serif font-bold text-charcoal mb-6" data-testid="about-heritage-title">
              {t('about.heritage.title')}
            </h2>
            <p className="text-lg text-navy mb-6 leading-relaxed" data-testid="about-heritage-description1">
              {t('about.heritage.description1')}
            </p>
            <p className="text-lg text-navy mb-6 leading-relaxed" data-testid="about-heritage-description2">
              {t('about.heritage.description2')}
            </p>
            <p className="text-lg text-navy leading-relaxed" data-testid="about-heritage-description3">
              {t('about.heritage.description3')}
            </p>
          </div>
          
          <div className="relative">
            <div className="bg-gradient-to-br from-ivory to-pearl p-8 rounded-2xl shadow-luxury">
              <div className="aspect-square bg-white rounded-xl flex items-center justify-center shadow-inner">
                <Gem className="w-32 h-32 text-sapphire opacity-20" />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-ivory via-white to-ivory py-16 px-8 rounded-2xl shadow-luxury mb-20">
          <h2 className="text-4xl font-serif font-bold text-charcoal mb-12 text-center" data-testid="about-values-title">
            {t('about.values.title')}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center" data-testid="about-value-authenticity">
              <div className="w-16 h-16 bg-sapphire rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-charcoal mb-3">
                {t('about.values.authenticity.title')}
              </h3>
              <p className="text-navy leading-relaxed">
                {t('about.values.authenticity.description')}
              </p>
            </div>

            <div className="text-center" data-testid="about-value-craftsmanship">
              <div className="w-16 h-16 bg-emerald rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-charcoal mb-3">
                {t('about.values.craftsmanship.title')}
              </h3>
              <p className="text-navy leading-relaxed">
                {t('about.values.craftsmanship.description')}
              </p>
            </div>

            <div className="text-center" data-testid="about-value-trust">
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-charcoal mb-3">
                {t('about.values.trust.title')}
              </h3>
              <p className="text-navy leading-relaxed">
                {t('about.values.trust.description')}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="relative order-2 lg:order-1">
            <div className="bg-gradient-to-br from-sapphire/10 to-emerald/10 p-8 rounded-2xl">
              <div className="aspect-square bg-white rounded-xl flex items-center justify-center shadow-inner">
                <Globe className="w-32 h-32 text-emerald opacity-20" />
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="text-4xl font-serif font-bold text-charcoal mb-6" data-testid="about-mission-title">
              {t('about.mission.title')}
            </h2>
            <p className="text-lg text-navy mb-6 leading-relaxed" data-testid="about-mission-description1">
              {t('about.mission.description1')}
            </p>
            <p className="text-lg text-navy mb-6 leading-relaxed" data-testid="about-mission-description2">
              {t('about.mission.description2')}
            </p>
            <p className="text-lg text-navy leading-relaxed" data-testid="about-mission-description3">
              {t('about.mission.description3')}
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-charcoal to-navy text-white py-16 px-8 rounded-2xl shadow-luxury">
          <div className="text-center max-w-4xl mx-auto">
            <Sparkles className="w-16 h-16 text-gold mx-auto mb-6" />
            <h2 className="text-4xl font-serif font-bold mb-6" data-testid="about-promise-title">
              {t('about.promise.title')}
            </h2>
            <p className="text-xl text-white/90 leading-relaxed mb-8" data-testid="about-promise-description">
              {t('about.promise.description')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#contact" 
                className="inline-block bg-gold hover:bg-yellow-600 text-charcoal px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-luxury"
                data-testid="about-contact-cta"
              >
                {t('common.contactUs')}
              </a>
              <a 
                href="/" 
                className="inline-block bg-white/10 hover:bg-white/20 text-white border-2 border-white/30 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300"
                data-testid="about-explore-cta"
              >
                {t('about.promise.cta')}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-20 text-center">
          <p className="text-sm text-navy/70" data-testid="about-company-info">
            {t('about.company.info')}
          </p>
        </div>
      </div>
    </div>
  );
}
