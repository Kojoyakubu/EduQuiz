# Deployment Guide - EduQuiz

This guide will help you deploy EduQuiz to the internet so teachers and students can access it from anywhere.

## 🌍 Deployment Options

### Option 1: Heroku (Easiest - FREE tier available)

**Pros**: Easy, auto-scaling, minimal configuration
**Cons**: Free tier has limitations, may sleep with inactivity

#### Steps:

1. **Create Heroku Account**
   - Go to: https://www.heroku.com
   - Sign up (free tier available)

2. **Install Heroku CLI**
   ```bash
   # Windows: Download from https://devcenter.heroku.com/articles/heroku-cli
   # Mac: brew tap heroku/brew && brew install heroku
   # Linux: curl https://cli-assets.heroku.com/install.sh | sh
   ```

3. **Login to Heroku**
   ```bash
   heroku login
   ```

4. **Initialize Git Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

5. **Create Heroku App**
   ```bash
   heroku create your-app-name
   ```

6. **Set MongoDB URI**
   - Use MongoDB Atlas (free cloud database)
   - Go to: https://www.mongodb.com/cloud/atlas
   - Create account and cluster (free tier)
   - Get connection string
   
   ```bash
   heroku config:set MONGODB_URI="mongodb+srv://username:password@cluster.mongodb.net/eduquiz"
   heroku config:set EMAIL_USER="your-email@gmail.com"
   heroku config:set EMAIL_PASSWORD="your-app-password"
   heroku config:set EMAIL_FROM="EduQuiz"
   ```

7. **Deploy**
   ```bash
   git push heroku main
   # or: git push heroku master
   ```

8. **Open App**
   ```bash
   heroku open
   ```

Your app is now live at: `https://your-app-name.herokuapp.com`

---

### Option 2: DigitalOcean (Good - PAID)

**Pros**: Affordable, reliable, good for production
**Cons**: Requires some server management

#### Steps:

1. **Create DigitalOcean Account**
   - Go to: https://www.digitalocean.com
   - Minimum: $5/month for basic droplet

2. **Create Ubuntu Droplet**
   - Choose: Ubuntu 22.04 LTS
   - Size: $6/month (minimum)
   - Region: Choose closest to your location

3. **SSH into Droplet**
   ```bash
   ssh root@your-droplet-ip
   ```

4. **Install Node.js and MongoDB**
   ```bash
   # Update system
   apt update && apt upgrade -y

   # Install Node.js
   curl -sL https://deb.nodesource.com/setup_18.x | bash -
   apt install -y nodejs

   # Install MongoDB
   apt install -y mongodb-org
   systemctl start mongod
   systemctl enable mongod
   ```

5. **Install PM2 (Process Manager)**
   ```bash
   npm install -g pm2
   ```

6. **Clone and Setup EduQuiz**
   ```bash
   cd /home
   git clone your-repo-url eduquiz
   cd eduquiz
   npm install
   
   # Create .env file
   nano .env
   # Add your configuration
   ```

7. **Start with PM2**
   ```bash
   pm2 start server.js --name "eduquiz"
   pm2 startup
   pm2 save
   ```

8. **Setup Firewall**
   ```bash
   ufw allow 22
   ufw allow 80
   ufw allow 443
   ufw enable
   ```

9. **Setup Nginx Reverse Proxy**
   ```bash
   apt install -y nginx
   
   # Create config
   nano /etc/nginx/sites-available/eduquiz
   ```

   Add:
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:5000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

   Enable:
   ```bash
   ln -s /etc/nginx/sites-available/eduquiz /etc/nginx/sites-enabled/
   nginx -t
   systemctl restart nginx
   ```

10. **Setup SSL (HTTPS)**
    ```bash
    apt install -y certbot python3-certbot-nginx
    certbot --nginx -d your-domain.com
    ```

Your app is now running on: `https://your-domain.com`

---

### Option 3: AWS (Advanced - PAID)

**Pros**: Powerful, scalable, production-grade
**Cons**: Complex setup, pricing can vary

