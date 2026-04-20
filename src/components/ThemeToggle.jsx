import React from 'react';
import './ThemeToggle.css';

export default function ThemeToggle({ isDark, onToggle }) {
  return (
    <button 
      className="theme-toggle"
      onClick={onToggle}
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
    >
      <span className="toggle-track">
        <span className="toggle-thumb"></span>
      </span>
      <span className="toggle-icon">
        {isDark ? '🌙' : '☀️'}
      </span>
    </button>
  );
}
