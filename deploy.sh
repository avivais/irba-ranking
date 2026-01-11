#!/bin/bash
# Deployment script for IRBA Ranking app
# Usage: ./deploy.sh

set -e

SERVER="ubuntu@ec2-98-84-90-118.compute-1.amazonaws.com"
SSH_KEY="$HOME/.ssh/VaisenKey.pem"
REMOTE_PATH="/var/www/irba-ranking"
ARCHIVE="/tmp/irba-ranking-deploy.tar.gz"

echo "Building application..."
npm run build

echo "Creating deployment archive (excluding macOS metadata)..."
# COPYFILE_DISABLE=1 prevents macOS from adding extended attributes
# --exclude='._*' excludes macOS resource fork files
# --exclude='.DS_Store' excludes macOS directory metadata
COPYFILE_DISABLE=1 tar -czf "$ARCHIVE" \
  --exclude='node_modules' \
  --exclude='.next' \
  --exclude='.env.local' \
  --exclude='data' \
  --exclude='.git' \
  --exclude='*.log' \
  --exclude='.DS_Store' \
  --exclude='._*' \
  .

echo "Uploading archive to server..."
scp -i "$SSH_KEY" "$ARCHIVE" "$SERVER:/tmp/"

echo "Deploying on server..."
ssh -i "$SSH_KEY" "$SERVER" << 'ENDSSH'
cd /var/www/irba-ranking
tar -xzf /tmp/irba-ranking-deploy.tar.gz
npm install
npm run build
pm2 restart irba-ranking
echo "Deployment complete!"
ENDSSH

echo "Cleaning up..."
rm "$ARCHIVE"

echo "✅ Deployment finished successfully!"
