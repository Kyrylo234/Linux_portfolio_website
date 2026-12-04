import { useEffect, useRef, useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

function PDFViewer({ file }) {
  const [numPages, setNumPages] = useState(0);
  const [pageWidth, setPageWidth] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const observer = new ResizeObserver(([entry]) => {
      setPageWidth(Math.floor(entry.contentRect.width));
    });

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const fallback = (
    <p role="status">
      The CV preview couldn’t load. <a href={file}>Open the PDF in your browser</a>.
    </p>
  );

  return (
    <div ref={containerRef} className="CVPreview">
      <Document
        file={file}
        onLoadSuccess={({ numPages }) => setNumPages(numPages)}
        error={fallback}
        loading={<p role="status">Loading CV…</p>}
      >
        {pageWidth > 0 && Array.from({ length: numPages }, (_, index) => (
          <Page
            key={index + 1}
            pageNumber={index + 1}
            width={pageWidth}
            error={fallback}
          />
        ))}
      </Document>
    </div>
  );
}

export default PDFViewer;
