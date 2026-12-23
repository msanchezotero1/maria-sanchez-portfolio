// Label above section headlines, with a small violet marker.
export default function SectionLabel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={`eyebrow mb-6 flex items-center gap-3 text-ink ${className}`}>
      <span aria-hidden="true" className="h-2 w-2 flex-shrink-0 bg-detail" />
      {children}
    </p>
  );
}
