# 🚀 Deployment Guide

## Quick Deploy to Vercel

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Deploy to Vercel:**
   ```bash
   npx vercel
   ```
   - Follow the prompts to link your GitHub repository
   - Vercel will automatically deploy on every push to main

3. **Custom Domain (Optional):**
   - Add your domain in Vercel dashboard
   - Update DNS settings as instructed
   - SSL certificate is automatically configured

## Alternative: Deploy to Netlify

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify:**
   - Drag and drop the `dist` folder to Netlify
   - Or connect your GitHub repository for automatic deployments

## Environment Setup

### For Production Images
Replace placeholder images in `public/images/` with actual movie poster designs:

- `roboscribe-poster.jpg` - Dark blue theme with waveforms
- `sharepoint-poster.jpg` - Corporate split-screen design  
- `theta-tau-poster.jpg` - Brotherhood/network theme
- `robot-poster.jpg` - Futuristic robot with sensors

### EmailJS Integration (Optional)
To enable the contact form:

1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Create an email service
3. Update the Contact component with your service details
4. Add your EmailJS public key

## Performance Optimization

### Image Optimization
- Use WebP format for better compression
- Optimize images to reasonable sizes (max 800px width)
- Consider lazy loading for images below the fold

### Bundle Optimization
- The project is already optimized with Vite
- Consider code splitting for larger applications
- Monitor bundle size with `npm run build`

## SEO Optimization

### Meta Tags
Update `index.html` with:
- Updated description
- Open Graph tags for social sharing
- Twitter Card meta tags

### Analytics
Add Google Analytics or similar:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
```

## Monitoring

### Performance Monitoring
- Use Vercel Analytics (built-in)
- Consider adding Web Vitals monitoring
- Monitor Core Web Vitals scores

### Error Tracking
- Add Sentry or similar error tracking
- Monitor JavaScript errors in production

## Backup Strategy

1. **Code**: GitHub repository (already set up)
2. **Images**: Store in version control or CDN
3. **Configuration**: Document all environment variables

## Maintenance

### Regular Updates
- Keep dependencies updated
- Monitor security vulnerabilities
- Update content regularly

### Performance Monitoring
- Check Core Web Vitals monthly
- Monitor loading times
- Test on various devices

---

🎬 Your cinematic portfolio is ready to impress! 🎬
