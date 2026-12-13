import { useEffect, useState } from 'react';
import { Download, ExternalLink, FileText, X, ZoomIn, ZoomOut } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { PdfViewer } from './PdfViewer';
import { hero, resume } from '@/content';

const MIN_ZOOM = 0.75;
const MAX_ZOOM = 2.5;
const ZOOM_STEP = 0.25;

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/** Expanded in-page PDF viewer modal with cross-browser mobile rendering and direct download control. */
export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [zoom, setZoom] = useState(1);
  const [numPages, setNumPages] = useState(0);

  useEffect(() => {
    if (!isOpen) {
      setZoom(1);
      setNumPages(0);
    }
  }, [isOpen]);

  const zoomOut = () => setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))));
  const zoomIn = () => setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))));
  const resetZoom = () => setZoom(1);

  const pageLabel = numPages > 0 ? `${numPages} ${numPages === 1 ? 'page' : 'pages'}` : 'Loading...';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      ariaLabel={`${hero.name} Resume Preview`}
      className="max-w-5xl h-[88dvh] sm:h-[90vh]"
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
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center p-1.5 sm:px-3 sm:py-2 rounded-lg text-xs sm:text-sm font-medium border border-border bg-surface hover:bg-bg text-primary transition-colors shadow-sm"
            aria-label="Open PDF in new tab"
            title="Open PDF in new tab"
          >
            <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className="hidden md:inline ml-1.5">Open</span>
          </a>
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

      {/* Inline PDF Viewport */}
      <PdfViewer url={resume.url} zoom={zoom} onDocumentLoad={setNumPages} />

      {/* Footer Controls */}
      <div className="flex px-3 py-2 sm:px-6 border-t border-border bg-bg/90 items-center justify-between gap-2 text-xs text-secondary shrink-0">
        <span className="truncate">
          <span className="hidden sm:inline">PDF Preview &bull; </span>
          {pageLabel}
        </span>

        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <button
            type="button"
            onClick={zoomOut}
            disabled={zoom <= MIN_ZOOM}
            className="p-1.5 rounded-md border border-border/60 bg-surface text-primary hover:bg-bg disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
            aria-label="Zoom out"
            title="Zoom out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={resetZoom}
            className="min-w-[3.25rem] px-2 py-1 rounded-md border border-border/60 bg-surface text-primary hover:bg-bg text-center font-medium transition-colors cursor-pointer"
            aria-label="Reset zoom to fit width"
            title="Reset to fit width"
          >
            {zoom === 1 ? 'Fit' : `${Math.round(zoom * 100)}%`}
          </button>
          <button
            type="button"
            onClick={zoomIn}
            disabled={zoom >= MAX_ZOOM}
            className="p-1.5 rounded-md border border-border/60 bg-surface text-primary hover:bg-bg disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
            aria-label="Zoom in"
            title="Zoom in"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <span className="hidden sm:inline text-secondary/70 ml-2 pl-2 border-l border-border">
            Press Esc to close
          </span>
        </div>
      </div>
    </Modal>
  );
}
