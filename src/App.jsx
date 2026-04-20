import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';
import MusicPlayer from './components/MusicPlayer';
import ThemeToggle from './components/ThemeToggle';
import { defaultSong } from './data/dummyData';
import './App.css';

export default function App() {
  const [activeNav, setActiveNav] = useState('home');
  const [currentAlbum, setCurrentAlbum] = useState(null);
  const [isDark, setIsDark] = useState(true);

  const handleThemeToggle = () => {
    setIsDark(!isDark);
  };

  return (
    <div className={`app ${isDark ? 'dark-theme' : 'light-theme'}`}>
      <div className="app-container">
        <Sidebar activeNav={activeNav} onNavClick={setActiveNav} />
        
        <div className="main-wrapper">
          <header className="app-header">
            <div className="header-content">
              <h1 className="header-title">Glassmorphic Music Player</h1>
            </div>
            <ThemeToggle isDark={isDark} onToggle={handleThemeToggle} />
          </header>

          <MainContent
            activeNav={activeNav}
            currentAlbum={currentAlbum}
            onAlbumSelect={setCurrentAlbum}
            isDark={isDark}
          />
        </div>
      </div>

      <MusicPlayer currentAlbum={currentAlbum} />
    </div>
  );
}
