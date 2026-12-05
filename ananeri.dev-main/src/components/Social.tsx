import { Link } from 'react-router-dom';

interface SocialProps {
  name: string;
  icon: React.ReactNode;
  url: string;
  description?: string;
  /** Cor de fundo do quadrado do ícone. */
  iconBgClassName?: string;
}

export function Social({ name, icon, url, description, iconBgClassName }: SocialProps) {
  const isExternal = url.startsWith('http://') || url.startsWith('https://');
  const className = "group flex items-center gap-4 p-6 bg-portfolio-surface border border-portfolio-border rounded-lg hover:bg-portfolio-surface-raised hover:border-portfolio-accent transition-all duration-300 hover:scale-105 hover:shadow-xl";
  const iconClassName = `flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-lg transition-colors duration-300 ${iconBgClassName ?? 'bg-portfolio-surface-raised group-hover:bg-portfolio-accent'}`;

  if (isExternal) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        <div className={iconClassName}>
          {icon}
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-bold text-portfolio-text group-hover:text-portfolio-accent-light transition-colors">
            {name}
          </h3>
          {description && (
            <p className="text-sm text-portfolio-muted mt-1">{description}</p>
          )}
        </div>
      </a>
    );
  }

  return (
    <Link
      to={url}
      className={className}
    >
      <div className={iconClassName}>
        {icon}
      </div>
      <div className="flex-1">
        <h3 className="text-lg font-bold text-portfolio-text group-hover:text-portfolio-accent-light transition-colors">
          {name}
        </h3>
        {description && (
          <p className="text-sm text-portfolio-muted mt-1">{description}</p>
        )}
      </div>
    </Link>
  );
}
