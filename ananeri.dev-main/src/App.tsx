import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { Profile } from './components/Profile';
import { Social } from './components/Social';
import { FeaturedBanner } from './components/FeaturedBanner';
import { Background } from './components/Background';
import { ContentPage } from './pages/ContentPage';
import configData from './data/config.json';
import type { ConfigData } from './types';
import { useLanguage } from './contexts/LanguageContext';

function Home() {
  const config = configData as ConfigData;
  const { t } = useLanguage();

  return (
    <div className="min-h-screen relative z-10">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <Profile
          name={config.profile.name}
          bio={t('profile.bio')}
          avatarUrl={config.profile.avatarUrl}
          socialLinks={config.socialLinks}
        />

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-portfolio-text mb-6 flex items-center gap-2">
            <span className="w-1 h-8 bg-portfolio-accent rounded"></span>
            {t('home.featuredContent')}
          </h2>
          <div className={`grid gap-6 ${config.featuredContent.length === 1 ? 'md:grid-cols-1' : 'md:grid-cols-2'}`}>
            {config.featuredContent.map((content) => (
              <FeaturedBanner
                key={content.title}
                title={content.title}
                imageUrl={content.imageUrl}
                url={content.url}
                description={content.description}
              />
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-portfolio-text mb-6 flex items-center gap-2">
            <span className="w-1 h-8 bg-portfolio-accent rounded"></span>
            {t('home.mainLinks')}
          </h2>
          <div className="grid gap-4">
            {config.mainLinks.map((link) => (
              <Social
                key={link.url}
                name={link.name}
                icon={<ExternalLink className="w-6 h-6 text-white" />}
                url={link.url}
                description={link.description}
              />
            ))}
          </div>
        </section>

        <footer className="text-center pt-8 border-t border-portfolio-border">
          <p className="text-sm text-portfolio-muted">{t('footer.copyright')}</p>
        </footer>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <div className="min-h-screen bg-portfolio-background relative">
        <Background />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/:pageId" element={<ContentPage />} />
          <Route path="*" element={<ContentPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
