import { useParams, Link } from 'react-router-dom';
import { ExternalLink, Calendar, MapPin } from 'lucide-react';
import pagesData from '../data/pages.json';
import type { PagesData, PageItem, Page } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { publicAssetUrl } from '../utils/publicAssetUrl';

export function ContentPage() {
  const { pageId } = useParams<{ pageId: string }>();
  const { t } = useLanguage();
  const page: Page | null = pageId ? (pagesData as PagesData)[pageId] ?? null : null;

  if (!page) {
    return (
      <div className="min-h-screen bg-portfolio-background relative">
        <div className="max-w-4xl mx-auto px-6 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-portfolio-text mb-4">{t('common.pageNotFound')}</h1>
            <p className="text-portfolio-muted mb-6">{t('common.pageNotFoundDescription')}</p>
            <Link
              to="/"
              className="text-portfolio-accent hover:text-portfolio-accent-light font-semibold transition-colors"
            >
              {t('common.backToHome')}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-portfolio-background relative">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-portfolio-text mb-4">
            {page.title}
          </h1>
          <p className="text-lg md:text-xl text-portfolio-muted leading-relaxed">
            {page.description}
          </p>
        </div>

        <div className="space-y-6">
          {page.items?.map((item: PageItem, index: number) => (
            <div
              key={index}
              className="bg-portfolio-surface border border-portfolio-border rounded-lg p-6 hover:border-portfolio-accent transition-all duration-300"
            >
              {item.imageUrl && (
                <img
                  src={publicAssetUrl(item.imageUrl)}
                  alt={item.title}
                  loading="lazy"
                  className="mb-5 max-h-80 w-full rounded-lg object-cover"
                />
              )}
              <h3 className="text-2xl font-bold text-portfolio-text mb-3">{item.title}</h3>

              {item.date && (
                <div className="flex items-center gap-2 text-portfolio-muted mb-2">
                  <Calendar className="w-5 h-5" />
                  <span>{new Date(item.date).toLocaleDateString('pt-BR')}</span>
                </div>
              )}

              {item.event && (
                <div className="flex items-center gap-2 text-portfolio-muted mb-3">
                  <MapPin className="w-5 h-5" />
                  <span>{item.event}</span>
                </div>
              )}

              {item.description && (
                <p className="text-portfolio-muted mb-4 leading-relaxed">{item.description}</p>
              )}

              {item.technologies && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {item.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-portfolio-accent/10 text-portfolio-accent-light rounded-full text-sm font-semibold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex gap-4 flex-wrap">
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-portfolio-accent text-portfolio-background rounded-lg hover:bg-portfolio-accent-light transition-all duration-300"
                  >
                    {t('contentPage.viewMore')}
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                {item.githubUrl && (
                  <a
                    href={item.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-portfolio-surface-raised text-portfolio-text rounded-lg hover:bg-portfolio-accent hover:text-portfolio-background transition-all duration-300"
                  >
                    {t('contentPage.github')}
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                {item.slidesUrl && (
                  <a
                    href={item.slidesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-portfolio-surface-raised text-portfolio-text rounded-lg hover:bg-portfolio-accent hover:text-portfolio-background transition-all duration-300"
                  >
                    {t('contentPage.slides')}
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                {item.videoUrl && (
                  <a
                    href={item.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-portfolio-surface-raised text-portfolio-text rounded-lg hover:bg-portfolio-accent hover:text-portfolio-background transition-all duration-300"
                  >
                    {t('contentPage.video')}
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/"
            className="text-portfolio-accent hover:text-portfolio-accent-light font-semibold transition-colors"
          >
            {t('common.backToHome')}
          </Link>
        </div>
      </div>
    </div>
  );
}
