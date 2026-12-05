interface CardProps {
  name: string;
  icon: React.ReactNode;
  url: string;
  children: React.ReactNode;
}

export function Card({ name, icon, url, children }: CardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block p-6 bg-portfolio-surface border border-portfolio-border rounded-lg hover:border-portfolio-accent transition-all duration-300 hover:scale-105 hover:shadow-xl"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 flex items-center justify-center bg-portfolio-surface-raised group-hover:bg-portfolio-accent rounded-lg transition-colors duration-300">
          {icon}
        </div>
        <h3 className="text-xl font-bold text-portfolio-text group-hover:text-portfolio-accent-light transition-colors">
          {name}
        </h3>
      </div>
      <div className="text-portfolio-muted leading-relaxed">{children}</div>
    </a>
  );
}
