module.exports = {
  apps: [{
    name: 'irba-ranking',
    script: 'npm',
    args: 'start',
    cwd: '/var/www/irba-ranking',
    env: {
      NODE_ENV: 'production',
      PORT: 3002,
    },
    error_file: '/var/www/irba-ranking/logs/pm2-error.log',
    out_file: '/var/www/irba-ranking/logs/pm2-out.log',
    log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
    merge_logs: true,
    autorestart: true,
    watch: false,
    max_memory_restart: '1G',
    instances: 1,
    exec_mode: 'fork',
  }]
}
