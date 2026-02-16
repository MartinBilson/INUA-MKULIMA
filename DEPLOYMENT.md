# 🚀 Deployment Guide - Inua Mkulima Subsidy Program

<!-- API LOGIN PROVIDED HAS AN ISSUES OPTED TO CREATE NEW FUNCTIONAL DUMMY -->
<!-- USERNAME = POS53110 -->
<!-- USER PASSWORD = 123456 -->

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Local Development](#local-development)
3. [Production Build](#production-build)
4. [Deployment Platforms](#deployment-platforms)
5. [Environment Configuration](#environment-configuration)
6. [Post-Deployment Checklist](#post-deployment-checklist)

---

## Prerequisites

- Node.js 18.x or higher
- npm 9.x or higher
- Git (for version control)
- Domain name (optional, for production)

---

## Local Development

### First Time Setup

\`\`\`bash
# 1. Clone or extract the project
cd inua-mkulima

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
\`\`\`

### Development URLs
- **Local**: http://localhost:5173
- **Network**: http://192.168.x.x:5173 (for testing on mobile devices)

### Development Tips
- Hot reload is enabled by default
- Check browser console for any errors
- Use React DevTools for debugging

---

## Production Build

### Build Command
\`\`\`bash
# Create optimized production build
npm run build

# Preview production build locally
npm run preview
\`\`\`

### Build Output
- Location: `dist/` folder
- Contents: 
  - index.html
  - assets/ (JS, CSS, images)
  - Optimized and minified files

### Build Verification
\`\`\`bash
# Check build size
du -sh dist/

# Test production build locally
npm run preview
# Open http://localhost:4173
\`\`\`

---

## Deployment Platforms

### Option 1: Netlify (Recommended)

#### Via Netlify CLI
\`\`\`bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Build and deploy
npm run build
netlify deploy --prod --dir=dist
\`\`\`

#### Via Netlify UI
1. Go to https://app.netlify.com
2. Click "Add new site" → "Import an existing project"
3. Connect your Git repository
4. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
5. Click "Deploy site"

#### Netlify Configuration File
Create `netlify.toml` in project root:
\`\`\`toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
\`\`\`

---

### Option 2: Vercel

#### Via Vercel CLI
\`\`\`bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel --prod
\`\`\`

#### Via Vercel UI
1. Go to https://vercel.com
2. Import your Git repository
3. Vercel auto-detects Vite configuration
4. Click "Deploy"

---

### Option 3: GitHub Pages

#### Setup
\`\`\`bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"

# Update vite.config.ts with base URL:
export default defineConfig({
  base: '/inua-mkulima/',
  plugins: [react()],
})

# Deploy
npm run deploy
\`\`\`

---

### Option 4: AWS S3 + CloudFront

#### S3 Bucket Setup
\`\`\`bash
# 1. Create S3 bucket
aws s3 mb s3://inua-mkulima-app

# 2. Enable static website hosting
aws s3 website s3://inua-mkulima-app \
  --index-document index.html \
  --error-document index.html

# 3. Upload build files
npm run build
aws s3 sync dist/ s3://inua-mkulima-app --delete

# 4. Make bucket public (use appropriate IAM policies in production)
\`\`\`

---

### Option 5: Docker Container

#### Dockerfile
\`\`\`dockerfile
# Build stage
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
\`\`\`

#### nginx.conf
\`\`\`nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location /assets {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
\`\`\`

#### Build and Run
\`\`\`bash
# Build Docker image
docker build -t inua-mkulima .

# Run container
docker run -p 80:80 inua-mkulima
\`\`\`

---

## Environment Configuration

### Environment Variables (if needed in future)

Create `.env.production`:
\`\`\`
VITE_API_URL=https://api.inuamkulima.co.ke
VITE_APP_NAME=Inua Mkulima Subsidy Program
\`\`\`

Access in code:
\`\`\`typescript
const apiUrl = import.meta.env.VITE_API_URL
\`\`\`

---

## Post-Deployment Checklist

### Functional Testing
- [ ] Login flow works (username → password)
- [ ] Product selection and cart management
- [ ] OTP verification with countdown
- [ ] Payment confirmation displays
- [ ] Transaction receipt generates
- [ ] Logout functionality works
- [ ] All navigation links work
- [ ] Session persistence works

### Performance Testing
- [ ] Page load time < 3 seconds
- [ ] No console errors
- [ ] Mobile responsiveness verified
- [ ] All images load correctly
- [ ] Fonts render properly

### Security Checks
- [ ] HTTPS enabled (SSL certificate)
- [ ] sessionStorage works correctly
- [ ] No sensitive data exposed in client
- [ ] CSP headers configured (if applicable)

### Browser Compatibility
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile browsers

### SEO & Meta Tags
- [ ] Page title set correctly
- [ ] Meta description added
- [ ] Favicon displays
- [ ] Open Graph tags (optional)

---

## Monitoring & Maintenance

### Analytics (Optional)
Add Google Analytics or similar:
\`\`\`html
<!-- In index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
\`\`\`

### Error Tracking (Recommended)
Consider integrating:
- Sentry
- LogRocket
- Bugsnag

### Performance Monitoring
Use tools like:
- Google Lighthouse
- WebPageTest
- GTmetrix

---

## Rollback Procedure

### Netlify/Vercel
1. Go to deployment dashboard
2. Find previous successful deployment
3. Click "Publish" on old deployment

### Manual Rollback
\`\`\`bash
# Keep previous build
mv dist dist-backup-$(date +%Y%m%d)

# Restore from backup
mv dist-backup-20240316 dist
\`\`\`

---

## Troubleshooting

### Issue: White screen after deployment
**Solution**: Check browser console. Likely routing issue.
- Ensure `_redirects` or `netlify.toml` is configured
- Verify base URL in `vite.config.ts`

### Issue: Assets not loading (404)
**Solution**: Check asset paths
- Set correct `base` in vite.config.ts
- Verify all assets are in dist folder

### Issue: Environment variables not working
**Solution**: 
- Prefix with `VITE_`
- Rebuild application after changing .env
- Check platform-specific env var setup

---

## Performance Optimization

### Code Splitting
Already enabled via React Router

### Image Optimization
- Use WebP format
- Compress images before deploying
- Consider using CDN for images

### Caching Strategy
\`\`\`javascript
// Add to index.html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="dns-prefetch" href="https://api.example.com">
\`\`\`

### Bundle Analysis
\`\`\`bash
# Install analyzer
npm install --save-dev rollup-plugin-visualizer

# Add to vite.config.ts
import { visualizer } from 'rollup-plugin-visualizer'

plugins: [
  react(),
  visualizer({ open: true })
]

# Build to see bundle size
npm run build
\`\`\`

---

## Support & Documentation

- **Technical Docs**: See README.md
- **API Docs**: (Add when backend is ready)
- **Issue Tracking**: GitHub Issues or Jira

---

**Deployment Guide Version**: 1.0.0  
**Last Updated**: March 2024  
**Maintained By**: Development Team
