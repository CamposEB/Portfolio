import { Github, MessageCircle, ExternalLink } from 'lucide-react';

interface SocialIconProps {
  platform: string;
  url: string;
  size?: number;
}

const iconMap: Record<string, React.ReactNode> = {
  github: <Github className="w-full h-full" />,
  whatsapp: <MessageCircle className="w-full h-full" />,
  default: <ExternalLink className="w-full h-full" />,
};

export function SocialIcon({ platform, url, size = 32 }: SocialIconProps) {
  const platformKey = platform.toLowerCase().replace(/\s+/g, '');
  const icon = iconMap[platformKey] || iconMap.default;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="w-10 h-10 rounded-lg flex items-center justify-center border border-portfolio-border bg-portfolio-surface text-portfolio-text transition-all duration-300 hover:scale-110 hover:border-portfolio-accent hover:text-portfolio-accent-light hover:shadow-lg group"
      style={{ width: `${size}px`, height: `${size}px` }}
      aria-label={platform}
    >
      <span className="group-hover:scale-110 transition-transform duration-300">
        {icon}
      </span>
    </a>
  );
}
