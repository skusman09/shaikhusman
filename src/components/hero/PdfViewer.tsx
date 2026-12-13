import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Download, ExternalLink, FileText, Loader2 } from 'lucide-react';
import workerUrl from 'pdfjs-dist/legacy/build/pdf.worker.min.mjs?url';
import type { PDFDocumentProxy, RenderTask, TextLayer } from 'pdfjs-dist';

const MAX_CANVAS_PIXELS = 12_000_000;
const MAX_DPR = 3;
const SAFE_LINK_PROTOCOL = /^(https?:|mailto:|tel:)/i;

interface PdfLink {
  id: string;
  url: string;
  label: string;
  leftPct: number;
  topPct: number;
  widthPct: number;
  heightPct: number;
}

interface PdfPageDimensions {
  width: number;
  height: number;
  scale: number;
}

interface LinkAnnotationLike {
  id?: string | number;
  subtype?: string;
  url?: unknown;
  rect?: number[];
  overlaidText?: string;
}

function isLinkAnnotation(value: unknown): value is LinkAnnotationLike {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as LinkAnnotationLike;
  return (
    candidate.subtype === 'Link' &&
    typeof candidate.url === 'string' &&
    SAFE_LINK_PROTOCOL.test(candidate.url) &&
    Array.isArray(candidate.rect) &&
    candidate.rect.length === 4
  );
}

function isCancellationError(err: unknown): boolean {
  if (!(err instanceof Error)) return false;
  return err.name === 'RenderingCancelledException' || err.name === 'AbortException';
}

interface PdfPageProps {
  pdfDoc: PDFDocumentProxy;
  pageNumber: number;
  numPages: number;
  availableWidth: number;
  zoom: number;
  TextLayerClass: typeof TextLayer;
}

