# IRBA2026 Ranking System 🏀

מערכת דירוג אנונימית לשחקני קבוצת הכדורסל. המערכת מאפשרת לכל משתמש לדרג את השחקנים פעם אחת (עם אפשרות לעדכן), ומנהל הקבוצה יכול לראות את התוצאות המצטברות.

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Database**: SQLite (better-sqlite3)
- **Drag & Drop**: @dnd-kit
- **Direction**: RTL (Hebrew support)

## Prerequisites

- Node.js 18+
- npm or yarn
- SQLite3 (for native bindings)

## Local Development Setup

1. **Clone and install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   Create a `.env.local` file in the root directory:
   ```env
   ADMIN_PASSWORD=avivr121
   NODE_ENV=development
   ```

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Open browser**:
   Navigate to `http://localhost:3000`

The database will be automatically created at `./data/irba.sqlite` on first run.

## Project Structure

```
irba-ranking/
├── app/                      # Next.js App Router pages
│   ├── api/                  # API routes
│   ├── admin/                # Admin pages
│   ├── rank/                 # Ranking page
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Home page
├── components/               # React components
├── lib/                      # Utility modules
│   ├── db.ts                 # Database operations
│   ├── cookies.ts            # Cookie management
│   ├── validation.ts         # Ranking validation
│   └── constants.ts          # Player list
├── types/                    # TypeScript types
└── data/                     # SQLite database (auto-created)
```

## Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `ADMIN_PASSWORD` | Password for admin login | Yes | - |
| `NODE_ENV` | Environment mode | No | `development` |

## Production Build & Deployment

### Build

```bash
npm run build
```

This creates an optimized production build in the `.next` directory.

### Run Production Server

```bash
npm start
```

By default, the server runs on port 3000. You can specify a different port:

```bash
PORT=3002 npm start
```

## PM2 Configuration

For production deployment on EC2, use PM2 to manage the Node.js process:

```bash
# Install PM2 globally
npm install -g pm2

# Start the application
pm2 start npm --name "irba-ranking" -- start

# Or with custom port
PORT=3002 pm2 start npm --name "irba-ranking" -- start

# Save PM2 configuration
pm2 save

# Setup PM2 to start on system boot
pm2 startup
```

### PM2 Useful Commands

```bash
# View status
pm2 status

# View logs
pm2 logs irba-ranking

# Restart
pm2 restart irba-ranking

# Stop
pm2 stop irba-ranking

# Delete
pm2 delete irba-ranking
```

### PM2 Ecosystem File (Optional)

Create `ecosystem.config.js`:

```javascript
module.exports = {
  apps: [{
    name: 'irba-ranking',
    script: 'npm',
    args: 'start',
    env: {
      NODE_ENV: 'production',
      PORT: 3002,
      ADMIN_PASSWORD: 'avivr121'
    }
  }]
}
```

Then run:
```bash
pm2 start ecosystem.config.js
```

## Apache Reverse Proxy Configuration

Add the following VirtualHost configuration to your Apache configuration:

```apache
<VirtualHost *:80>
    ServerName irba.playersdiner.com

    ProxyPreserveHost On
    ProxyPass / http://localhost:3002/
    ProxyPassReverse / http://localhost:3002/

    # Optional: Logging
    ErrorLog ${APACHE_LOG_DIR}/irba-error.log
    CustomLog ${APACHE_LOG_DIR}/irba-access.log combined
</VirtualHost>
```

If using HTTPS (recommended):

```apache
<VirtualHost *:443>
    ServerName irba.playersdiner.com

    SSLEngine on
    SSLCertificateFile /path/to/certificate.crt
    SSLCertificateKeyFile /path/to/private.key

    ProxyPreserveHost On
    ProxyPass / http://localhost:3002/
    ProxyPassReverse / http://localhost:3002/
</VirtualHost>
```

**Enable required Apache modules**:
```bash
sudo a2enmod proxy
sudo a2enmod proxy_http
sudo a2enmod ssl  # If using HTTPS
sudo systemctl restart apache2
```

## Database

- **Location**: `./data/irba.sqlite`
- **Schema**:
  - Table: `rankings`
    - `user_id` (TEXT PRIMARY KEY)
    - `ranking_json` (TEXT)
    - `updated_at` (TEXT)

### Backup

```bash
# Backup database
cp data/irba.sqlite data/irba.sqlite.backup.$(date +%Y%m%d)

# Restore from backup
cp data/irba.sqlite.backup.YYYYMMDD data/irba.sqlite
```

## API Routes

| Route | Method | Description |
|-------|--------|-------------|
| `/api/me` | GET | Get or create user UID, check if ranking exists |
| `/api/my-ranking` | GET | Get current user's ranking |
| `/api/submit-ranking` | POST | Submit or update ranking |
| `/api/admin/login` | POST | Admin login |
| `/api/admin/logout` | POST | Admin logout |
| `/api/admin/summary` | GET | Get leaderboard summary (requires admin) |

## Security Features

- HttpOnly cookies for session management
- Server-side validation of all rankings
- Admin routes protected by cookie authentication
- No exposure of individual user rankings to clients
- Secure password comparison

## Troubleshooting

### Database Errors

If you encounter database locking issues, ensure only one instance of the app is running.

### Port Already in Use

Change the port:
```bash
PORT=3002 npm run dev
```

### Better-sqlite3 Native Bindings

If you see errors about native bindings, rebuild:
```bash
npm rebuild better-sqlite3
```

On Linux (EC2), you may need:
```bash
sudo apt-get install build-essential python3
npm rebuild better-sqlite3
```

## License

Private project for IRBA2026 basketball group.
