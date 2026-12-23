// Plain text label. Wrap a group in `flex flex-wrap gap-x-5 gap-y-1`.
export default function Tag({ children }: { children: React.ReactNode }) {
  return <span className="text-[13px] text-ink-muted">{children}</span>;
}
