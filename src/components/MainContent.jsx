import React from 'react';
import AlbumCard from './AlbumCard';
import './MainContent.css';
import { albums } from '../data/dummyData';

export default function MainContent({ 
  activeNav, 
  currentAlbum, 
  onAlbumSelect,
  isDark 
}) {
  const renderContent = () => {
    switch(activeNav) {
      case 'home':
        return (
          <div className="main-content-container">
            <div className="content-header">
              <div>
                <h1 className="page-title">Featured Albums</h1>
                <p className="page-subtitle">Discover new music curated for you</p>
              </div>
            </div>
            <div className="albums-grid">
              {albums.map(album => (
                <AlbumCard
                  key={album.id}
                  album={album}
                  isPlaying={currentAlbum?.id === album.id}
                  onSelect={onAlbumSelect}
                />
              ))}
            </div>
          </div>
        );

      case 'search':
        return (
          <div className="main-content-container">
            <div className="search-section">
              <div className="search-box">
                <span className="search-icon">🔍</span>
                <input 
                  type="text" 
                  placeholder="Search songs, artists, albums..."
                  className="search-input"
                />
              </div>
              <div className="search-placeholder">
                <div className="placeholder-icon">🎵</div>
                <h2>Start searching</h2>
                <p>Find your favorite music</p>
              </div>
            </div>
          </div>
        );

      case 'library':
        return (
          <div className="main-content-container">
            <div className="content-header">
              <div>
                <h1 className="page-title">Your Library</h1>
                <p className="page-subtitle">All your saved music in one place</p>
              </div>
            </div>
            <div className="library-content">
              <div className="library-section">
                <h2 className="library-section-title">Recently Played</h2>
                <div className="albums-grid">
                  {albums.slice(0, 3).map(album => (
                    <AlbumCard
                      key={album.id}
                      album={album}
                      isPlaying={currentAlbum?.id === album.id}
                      onSelect={onAlbumSelect}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <main className="main-content">
      {renderContent()}
    </main>
  );
}
