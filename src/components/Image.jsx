import { useState } from "react";

// Резервне SVG-зображення на випадок, якщо локальний файл city.jpg ще не скопійовано в public/
const FALLBACK_CITY_IMAGE =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360">
      <rect width="600" height="360" fill="#dbeafe"/>
      <text x="50%" y="46%" dominant-baseline="middle" text-anchor="middle" fill="#1e3a8a" font-family="Segoe UI, sans-serif" font-size="24" font-weight="600">Фото міста (public/city.jpg)</text>
      <text x="50%" y="58%" dominant-baseline="middle" text-anchor="middle" fill="#3b82f6" font-family="Segoe UI, sans-serif" font-size="15">Скопіюйте фото з Лаби №4 у папку public/</text>
    </svg>`
  );

function Image({ city, controls }) {
  // Масив активних зображень дозволяє коректно додавати й видаляти кілька копій
  const [images, setImages] = useState([
    { id: 1, width: controls.initialWidth },
  ]);
  const [nextId, setNextId] = useState(2);

  const handleAdd = () => {
    setImages((prev) => [...prev, { id: nextId, width: controls.initialWidth }]);
    setNextId((prev) => prev + 1);
  };

  const handleIncrease = () => {
    setImages((prev) => {
      if (prev.length === 0) return prev;
      return prev.map((img, idx) =>
        idx === prev.length - 1
          ? { ...img, width: Math.min(img.width + controls.step, controls.maxWidth) }
          : img
      );
    });
  };

  const handleDecrease = () => {
    setImages((prev) => {
      if (prev.length === 0) return prev;
      return prev.map((img, idx) =>
        idx === prev.length - 1
          ? { ...img, width: Math.max(img.width - controls.step, controls.minWidth) }
          : img
      );
    });
  };

  const handleRemove = () => {
    setImages((prev) => prev.slice(0, -1));
  };

  const lastImage = images[images.length - 1];
  const canIncrease = Boolean(lastImage && lastImage.width < controls.maxWidth);
  const canDecrease = Boolean(lastImage && lastImage.width > controls.minWidth);

  return (
    <div className="city-image-block">
      <div className="city-images-list">
        {images.length === 0 ? (
          <p className="empty-image-note">
            Зображення видалено. Натисніть «Додати», щоб повернути фото міста.
          </p>
        ) : (
          images.map((item) => (
            <figure key={item.id} className="city-figure">
              <a
                href={city.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`Перейти на офіційний сайт м. ${city.name}`}
              >
                <img
                  src={city.imageSrc}
                  alt={city.imageAlt}
                  className="city-photo"
                  style={{ width: `${item.width}px` }}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = FALLBACK_CITY_IMAGE;
                  }}
                />
              </a>
            </figure>
          ))
        )}
      </div>

      <div className="image-controls">
        <button type="button" className="ctrl-btn" onClick={handleAdd}>
          Додати
        </button>
        <button
          type="button"
          className="ctrl-btn"
          onClick={handleIncrease}
          disabled={!canIncrease}
        >
          Збільшити
        </button>
        <button
          type="button"
          className="ctrl-btn"
          onClick={handleDecrease}
          disabled={!canDecrease}
        >
          Зменшити
        </button>
        <button
          type="button"
          className="ctrl-btn ctrl-btn-danger"
          onClick={handleRemove}
          disabled={images.length === 0}
        >
          Видалити
        </button>
      </div>
    </div>
  );
}

export default Image;