# ExamPro - Deployment Guide

## Vercel Deployment (Recommended)

### Prerequisites
- GitHub account with repository
- Vercel account (free)

### Steps

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import GitHub repository
   - Select your repo

3. **Configure Environment Variables**
   - In Vercel Dashboard → Settings → Environment Variables
   - Add these variables:
     ```
     MONGODB_URI=mongodb+srv://...
     JWT_SECRET=your-secret-key
     GEMINI_API_KEY=your-gemini-key
     NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
     ```

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Your app is live!

### Production Checklist

- [ ] Update `NEXT_PUBLIC_APP_URL` to production domain
- [ ] Enable HTTPS (automatic with Vercel)
- [ ] Configure custom domain (optional)
- [ ] Set up error monitoring (Sentry)
- [ ] Enable analytics
- [ ] Test all features in production
- [ ] Set up backups for MongoDB
- [ ] Monitor performance with Vercel Analytics

## Environment Variables for Production

```env
# Database - Use MongoDB Atlas Production Tier
MONGODB_URI=mongodb+srv://prod_user:strong_password@cluster.mongodb.net/cbt_exams_prod

# Security - Use strong 32+ character secret
JWT_SECRET=your-super-secret-key-minimum-32-characters-long

# AI
GEMINI_API_KEY=your-production-gemini-key

# Domain
NEXT_PUBLIC_APP_URL=https://yourdomain.com

# Optional: Payment Processing
KORAPAY_SECRET_KEY=prod-secret-key
KORAPAY_PUBLIC_KEY=prod-public-key
```

## Database Production Setup

1. **MongoDB Atlas Production**
   - Upgrade to paid tier for better SLAs
   - Enable automated backups
   - Set up replica sets for high availability
   - Configure IP whitelist (add Vercel IPs)

2. **Database Optimization**
   - Create indexes on frequently queried fields
   - Regular backup schedule
   - Monitor connection pool
   - Enable Query Performance Advisor

## Monitoring & Maintenance

### Logging
- Vercel provides automatic error logging
- Check Vercel Dashboard for 500 errors
- Use `console.error()` for debugging (visible in logs)

### Performance Monitoring
- Vercel Analytics shows Core Web Vitals
- Monitor API response times
- Check database query performance

### Regular Tasks
- Review admin analytics weekly
- Monitor user growth
- Check exam upload quality
- Review server logs monthly

## Scaling Considerations

As you grow:

1. **Database**
   - Upgrade MongoDB tier if needed
   - Optimize indexes
   - Consider sharding for massive scale

2. **CDN**
   - Vercel Edge Network (automatic)
   - Cache static assets
   - Use image optimization

3. **API Rate Limiting**
   - Implement rate limiting for upload endpoint
   - Use caching for frequently accessed data

## Security Hardening

1. **HTTPS** - Automatic with Vercel
2. **CORS** - Configure for your domain only
3. **Rate Limiting** - Protect auth endpoints
4. **Input Validation** - Already implemented
5. **SQL Injection** - MongoDB queries are parameterized
6. **CSRF** - Token-based auth prevents this

## Troubleshooting Deployment

### Build Fails
```bash
# Clear cache and rebuild
npm run build
# Check for TypeScript errors
npm run type-check
```

### Database Connection Error
- Verify MongoDB IP whitelist includes Vercel IPs
- Check connection string format
- Test connection locally first

### Environment Variables Not Loading
- Ensure variables are set in Vercel Dashboard
- Restart deployment after adding variables
- Check variable names exactly match code

### Slow Performance
- Check database query efficiency
- Enable Vercel Analytics to identify bottlenecks
- Optimize MongoDB indexes
- Consider caching strategies

## Domain Setup

1. **Buy Domain** - Namecheap, GoDaddy, etc.
2. **Point to Vercel**
   - Go to Vercel Dashboard → Domains
   - Add your domain
   - Update nameservers at domain registrar
3. **Wait for Propagation** - Usually 24 hours
4. **Verify HTTPS** - Automatic certificate issued

## Backup & Recovery

### Automated Backups
- MongoDB Atlas automatic daily backups (included)
- Keep at least 7 days of backups
- Test restore monthly

### Code Backups
- GitHub serves as code backup
- Tag important releases
- Maintain release notes

## Cost Estimation

- **Vercel**: Free tier sufficient for small-medium apps
- **MongoDB Atlas**: $0-100/month depending on usage
- **Domain**: $10-15/year
- **Gemini API**: $0.075/1K input + $0.30/1K output (very cheap)

## Going Live Checklist

- [ ] All tests passing
- [ ] Environment variables configured
- [ ] Database migrated and tested
- [ ] Admin can upload exams
- [ ] Students can take exams
- [ ] Results display correctly
- [ ] No console errors
- [ ] Mobile responsive verified
- [ ] Backup strategy in place
- [ ] Monitoring set up
- [ ] Support plan ready

## Support

For deployment issues:
1. Check Vercel logs in dashboard
2. Review MongoDB Atlas monitoring
3. Test locally with same .env variables
4. Check Vercel documentation
5. Contact Vercel support for infrastructure issues
