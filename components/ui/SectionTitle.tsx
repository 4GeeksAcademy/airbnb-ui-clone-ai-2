import { ReactNode } from "react";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  action?: ReactNode;
}

export const SectionTitle = ({
  title,
  subtitle,
  as = "h2",
  className = "",
  action,
}: SectionTitleProps) => {
  const HeadingTag = as;

  return (
    <div className={`flex flex-wrap items-start justify-between gap-3 ${className}`}>
      <div>
        <HeadingTag className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
          {title}
        </HeadingTag>
        {subtitle ? <p className="mt-2 text-sm text-zinc-600 sm:text-base">{subtitle}</p> : null}
      </div>
      {action}
    </div>
  );
};