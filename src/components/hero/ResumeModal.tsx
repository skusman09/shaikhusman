import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { hero, resume } from '@/content';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/** Expanded in-page PDF viewer modal with direct download control. */
export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      ariaLabel={`${hero.name} Resume Preview`}
      className="max-w-5xl h-auto max-h-[92dvh] sm:h-[90vh]"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2 sm:gap-3 px-3 py-2.5 sm:px-6 sm:py-4 border-b border-border bg-bg/90 shrink-0">
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <div className="hidden sm:flex h-9 w-9 rounded-lg bg-accent/10 border border-accent/25 items-center justify-center text-accent shrink-0">
            <FileText className="w-4 h-4" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-heading font-semibold text-primary text-sm sm:text-base truncate">
              <span className="sm:hidden">Resume</span>
              <span className="hidden sm:inline">{hero.name} — Resume</span>
            </span>
            <span className="text-xs text-secondary truncate hidden sm:block">
              {hero.role}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <a
            href={resume.url}
            download
            className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium bg-accent text-white hover:bg-accent/90 transition-colors shadow-sm"
          >
            <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className="sm:hidden">Download</span>
            <span className="hidden sm:inline">Download PDF</span>
          </a>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 sm:p-2 text-secondary hover:text-primary transition-colors hover:bg-surface rounded-lg border border-transparent hover:border-border focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer"
            aria-label="Close resume preview"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Framed Document Viewport */}
      <div className="w-full sm:flex-1 bg-bg/70 p-1.5 sm:p-4 overflow-hidden flex flex-col">
        <div className="relative w-full aspect-[210/297] max-h-[calc(92dvh-4.5rem)] sm:aspect-auto sm:max-h-none sm:flex-1 rounded-lg sm:rounded-xl border border-border shadow-inner overflow-auto bg-white">
          <object
            data={`${resume.url}#toolbar=0&navpanes=0&view=FitH`}
            type="application/pdf"
            className="absolute inset-0 w-full h-full block"
            aria-label="Resume PDF Preview"
          >
            <div className="flex flex-col items-center justify-center h-full p-5 sm:p-6 text-center gap-4 bg-surface">
              <div className="h-12 w-12 rounded-xl bg-accent/10 border border-accent/25 flex items-center justify-center text-accent">
                <FileText className="w-6 h-6" />
              </div>
              <div className="space-y-1.5 max-w-sm">
                <p className="text-sm font-medium text-primary">
                  Mobile browser preview unavailable
                </p>
                <p className="text-xs sm:text-sm text-secondary leading-relaxed">
                  Your mobile browser doesn&apos;t support inline PDF rendering. Open it in your device viewer or download directly.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 w-full sm:w-auto">
                <a
                  href={resume.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border border-border bg-bg hover:bg-surface text-primary transition-colors shadow-sm w-full sm:w-auto"
                >
                  <ExternalLink className="w-4 h-4" />
                  Open PDF
                </a>
                <a
                  href={resume.url}
                  download
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium bg-accent text-white hover:bg-accent/90 transition-colors shadow-sm w-full sm:w-auto"
                >
                  <Download className="w-4 h-4" />
                  Download PDF
                </a>
              </div>
            </div>
          </object>
        </div>
      </div>

      {/* Footer Hint */}
      <div className="hidden sm:flex px-6 py-2 border-t border-border bg-bg/90 items-center justify-between text-xs text-secondary shrink-0">
        <span>PDF Preview &bull; Fit to Width</span>
        <span>Press Esc to close</span>
      </div>
    </Modal>
  );
}
