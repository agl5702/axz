import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { IoClose, IoChevronBack, IoChevronForward } from "react-icons/io5";

/**
 * Visor a pantalla completa para el video (con sonido) o la galería de imágenes de una app.
 * media = { type: "video", src, poster, title } | { type: "gallery", images, index, title }
 */
export default function MediaModal({ media, onClose }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (media?.type === "gallery") setIndex(media.index || 0);
  }, [media]);

  const count = media?.images?.length || 0;
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);

  useEffect(() => {
    if (!media) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (media.type === "gallery" && e.key === "ArrowLeft") prev();
      if (media.type === "gallery" && e.key === "ArrowRight") next();
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [media, onClose, prev, next]);

  if (!media) return null;

  return createPortal(
    <div className="media-modal" role="dialog" aria-modal="true" aria-label={media.title} onClick={onClose}>
      <button type="button" className="media-modal__close" aria-label="Cerrar" onClick={onClose}>
        <IoClose size={26} />
      </button>

      <div className="media-modal__body" onClick={(e) => e.stopPropagation()}>
        {media.type === "video" ? (
          <video
            key={media.src}
            className="media-modal__video"
            src={media.src}
            poster={media.poster}
            controls
            autoPlay
            playsInline
          />
        ) : (
          <>
            <img
              key={index}
              className="media-modal__img"
              src={media.images[index]}
              alt={`${media.title} - imagen ${index + 1} de ${count}`}
            />
            {count > 1 && (
              <>
                <button type="button" className="media-modal__nav is-prev" aria-label="Imagen anterior" onClick={prev}>
                  <IoChevronBack size={24} />
                </button>
                <button type="button" className="media-modal__nav is-next" aria-label="Siguiente imagen" onClick={next}>
                  <IoChevronForward size={24} />
                </button>
                <div className="media-modal__dots">
                  {media.images.map((_, i) => (
                    <button
                      type="button"
                      key={i}
                      aria-label={`Ir a la imagen ${i + 1}`}
                      className={i === index ? "is-active" : ""}
                      onClick={() => setIndex(i)}
                    />
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>,
    document.body
  );
}
