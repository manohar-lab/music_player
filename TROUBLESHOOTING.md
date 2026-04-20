# 🔧 Troubleshooting & Tips Guide

## Installation Issues

### Issue: `npm install` fails

**Error message:**
```
npm ERR! code ERESOLVE
npm ERR! ERESOLVE unable to resolve dependency tree
```

**Solution:**
```bash
# Use legacy peer deps flag
npm install --legacy-peer-deps

# Or use newer npm version
npm install -g npm@latest
npm install
```

---

### Issue: Node version incompatible

**Error message:**
```
The engine "node" is incompatible with this package
```

**Solution:**
```bash
# Check your Node version
node --version

# Need Node 16+, so either:
# 1. Update Node from https://nodejs.org/
# 2. Or use Node Version Manager:
nvm install 18
nvm use 18
```

---

## Development Server Issues

### Issue: Port 5173 already in use

**Error message:**
```
Port 5173 is in use
```

**Solutions:**
```bash
# Option 1: Use different port
npm run dev -- --port 3000

# Option 2: Kill process on port (macOS/Linux)
lsof -i :5173
kill -9 <PID>

# Option 3: Kill process on port (Windows)
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

---

### Issue: Hot Module Replacement (HMR) not working

**Symptoms:**
- Changes don't reflect in browser
- Need to manually refresh

**Solutions:**
```bash
# Restart dev server
Ctrl+C
npm run dev

# Clear browser cache
Ctrl+Shift+Delete

# Check firewall isn't blocking port
```

---

## Build Issues

### Issue: Build fails with error

**Error message:**
```
Error: [some file] failed to parse
```

**Solutions:**
```bash
# 1. Check for syntax errors
npm run build

# 2. Clear dist folder and rebuild
rm -rf dist
npm run build

# 3. Verify all imports are correct
# Check file paths are accurate

# 4. Clear node_modules and reinstall
rm -rf node_modules
npm install
npm run build
```

---

### Issue: Build succeeds but site is blank

**Causes:**
- Wrong base path in vite.config.js
- CSS not loading
- JavaScript error on page

**Solutions:**
```bash
# 1. Check console for errors
# - Open DevTools (F12)
# - Check Console tab

# 2. Verify base path
# In vite.config.js, ensure:
export default defineConfig({
  base: './',  // or '/music_player/' if deploying to subfolder
})

# 3. Rebuild
npm run build
npm run preview

# 4. Check dist folder exists and has files
ls dist/  # Should show index.html, assets/, etc.
```

---

## Performance Issues

### Issue: App runs slowly

**Symptoms:**
- Animations stutter
- Scrolling is jittery
- Page takes long to load

**Solutions:**
```bash
# 1. Check browser hardware acceleration
# Chrome: Settings → Advanced → System → toggle Hardware acceleration

# 2. Close other browser tabs and apps

# 3. Clear cache and reload
Ctrl+Shift+Delete
Ctrl+Shift+R (hard refresh)

# 4. Check CPU usage
# Windows: Task Manager (Ctrl+Shift+Esc)
# macOS: Activity Monitor
# Look for high CPU processes

# 5. Profile in DevTools
# Chrome: DevTools → Performance → Record
# Record 5-10 seconds of interaction
# Analyze the timeline
```

---

## Animation & Styling Issues

### Issue: Animations are choppy

**Cause:**
- Animating wrong properties
- GPU not used

**Solution:**
- All animations use `transform` and `opacity` (GPU optimized)
- Avoid animating: `width`, `height`, `left`, `top`, `background`

**Already optimized:**
```css
/* ✓ Good - GPU accelerated */
transform: translateY(-8px);
opacity: 0.8;
box-shadow: ...;

/* ✗ Bad - CPU intensive */
height: 200px;
width: 300px;
margin-left: 20px;
```

---

### Issue: Glassmorphism effect not showing

**Cause:**
- Browser doesn't support backdrop-filter
- CSS not loading properly

**Solution:**
```bash
# 1. Check browser compatibility
# Backdrop-filter works on:
# - Chrome 76+
# - Firefox 103+
# - Safari 9+
# - Edge 79+

