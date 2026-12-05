import React from 'react';

interface SectionHeaderProps {
  /** Optional legacy prop retained for compatibility */
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionHeader({
  title,
  subtitle,
  className = '',
}: SectionHeaderProps) {
  return (
    <div className={`mb-6 md:mb-8 ${className}`}>
      <h2 className="font-display text-2xl font-bold tracking-[-0.03em] text-[#171717] dark:text-[#F5F5F5] sm:text-3xl lg:text-[2.15rem] lg:leading-[1.12]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2.5 max-w-[65ch] text-sm leading-relaxed text-[#737373] dark:text-[#A3A3A3] sm:text-[0.975rem]">
          {subtitle}
        </p>
      )}
    </div>
  );
}

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, className = '' }: RevealProps) {
  return <div className={className}>{children}</div>;
}
