# Deployment Guide - Drasken CRM Dashboard

Complete guide to deploy your CRM dashboard to production.

---

## 🚀 Deployment Platforms

### ⭐ Vercel (Recommended - Easiest)

**Best for:** Next.js projects, automatic deployments, free tier available

#### Step 1: Prepare Code
```bash
# Build locally to verify
npm run build
npm start

# Push to GitHub
git add .
git commit -m "Initial commit"
git push origin main
```

#### Step 2: Deploy to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import from GitHub
4. Select your repository
5. Configure:
   - Framework: Next.js (auto-detected)
   - Root Directory: ./
   - Build Command: `npm run build`
   - Output Directory: `.next`
6. Click "Deploy"

#### Step 3: Access Your Site
- Live URL provided (e.g., `https://drasken-crm.vercel.app`)
- Automatic deployments on push to main

#### Benefits:
✅ Free tier available  
✅ Automatic HTTPS  
✅ Auto-deployments from Git  
✅ Built-in analytics  
✅ Edge functions  
✅ Database integrations  

---

### 🐳 Docker Deployment

**Best for:** Self-hosted servers, cloud platforms with Docker support

#### Step 1: Create Dockerfile
```dockerfile
# Dockerfile in project root
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy project
COPY . .

# Build Next.js
RUN npm run build

# Expose port
EXPOSE 3000

# Start app
CMD ["npm", "start"]
```

#### Step 2: Create .dockerignore
```
node_modules
.next
.git
.gitignore
README.md
.env
.env.local
```

#### Step 3: Build Docker Image
```bash
# Build image
docker build -t drasken-crm .

# Run container
docker run -p 3000:3000 drasken-crm
```

#### Step 4: Push to Docker Hub
```bash
# Login to Docker Hub
docker login

# Tag image
docker tag drasken-crm yourusername/drasken-crm

# Push image
docker push yourusername/drasken-crm
```

---

### ☁️ Cloud Platform Deployments

#### AWS (EC2)
```bash
# 1. SSH into EC2 instance
ssh -i your-key.pem ec2-user@your-instance-ip

# 2. Install Node.js
curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash
sudo yum install -y nodejs

# 3. Clone repository
git clone https://github.com/yourusername/drasken-crm.git
cd drasken-crm

# 4. Install and build
npm install
npm run build

# 5. Start with PM2 (recommended)
npm install -g pm2
pm2 start npm --name "drasken" -- start
pm2 save
pm2 startup

# 6. Set up Nginx reverse proxy
# (Configure Nginx to forward traffic to port 3000)
```

#### Google Cloud (App Engine)
```bash
# 1. Initialize Google Cloud
gcloud init

# 2. Create app.yaml
# (See template below)

# 3. Deploy
gcloud app deploy
```

**app.yaml template:**
```yaml
runtime: nodejs18
env: standard

handlers:
  - url: /.*
    script: auto

env_variables:
  NODE_ENV: "production"
```

#### Azure App Service
```bash
# 1. Create resource group
az group create --name drasken-rg --location eastus

# 2. Create App Service Plan
az appservice plan create \
  --name drasken-plan \
  --resource-group drasken-rg \
  --sku B1 --is-linux

# 3. Create Web App
az webapp create \
  --resource-group drasken-rg \
  --plan drasken-plan \
  --name drasken-crm-app \
  --runtime "node|18-lts"

# 4. Deploy code
az webapp up --name drasken-crm-app
```

#### Heroku (Free tier deprecated, but still available)
```bash
# 1. Install Heroku CLI
npm install -g heroku

# 2. Create Procfile
echo "web: npm start" > Procfile

# 3. Login and create app
heroku login
heroku create drasken-crm

# 4. Deploy
git push heroku main
```

---

## 📋 Pre-Deployment Checklist

### Code Quality
- [ ] `npm run lint` passes without errors
- [ ] `npm run build` completes successfully
- [ ] No TypeScript errors
- [ ] All imports are correct
- [ ] No console.log() left in code

### Testing
- [ ] Tested locally with `npm start`
- [ ] Tested on multiple screen sizes
- [ ] Tested on mobile devices
- [ ] All links work correctly
- [ ] Login functionality works
- [ ] Search and filter features work
- [ ] No broken images or styling

### Security
- [ ] Demo credentials clearly marked
- [ ] No sensitive data in code
- [ ] Environment variables (if any) configured
- [ ] HTTPS enabled on production
- [ ] Security headers configured

### Performance
- [ ] Images optimized
- [ ] Bundle size acceptable
- [ ] No unnecessary dependencies
- [ ] CSS properly minified
- [ ] JavaScript minified by Next.js

