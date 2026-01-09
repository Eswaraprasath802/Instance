#!/bin/bash

echo "🚀 Vision UI Dashboard - GitHub Push Script"
echo "==========================================="
echo ""
echo "Repository: https://github.com/Eswaraprasath802/Instance.git"
echo ""
echo "Choose your authentication method:"
echo "1. GitHub CLI (gh auth login)"
echo "2. Personal Access Token"
echo "3. SSH Key"
echo ""
read -p "Enter choice (1-3): " choice

cd /app/vision-ui-dashboard

case $choice in
  1)
    echo "Using GitHub CLI..."
    gh auth login
    git push -u origin main
    ;;
  2)
    read -p "Enter your GitHub Personal Access Token: " token
    git push https://$token@github.com/Eswaraprasath802/Instance.git main
    ;;
  3)
    echo "Using SSH..."
    git remote set-url origin git@github.com:Eswaraprasath802/Instance.git
    git push -u origin main
    ;;
  *)
    echo "Invalid choice"
    exit 1
    ;;
esac

echo ""
echo "✅ Push complete!"
echo "📝 Enable GitHub Pages in repository settings"
echo "🌐 Your site will be live at: https://eswaraprasath802.github.io/Instance/"
