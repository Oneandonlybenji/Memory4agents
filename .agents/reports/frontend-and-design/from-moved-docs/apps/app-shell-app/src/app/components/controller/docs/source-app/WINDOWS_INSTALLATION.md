# 🎮 Gaming Accessories Showcase - Windows 11 Installation Guide

## Overview
This guide will help you install the Gaming Accessories Showcase as a standalone Windows 11 application using Progressive Web App (PWA) technology.

---

## 📋 Prerequisites
- Windows 11 operating system
- Microsoft Edge browser (recommended) or Google Chrome
- Active internet connection for initial installation

---

## 🚀 Installation Methods

### Method 1: Install via Microsoft Edge (Recommended)

#### Step 1: Generate App Icons
1. Open the app in Microsoft Edge
2. Navigate to the `/public/icons/icon-generator.html` page in your browser
3. Click "Download 192x192 Icon" and save it as `icon-192.png`
4. Click "Download 512x512 Icon" and save it as `icon-512.png`
5. Place both files in the `/public/icons/` folder of your project

#### Step 2: Run the Development Server
1. Open Command Prompt or PowerShell
2. Navigate to your project directory:
   ```bash
   cd path\to\your\project
   ```
3. Install dependencies (if not already installed):
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Note the local URL (usually `http://localhost:5173` or similar)

#### Step 3: Install the PWA
1. Open Microsoft Edge
2. Navigate to your local development URL
3. Look for the install icon in the address bar (looks like a computer monitor with a download arrow)
4. Click the install icon
5. In the popup dialog, click "Install"
6. The app will now be installed as a standalone Windows 11 application

#### Step 4: Access Your Installed App
- Find the app in your Windows Start Menu under "Gaming Hub" or "Gaming Accessories Showcase"
- Pin it to your taskbar for easy access
- The app will open in its own window without browser UI

---

### Method 2: Install via Google Chrome

1. Follow Steps 1-2 from Method 1 to generate icons and run the server
2. Open Google Chrome
3. Navigate to your local development URL
4. Click the three-dot menu (⋮) in the top-right corner
5. Select "Apps" → "Install Gaming Accessories Showcase"
6. Click "Install" in the confirmation dialog
7. The app will be installed and accessible from your Start Menu

---

## 🔧 Building for Production Deployment

If you want to deploy this app to a web server and install it from there:

### Step 1: Build the Production Version
```bash
npm run build
```

### Step 2: Deploy to a Web Server
1. Upload the contents of the `dist` folder to your web hosting service
2. Ensure your server is configured to serve the app over HTTPS (required for PWAs)
3. Make sure all files in `/public` are accessible at the root of your domain

### Step 3: Install from the Live URL
1. Open Edge or Chrome
2. Navigate to your deployed website URL
3. Follow the installation steps from Method 1 or Method 2
4. The app will be installed from the live website

---

## ✨ Features After Installation

Once installed, your app will:

✅ **Run as a standalone application** - Opens in its own window without browser tabs or address bar

✅ **Appear in Windows Start Menu** - Launch like any other Windows app

✅ **Work offline** - Service worker caches resources for offline functionality

✅ **Auto-update** - Automatically checks for and installs updates

✅ **Pin to taskbar** - Right-click the app and pin for quick access

✅ **Native-like experience** - Feels like a native Windows application

---

## 🎯 App Features

Your installed Gaming Hub app includes:

- **Interactive Gaming Devices:**
  - Xbox Controller with clickable buttons and draggable analog sticks
  - PS5 DualSense Controller with haptic feedback zones
  - Full mechanical keyboard with programmable macro keys
  - Gaming mouse with 12 macro buttons
  - VR headset with controllers
  - 3D glasses with haptic bracelet
  - Racing wheel cockpit with steering and pedals
  - Phone and tablet with touch screens

- **Comprehensive Settings Menu:**
  - Key bindings configuration
  - Screen settings (resolution, brightness, contrast)
  - Audio settings (master volume, effects, music)
  - Movement settings (sensitivity, acceleration, dead zone)

- **Ethereal Design:**
  - Black and white theme
  - High contrast for accessibility
  - Frosted glass effects
  - Smooth animations

---

## 🔄 Updating the App

The app automatically checks for updates when you launch it. When an update is available:

1. You'll see a prompt asking if you want to reload
2. Click "OK" to update immediately
3. Or close and relaunch the app later to apply updates

---

## 🗑️ Uninstalling the App

### From Windows Settings:
1. Open Windows Settings (Win + I)
2. Go to "Apps" → "Installed apps"
3. Find "Gaming Hub" or "Gaming Accessories Showcase"
4. Click the three-dot menu and select "Uninstall"

### From Microsoft Edge:
1. Open Edge
2. Go to `edge://apps`
3. Find your app
4. Click the three-dot menu and select "Uninstall"

### From Google Chrome:
1. Open Chrome
2. Go to `chrome://apps`
3. Right-click the app icon
4. Select "Remove from Chrome"

---

## 🐛 Troubleshooting

### "Install" button doesn't appear
- Make sure you're using HTTPS or localhost
- Check that the manifest.json file is properly configured
- Clear browser cache and reload the page

### App doesn't work offline
- Make sure the service worker registered successfully (check browser console)
- Try reinstalling the app
- Check that all resources are properly cached

### App won't update
- Manually check for updates by closing and reopening the app
- Clear the app cache in browser settings
- Uninstall and reinstall the app

### Icons don't appear correctly
- Verify that both icon-192.png and icon-512.png are in the /public/icons/ folder
- Regenerate icons using the icon-generator.html page
- Clear browser cache and reinstall

---

## 📞 Additional Resources

- **PWA Documentation:** https://web.dev/progressive-web-apps/
- **Microsoft Edge PWAs:** https://docs.microsoft.com/en-us/microsoft-edge/progressive-web-apps-chromium/
- **Service Workers:** https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API

---

## 🎉 Enjoy Your Gaming Hub!

Your Gaming Accessories Showcase is now installed as a fully functional Windows 11 application. Launch it from your Start Menu and enjoy the interactive gaming experience!

For the best experience:
- Use landscape orientation
- Enable hardware acceleration in your browser settings (Edge/Chrome)
- Close other resource-intensive applications for smooth performance

Happy gaming! 🎮
