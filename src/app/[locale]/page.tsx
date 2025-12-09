import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { ArrowRight, MapPin, Heart, Shield, Zap } from 'lucide-react';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'HomePage' });

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <div className="relative min-h-screen flex flex-col items-center justify-center p-6 overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,0,127,0.1),transparent_50%)]" />

        {/* Language Switcher - Top Right */}
        <div className="absolute top-6 right-6 z-20">
          <LanguageSwitcher />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-2xl mx-auto text-center space-y-8">
          {/* Logo/Brand */}
          <div className="space-y-4">
            <h1 className="text-6xl md:text-7xl font-bold text-primary mb-4 animate-fade-in">
              Humu tu
            </h1>
            <p className="text-2xl md:text-3xl font-semibold text-white">
              {t('title')}
            </p>
            <p className="text-xl md:text-2xl text-gray-300">
              {t('subtitle')}
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-8">
            <div className="flex flex-col items-center gap-2 p-4 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10">
              <MapPin className="text-primary" size={32} />
              <span className="text-sm text-gray-300">{t('hyperLocal')}</span>
            </div>
            <div className="flex flex-col items-center gap-2 p-4 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10">
              <Shield className="text-primary" size={32} />
              <span className="text-sm text-gray-300">{t('verified')}</span>
            </div>
            <div className="flex flex-col items-center gap-2 p-4 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10">
              <Heart className="text-primary" size={32} />
              <span className="text-sm text-gray-300">{t('realPeople')}</span>
            </div>
            <div className="flex flex-col items-center gap-2 p-4 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10">
              <Zap className="text-primary" size={32} />
              <span className="text-sm text-gray-300">{t('instantChat')}</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Link
              href={`/${locale}/login`}
              className="group w-full sm:w-auto px-8 py-4 bg-primary rounded-full text-white font-bold text-lg shadow-2xl shadow-primary/30 hover:shadow-primary/50 transition-all flex items-center justify-center gap-2 hover:scale-105"
            >
              {t('getStarted')}
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href={`/${locale}/feed`}
              className="w-full sm:w-auto px-8 py-4 bg-white/10 rounded-full text-white font-bold text-lg backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all"
            >
              {t('viewDemo')}
            </Link>
          </div>

          {/* Login Link for Existing Users */}
          <div className="pt-4">
            <p className="text-gray-400 text-sm">
              {t('alreadyHaveAccount')}{' '}
              <Link href={`/${locale}/login`} className="text-primary hover:text-primary/80 font-semibold underline">
                {t('loginHere')}
              </Link>
            </p>
          </div>

          {/* Trial Badge */}
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-green-500/10 border border-green-500/20 rounded-full text-green-400 text-sm font-medium">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            {t('freeTrialBadge')}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-primary rounded-full" />
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 px-6 bg-secondary/20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-12">
            {t('whyTitle')}
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-background/50 rounded-2xl border border-white/10 backdrop-blur-sm">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <MapPin className="text-primary" size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{t('feature1Title')}</h3>
              <p className="text-gray-400">
                {t('feature1Desc')}
              </p>
            </div>

            <div className="p-6 bg-background/50 rounded-2xl border border-white/10 backdrop-blur-sm">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <Shield className="text-primary" size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{t('feature2Title')}</h3>
              <p className="text-gray-400">
                {t('feature2Desc')}
              </p>
            </div>

            <div className="p-6 bg-background/50 rounded-2xl border border-white/10 backdrop-blur-sm">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <Zap className="text-primary" size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{t('feature3Title')}</h3>
              <p className="text-gray-400">
                {t('feature3Desc')}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="py-20 px-6 text-center bg-gradient-to-t from-primary/10 to-transparent">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          {t('readyTitle')}
        </h2>
        <p className="text-gray-400 mb-8 max-w-md mx-auto">
          {t('readySubtitle')}
        </p>
        <Link
          href={`/${locale}/login`}
          className="inline-flex items-center gap-2 px-8 py-4 bg-primary rounded-full text-white font-bold text-lg shadow-2xl shadow-primary/30 hover:shadow-primary/50 transition-all hover:scale-105"
        >
          {t('openAccount')}
          <ArrowRight size={20} />
        </Link>
      </div>
    </div>
  );
}
