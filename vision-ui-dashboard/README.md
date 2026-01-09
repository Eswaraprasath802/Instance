# 🌞 Vision UI Dashboard - Solar Inverter Monitoring System

![Vision UI Dashboard](https://images.unsplash.com/photo-1689443111384-1cf214df988a?w=1200&h=400&fit=crop)

## 🎨 Overview

Vision UI Dashboard is a stunning, glassmorphism-themed admin panel designed specifically for smart solar inverter monitoring systems. Built with pure HTML, CSS (Bootstrap 5), and vanilla JavaScript, it features real-time data visualization, beautiful animations, and a modern solar sunset color scheme.

### ✨ Key Features

- **📊 Real-time Monitoring** - Live power generation metrics with smooth animations
- **📈 Advanced Analytics** - Interactive charts powered by ApexCharts
- **🎯 Glassmorphism Design** - Modern frosted glass UI with backdrop blur effects
- **🎨 Solar Sunset Theme** - Beautiful gradient colors (light red to orange)
- **🤖 Robot Decorations** - Playful, friendly robot illustrations
- **📱 Fully Responsive** - Mobile-first design that works on all devices
- **⚡ Zero Dependencies** - No build process required, just open and use
- **🔔 Smart Notifications** - Categorized alert system
- **🗺️ Interactive Map** - Geographic view of installations (Leaflet.js)
- **👤 User Management** - Complete profile and settings pages

## 📁 Project Structure

```
vision-ui-dashboard/
│
├── assets/
│   ├── css/
│   │   └── now-ui-dashboard.css       # Main stylesheet with glassmorphism
│   │
│   ├── js/
│   │   └── now-ui-dashboard.js        # Main dashboard logic
│   │
│   └── img/
│       └── (Robot decorations loaded from CDN)
│
└── examples/
    ├── dashboard.html         # 📊 Main dashboard with all charts
    ├── login.html            # 🔐 Login page
    ├── signup.html           # ✍️ Registration page
    ├── tables.html           # 📋 Device management table
    ├── notifications.html    # 🔔 Notification center
    ├── map.html             # 🗺️ Geographic installation map
    ├── icons.html           # 🎨 UI component showcase
    ├── typography.html      # 📄 Reports and typography
    ├── user.html            # 👤 User profile & settings
    └── upgrade.html         # 💎 Pricing & upgrade page
```

## 🚀 Getting Started

### Option 1: Direct Use (Recommended)

1. **Extract the ZIP file**
   ```bash
   unzip vision-ui-dashboard.zip
   cd vision-ui-dashboard
   ```

2. **Open in browser**
   - Double-click `examples/login.html` to start
   - Or open `examples/dashboard.html` directly

### Option 2: Local Server

```bash
# Using Python
python -m http.server 8000

# Or using Node.js
npx http-server -p 8000

# Then visit: http://localhost:8000/examples/dashboard.html
```

## 🎨 Design System

### Color Palette (Solar Sunset Theme)

```css
/* Primary Colors */
--primary-red: #F34A3C      /* Hot solar center */
--primary-orange: #FD5D35   /* Energetic glow */
--warm-orange: #FF7A3A      /* Sunset sky */
--bright-orange: #FF9B4A    /* Diffused sunlight */
--soft-orange: #FEC38F      /* Peachy haze */
--light-cream: #FFE0BF      /* Horizon fade */

/* Background */
--dark-navy: #0F1419        /* Deep space */
--dark-blue: #1A1F3A        /* Night sky */

/* Glassmorphism */
--glass-bg: rgba(255, 255, 255, 0.08)
--glass-border: rgba(255, 255, 255, 0.18)
```

## 📊 Features

### Dashboard
- Real-time power metrics (updates every 3 seconds)
- Interactive charts (Power, Voltage, Current, Energy, Efficiency)
- Smooth data transitions (no sudden spikes)
- Device status table
- Environmental impact tracking

### Charts Included
- **Line/Area Charts** - Power generation over time
- **Bar Charts** - Daily energy comparison
- **Donut Charts** - Energy distribution
- **Gauge Charts** - System efficiency
- **Multi-axis Charts** - Voltage & current

### Pages
1. **Login/Signup** - Beautiful authentication pages
2. **Dashboard** - Main metrics and charts
3. **Tables** - Device management with filters
4. **Notifications** - Categorized alert system
5. **Map** - Geographic installation view
6. **Profile** - User settings and preferences
7. **Reports** - Performance analytics
8. **Components** - UI element showcase
9. **Upgrade** - Pricing plans

## 🔧 Customization

### Change Colors
Edit `/assets/css/now-ui-dashboard.css`:
```css
:root {
  --primary-orange: #YOUR_COLOR;
}
```

### Modify Update Interval
Edit `/assets/js/now-ui-dashboard.js`:
```javascript
const config = {
  updateInterval: 3000,  // milliseconds
};
```

## 🌐 CDN Resources

- **Fonts**: Google Fonts (Inter)
- **Icons**: Font Awesome 6.4.0
- **Framework**: Bootstrap 5.3.0
- **Charts**: ApexCharts latest
- **Maps**: Leaflet 1.9.4

## 📱 Browser Support

✅ Chrome 90+ | ✅ Firefox 88+ | ✅ Safari 14+ | ✅ Edge 90+

## 🚀 Deployment to GitHub

```bash
cd vision-ui-dashboard
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/Eswaraprasath802/Instance.git
git branch -M main
git push -u origin main
```

Enable GitHub Pages in repository settings to view live!

## 📧 Support

- GitHub: https://github.com/Eswaraprasath802/Instance
- Issues: Create an issue for bugs or feature requests

---

**Made with ❤️ for Solar Energy Monitoring**

*Vision UI Dashboard - December 2024*
