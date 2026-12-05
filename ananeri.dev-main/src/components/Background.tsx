export function Background() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <div className="absolute inset-0 bg-gradient-to-b from-portfolio-accent/10 via-transparent to-portfolio-background" />
      <div className="absolute inset-0 opacity-[0.04] text-portfolio-accent">
        <svg width="100%" height="100%">
          <defs>
            <pattern
              id="grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
      <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full border border-portfolio-accent/10" />
      <div className="absolute -bottom-24 right-10 h-40 w-40 rounded-full border border-portfolio-accent/10" />
    </div>
  );
}
