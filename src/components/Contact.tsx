import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeader } from './ui/SectionHeader';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [linkedinHint, setLinkedinHint] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 bg-[#FFFFFF] py-14 dark:bg-[#0A0A0A] sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={PROFILE.contact.heading}
          subtitle={PROFILE.contact.description}
        />

        <div className="grid gap-8 border-t border-[#E5E5E5] pt-6 dark:border-[#262626] lg:grid-cols-12 lg:gap-10">
          {/* Direct Channels */}
          <div className="divide-y divide-[#E5E5E5] border-b border-[#E5E5E5] dark:divide-[#262626] dark:border-[#262626] lg:col-span-6">
            <div className="pb-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#737373] dark:text-[#A3A3A3]">
                Email
              </p>
              <div className="mt-1.5 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="link-underline inline-flex items-center gap-2 py-1 text-sm font-semibold text-[#171717] transition-colors duration-150 hover:text-[#3B82F6] dark:text-[#F5F5F5] dark:hover:text-[#60A5FA] sm:text-base"
                >
                  <Mail className="h-4 w-4 text-[#3B82F6] dark:text-[#60A5FA]" />
                  <span>{PROFILE.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-live="polite"
                  className="pressable inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-[#F7F7F7] px-3 py-1 font-mono text-[11px] font-medium text-[#171717] hover:border-[#3B82F6]/50 dark:border-[#262626] dark:bg-[#141414] dark:text-[#F5F5F5] dark:hover:border-[#60A5FA]/50"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[#3B82F6] dark:text-[#60A5FA]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="py-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#737373] dark:text-[#A3A3A3]">
                Phone
              </p>
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="link-underline tabular-nums mt-1.5 inline-flex items-center gap-2 py-1 text-sm font-semibold text-[#171717] transition-colors duration-150 hover:text-[#3B82F6] dark:text-[#F5F5F5] dark:hover:text-[#60A5FA] sm:text-base"
              >
                <Phone className="h-4 w-4 text-[#3B82F6] dark:text-[#60A5FA]" />
                <span>{PROFILE.phone}</span>
              </a>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-6">
            <div>
              <h3 className="font-display text-base font-semibold text-[#171717] dark:text-[#F5F5F5]">
                Connect Directly
              </h3>
              <p className="mt-1.5 max-w-[55ch] text-xs leading-relaxed text-[#737373] dark:text-[#A3A3A3] sm:text-sm">
                Open to AI/ML engineering roles, research collaborations, and full-stack intelligent systems projects.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="pressable inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#171717] px-4 py-2.5 text-xs font-medium text-[#FFFFFF] hover:bg-[#3B82F6] dark:bg-[#F5F5F5] dark:text-[#0A0A0A] dark:hover:bg-[#60A5FA] sm:text-sm"
                >
                  <Mail className="h-4 w-4" />
                  <span>Email Me</span>
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pressable inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] px-4 py-2.5 text-xs font-medium text-[#171717] hover:border-[#3B82F6]/60 hover:bg-[#F7F7F7] dark:border-[#262626] dark:bg-[#141414] dark:text-[#F5F5F5] dark:hover:border-[#60A5FA]/60 dark:hover:bg-[#1A1A1A] sm:text-sm"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                {PROFILE.linkedinUrl ? (
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pressable inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] px-4 py-2.5 text-xs font-medium text-[#171717] hover:border-[#3B82F6]/60 hover:bg-[#F7F7F7] dark:border-[#262626] dark:bg-[#141414] dark:text-[#F5F5F5] dark:hover:border-[#60A5FA]/60 dark:hover:bg-[#1A1A1A] sm:text-sm"
                  >
                    <Linkedin className="h-4 w-4" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setLinkedinHint((prev) => !prev)}
                    aria-expanded={linkedinHint}
                    className="pressable inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] px-4 py-2.5 text-xs font-medium text-[#737373] hover:border-[#3B82F6]/60 hover:text-[#171717] dark:border-[#262626] dark:bg-[#141414] dark:text-[#A3A3A3] dark:hover:border-[#60A5FA]/60 dark:hover:text-[#F5F5F5] sm:text-sm"
                  >
                    <Linkedin className="h-4 w-4" />
                    <span>LinkedIn (Editable URL)</span>
                  </button>
                )}
              </div>

              {linkedinHint && !PROFILE.linkedinUrl && (
                <p className="font-mono text-[11px] text-[#737373] dark:text-[#A3A3A3]">
                  Set <code className="text-[#171717] dark:text-[#F5F5F5]">linkedinUrl</code> in{' '}
                  <code className="text-[#171717] dark:text-[#F5F5F5]">src/data/profile.ts</code> to enable your LinkedIn profile link.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
