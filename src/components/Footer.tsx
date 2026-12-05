import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E5E5E5] bg-[#F7F7F7]/60 py-7 dark:border-[#262626] dark:bg-[#141414]/40">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center sm:justify-start sm:text-left">
          <p className="text-xs font-medium text-[#171717] dark:text-[#F5F5F5] sm:text-sm">
            Designed &amp; Built by {PROFILE.fullName}.
          </p>
          <span className="hidden text-[#737373] dark:text-[#A3A3A3] sm:inline">·</span>
          <p className="tabular-nums font-mono text-xs text-[#737373] dark:text-[#A3A3A3]">
            © {currentYear} {PROFILE.fullName}
          </p>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="link-underline inline-flex items-center gap-1.5 py-1 text-xs font-medium text-[#737373] transition-colors duration-150 hover:text-[#171717] dark:text-[#A3A3A3] dark:hover:text-[#F5F5F5]"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>

          {PROFILE.linkedinUrl ? (
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="link-underline inline-flex items-center gap-1.5 py-1 text-xs font-medium text-[#737373] transition-colors duration-150 hover:text-[#171717] dark:text-[#A3A3A3] dark:hover:text-[#F5F5F5]"
            >
              <Linkedin className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
          ) : (
            <a
              href="#contact"
              aria-label="LinkedIn"
              title="Configure LinkedIn URL in src/data/profile.ts"
              className="link-underline inline-flex items-center gap-1.5 py-1 text-xs font-medium text-[#737373] transition-colors duration-150 hover:text-[#171717] dark:text-[#A3A3A3] dark:hover:text-[#F5F5F5]"
            >
              <Linkedin className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
          )}

          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="link-underline inline-flex items-center gap-1.5 py-1 text-xs font-medium text-[#737373] transition-colors duration-150 hover:text-[#3B82F6] dark:text-[#A3A3A3] dark:hover:text-[#60A5FA]"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Email</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