# 2. Verify CSS is loaded
# DevTools → Elements → Check computed styles
# Look for: backdrop-filter: blur(20px)

# 3. Check for CSS errors
# DevTools → Console tab
# Look for CSS parsing errors
```

---

### Issue: Progress bar not updating

**Cause:**
- JavaScript error preventing state update
- Browser console issue

**Solution:**
```bash
# 1. Open DevTools (F12)
# 2. Check Console tab for errors
# 3. Clear console and try again
# 4. Hard refresh: Ctrl+Shift+R
# 5. If still broken, check:
#    - isPlaying state updates
#    - Timer interval is running
#    - Progress calculation is correct
```

---

## Mobile & Responsive Issues

### Issue: Layout breaks on mobile

**Cause:**
- Viewport meta tag missing
- CSS media queries not working

**Solution:**
```html
<!-- Check index.html has this line -->
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

---

### Issue: Touch interactions not responsive

**Cause:**
- No touch event listeners
- Button sizes too small

**Solution:**
- All buttons are 40px+ (accessible size)
- Event listeners use standard onClick (works on touch)
- Try using phone DevTools mode (F12 → Toggle device toolbar)

---

### Issue: Images/Gradients look weird on mobile

**Cause:**
- Different browser rendering

**Solutions:**
```bash
# 1. Test on actual device
# 2. Check in DevTools mobile view
# 3. Try different browser

# 4. If gradients look different:
# Safari renders slightly different
# Add vendor prefixes (already done in code)
```

---

## Browser Compatibility Issues

### Chrome/Edge Issues
```bash
# Issue: Blur effects not working
# Solution: Enable hardware acceleration in settings

# Issue: Scrollbar styling wrong
# Solution: Use ::-webkit-scrollbar (already in CSS)
```

---

### Firefox Issues
```bash
# Issue: backdrop-filter not working
# Supported in Firefox 103+
# Fallback: Uses semi-transparent background

# Issue: Gradients look different
# Solution: Firefox renders slightly different, but still good
```

---

### Safari Issues
```bash
# Issue: -webkit prefixes needed
# Solution: Already included in CSS

# Issue: Animations jittery
# Solution: Check GPU acceleration (System Preferences)
```

---

## State Management Issues

### Issue: Album doesn't update in player

**Cause:**
- Click handler not firing
- State not updating

**Solution:**
```jsx
// In App.jsx, verify onClick handler:
<AlbumCard 
  onSelect={setCurrentAlbum}  // ← Must have this
  album={album}
  isPlaying={currentAlbum?.id === album.id}  // ← Check this
/>
```

---

### Issue: Play/Pause button doesn't work

**Cause:**
- State not updating
- Interval not running

**Solution:**
```jsx
// In MusicPlayer.jsx, check:
const togglePlayPause = () => {
  setIsPlaying(!isPlaying);  // ← Must update state
};

useEffect(() => {
  let interval;
  if (isPlaying) {  // ← Check interval starts
    interval = setInterval(() => {
      // ... update time
    }, 1000);
  }
  return () => clearInterval(interval);
}, [isPlaying]);
```

---

## CSS & Styling Issues

### Issue: Colors look washed out

**Cause:**
- Low opacity values
- Color space issue

**Solution:**
```css
/* Increase opacity */
rgba(100, 200, 255, 0.6)  /* Was 0.3 */

/* Or use solid color */
color: #64c8ff
```

---

### Issue: Text is hard to read

**Cause:**
- Low contrast on background

**Solution:**
```css
/* Increase font weight */
font-weight: 700;  /* Instead of 500 */

/* Or change color */
color: #fff;  /* Instead of rgba(255, 255, 255, 0.5) */

/* Check contrast ratio ≥ 4.5:1 */
```

---

### Issue: Scrollbar not visible

**Cause:**
- Custom scrollbar CSS not working in browser

**Solution:**
```bash
# Works in: Chrome, Edge, Safari
# Doesn't work in: Firefox (yet)
# Firefox shows default scrollbar (acceptable)

# To debug:
# 1. Open DevTools
# 2. Go to Elements
# 3. Find scrollable element
# 4. Check computed styles
```

