import React from 'react';
import './Sidebar.css';

export default function Sidebar({ activeNav, onNavClick }) {
  const navItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'search', label: 'Search', icon: '🔍' },
    { id: 'library', label: 'Library', icon: '📚' }
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <span className="logo-icon">♪</span>
          <span className="logo-text">Vibe</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map(item => (
          <button
            key={item.id}
            className={`nav-item ${activeNav === item.id ? 'active' : ''}`}
            onClick={() => onNavClick(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
            {activeNav === item.id && <span className="active-indicator"></span>}
          </button>
        ))}
      </nav>

      <div className="sidebar-playlists">
        <h3 className="playlists-title">Your Playlists</h3>
        <div className="playlists-list">
          <button className="playlist-item">
            <span>❤️</span> Liked Songs
          </button>
          <button className="playlist-item">
            <span>🔥</span> Trending
          </button>
          <button className="playlist-item">
            <span>⭐</span> Favorites
          </button>
        </div>
      </div>

      <div className="sidebar-footer">
        <p className="beta-tag">v1.0</p>
      </div>
    </aside>
  );
}
