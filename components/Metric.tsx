// Headline numbers. "→" is drawn as an SVG because the display font has no
// arrow glyph and the system fallback looks mismatched.
export default function Metric({ children, className = "" }: { children: string; className?: string }) {
  const parts = children.split("→");
  return (
    <span className={`font-display [text-wrap:balance] ${className}`}>
      {parts.map((part, i) => (
        <span key={i}>
          {i > 0 && (
            <svg
              role="img"
              aria-label="to"
              viewBox="0 0 30 20"
              className="mx-[0.28em] inline-block h-[0.4em] w-[0.62em] align-[0.12em]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M1 10H28M20 2l8 8-8 8" />
            </svg>
          )}
          {part.trim()}
        </span>
      ))}
    </span>
  );
}
