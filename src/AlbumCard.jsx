import { useState } from "react";

// AlbumCard — картка альбому
// Пропси: title, year, cover
function AlbumCard({ title, year, cover }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="album-card">
      <div className="album-cover-wrap">
        {imgError ? (
          <div className="album-cover-fallback">💿</div>
        ) : (
          <img
            className="album-cover"
            src={cover}
            alt={title}
            onError={() => setImgError(true)}
          />
        )}
      </div>
      <h4 className="album-title">{title}</h4>
      <p className="album-year">{year}</p>
    </div>
  );
}

export default AlbumCard;
