import { useEffect } from 'react';

export default function Lightbox({ items, index, onClose, onSelect }) {
  useEffect(() => {
    if (index == null) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onSelect((index + 1) % items.length);
      if (e.key === 'ArrowLeft') onSelect((index - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [index, items.length, onClose, onSelect]);

  if (index == null || !items[index]) return null;
  const item = items[index];

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={item.title || item.name || 'Image preview'} onClick={onClose}>
      <button type="button" className="lb-close" aria-label="Close preview" onClick={onClose}>×</button>
      {items.length > 1 && (
        <>
          <button
            type="button"
            className="lb-nav lb-prev"
            aria-label="Previous image"
            onClick={(e) => { e.stopPropagation(); onSelect((index - 1 + items.length) % items.length); }}
          >
            ‹
          </button>
          <button
            type="button"
            className="lb-nav lb-next"
            aria-label="Next image"
            onClick={(e) => { e.stopPropagation(); onSelect((index + 1) % items.length); }}
          >
            ›
          </button>
        </>
      )}
      <img
        src={item.img || item.src}
        alt={item.alt || item.title || item.name || ''}
        onClick={(e) => e.stopPropagation()}
      />
      <figcaption onClick={(e) => e.stopPropagation()}>
        <strong>{item.name || item.title}</strong>
        {item.place && <span>{item.place}</span>}
      </figcaption>
    </div>
  );
}
