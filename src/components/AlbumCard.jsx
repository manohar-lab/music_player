import React from 'react';
import './AlbumCard.css';

export default function AlbumCard({ album, isPlaying, onSelect }) {
  return (
    <div 
      className={`album-card ${isPlaying ? 'playing' : ''}`}
      onClick={() => onSelect(album)}
    >
      <div className="album-cover">
        <div 
          className="cover-image"
          style={{ background: album.cover }}
        >
          <div className="play-overlay">
            <button className="play-button">
              <span className="play-icon">▶</span>
            </button>
          </div>
        </div>
        {isPlaying && (
          <div className="now-playing-badge">
            <span className="badge-text">Now Playing</span>
            <span className="equalizer">
              <span className="bar"></span>
              <span className="bar"></span>
              <span className="bar"></span>
            </span>
          </div>
        )}
      </div>

      <div className="album-info">
        <h3 className="album-title">{album.title}</h3>
        <p className="album-artist">{album.artist}</p>
        <div className="song-count">{album.songs.length} songs</div>
      </div>
    </div>
  );
}
