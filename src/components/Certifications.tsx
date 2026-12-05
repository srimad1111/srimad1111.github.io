import { ArrowUpRight, BadgeCheck } from 'lucide-react';
import { CERTIFICATIONS } from '../data/experience';
import { SectionHeader } from './ui/SectionHeader';

export function Certifications() {
  return (
    <section
      id="certifications"
      className="scroll-mt-16 border-b border-[#E5E5E5] bg-[#F7F7F7]/50 py-12 dark:border-[#262626] dark:bg-[#141414]/30 sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader title="Certifications & Continuous Learning." />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              className="hover-lift flex flex-col justify-between rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-5 transition-colors duration-200 hover:border-[#3B82F6]/45 dark:border-[#262626] dark:bg-[#0A0A0A] dark:hover:border-[#60A5FA]/45"
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <BadgeCheck className="h-4 w-4 text-[#3B82F6] dark:text-[#60A5FA]" />
                  {cert.year && (
                    <span className="tabular-nums font-mono text-xs text-[#737373] dark:text-[#A3A3A3]">
                      {cert.year}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-sm font-semibold leading-snug text-[#171717] dark:text-[#F5F5F5] sm:text-base">
                  {cert.title}
                </h3>
                <p className="mt-1.5 font-mono text-xs text-[#737373] dark:text-[#A3A3A3]">
                  {cert.issuer}
                </p>
              </div>

              {cert.certificateUrl ? (
                <div className="mt-4 border-t border-[#E5E5E5] pt-3 dark:border-[#262626]">
                  <a
                    href={cert.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline pressable inline-flex items-center gap-1.5 text-xs font-medium text-[#3B82F6] dark:text-[#60A5FA]"
                  >
                    <span>View Credential</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
