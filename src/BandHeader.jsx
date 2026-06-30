// BandHeader — компонент шапки з інформацією про групу
// Пропси: name, genre, formed, country, description
function BandHeader({ name, genre, formed, country, description }) {
  return (
    <header className="band-header">
      <h1 className="band-name">{name}</h1>
      <div className="band-meta">
        <span>🎵 {genre}</span>
        <span>📅 Засновано: {formed}</span>
        <span>🌍 {country}</span>
      </div>
      <p className="band-description">{description}</p>
    </header>
  );
}

export default BandHeader;
