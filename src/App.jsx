import { useState } from "react";
import { band, members, albums } from "./data";
import BandHeader from "./BandHeader";
import MemberCard from "./MemberCard";
import AlbumCard from "./AlbumCard";

function App() {
  // useState: активна вкладка — "members" або "albums"
  const [activeTab, setActiveTab] = useState("members");

  return (
    <div className="app">
      {/* BandHeader отримує дані через пропси */}
      <BandHeader
        name={band.name}
        genre={band.genre}
        formed={band.formed}
        country={band.country}
        description={band.description}
      />

      <main className="main">
        {/* Вкладки */}
        <div className="tabs">
          <button
            className={`tab-btn ${activeTab === "members" ? "active" : ""}`}
            onClick={() => setActiveTab("members")}
          >
            🎤 Учасники
          </button>
          <button
            className={`tab-btn ${activeTab === "albums" ? "active" : ""}`}
            onClick={() => setActiveTab("albums")}
          >
            💿 Альбоми
          </button>
        </div>

        {/* Учасники */}
        {activeTab === "members" && (
          <div className="members-grid">
            {members.map((member) => (
              // MemberCard отримує дані через пропси
              <MemberCard
                key={member.id}
                name={member.name}
                role={member.role}
                born={member.born}
                photo={member.photo}
                fact={member.fact}
              />
            ))}
          </div>
        )}

        {/* Альбоми */}
        {activeTab === "albums" && (
          <div className="albums-grid">
            {albums.map((album) => (
              // AlbumCard отримує дані через пропси
              <AlbumCard
                key={album.id}
                title={album.title}
                year={album.year}
                cover={album.cover}
              />
            ))}
          </div>
        )}
      </main>

      <footer className="footer">
        <p>© 2025 Nirvana Fan Page • Зроблено на React</p>
      </footer>
    </div>
  );
}

export default App;