---

## Data & Content Issues

### Issue: Albums not showing

**Cause:**
- Data not imported correctly
- Empty array

**Solution:**
```jsx
// In MainContent.jsx, verify:
import { albums } from '../data/dummyData';  // ← Correct path

console.log(albums);  // ← Should log 6 albums
console.log(albums.length);  // ← Should be 6
```

---

### Issue: Songs don't progress

**Cause:**
- Duration calculation wrong
- Timer not advancing

**Solution:**
```js
// Duration format: "3:45" (string)
const durationInSeconds = 
  parseInt("3:45".split(':')[0]) * 60 +  // 3 * 60 = 180
  parseInt("3:45".split(':')[1]);        // 45
// Result: 225 seconds ✓

// Verify in console:
console.log(durationInSeconds);  // Should be 225
```

---

## Performance Optimization Tips

### 1. Monitor Bundle Size
```bash
npm run build

# Check dist folder:
# - Should be ~200KB total
# - Gzipped: ~60KB
```

### 2. Monitor Runtime Performance
```bash
# 1. Open DevTools Performance tab
# 2. Click Record
# 3. Interact with app for 5-10 seconds
# 4. Click Stop
# 5. Analyze the timeline

# Look for:
# - Tasks over 50ms (slow)
# - Layout thrashing (multiple reflows)
# - Dropped frames
```

### 3. Monitor Memory Usage
```bash
# 1. Open DevTools Memory tab
# 2. Take heap snapshot
# 3. Interact with app
# 4. Take another snapshot
# 5. Compare

# Should be stable, not constantly growing
```

---

## Debugging Tips

### Enable Debug Mode
```jsx
// Add to App.jsx
const [debug, setDebug] = useState(false);

// Toggle with keyboard shortcut
useEffect(() => {
  const handleKeyPress = (e) => {
    if (e.key === '`') setDebug(!debug);  // Backtick key
  };
  window.addEventListener('keydown', handleKeyPress);
  return () => window.removeEventListener('keydown', handleKeyPress);
}, [debug]);

// Log debug info
if (debug) {
  console.log('Current Album:', currentAlbum);
  console.log('Is Playing:', isPlaying);
  console.log('Progress:', progress);
}
```

---

### Common Console Errors & Fixes

```javascript
// Error: "Cannot read property 'id' of null"
// Fix: Check if currentAlbum exists before accessing
currentAlbum?.id

// Error: "Warning: setState on unmounted component"
// Fix: Cleanup effect
useEffect(() => {
  return () => {
    // Cleanup code
  };
}, []);

// Error: "Function.prototype.apply called on non-function"
// Fix: Verify callback is a function
typeof onSelect === 'function' && onSelect(album)
```

---

## FAQ

### Q: Can I use this commercially?
A: Yes! MIT license allows commercial use.

### Q: How do I add real audio?
A: Use HTML5 Audio API:
```jsx
const audio = new Audio(url);
audio.play();
audio.pause();
```

### Q: Can I connect to Spotify API?
A: Yes! Check Spotify Web API documentation and update `dummyData.js`.

### Q: How do I deploy this?
A: See [DEPLOYMENT.md](DEPLOYMENT.md)

### Q: How do I customize colors?
A: Edit `src/App.css` CSS variables.

### Q: Why is performance slow?
A: Check GPU acceleration, close other apps, hard refresh browser.

---

## When to Ask for Help

If you've tried the above and still stuck, gather this info:

1. **Error message** (full screenshot)
2. **Browser & version** (Chrome 120, Firefox 121, etc.)
3. **Operating system** (Windows, macOS, Linux)
4. **Steps to reproduce** (exactly what you did)
5. **Console errors** (DevTools → Console)
6. **Code changes** (if you modified anything)

---

## Resources

- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [CSS Backdrop Filter](https://caniuse.com/backdrop-filter)
- [MDN Web Docs](https://developer.mozilla.org/)
- [Browser DevTools](https://developer.chrome.com/docs/devtools/)

---

**Remember: Most issues are just typos, cache problems, or browser quirks. Clear cache, restart, and try again! 🎵**

