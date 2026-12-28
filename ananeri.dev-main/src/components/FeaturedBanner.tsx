import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { publicAssetUrl } from '../utils/publicAssetUrl';

interface FeaturedBannerProps {
  title: string;
  imageUrl: string;
  url: string;
  description?: string;
}

// As capas dos projetos ja trazem nome e chamada na propria imagem.
// Por isso o card mostra so a foto, sem titulo/descricao por cima
// (evita texto sobre texto). Titulo e descricao ficam acessiveis
// para leitores de tela e no atributo title.
export function FeaturedBanner({ title, imageUrl, url, description }: FeaturedBannerProps) {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={description ? `${title} — ${description}` : title}
      title={title}
      className="group block relative overflow-hidden rounded-xl border border-portfolio-border bg-portfolio-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-portfolio-accent hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-portfolio-accent"
    >
      <div className="relative aspect-[1200/630] w-full overflow-hidden bg-gradient-to-br from-portfolio-surface-raised to-portfolio-background">
        {!imageError && imageUrl ? (
          <img
            src={publicAssetUrl(imageUrl)}
            alt=""
            loading="lazy"
            decoding="async"
            className={`h-full w-full object-cover transition-all duration-500 group-hover:scale-[1.03] ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
            onError={() => setImageError(true)}
            onLoad={() => setImageLoaded(true)}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gray-700 px-6 text-center">
            <ExternalLink className="h-12 w-12 text-white opacity-60" />
            <span className="text-lg font-bold text-white">{title}</span>
            {description && <span className="text-sm text-gray-200">{description}</span>}
          </div>
        )}
      </div>
      <span className="sr-only">{title}</span>
    </a>
  );
}
