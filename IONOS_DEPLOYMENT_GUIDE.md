# 🚀 IONOS Deployment Guide for CozyFlame

## Overview
CozyFlame is a **single codebase Next.js application**. Everything (frontend, backend APIs, admin dashboard) runs together on one domain - **no CORS configuration needed**.

---

## 📋 Pre-Deployment Checklist

### 1. Environment Variables
Create a `.env.production` file with these variables:

```bash
# Database
DATABASE_URL="your-production-database-url"

# Stripe
STRIPE_SECRET_KEY="sk_live_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_live_..."

# Admin
ADMIN_PASSWORD="YourSecurePassword123!"

# Email (Resend or similar)
RESEND_API_KEY="re_..."
EMAIL_FROM="noreply@yourdomain.com"

# AliExpress (if using)
ALIEXPRESS_APP_KEY="..."
ALIEXPRESS_APP_SECRET="..."

# Site URL
NEXT_PUBLIC_SITE_URL="https://yourdomain.com"
```

### 2. Build the Application
```bash
npm run build
```

This creates an optimized production build in the `.next` folder.

---

## 🌐 IONOS Hosting Setup

### Method 1: Deploy with Node.js (Recommended)

1. **Choose a hosting plan** that supports Node.js (IONOS VPS or Managed Hosting)

2. **Upload your files** via FTP/SFTP:
   - Upload entire project directory
   - Exclude `node_modules`, `.git`, `.env.local`

3. **SSH into your server** and run:
   ```bash
   cd /path/to/your/app
   npm install --production
   npm run build
   npm start
   ```

4. **Configure PM2** for process management:
   ```bash
   npm install -g pm2
   pm2 start npm --name "cozyflame" -- start
   pm2 save
   pm2 startup
   ```

5. **Set up Nginx** as reverse proxy (optional but recommended):
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

### Method 2: Static Export (Limited Features)

⚠️ **Note**: This method doesn't support API routes. Use Method 1 instead.

---

## 🔐 Accessing Admin Dashboard

### Public Access URLs:
- **Main Website**: `https://yourdomain.com`
- **Admin Dashboard**: `https://yourdomain.com/admin`
- **Orders**: `https://yourdomain.com/admin/orders`
- **Products**: `https://yourdomain.com/admin/products`
- **Coupons**: `https://yourdomain.com/admin/coupons`
- **Metrics**: `https://yourdomain.com/metrics`

### Login Credentials:
- Default password: `Password123!`
- **⚠️ IMPORTANT**: Change this in your `.env.production` file!

