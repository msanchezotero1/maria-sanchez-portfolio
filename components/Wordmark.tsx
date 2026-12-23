// Temporary text wordmark. Replace the contents with the logo once it's ready.
export default function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-block translate-y-[0.08em] whitespace-nowrap font-display leading-none ${className}`}>MSO &amp; Co.</span>
  );
}
