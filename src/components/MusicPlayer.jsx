import React, { useState, useEffect } from 'react';
import './MusicPlayer.css';

export default function MusicPlayer({ currentAlbum }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);

  const currentSong = currentAlbum?.songs[currentSongIndex] || {
    title: "Electric Hearts",
    duration: "3:45",
    id: 1
  };

  const durationInSeconds = currentSong.duration 
    ? parseInt(currentSong.duration.split(':')[0]) * 60 + parseInt(currentSong.duration.split(':')[1])
    : 225;

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= durationInSeconds) {
            handleNextSong();
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, durationInSeconds]);

  useEffect(() => {
    setProgress((currentTime / durationInSeconds) * 100);
  }, [currentTime, durationInSeconds]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleProgressChange = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    const newTime = (percentage / 100) * durationInSeconds;
    setCurrentTime(Math.floor(newTime));
    setProgress(percentage);
  };

  const handleNextSong = () => {
    if (currentAlbum && currentSongIndex < currentAlbum.songs.length - 1) {
      setCurrentSongIndex(currentSongIndex + 1);
      setCurrentTime(0);
      setIsPlaying(true);
    }
  };

  const handlePrevSong = () => {
    if (currentTime > 3) {
      setCurrentTime(0);
    } else if (currentSongIndex > 0) {
      setCurrentSongIndex(currentSongIndex - 1);
      setCurrentTime(0);
    }
  };

  return (
    <div className="music-player">
      <div className="player-progress-container">
        <div 
          className="player-progress-bar"
          onClick={handleProgressChange}
        >
          <div 
            className="player-progress-fill"
            style={{ width: `${progress}%` }}
          >
            <div className="progress-dot"></div>
          </div>
        </div>
        <div className="player-time">
          <span className="time-current">{formatTime(currentTime)}</span>
          <span className="time-separator">/</span>
          <span className="time-duration">{currentSong.duration || '3:45'}</span>
        </div>
      </div>

      <div className="player-content">
        <div className="player-song-info">
          <div className="player-cover">
            <div 
              className={`cover-img ${isPlaying ? 'playing' : ''}`}
              style={{ background: currentAlbum?.cover || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
            >
              {isPlaying && <div className="cover-pulse"></div>}
            </div>
          </div>

          <div className="song-details">
            <h2 className="song-title">{currentAlbum?.title || 'Electric Hearts'}</h2>
            <p className="song-artist">{currentAlbum?.artist || 'Aurora Sync'}</p>
            <div className="song-meta">
              Now playing: <span className="meta-highlight">{currentSong.title}</span>
            </div>
          </div>
        </div>

        <div className="player-controls">
          <button 
            className="control-btn volume-btn"
            title="Volume"
          >
            <span>🔊</span>
          </button>

          <button 
            className="control-btn prev-btn"
            onClick={handlePrevSong}
            title="Previous"
          >
            <span>⏮</span>
          </button>

          <button 
            className={`control-btn play-btn ${isPlaying ? 'playing' : ''}`}
            onClick={togglePlayPause}
            title={isPlaying ? "Pause" : "Play"}
          >
            <span className={`play-icon ${isPlaying ? 'hidden' : ''}`}>▶</span>
            <span className={`pause-icon ${isPlaying ? '' : 'hidden'}`}>⏸</span>
          </button>

          <button 
            className="control-btn next-btn"
            onClick={handleNextSong}
            title="Next"
          >
            <span>⏭</span>
          </button>

          <button 
            className="control-btn shuffle-btn"
            title="Shuffle"
          >
            <span>🔀</span>
          </button>
        </div>

        <div className="player-actions">
          <button className="action-btn" title="Add to Favorites">
            ❤️
          </button>
          <button className="action-btn" title="Share">
            📤
          </button>
          <button className="action-btn" title="Queue">
            📋
          </button>
        </div>
      </div>
    </div>
  );
}
