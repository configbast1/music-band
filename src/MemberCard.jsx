import { useState } from "react";

// MemberCard — картка учасника групи
// Пропси: name, role, born, photo, fact
function MemberCard({ name, role, born, photo, fact }) {
  // useState: показувати/приховувати цікавий факт
  const [showFact, setShowFact] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <div className="member-card">
      <div className="member-photo-wrap">
        {imgError ? (
          <div className="member-photo-fallback">🎤</div>
        ) : (
          <img
            className="member-photo"
            src={photo}
            alt={name}
            onError={() => setImgError(true)}
          />
        )}
      </div>
      <h3 className="member-name">{name}</h3>
      <p className="member-role">{role}</p>
      <p className="member-born">🎂 {born}</p>
      <button
        className="fact-btn"
        onClick={() => setShowFact((prev) => !prev)}
      >
        {showFact ? "Сховати факт ▲" : "Цікавий факт ▼"}
      </button>
      {showFact && <p className="member-fact">💡 {fact}</p>}
    </div>
  );
}

export default MemberCard;