#### Simple approach:

1. Create EC2 instance (t3.micro - free tier eligible)
2. Follow similar steps as DigitalOcean above
3. Use RDS for MongoDB (or MongoDB Atlas)
4. Use Route 53 for domain management
5. Use CloudFront for CDN

See AWS documentation for detailed steps.

---

### Option 4: Azure (Advanced - PAID)

**Pros**: Microsoft integration, enterprise features
**Cons**: Complex setup

Similar to AWS approach. See Azure documentation.

---

### Option 5: Render (Easy - FREE)

**Pros**: Easy to use, free tier available
**Cons**: Free tier limitations

#### Steps:

1. Go to: https://render.com
2. Sign up
3. Create new Web Service
4. Connect GitHub repo
5. Set environment variables
6. Deploy

---

## 🔒 SSL/HTTPS Setup

**Important**: Always use HTTPS for security

Options:
1. **Let's Encrypt** (FREE) - Use Certbot
2. **Heroku** - Automatic HTTPS
3. **Cloudflare** (FREE) - CDN + SSL

## 🌐 Custom Domain

1. Buy domain from:
   - GoDaddy
   - Namecheap
   - Google Domains
   - Local provider

2. Update nameservers to point to hosting provider

3. Configure DNS records

## 📊 Monitoring & Maintenance

### Uptime Monitoring
- Pingdom (free tier)
- UptimeRobot (free tier)
- Healthchecks.io

### Error Tracking
- Sentry (free tier)
- LogRocket

### Database Backup
- MongoDB Atlas - Automatic backups
- Manual backups scheduled

## 🚨 Before Going Live

- [ ] Test all features thoroughly
- [ ] Configure error handling
- [ ] Set up monitoring
- [ ] Enable HTTPS/SSL
- [ ] Configure backups
- [ ] Test email functionality
- [ ] Load test with multiple users
- [ ] Update README with new URL
- [ ] Create user documentation
- [ ] Brief teachers on usage

## 🎓 Best Practices for Schools

1. **Access Control**
   - Consider adding teacher authentication
   - IP whitelist school network

2. **Data Privacy**
   - Ensure GDPR/FERPA compliance
   - Regular backups
   - Secure credentials

3. **Performance**
   - Monitor database size
   - Clean old data periodically
   - Use CDN for static files

4. **Support**
   - Create FAQ document
   - Set up help email
   - Train administrators

## 💾 Database Backup Strategy

### MongoDB Atlas (Cloud)
- Automatic daily backups
- Manual snapshots
- Downloadable backups

### Self-hosted MongoDB
```bash
# Backup
mongodump --out /backups/$(date +%Y%m%d)

# Restore
mongorestore /backups/20240101
```

Schedule with cron:
```bash
0 2 * * * /path/to/backup-script.sh
```

## 📈 Scaling Tips

If getting many users:

1. **Database Optimization**
   - Add indexes
   - Archive old results
   - Optimize queries

2. **Caching**
   - Redis cache for quizzes
   - Browser caching
   - CDN for static files

3. **Load Balancing**
   - Multiple server instances
   - Load balancer (nginx, HAProxy)
   - Database replication

4. **Monitoring**
   - New Relic
   - DataDog
   - CloudWatch

## 🆘 Troubleshooting Deployment

### 500 Error
- Check server logs
- Verify MongoDB connection
- Check environment variables

### Slow Performance
- Enable database indexes
- Monitor memory usage
- Check network latency

### Email Not Working
- Verify SMTP credentials
- Check firewall/port
- Test with curl

### Students Can't Connect
- Verify domain DNS
- Check CORS configuration
- Ensure SSL working

## 📞 Getting Help

1. Heroku docs: https://devcenter.heroku.com/
2. DigitalOcean guides: https://www.digitalocean.com/community/tutorials/
3. Node.js docs: https://nodejs.org/en/docs/
4. MongoDB docs: https://docs.mongodb.com/

---

**Happy Deploying! 🚀**
