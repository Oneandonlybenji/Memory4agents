# Converting to Windows 11 Desktop App

## Overview
This guide explains how to convert your browser application into a downloadable Windows 11 desktop app using Electron.

## Prerequisites
- Node.js installed (v18 or later)
- Git for version control
- Windows 11 for testing

## Step-by-Step Setup

### 1. Export Your Code
Export all the files from Figma Make to your local machine.

### 2. Initialize Electron Project

```bash
# In your project directory
npm init -y
npm install --save-dev electron electron-builder
npm install --save-dev vite @vitejs/plugin-react
```

### 3. Project Structure
```
your-app/
├── electron/
│   └── main.js          (Electron main process)
├── src/
│   ├── App.tsx          (Your React app)
│   ├── components/      (All your components)
│   └── ...
├── package.json
├── electron-builder.json
└── vite.config.ts
```

### 4. Update package.json

Add these scripts:
```json
{
  "name": "ethereal-browser",
  "version": "1.0.0",
  "main": "electron/main.js",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "electron:dev": "electron .",
    "electron:build": "vite build && electron-builder"
  }
}
```

### 5. Build for Windows

```bash
# Development mode
npm run dev
npm run electron:dev

# Build Windows installer
npm run electron:build
```

### 6. Output
The Windows installer will be created in the `dist/` directory:
- `Ethereal Browser Setup 1.0.0.exe` (installer)
- Or unpacked version for testing

## Important Notes

### Security Considerations
- The iframe-based web content display may need security configurations
- Consider implementing Content Security Policy (CSP)
- Be careful with `nodeIntegration` settings

### Windows 11 Specific
- The app will support Windows 11's snap layouts
- Consider adding a custom title bar for better Windows 11 integration
- Enable Mica or Acrylic effects for native Windows 11 feel

### Code Signing (Optional but Recommended)
To avoid "Unknown Publisher" warnings:
1. Get a code signing certificate
2. Configure electron-builder with certificate details
3. Users will see your company name instead of warnings

## Limitations
- The actual web browsing functionality (iframes) has security limitations
- Consider using `<webview>` tag instead of iframes in Electron
- Full browser features require chromium's BrowserView API

## Support
For issues, refer to:
- Electron documentation: https://www.electronjs.org/
- electron-builder: https://www.electron.build/