function PdfPage({
  pdfDoc,
  pageNumber,
  numPages,
  availableWidth,
  zoom,
  TextLayerClass,
}: PdfPageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textLayerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState<PdfPageDimensions | null>(null);
  const [links, setLinks] = useState<PdfLink[]>([]);
  const [hasRendered, setHasRendered] = useState(false);

  useEffect(() => {
    if (availableWidth <= 0) return;

    let cancelled = false;
    let renderTask: RenderTask | null = null;
    let textLayerTask: TextLayer | null = null;

    async function renderPage() {
      try {
        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const fitScale = availableWidth / baseViewport.width;
        const viewport = page.getViewport({ scale: fitScale * zoom });

        setDimensions({
          width: viewport.width,
          height: viewport.height,
          scale: viewport.scale,
        });

        const rawDpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
        const cssArea = viewport.width * viewport.height;
        const maxSafeScale = cssArea > 0 ? Math.sqrt(MAX_CANVAS_PIXELS / cssArea) : rawDpr;
        const outputScale = Math.max(1, Math.min(rawDpr, maxSafeScale));

        const renderWidth = Math.max(1, Math.floor(viewport.width * outputScale));
        const renderHeight = Math.max(1, Math.floor(viewport.height * outputScale));

        const offscreen = document.createElement('canvas');
        offscreen.width = renderWidth;
        offscreen.height = renderHeight;

        const transform = outputScale !== 1 ? [outputScale, 0, 0, outputScale, 0, 0] : undefined;
        renderTask = page.render({
          canvas: offscreen,
          viewport,
          transform,
        });

        await renderTask.promise;
        if (cancelled) {
          offscreen.width = 0;
          offscreen.height = 0;
          return;
        }

        const targetCanvas = canvasRef.current;
        if (targetCanvas) {
          targetCanvas.width = renderWidth;
          targetCanvas.height = renderHeight;
          const ctx = targetCanvas.getContext('2d');
          ctx?.drawImage(offscreen, 0, 0);
        }
        offscreen.width = 0;
        offscreen.height = 0;
        setHasRendered(true);

        const textLayerEl = textLayerRef.current;
        if (textLayerEl && !cancelled) {
          textLayerEl.replaceChildren();
          textLayerTask = new TextLayerClass({
            textContentSource: page.streamTextContent(),
            container: textLayerEl,
            viewport,
          });
          await textLayerTask.render();
        }

        if (cancelled) return;
        const annotations = await page.getAnnotations();
        if (cancelled) return;

        const nextLinks: PdfLink[] = [];
        for (const annot of annotations) {
          if (!isLinkAnnotation(annot)) continue;
          const url = annot.url as string;
          const [rx1, ry1, rx2, ry2] = annot.rect!;
          const [x1, y1] = viewport.convertToViewportPoint(rx1, ry1);
          const [x2, y2] = viewport.convertToViewportPoint(rx2, ry2);
          const left = Math.min(x1, x2);
          const top = Math.min(y1, y2);
          const width = Math.abs(x2 - x1);
          const height = Math.abs(y2 - y1);
          if (width <= 0 || height <= 0) continue;

          nextLinks.push({
            id: `${annot.id ?? nextLinks.length}`,
            url,
            label: annot.overlaidText || url,
            leftPct: (left / viewport.width) * 100,
            topPct: (top / viewport.height) * 100,
            widthPct: (width / viewport.width) * 100,
            heightPct: (height / viewport.height) * 100,
          });
        }
        setLinks(nextLinks);
      } catch (err) {
        if (cancelled || isCancellationError(err)) return;
        console.error(`Failed to render PDF page ${pageNumber}:`, err);
      }
    }

    void renderPage();

    return () => {
      cancelled = true;
      renderTask?.cancel();
      textLayerTask?.cancel();
    };
  }, [pdfDoc, pageNumber, availableWidth, zoom, TextLayerClass]);

  const pageStyle: CSSProperties | undefined = dimensions
    ? ({
        width: `${dimensions.width}px`,
        height: `${dimensions.height}px`,
        '--total-scale-factor': String(dimensions.scale),
        '--scale-round-x': '1px',
        '--scale-round-y': '1px',
      } as CSSProperties)
    : undefined;

  return (
    <div
      className={`pdf-page relative mx-auto bg-white shadow-md rounded-sm border border-border/50 overflow-hidden shrink-0 ${
        !dimensions ? 'w-full aspect-[210/297]' : ''
      }`}
      style={pageStyle}
      aria-label={`Page ${pageNumber} of ${numPages}`}
    >
      {!hasRendered && (
        <div className="absolute inset-0 flex items-center justify-center bg-white text-secondary/70">
          <Loader2 className="w-5 h-5 animate-spin" />
        </div>
      )}

      <canvas
        ref={canvasRef}
        className="block w-full h-full"
        aria-hidden="true"
      />

      <div ref={textLayerRef} className="textLayer" />

      {links.length > 0 && (
        <div className="pointer-events-none absolute inset-0 z-10">
          {links.map((link) => {
            const isWebLink = /^https?:/i.test(link.url);
            return (
              <a
                key={link.id}
                href={link.url}
                target={isWebLink ? '_blank' : undefined}
                rel={isWebLink ? 'noopener noreferrer' : undefined}
                aria-label={link.label}
                title={link.url}
                className="pointer-events-auto absolute block rounded-[2px] hover:bg-accent/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-colors"
                style={{
                  left: `${link.leftPct}%`,
                  top: `${link.topPct}%`,
                  width: `${link.widthPct}%`,
                  height: `${link.heightPct}%`,
                }}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

interface PdfViewerProps {
  url: string;
  zoom: number;
  onDocumentLoad?: (numPages: number) => void;
}

/** Cross-browser inline PDF renderer built on PDF.js for mobile and desktop viewports. */
export function PdfViewer({ url, zoom, onDocumentLoad }: PdfViewerProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const onDocumentLoadRef = useRef(onDocumentLoad);
  onDocumentLoadRef.current = onDocumentLoad;
  const [availableWidth, setAvailableWidth] = useState(0);
  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [textLayerCtor, setTextLayerCtor] = useState<typeof TextLayer | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const measure = () => {
      const style = window.getComputedStyle(el);
      const padX = parseFloat(style.paddingLeft || '0') + parseFloat(style.paddingRight || '0');
      const nextWidth = Math.max(200, Math.floor(el.clientWidth - padX));
      setAvailableWidth((prev) => (Math.abs(nextWidth - prev) > 2 ? nextWidth : prev));
    };

    measure();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(measure);
      observer.observe(el);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  useEffect(() => {
    let cancelled = false;
    let loadingTask: { destroy: () => Promise<void>; promise: Promise<PDFDocumentProxy> } | null = null;

    setIsLoading(true);
    setHasError(false);
    setPdfDoc(null);
    setNumPages(0);

    async function loadPdf() {
      try {
        const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
        if (cancelled) return;

        pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
        loadingTask = pdfjs.getDocument({ url });
        const doc = await loadingTask.promise;

        if (cancelled) {
          await loadingTask.destroy();
          return;
        }

        setTextLayerCtor(() => pdfjs.TextLayer);
        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setIsLoading(false);
        onDocumentLoadRef.current?.(doc.numPages);
      } catch (err) {
        if (cancelled) return;
        console.error('Failed to load PDF document:', err);
        setHasError(true);
        setIsLoading(false);
      }
    }

    void loadPdf();

    return () => {
      cancelled = true;
      void loadingTask?.destroy();
    };
  }, [url]);

  return (
    <div
      ref={viewportRef}
      className="flex-1 min-h-0 w-full overflow-auto overscroll-contain p-2 sm:p-4 bg-bg/70 touch-pan-x touch-pan-y pinch-zoom"
    >
      {isLoading && (
        <div
          role="status"
          className="flex flex-col items-center justify-center h-full min-h-[280px] gap-3 text-secondary"
        >
          <Loader2 className="w-6 h-6 animate-spin text-accent" />
          <span className="text-xs sm:text-sm font-medium">Loading resume preview...</span>
        </div>
      )}

      {!isLoading && hasError && (
        <div className="flex flex-col items-center justify-center h-full min-h-[280px] p-5 sm:p-6 text-center gap-4 bg-surface rounded-xl border border-border">
          <div className="h-12 w-12 rounded-xl bg-accent/10 border border-accent/25 flex items-center justify-center text-accent">
            <FileText className="w-6 h-6" />
          </div>
          <div className="space-y-1.5 max-w-sm">
            <p className="text-sm font-medium text-primary">
              Unable to load inline preview
            </p>
            <p className="text-xs sm:text-sm text-secondary leading-relaxed">
              The document preview could not be rendered right now. Open it directly in your browser or download a copy.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 w-full sm:w-auto">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border border-border bg-bg hover:bg-surface text-primary transition-colors shadow-sm w-full sm:w-auto"
            >
              <ExternalLink className="w-4 h-4" />
              Open PDF
            </a>
            <a
              href={url}
              download
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium bg-accent text-white hover:bg-accent/90 transition-colors shadow-sm w-full sm:w-auto"
            >
              <Download className="w-4 h-4" />
              Download PDF
            </a>
          </div>
        </div>
      )}

      {!isLoading && !hasError && pdfDoc && textLayerCtor && availableWidth > 0 && (
        <div className="w-fit min-w-full flex flex-col gap-3 sm:gap-4">
          {Array.from({ length: numPages }, (_, index) => (
            <PdfPage
              key={index + 1}
              pdfDoc={pdfDoc}
              pageNumber={index + 1}
              numPages={numPages}
              availableWidth={availableWidth}
              zoom={zoom}
              TextLayerClass={textLayerCtor}
            />
          ))}
        </div>
      )}
    </div>
  );
}
