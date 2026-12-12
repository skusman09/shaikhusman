import { useState } from 'react';
import { cn } from '@/lib/cn';
import { FileText } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons';
import { ResumeModal } from './ResumeModal';
import { hero, social } from '@/content';

const btnBase = 'inline-flex items-center gap-2 rounded-md font-medium transition-colors focus-visible:outline-none cursor-pointer';
const iconBtnClass = cn(btnBase, 'h-11 w-11 justify-center border border-border bg-surface hover:bg-surface/80 text-primary shadow-sm');

export function HeroActions({ className }: { className?: string }) {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const linkedinUrl = social.find((item) => item.platform === 'LinkedIn')?.url;

  return (
    <>
      <div className={cn("flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 mt-8", className)}>
        {/* Primary CTA — View Resume in expanded modal */}
        <button
          type="button"
          onClick={() => setIsResumeOpen(true)}
          className={cn(btnBase, 'h-11 px-6 sm:px-8 text-sm sm:text-base bg-accent text-white hover:bg-accent/90 shadow-sm')}
        >
          <FileText className="w-4 h-4" />
          {hero.cta.primary.label}
        </button>

        <div className="flex items-center gap-3">
          {/* Secondary CTA — GitHub */}
          <a
            href={hero.cta.secondary.href}
            target="_blank"
            rel="noopener noreferrer"
            className={iconBtnClass}
            aria-label={hero.cta.secondary.label}
          >
            <GithubIcon className="w-[22px] h-[22px]" />
          </a>

          {/* Secondary CTA — LinkedIn */}
          {linkedinUrl && (
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={iconBtnClass}
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="w-[22px] h-[22px]" />
            </a>
          )}
        </div>
      </div>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </>
  );
}
