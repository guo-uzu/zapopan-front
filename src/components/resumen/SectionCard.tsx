import type { ReactNode } from "react";

type Props = {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function SectionCard({ title, subtitle, action, children, className = "" }: Props) {
  return (
    <section className={`min-w-0 bg-white rounded-[32px] p-6 md:p-7 ${className}`}>
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display font-semibold text-xl md:text-2xl">{title}</h2>
          {subtitle && <p className="mt-1 text-sm text-uzu-gris">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
