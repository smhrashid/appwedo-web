import type { ReactNode } from 'react';

interface SectionHeaderProps {
  title: ReactNode;
  description?: string;
  action?: ReactNode;
}

export function SectionHeader({ title, description, action }: SectionHeaderProps) {
  return (
    <div className="section-head">
      <div>
        <h2>{title}</h2>
        {description && <p className="lede">{description}</p>}
      </div>
      {action && <div className="section-head-action">{action}</div>}
    </div>
  );
}
