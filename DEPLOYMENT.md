# 📦 Build & Deployment Guide

## Building for Production

### Step 1: Create Production Build
```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

### Step 2: Test Build Locally
```bash
npm run preview
```

Opens the production build at a local URL for testing before deployment.

---

## Deployment Options

### 1. **Vercel** (Recommended)
Fastest and easiest deployment for React/Vite apps.

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repo to Vercel dashboard.

### 2. **Netlify**
Easy drag-and-drop or Git-connected deployment.

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

### 3. **GitHub Pages**
Free hosting with your GitHub repo.

**Setup:**
1. Add to `vite.config.js`:
```js
export default {
  base: '/music_player/',
  // ... rest of config
}
```

2. Create deploy script in `package.json`:
```json
"scripts": {
  "deploy": "npm run build && gh-pages -d dist"
}
```

3. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

4. Deploy:
```bash
npm run deploy
```

### 4. **Traditional Web Hosting**
Upload to any web server (Hostinger, Bluehost, etc.)

**Steps:**
1. Build: `npm run build`
2. Upload `dist` folder contents to your web server
3. Done!

### 5. **Docker** (For containers)
Create `Dockerfile`:
```dockerfile
FROM node:18 AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Build and run:
```bash
docker build -t music-player .
docker run -p 80:80 music-player
```

---

## Environment Variables

Create `.env` file for configuration:

```env
VITE_API_URL=https://api.example.com
VITE_SPOTIFY_CLIENT_ID=your_client_id
VITE_APP_NAME=Glassmorphic Music Player
```

Usage in code:
```js
const apiUrl = import.meta.env.VITE_API_URL;
```

---

## Performance Optimization

### 1. Code Splitting
Vite automatically creates chunks. Monitor with:
```bash
npm run build
# Check dist folder sizes
```

### 2. Image Optimization
Since we use gradients, no images to optimize!

### 3. Bundle Analysis
```bash
npm install --save-dev vite-plugin-visualizer
```

Add to `vite.config.js`:
```js
import { visualizer } from "vite-plugin-visualizer";

export default {
  plugins: [visualizer()]
}
```

### 4. Minification
Vite handles this automatically in production.

---

## SEO Optimization

Add to `index.html`:
```html
<meta name="description" content="Modern glassmorphic music player with smooth animations and responsive design.">
<meta name="keywords" content="music player, glassmorphism, react, vite">
<meta name="author" content="Your Name">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta property="og:title" content="Glassmorphic Music Player">
<meta property="og:description" content="A premium music player experience">
<meta property="og:type" content="website">
```

---

## Performance Metrics

### Target Scores
- **Lighthouse Performance**: 95+
- **Lighthouse Accessibility**: 95+
- **Lighthouse Best Practices**: 95+
- **Lighthouse SEO**: 90+

### Monitor with:
```bash
# Using Lighthouse
npm install -g lighthouse
lighthouse https://your-deployed-url.com --output-path=./report.html
```

---

## CI/CD Setup

### GitHub Actions Example
Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - uses: vercel/action@master
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
```

---

## Domain Setup

### Custom Domain on Vercel
1. Go to Vercel Project Settings
2. Navigate to "Domains"
3. Add your custom domain
4. Follow DNS instructions

### Custom Domain on Netlify
1. Go to Netlify Site Settings
2. Navigate to "Domain management"
3. Add custom domain
4. Update DNS records

---

## Monitoring & Analytics

### Add Google Analytics
```html
<!-- In index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### Add Error Tracking (Sentry)
```bash
npm install @sentry/react @sentry/tracing
```

```js
// In main App
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: process.env.VITE_SENTRY_DSN,
  environment: process.env.VITE_ENV,
});
```

---

## Update & Maintenance

### Version Control
Update `package.json` version:
```json
"version": "1.0.1"
```

Tag release:
```bash
git tag -a v1.0.1 -m "Release 1.0.1"
git push origin v1.0.1
```

### Update Dependencies
```bash
# Check for updates
npm outdated

# Update all
npm update

# Update specific package
npm install package@latest
```

---

## Troubleshooting Deployment

### Build Fails
```bash
# Clear cache
rm -rf node_modules dist
npm install
npm run build
```

### Blank Page After Deploy
- Check browser console for errors
- Verify `base` path in `vite.config.js`
- Check if dist files uploaded correctly

### Performance Issues
- Run Lighthouse audit
- Check bundle size: `npm run build`
- Enable gzip compression on server

### Styles Not Loading
- Check CSS files path
- Verify `.gitignore` doesn't exclude CSS
- Clear browser cache

---

## Rollback Procedures

### Revert to Previous Version
```bash
git log --oneline
git revert <commit-hash>
git push origin main
```

### Redeploy on Vercel
- Automatic with git push
- Or manually trigger in Vercel dashboard

---

## Security Checklist

- [ ] No sensitive data in code
- [ ] Environment variables configured
- [ ] HTTPS enabled
- [ ] CSP headers configured
- [ ] No console.log() in production
- [ ] Dependencies updated
- [ ] npm audit clean

Run security audit:
```bash
npm audit
npm audit fix
```

---

## Cost Estimate (Monthly)

| Platform | Cost | Notes |
|----------|------|-------|
| Vercel | FREE | Generous free tier |
| Netlify | FREE | Free tier sufficient |
| GitHub Pages | FREE | Perfect for this app |
| AWS | ~$5-10 | if you scale |
| Custom VPS | ~$5-20 | DigitalOcean, Linode |

---

## Final Checklist Before Deploy

- [ ] All features working locally
- [ ] Build runs without errors
- [ ] No console warnings/errors
- [ ] Responsive design tested
- [ ] Links all working
- [ ] Meta tags added
- [ ] Analytics configured
- [ ] Performance optimized
- [ ] Security checked
- [ ] README updated

---

**Your Glassmorphic Music Player is ready for the world! 🚀**

