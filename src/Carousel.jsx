import { useRef, useCallback} from "react";

export default function Carousel({ images, imgStyle, imgAlt, imageClassName }) {
  const containerRef = useRef(null);
  const indexRef = useRef(0);
  const hasMultiple = images.length > 1;

  const scrollToIndex = useCallback((i) => {
    const container = containerRef.current;
    if (!container) return;
    const child = container.children[i];
    if (child) {
      container.scrollTo({
        left: child.offsetLeft,
        behavior: "smooth",
      });
    }
    indexRef.current = i;
  }, []);

  const goNext = useCallback(() => {
    scrollToIndex((indexRef.current + 1) % images.length);
  }, [images.length, scrollToIndex]);

  const goPrev = useCallback(() => {
    scrollToIndex((indexRef.current - 1 + images.length) % images.length);
  }, [images.length, scrollToIndex]);

  return (
    <div style={{ position: "relative" }}>
      <div
        ref={containerRef}
        style={{
          display: "flex",
          overflowX: "auto",
          scrollSnapType: "x mandatory",
        }}
      >
        {images.map((src, i) => (
          <div
            key={i}
            style={{
              flex: "0 0 100%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              scrollSnapAlign: "center",
              overflow: "hidden",
            }}
          >
            <img
              src={src}
              alt={(Array.isArray(imgAlt) ? imgAlt[i] : imgAlt) || ""}
              className={imageClassName}
              style={imgStyle}
              loading="lazy"
            />
          </div>
        ))}
      </div>

      {hasMultiple && (
        <>
          <button
            type="button"
            data-no-drag
            className="CarouselButton"
            onClick={goPrev}
            aria-label="Previous image"
            style={{
              position: "absolute",
              left: 8,
              top: "50%",
              transform: "translateY(-50%)",
              background: "rgba(0,0,0,0.5)",
              color: "#fff",
              border: "none",
              width: 36,
              height: 36,
              cursor: "pointer",
              fontSize: 18,
              lineHeight: 1,
            }}
          >
            ‹
          </button>

          <button
            type="button"
            data-no-drag
            className="CarouselButton"
            onClick={goNext}
            aria-label="Next image"
            style={{
              position: "absolute",
              right: 8,
              top: "50%",
              transform: "translateY(-50%)",
              background: "rgba(0,0,0,0.5)",
              color: "#fff",
              border: "none",
              width: 36,
              height: 36,
              cursor: "pointer",
              fontSize: 18,
              lineHeight: 1,
            }}
          >
            ›
          </button>
        </>
      )}
    </div>
  );
}