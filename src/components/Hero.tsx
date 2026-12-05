import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { resolveAssetUrl } from '../utils/assets';

const HERO_EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const enterInitial = shouldReduceMotion ? false : { opacity: 0, y: 10 };
  const enterAnimate = { opacity: 1, y: 0 };

  return (
    <section
      id="home"
      className="relative scroll-mt-16 border-b border-[#E5E5E5] bg-[#FFFFFF] dark:border-[#262626] dark:bg-[#0A0A0A]"
    >
      <div className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Identity + About Me + Social + CTAs */}
          <div className="lg:col-span-8">
            <motion.h1
              initial={enterInitial}
              animate={enterAnimate}
              transition={{ duration: 0.42, ease: HERO_EASE }}
              className="font-display text-4xl font-bold tracking-[-0.035em] text-[#171717] dark:text-[#F5F5F5] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.06]"
            >
              {PROFILE.headline}
            </motion.h1>

            <motion.p
              initial={enterInitial}
              animate={enterAnimate}
              transition={{ duration: 0.4, delay: shouldReduceMotion ? 0 : 0.05, ease: HERO_EASE }}
              className="mt-2.5 font-mono text-sm font-medium tracking-wide text-[#3B82F6] dark:text-[#60A5FA] sm:text-[0.95rem]"
            >
              {PROFILE.professionalTitle}
            </motion.p>

            {/* Integrated About Me Block */}
            <motion.div
              id="about"
              initial={enterInitial}
              animate={enterAnimate}
              transition={{ duration: 0.4, delay: shouldReduceMotion ? 0 : 0.1, ease: HERO_EASE }}
              className="scroll-mt-24 mt-6 max-w-[65ch] space-y-2.5"
            >
              <h2 className="font-display text-base font-semibold tracking-tight text-[#171717] dark:text-[#F5F5F5] sm:text-lg">
                {PROFILE.about.heading}
              </h2>
              {PROFILE.about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-sm leading-relaxed text-[#737373] dark:text-[#A3A3A3]"
                >
                  {paragraph}
                </p>
              ))}
            </motion.div>

            {/* Social Links (above CTA buttons) */}
            <motion.div
              initial={enterInitial}
              animate={enterAnimate}
              transition={{ duration: 0.38, delay: shouldReduceMotion ? 0 : 0.14, ease: HERO_EASE }}
              className="mt-6 flex flex-wrap items-center gap-5 border-t border-[#E5E5E5] pt-4 dark:border-[#262626]"
            >
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-flex items-center gap-2 py-1 text-sm font-medium text-[#737373] transition-colors duration-150 hover:text-[#171717] dark:text-[#A3A3A3] dark:hover:text-[#F5F5F5]"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              {PROFILE.linkedinUrl ? (
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline inline-flex items-center gap-2 py-1 text-sm font-medium text-[#737373] transition-colors duration-150 hover:text-[#171717] dark:text-[#A3A3A3] dark:hover:text-[#F5F5F5]"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              ) : (
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('contact');
                  }}
                  title="LinkedIn URL editable in src/data/profile.ts"
                  className="link-underline inline-flex items-center gap-2 py-1 text-sm font-medium text-[#737373] transition-colors duration-150 hover:text-[#171717] dark:text-[#A3A3A3] dark:hover:text-[#F5F5F5]"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              )}

              <a
                href={`mailto:${PROFILE.email}`}
                className="link-underline inline-flex items-center gap-2 py-1 text-sm font-medium text-[#737373] transition-colors duration-150 hover:text-[#3B82F6] dark:text-[#A3A3A3] dark:hover:text-[#60A5FA]"
              >
                <Mail className="h-4 w-4" />
                <span>{PROFILE.email}</span>
              </a>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={enterInitial}
              animate={enterAnimate}
              transition={{ duration: 0.42, delay: shouldReduceMotion ? 0 : 0.19, ease: HERO_EASE }}
              className="mt-5 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('projects');
                }}
                className="pressable group inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#171717] px-5 py-2.5 text-sm font-medium text-[#FFFFFF] hover:bg-[#3B82F6] dark:bg-[#F5F5F5] dark:text-[#0A0A0A] dark:hover:bg-[#60A5FA]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5" />
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                className="pressable inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] px-5 py-2.5 text-sm font-medium text-[#171717] hover:border-[#3B82F6]/60 hover:bg-[#F7F7F7] dark:border-[#262626] dark:bg-[#141414] dark:text-[#F5F5F5] dark:hover:border-[#60A5FA]/60 dark:hover:bg-[#1A1A1A]"
              >
                <span>Book a Call</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Portrait / Picture */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : 0.12, ease: HERO_EASE }}
            className="lg:col-span-4"
          >
            <div className="mx-auto max-w-[320px] overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#F7F7F7]/70 dark:border-[#262626] dark:bg-[#141414]/70 lg:ml-auto">
              {PROFILE.profileImageUrl ? (
                <img
                  src={resolveAssetUrl(PROFILE.profileImageUrl)}
                  alt={PROFILE.fullName}
                  className="aspect-[4/4.5] w-full object-cover"
                />
              ) : (
                <div
                  role="img"
                  aria-label={`${PROFILE.fullName} portrait placeholder`}
                  className="flex aspect-[4/4.5] w-full flex-col items-center justify-center p-6 text-center"
                >
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] shadow-sm dark:border-[#262626] dark:bg-[#0A0A0A]">
                    <span className="font-display text-3xl font-bold tracking-tight text-[#171717] dark:text-[#F5F5F5]">
                      SS<span className="text-[#3B82F6] dark:text-[#60A5FA]">.</span>
                    </span>
                  </div>
                  <p className="mt-4 font-display text-sm font-semibold text-[#171717] dark:text-[#F5F5F5]">
                    {PROFILE.fullName}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#737373] dark:text-[#A3A3A3]">
                    XIM University · Class of 2028
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