### Documentation
- [ ] README.md updated
- [ ] SETUP.md up to date
- [ ] Code comments added
- [ ] Environment variables documented

---

## 🔐 Production Configuration

### Environment Variables
Create `.env.production.local`:
```env
# API Configuration (if using backend)
NEXT_PUBLIC_API_URL=https://api.yourdomain.com

# Analytics (optional)
NEXT_PUBLIC_GA_ID=your-analytics-id

# Feature Flags (optional)
NEXT_PUBLIC_ENABLE_ANALYTICS=true
```

### Build Configuration
Update `next.config.ts` for production:
```typescript
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Compression
  compress: true,
  // Security headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
```

---

## 🚀 Performance Optimization

### Bundle Analysis
```bash
# Build and analyze
npm run build

# Analyze with next/bundle-analyzer
npm install --save-dev @next/bundle-analyzer
```

Update `next.config.ts`:
```typescript
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

module.exports = withBundleAnalyzer({
  // your config
});
```

Run analysis:
```bash
ANALYZE=true npm run build
```

### Image Optimization
- Place images in `public/` folder
- Use Next.js Image component (if adding images)
- Compress images before upload

### CSS Optimization
- Tailwind CSS automatically purges unused styles
- Ensure content paths are correct in tailwind.config.ts

---

## 📊 Monitoring & Analytics

### Vercel Analytics
- Automatically enabled
- No additional setup needed
- Monitor Core Web Vitals

### Custom Analytics
Add to `app/layout.tsx`:
```typescript
// Google Analytics
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

---

## 🆘 Troubleshooting Deployment

### Build Fails
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

### Port Already in Use
```bash
# Use different port
PORT=3001 npm start
```

### Memory Issues (Large builds)
```bash
# Increase Node memory
NODE_OPTIONS="--max-old-space-size=2048" npm run build
```

### Environment Variables Not Loading
- Check `.env.production.local` file
- Verify variable names in code
- Restart application after env changes

### CORS Issues
- Check API endpoint configuration
- Add proper CORS headers if using backend

---

## 🔄 Continuous Deployment (CI/CD)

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
      - run: npm run lint
      - name: Deploy to Vercel
        uses: vercel/action@master
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
```

---

## 📱 Mobile App Deployment (Optional)

### Convert to Progressive Web App (PWA)
1. Add manifest.json
2. Add service worker
3. Install next-pwa package
4. Enable in next.config.ts

### Native App (React Native)
- Use Expo or React Native CLI
- Port components to React Native
- Separate mobile and web code

---

## 🆔 Domain & DNS Setup

### Connect Custom Domain (Vercel)
1. Go to Vercel project settings
2. Domains → Add domain
3. Update DNS records at registrar:
   - CNAME: yourdomain.com → cname.vercel-dns.com
   - A record: 76.76.19.132
4. Vercel auto-provisions SSL certificate

### Update DNS (Other Providers)
1. Get nameservers from hosting provider
2. Update domain registrar DNS settings
3. Wait for propagation (24-48 hours)
4. Verify with `nslookup yourdomain.com`

---

## 🔒 SSL/HTTPS

### Automatic (Vercel, Netlify, Heroku)
- Automatically provisioned
- Auto-renewal
- No additional cost

### Manual (Self-hosted)
```bash
# Using Let's Encrypt with Certbot
sudo certbot certonly --standalone -d yourdomain.com
sudo certbot renew --dry-run
```

---

## 📈 Scaling Considerations

### When Scaling Needed
- High traffic expected
- Multiple server instances
- Global audience
- Advanced features

### Scaling Solutions
- **Load Balancer** - Distribute traffic
- **CDN** - Cache static content (Cloudflare, CloudFront)
- **Database** - Add database layer
- **Cache** - Redis for session/data caching

---

## 🚀 Post-Deployment

### After Going Live
1. Monitor uptime and performance
2. Check error logs daily
3. Test all features
4. Monitor Core Web Vitals
5. Backup database (if applicable)
6. Set up monitoring alerts
7. Plan regular updates

### Maintenance
- Keep dependencies updated
- Monitor security advisories
- Backup data regularly
- Monitor performance metrics
- Plan quarterly reviews

---

## 📞 Support Resources

- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Vercel Documentation](https://vercel.com/docs)
- [Docker Documentation](https://docs.docker.com)
- [AWS Documentation](https://docs.aws.amazon.com)

---

**Last Updated: May 30, 2026**

Happy Deploying! 🎉