### Security Best Practices:
1. Use a strong, unique admin password
2. Consider adding IP whitelist in Nginx for `/admin` routes
3. Enable HTTPS/SSL (Let's Encrypt via Certbot)
4. Set up rate limiting for admin endpoints

---

## 📂 Project Structure

```
CozyFlame/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Homepage
│   ├── admin/
│   │   └── page.tsx       # 🔐 Unified Admin Dashboard
│   ├── api/               # Backend API routes
│   │   ├── admin/         # Admin endpoints
│   │   ├── checkout/      # Stripe checkout
│   │   └── ...
│   └── ...
├── components/            # React components
├── lib/                   # Utilities
├── public/               # Static assets
└── prisma/               # Database schema
```

### Key Routes:
- `/` - Customer-facing website
- `/admin` - Admin login & dashboard
- `/api/*` - Backend API endpoints

---

## 🔧 CORS Configuration (Not Needed!)

Since this is a **single Next.js application**, all routes are on the same domain:
- ✅ Frontend: `yourdomain.com`
- ✅ API: `yourdomain.com/api/*`
- ✅ Admin: `yourdomain.com/admin`

**No CORS configuration required!** Everything communicates within the same origin.

---

## 🗄️ Database Setup

### Option 1: IONOS MySQL Database
1. Create a MySQL database in IONOS control panel
2. Note the connection details
3. Update `DATABASE_URL` in `.env.production`
4. Run migrations:
   ```bash
   npx prisma migrate deploy
   npx prisma db seed
   ```

### Option 2: External Database (Recommended)
Use a managed database service:
- **PlanetScale** (free tier available)
- **Supabase** (PostgreSQL)
- **Railway**

Benefits: Better performance, automatic backups, easier scaling

---

## 🚦 Deployment Steps Summary

1. **Prepare environment variables** (`.env.production`)
2. **Build the application** (`npm run build`)
3. **Upload to IONOS** via FTP/SFTP
4. **Install dependencies** (`npm install --production`)
5. **Run database migrations** (`npx prisma migrate deploy`)
6. **Start the application** (`pm2 start npm --name cozyflame -- start`)
7. **Configure domain** in IONOS control panel
8. **Enable SSL** (Let's Encrypt)
9. **Test all routes**:
   - Main site: `https://yourdomain.com`
   - Admin: `https://yourdomain.com/admin`
   - API: `https://yourdomain.com/api/metrics`

---

## 🔍 Testing After Deployment

### 1. Test Main Website
- Visit `https://yourdomain.com`
- Check product pages
- Test add to cart
- Complete a test purchase

### 2. Test Admin Dashboard
- Visit `https://yourdomain.com/admin`
- Login with admin password
- Navigate through tabs:
  - 📊 Metrics
  - 📦 Products
  - 🛒 Orders
  - 🎟️ Coupons
  - 💬 Chatbot

### 3. Test API Endpoints
```bash
curl https://yourdomain.com/api/metrics
curl https://yourdomain.com/api/reviews
```

---

## 🐛 Troubleshooting

### Issue: 502 Bad Gateway
**Solution**: Ensure Node.js process is running
```bash
pm2 status
pm2 logs cozyflame
```

### Issue: Can't access admin
**Solution**: Clear cookies and try logging in again
- Password is set in `ADMIN_PASSWORD` environment variable

### Issue: API routes return 404
**Solution**: Make sure you're running `npm start` (not `npm run dev`)
- Production mode serves from `.next` build folder

### Issue: Database connection error
**Solution**: Check `DATABASE_URL` format
```
mysql://username:password@host:port/database
```

---

## 📞 Admin Dashboard URLs

Once deployed, share these links with your team:

- **Admin Login**: `https://yourdomain.com/admin`
- **Direct Links** (after login):
  - Products: `https://yourdomain.com/admin/products`
  - Orders: `https://yourdomain.com/admin/orders`
  - Coupons: `https://yourdomain.com/admin/coupons`
  - Chatbot: `https://yourdomain.com/admin/chatbot`

**Note**: The new unified dashboard at `/admin` has tabs for quick navigation between Metrics and Products without leaving the page!

---

## 🎯 Performance Tips

1. **Enable caching** in Nginx
2. **Use CDN** for static assets (IONOS CDN or Cloudflare)
3. **Optimize images** (already configured in `next.config.js`)
4. **Monitor with PM2**:
   ```bash
   pm2 monit
   ```

---

## 🔒 Security Hardening

1. **Change default admin password** immediately
2. **Rate limit admin routes** in Nginx:
   ```nginx
   location /admin {
       limit_req zone=admin burst=5;
       proxy_pass http://localhost:3000;
   }
   ```
3. **Enable HTTPS only** (redirect HTTP to HTTPS)
4. **Set secure headers** in `next.config.js`
5. **Regular backups** of database and files

---

## ✅ Post-Deployment Checklist

- [ ] Website loads on production domain
- [ ] Admin dashboard accessible and working
- [ ] All API endpoints responding
- [ ] Database connected and seeded
- [ ] SSL certificate active
- [ ] Admin password changed from default
- [ ] Test order completes successfully
- [ ] Email notifications working
- [ ] Payment processing functional (Stripe)
- [ ] Analytics tracking
- [ ] PM2 process saved and set to auto-restart

---

## 📚 Additional Resources

- [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
- [IONOS Hosting Guide](https://www.ionos.com/help/)
- [PM2 Documentation](https://pm2.keymetrics.io/docs/usage/quick-start/)
- [Let's Encrypt SSL Setup](https://letsencrypt.org/getting-started/)

---

**🎉 You're all set! Your CozyFlame store is now live and ready to make sales!**
