interface LiveBadgeProps {
  label: string;
}

export function LiveBadge({ label }: LiveBadgeProps) {
  return (
    <span className="live-badge">
      <span className="live-dot" aria-hidden="true" />
      {label}
    </span>
  );
}
