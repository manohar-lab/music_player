# 🚀 Quick Start Guide

## Installation & Running

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

The app will automatically open at `http://localhost:5173`

---

## 🎮 Quick Tour

### What You'll See
1. **Left Sidebar** (or bottom on mobile)
   - Vibe logo with animated gradient
   - Navigation: Home, Search, Library
   - Playlist shortcuts

2. **Main Content Area**
   - Featured albums grid
   - Beautiful gradient covers
   - Play button overlay on hover

3. **Bottom Player**
   - Album artwork
   - Song information
   - Play/Pause/Next/Prev controls
   - Real-time progress bar

### Try These Actions

#### 1. Play Music
- Click any album card
- The album loads in the bottom player
- Click the play button (▶)
- Watch the timer count up!

#### 2. Skip Songs
- Click Next button (⏭) to go to next song
- Click Prev button (⏮) to restart or go back
- Album cover spins when playing

#### 3. Seek Position
- Click anywhere on the progress bar
- Timer jumps to that position
- Hover to see the dot indicator

#### 4. Change Theme
- Click the toggle (☀️/🌙) in top right
- Watch colors shift smoothly!

#### 5. Navigate
- Click "Home" → See featured albums
- Click "Search" → See search interface
- Click "Library" → See your saved music

---

## 📁 File Structure Quick Reference

```
src/
├── components/          ← React components
│   ├── Sidebar.jsx      ← Navigation sidebar
│   ├── MainContent.jsx  ← Album grid and pages
│   ├── AlbumCard.jsx    ← Individual album
│   ├── MusicPlayer.jsx  ← Bottom player bar
│   └── ThemeToggle.jsx  ← Dark/Light switch
├── data/
│   └── dummyData.js     ← Albums, songs data
├── App.jsx              ← Main app component
└── App.css              ← Global styles
```

---

## ⚙️ Available Commands

```bash
# Development
npm run dev      # Start dev server with hot reload

# Production
npm run build    # Build for production
npm run preview  # Preview production build locally
```

---

## 🎨 Want to Customize?

### Add More Albums
Edit `src/data/dummyData.js`:
```js
export const albums = [
  // ... existing
  {
    id: 7,
    title: "My Album",
    artist: "My Artist",
    cover: "linear-gradient(135deg, #color1, #color2)",
    songs: [
      { id: 1, title: "Song 1", duration: "3:45" },
    ]
  }
];
```

### Change Colors
Edit `src/App.css`:
```css
:root {
  --primary-gradient: linear-gradient(...);
  --glow-cyan: rgba(...);
}
```

### Adjust Animations
Look in component `.css` files and modify:
```css
transition: all 0.4s ease;  /* Change duration */
animation: pulse 2s ease;   /* Modify keyframes */
```

---

## 🐛 Troubleshooting

**Port 5173 already in use?**
```bash
# Use a different port
npm run dev -- --port 3000
```

**Styles not loading?**
- Clear browser cache (Ctrl+Shift+Del)
- Restart dev server (Ctrl+C, then npm run dev)

**Animations not smooth?**
- Check browser compatibility
- Ensure hardware acceleration is enabled
- Close other browser tabs

**Album not showing?**
- Make sure album object has all required fields
- Check `src/data/dummyData.js` format

---

## 💡 Pro Tips

1. **Responsive Design**
   - Resize browser window to see mobile layout
   - Press F12 to open DevTools
   - Click device icon for mobile preview

2. **Smooth Experience**
   - Click play and watch the smooth animations
   - Hover over cards for glow effects
   - Click progress bar to seek position

3. **Explore Features**
   - Try theme toggle (top right)
   - Try all navigation items
   - Try searching (search feature ready for implementation)

4. **Performance**
   - All animations are optimized
   - No actual audio processing
   - Runs smoothly on all modern browsers

---

## 🎯 Feature Checklist

✅ Glassmorphism design with blur effects
✅ Smooth animations and transitions
✅ Responsive mobile/tablet/desktop layout
✅ Play/Pause controls
✅ Real-time progress bar with timer
✅ Song navigation (Next/Prev)
✅ Album cover rotation when playing
✅ Dark/Light theme toggle
✅ Glow effects on active elements
✅ Hover animations on cards
✅ Clean component-based architecture
✅ Beautiful dummy data (6 albums × 3 songs)

---

## 🎵 What's Next?

- [ ] Connect to real music API (Spotify, Apple Music)
- [ ] Add local audio file playback
- [ ] Implement playlist management
- [ ] Add volume control slider
- [ ] Save favorites to localStorage
- [ ] Add keyboard shortcuts
- [ ] Sound visualizer
- [ ] Lyrics display

---

## 📚 Learn More

See detailed documentation:
- [README.md](README.md) - Complete guide
- [FEATURES.md](FEATURES.md) - Detailed feature breakdown

---

**Happy listening! 🎵✨**

