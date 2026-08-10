# Wa-aas Desktop Installation Guide

## Overview

Wa-aas is a comprehensive marketing management application that connects to Airtable as the backend database, managing social posts, paid ads, pages, and list management with full CRUD operations. This guide will help you build and install the desktop version on Windows, macOS, and Linux using Electron.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [Building the Desktop Application](#building-the-desktop-application)
- [Platform-Specific Installation](#platform-specific-installation)
- [Configuration](#configuration)
- [Features](#features)
- [Troubleshooting](#troubleshooting)
- [Advanced Topics](#advanced-topics)
- [Support](#support)

---

## Prerequisites

### Required Software

Before building the desktop app, ensure you have:

- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **npm** or **yarn** package manager
- **Git** (recommended for version control)
- **Minimum 4GB RAM** (8GB recommended)
- **1GB free disk space** for installation

### Platform-Specific Requirements

#### Windows

- **OS**: Windows 7 or higher (Windows 10/11 recommended)
- **Architecture**: x64 or arm64
- **Additional**: No special requirements

#### macOS

- **OS**: macOS 10.13 (High Sierra) or higher
- **Architecture**: Intel (x64) or Apple Silicon (arm64)
- **Tools**: Xcode Command Line Tools
  ```bash
  xcode-select --install
  ```

#### Linux

- **Distributions**: Ubuntu 18.04+, Debian 10+, Fedora 36+, or equivalent
- **Required packages**:
  ```bash
  # Debian/Ubuntu
  sudo apt install libgtk-3-0 libnotify4 libnss3 libxss1 libxtst6 xdg-utils \
    libatspi2.0-0 libdrm2 libgbm1 libxcb-dri3-0 libasound2
  
  # Fedora/RHEL
  sudo dnf install gtk3 libnotify nss libXScrnSaver libXtst xdg-utils \
    at-spi2-atk libdrm mesa-libgbm libxcb alsa-lib
  ```

---

## Quick Start

### Development Mode

Run the application in development mode with hot reload:

1. **Clone and Install Dependencies**

   ```bash
   git clone https://github.com/your-username/waas.git
   cd waas
   npm install
   ```

2. **Install Electron Dependencies**

   ```bash
   npm install --save-dev electron electron-builder electron-is-dev concurrently wait-on
   ```

3. **Start Development Server**

   ```bash
   npm run electron:dev
   ```

   This command will:
   - Start the Vite development server
   - Launch Electron with hot reload
   - Open DevTools automatically

---

## Building the Desktop Application

### Build Scripts

The following npm scripts are available in `package.json`:

```json
{
  "scripts": {
    "electron:dev": "concurrently \"npm run dev\" \"wait-on http://localhost:5173 && electron .\"",
    "electron:build:win": "npm run build && electron-builder --win",
    "electron:build:mac": "npm run build && electron-builder --mac",
    "electron:build:linux": "npm run build && electron-builder --linux",
    "electron:build:all": "npm run build && electron-builder -mwl"
  }
}
```

### Platform-Specific Builds

#### Build for Windows

Creates NSIS installer (.exe) and portable version:

```bash
npm run electron:build:win
```

**Output formats:**
- `Wa-aas-Setup-1.0.0.exe` - NSIS installer
- `Wa-aas-1.0.0-win.zip` - Portable version

#### Build for macOS

Creates DMG installer and app bundle:

```bash
npm run electron:build:mac
```

**Output formats:**
- `Wa-aas-1.0.0-arm64.dmg` - Apple Silicon
- `Wa-aas-1.0.0-x64.dmg` - Intel Macs
- `Wa-aas-1.0.0-universal.dmg` - Universal binary (both architectures)

#### Build for Linux

Creates multiple package formats:

```bash
npm run electron:build:linux
```

**Output formats:**
- `Wa-aas-1.0.0.AppImage` - Universal Linux package
- `Wa-aas-1.0.0.deb` - Debian/Ubuntu
- `Wa-aas-1.0.0.rpm` - Fedora/RHEL
- `Wa-aas-1.0.0.snap` - Snap package (optional)

#### Build for All Platforms

```bash
npm run electron:build:all
```

**Note:** Cross-platform building limitations:
- macOS apps can only be built on macOS
- Windows apps from macOS/Linux require Wine
- Linux apps can be built on any platform

### Build Configuration

The build configuration is defined in `electron-builder.yml`:

```yaml
appId: com.waas.app
productName: Wa-aas
directories:
  output: release
  buildResources: build
files:
  - dist/**/*
  - electron/**/*
  - package.json
win:
  target:
    - nsis
    - portable
  icon: build/icon.ico
mac:
  target:
    - dmg
    - zip
  icon: build/icon.icns
  category: public.app-category.business
linux:
  target:
    - AppImage
    - deb
    - rpm
  icon: build/icons
  category: Office
```

---

## Platform-Specific Installation

### Windows Installation

#### Standard Installation

1. **Download** the installer: `Wa-aas-Setup-1.0.0.exe`

2. **Run the Installer**
   - Double-click the `.exe` file
   - If SmartScreen appears, click "More info" → "Run anyway"
   - Choose installation type:
     - **Install for all users** (requires admin) - Recommended
     - **Install for current user only**
   - Select installation location:
     - Default: `C:\Program Files\Wa-aas`
     - Custom: Click "Browse" to choose
   - Select additional options:
     - ✅ Create desktop shortcut
     - ✅ Add to Start Menu
     - ✅ Run Wa-aas after installation
   - Click "Install"

3. **First Launch**
   - Launch via desktop shortcut, or
   - Search "Wa-aas" in Start Menu, or
   - Run from installation directory

4. **Windows Defender Firewall**
   - Click "Allow access" when prompted
   - Required for Airtable connectivity

#### Portable Installation

1. **Download**: `Wa-aas-1.0.0-win.zip`
2. **Extract** to any folder (e.g., USB drive)
3. **Run**: `Wa-aas.exe`
4. No installation required - fully portable

#### Silent Installation

For IT departments deploying to multiple machines:

```batch
Wa-aas-Setup-1.0.0.exe /S /D=C:\Program Files\Wa-aas
```

#### Uninstallation

**Method 1: Settings**
1. Open Settings → Apps
2. Find "Wa-aas"
3. Click "Uninstall"

**Method 2: Control Panel**
1. Open Control Panel → Programs and Features
2. Right-click "Wa-aas" → Uninstall

**Method 3: Uninstaller**
1. Navigate to installation directory
2. Run `Uninstall Wa-aas.exe`

### macOS Installation

#### Standard Installation

1. **Download** the installer:
   - Apple Silicon: `Wa-aas-1.0.0-arm64.dmg`
   - Intel Mac: `Wa-aas-1.0.0-x64.dmg`
   - Universal: `Wa-aas-1.0.0-universal.dmg` (works on both)

2. **Install the App**
   - Open the `.dmg` file
   - Drag "Wa-aas" icon to the "Applications" folder
   - Wait for copy to complete
   - Eject the disk image

3. **First Launch**
   - Open Applications folder or Launchpad
   - Click "Wa-aas"
   - **Security Warning**: "App cannot be opened because it is from an unidentified developer"
     - Click "OK"
     - Go to System Preferences → Security & Privacy
     - Click "Open Anyway"
     - Click "Open" in confirmation dialog

4. **Alternative: Remove Quarantine**
   ```bash
   xattr -cr /Applications/Wa-aas.app
   ```

#### Command Line Installation

```bash
# Download and mount DMG
hdiutil attach Wa-aas-1.0.0-arm64.dmg

# Copy to Applications
cp -R /Volumes/Wa-aas/Wa-aas.app /Applications/

# Unmount
hdiutil detach /Volumes/Wa-aas

# Remove quarantine
xattr -cr /Applications/Wa-aas.app
```

#### Uninstallation

1. Open Applications folder
2. Drag "Wa-aas" to Trash
3. Empty Trash
4. **(Optional) Remove user data**:
   ```bash
   rm -rf ~/Library/Application\ Support/waas
   rm -rf ~/Library/Preferences/com.waas.app.plist
   rm -rf ~/Library/Logs/waas
   ```

### Linux Installation

#### AppImage (Recommended)

**Advantages**: No installation required, works on all distributions

1. **Download**: `Wa-aas-1.0.0.AppImage`

2. **Make executable**:
   ```bash
   chmod +x Wa-aas-1.0.0.AppImage
   ```

3. **Run the app**:
   ```bash
   ./Wa-aas-1.0.0.AppImage
   ```

4. **(Optional) Desktop Integration**:
   ```bash
   # Move to applications folder
   mkdir -p ~/.local/share/applications
   mv Wa-aas-1.0.0.AppImage ~/.local/bin/waas
   
   # Create desktop entry
   cat > ~/.local/share/applications/waas.desktop << EOF
   [Desktop Entry]
   Name=Wa-aas
   Exec=$HOME/.local/bin/waas
   Icon=waas
   Type=Application
   Categories=Office;Marketing;
   EOF
   ```

5. **Troubleshooting FUSE**:
   ```bash
   # If AppImage won't run, install FUSE
   sudo apt install fuse libfuse2  # Debian/Ubuntu
   sudo dnf install fuse fuse-libs  # Fedora
   ```

#### Debian/Ubuntu (.deb)

1. **Download**: `Wa-aas-1.0.0.deb`

2. **Install via GUI**:
   - Double-click the `.deb` file
   - Click "Install" in Software Center

3. **Install via terminal**:
   ```bash
   sudo dpkg -i Wa-aas-1.0.0.deb
   sudo apt-get install -f  # Fix dependencies if needed
   ```

4. **Launch**:
   - From applications menu, or
   - Run in terminal: `waas`

5. **Uninstall**:
   ```bash
   sudo apt remove waas
   ```

#### Fedora/RHEL (.rpm)

1. **Download**: `Wa-aas-1.0.0.rpm`

2. **Install**:
   ```bash
   sudo rpm -i Wa-aas-1.0.0.rpm
   # Or using dnf
   sudo dnf install Wa-aas-1.0.0.rpm
   ```

3. **Launch**:
   - From applications menu, or
   - Run in terminal: `waas`

4. **Uninstall**:
   ```bash
   sudo rpm -e waas
   # Or using dnf
   sudo dnf remove waas
   ```

#### Arch Linux (AUR)

Create a PKGBUILD or install manually:

```bash
# Extract tarball
tar -xzf Wa-aas-1.0.0.tar.gz

# Install to /opt
sudo mv Wa-aas /opt/

# Create symlink
sudo ln -s /opt/Wa-aas/waas /usr/local/bin/waas
```

---

## Configuration

### App Data Locations

User data, settings, and cache are stored in platform-specific locations:

- **Windows**: `%APPDATA%\waas`
  - Example: `C:\Users\YourName\AppData\Roaming\waas`
- **macOS**: `~/Library/Application Support/waas`
- **Linux**: `~/.config/waas`

**Data Structure**:
```
waas/
├── config.json          # App configuration
├── airtable.json        # Airtable connection settings
├── cache/               # Cached data
├── logs/                # Application logs
└── preferences.json     # User preferences
```

### First-Time Setup

#### 1. Launch Wa-aas

After installation, launch the app and you'll see the welcome screen.

#### 2. Connect to Airtable

Wa-aas requires Airtable as the backend database:

1. **Navigate to Settings**
   - Click File → Settings, or
   - Press `Ctrl/Cmd + ,`

2. **Go to Integrations → Airtable**

3. **Enter Credentials**:
   - **API Key**: Get from [Airtable Account](https://airtable.com/account)
   - **Base ID**: Found in your Airtable base URL
   - **Table Names**: Configure mappings for:
     - Social Posts
     - Paid Ads
     - Landing Pages
     - Email Lists
     - Campaigns
     - Contacts
     - Companies

4. **Test Connection**
   - Click "Test Connection"
   - Verify data sync
   - Click "Save"

#### 3. Configure OAuth Providers

Wa-aas supports 5 OAuth providers for authentication:

1. Go to Settings → Authentication
2. Enable and configure:
   - Google OAuth
   - Microsoft OAuth
   - GitHub OAuth
   - Facebook OAuth
   - LinkedIn OAuth

#### 4. Customize Theme

Wa-aas features an ethereal aesthetic design system:

1. Go to Settings → Appearance
2. Choose color palette:
   - Purple gradient themes
   - Pink gradient themes
   - Blue gradient themes
3. Configure:
   - Dark/Light mode
   - Font preferences
   - GSAP animation settings

### Workspace Configuration

#### Sidebar Customization

1. Navigate to View Options (Settings → View Options)
2. Toggle workspaces:
   - Home
   - Sales
   - Marketing
   - Operations
   - Account Management
   - Project
   - Navigation
   - Tech
   - Data Room
   - Schema

3. Customize folders within each workspace
4. Hide/show individual pages

#### Permissions & Access Control

Wa-aas uses Google Zanzibar-inspired ReBAC (Relationship-based Access Control):

1. Go to Settings → Permissions
2. Configure:
   - User roles
   - Resource permissions
   - Hierarchical access
   - Team relationships

---

## Features

### Desktop-Specific Features

#### Native Menu Bar

**File Menu**
- New Campaign (`Ctrl/Cmd + N`)
- Save (`Ctrl/Cmd + S`)
- Export Data (JSON, CSV)
- Import Data
- Settings (`Ctrl/Cmd + ,`)
- Exit (`Alt/Cmd + Q`)

**Edit Menu**
- Undo (`Ctrl/Cmd + Z`)
- Redo (`Ctrl/Cmd + Shift + Z`)
- Cut (`Ctrl/Cmd + X`)
- Copy (`Ctrl/Cmd + C`)
- Paste (`Ctrl/Cmd + V`)

**View Menu**
- Dashboard (`Ctrl/Cmd + 1`)
- Campaigns (`Ctrl/Cmd + 2`)
- Email Manager (`Ctrl/Cmd + 3`)
- Analytics (`Ctrl/Cmd + 4`)
- Zoom In/Out
- Full Screen (`F11`)
- Developer Tools (`Ctrl/Cmd + Shift + I`)

**Workspace Menu**
- Quick navigation to all workspaces
- Recent pages
- Favorites

**Help Menu**
- Documentation
- Keyboard Shortcuts
- Support
- Check for Updates
- About Wa-aas

#### Keyboard Shortcuts

| Action              | Windows/Linux      | macOS              |
| ------------------- | ------------------ | ------------------ |
| New Campaign        | `Ctrl+N`           | `Cmd+N`            |
| Save                | `Ctrl+S`           | `Cmd+S`            |
| Settings            | `Ctrl+,`           | `Cmd+,`            |
| Dashboard           | `Ctrl+1`           | `Cmd+1`            |
| Global Search       | `Ctrl+K`           | `Cmd+K`            |
| Campaigns           | `Ctrl+2`           | `Cmd+2`            |
| Email Manager       | `Ctrl+3`           | `Cmd+3`            |
| Analytics           | `Ctrl+4`           | `Cmd+4`            |
| Refresh             | `Ctrl+R`           | `Cmd+R`            |
| DevTools            | `Ctrl+Shift+I`     | `Cmd+Option+I`     |
| Toggle Sidebar      | `Ctrl+B`           | `Cmd+B`            |
| Full Screen         | `F11`              | `Ctrl+Cmd+F`       |
| Quit                | `Alt+F4`           | `Cmd+Q`            |

#### Offline Mode

The desktop app includes robust offline capabilities:

- **Local Data Caching**: SQLite database for offline storage
- **Offline Editing**: Full CRUD operations without internet
- **Auto-Sync**: Automatic synchronization when connection restored
- **Conflict Resolution**: Smart merge for conflicting edits

**Enable Offline Mode**:
1. Settings → Advanced → Offline Mode
2. Toggle "Enable Offline Mode"
3. Configure cache size (default: 500MB)

#### System Tray Integration

**Features**:
- Minimize to system tray
- Quick actions menu
- Notification badges
- Background sync

**Configure**:
1. Settings → General → System Tray
2. Options:
   - Show in system tray
   - Minimize to tray on close
   - Start minimized
   - Show notification badges

#### Notifications

Native desktop notifications for:
- Campaign status updates
- Email automation triggers
- Sync completed
- New leads/contacts
- Team chat messages (via Ably)
- Task reminders
- Data pipeline alerts

**Configure**:
1. Settings → Notifications
2. Enable/disable notification types
3. Set quiet hours
4. Configure sound alerts

### Application Features

#### Marketing Management

**Social Posts Manager**
- Create, edit, delete social media posts
- Schedule posts across platforms
- Track engagement metrics
- Bulk operations
- Content calendar view

**Paid Ads Manager**
- Campaign creation and management
- Budget tracking
- Performance analytics
- A/B testing
- ROI calculation

**Landing Pages Manager**
- Drag-and-drop builder
- Template library
- Responsive design
- SEO optimization
- Conversion tracking

**Email List Manager**
- Segment management
- Import/export contacts
- List hygiene tools
- Automation rules
- Engagement metrics

#### Team Collaboration

**Team Chat** (via Ably)
- Real-time messaging
- Channel-based communication
- Direct messages
- File sharing
- @mentions and notifications

**Live Collaboration**
- Real-time cursors
- Live presence indicators
- Collaborative editing
- Activity feeds

#### Analytics & Reporting

**Dashboard Views**
- Business Overview
- Sales Dashboard
- Marketing Dashboard
- Finance Dashboard
- Team Dashboard
- Counter Surveillance Dashboard
- Product Dashboard

**Timeline Charts**
- Performance over time
- Trend analysis
- Comparative views
- Custom date ranges

#### CRM System

**Contact Management**
- Full contact database
- Company profiles
- Deal tracking
- Activity logging
- Custom fields

**Sales Pipeline**
- Visual pipeline stages
- Drag-and-drop deals
- Forecasting
- Win/loss analysis

#### Automation

**Automations Manager**
- 300+ pre-built automations
- 14 automation categories
- Custom workflow builder
- Trigger configuration
- Action chains

**Cron-based Task Scheduling**
- Scheduled tasks
- Recurring automations
- Dependency management
- Error handling

#### Product & Agents Systems

**Product System**
- Product catalog
- Inventory management
- Pricing management
- Categories & SKUs

**Agents System**
- Agent directory
- Performance tracking
- Commission management
- Quality metrics

---

## Troubleshooting

### Windows Issues

#### "Windows protected your PC" SmartScreen Warning

**Solution**:
1. Click "More info"
2. Click "Run anyway"

**Why**: The app isn't code-signed yet. This is normal for unsigned apps.

#### App Won't Start

**Solution 1**: Check antivirus
```batch
# Temporarily disable antivirus and try again
# Add Wa-aas to antivirus whitelist
```

**Solution 2**: Run as Administrator
- Right-click `Wa-aas.exe`
- Select "Run as administrator"

**Solution 3**: Check Event Viewer
1. Open Event Viewer
2. Windows Logs → Application
3. Look for Wa-aas errors

#### App Crashes on Startup

**Check logs**:
```batch
# Navigate to logs
cd %APPDATA%\waas\logs

# Open latest log
notepad error.log
```

**Clear cache**:
```batch
# Delete cache folder
rd /s /q "%APPDATA%\waas\cache"
```

### macOS Issues

#### "App is damaged" or "cannot be opened"

**Solution**:
```bash
# Remove quarantine attribute
xattr -cr /Applications/Wa-aas.app

# Make executable
chmod +x /Applications/Wa-aas.app/Contents/MacOS/Wa-aas
```

#### App Bounces in Dock but Doesn't Open

**Check crash logs**:
```bash
# Open Console.app
open /Applications/Utilities/Console.app

# Filter for "Wa-aas"
# Check crash reports in:
~/Library/Logs/DiagnosticReports/
```

**Reinstall**:
```bash
# Remove app
rm -rf /Applications/Wa-aas.app

# Clear caches
rm -rf ~/Library/Application\ Support/waas
rm -rf ~/Library/Caches/com.waas.app

# Reinstall from DMG
```

#### Permission Errors

**Reset permissions**:
```bash
sudo chown -R $(whoami) /Applications/Wa-aas.app
```

### Linux Issues

#### AppImage Won't Run

**Install FUSE**:
```bash
# Ubuntu/Debian
sudo apt install fuse libfuse2

# Fedora
sudo dnf install fuse fuse-libs

# Arch
sudo pacman -S fuse2
```

**Extract and run directly**:
```bash
# Extract AppImage
./Wa-aas-1.0.0.AppImage --appimage-extract

# Run extracted app
./squashfs-root/AppRun
```

#### Missing Dependencies

**Debian/Ubuntu**:
```bash
sudo apt install libgtk-3-0 libnotify4 libnss3 libxss1 libxtst6 \
  xdg-utils libatspi2.0-0 libdrm2 libgbm1 libxcb-dri3-0 libasound2 \
  libgconf-2-4 libglu1-mesa
```

**Fedora/RHEL**:
```bash
sudo dnf install gtk3 libnotify nss libXScrnSaver libXtst xdg-utils \
  at-spi2-atk libdrm mesa-libgbm libxcb alsa-lib GConf2 mesa-libGLU
```

#### Won't Start from Desktop

**Check desktop file**:
```bash
cat ~/.local/share/applications/waas.desktop

# Fix Exec path if needed
nano ~/.local/share/applications/waas.desktop
```

### General Issues

#### Data Not Syncing

**Check internet connection**:
```bash
# Test connectivity
ping airtable.com
```

**Verify Airtable credentials**:
1. Settings → Integrations → Airtable
2. Click "Test Connection"
3. Check API key validity
4. Verify Base ID

**Check API rate limits**:
- Airtable: 5 requests/second
- Wait and retry if rate limited

#### App is Slow or Laggy

**Reduce resource usage**:
1. Settings → Advanced
2. Disable hardware acceleration
3. Reduce cache size
4. Disable animations

**Check system resources**:
```bash
# Windows
taskmgr

# macOS
Activity Monitor.app

# Linux
htop
```

**Clear cache**:
1. Settings → Advanced → Clear Cache
2. Restart application

#### Cannot Connect to Airtable

**Verify credentials**:
- API Key format: `key...` (starts with "key")
- Base ID format: `app...` (starts with "app")
- Table names are case-sensitive

**Check firewall**:
- Allow outbound HTTPS (port 443)
- Whitelist `api.airtable.com`

**Test API directly**:
```bash
curl -H "Authorization: Bearer YOUR_API_KEY" \
  https://api.airtable.com/v0/YOUR_BASE_ID/YOUR_TABLE
```

#### High Memory Usage

**Optimize settings**:
1. Settings → Advanced
2. Reduce cache size
3. Limit concurrent connections
4. Enable memory optimization

**Monitor memory**:
- Settings → Advanced → Performance Monitor
- Check memory usage graph
- Identify memory leaks

---

## Advanced Topics

### Building Custom Installers

#### Customize App Icons

**Windows**:
1. Create `build/icon.ico` (256x256 pixels)
2. Use multi-resolution ICO format
3. Tools: GIMP, ImageMagick

**macOS**:
1. Create `build/icon.icns`
2. Include sizes: 16x16 to 512x512
3. Tools: `iconutil`, Image2Icon

**Linux**:
1. Create icon set in `build/icons/`
2. Sizes: 16x16, 32x32, 48x48, 64x64, 128x128, 256x256, 512x512
3. PNG format

#### Customize Installer Behavior

Edit `electron-builder.yml`:

```yaml
win:
  target:
    - target: nsis
      arch:
        - x64
        - ia32
  artifactName: "${productName}-Setup-${version}.${ext}"
  publisherName: "Your Company Name"
  
nsis:
  oneClick: false
  allowToChangeInstallationDirectory: true
  perMachine: true
  createDesktopShortcut: true
  createStartMenuShortcut: true
  menuCategory: true
  installerIcon: "build/installer-icon.ico"
  uninstallerIcon: "build/uninstaller-icon.ico"
  installerHeaderIcon: "build/header-icon.ico"
  license: "LICENSE.txt"
  warningsAsErrors: false

mac:
  target:
    - target: dmg
      arch:
        - x64
        - arm64
        - universal
  category: "public.app-category.business"
  hardenedRuntime: true
  gatekeeperAssess: false
  entitlements: "build/entitlements.mac.plist"
  entitlementsInherit: "build/entitlements.mac.plist"
  
dmg:
  backgroundColor: "#6366f1"
  icon: "build/dmg-icon.icns"
  iconSize: 100
  contents:
    - x: 410
      y: 150
      type: link
      path: /Applications
    - x: 130
      y: 150
      type: file

linux:
  target:
    - AppImage
    - deb
    - rpm
  category: "Office"
  desktop:
    Name: "Wa-aas"
    Comment: "Marketing Management Platform"
    Categories: "Office;Marketing;ProjectManagement;"
```

### Code Signing

#### Windows Code Signing

1. **Purchase Certificate**
   - Get from: DigiCert, Sectigo, GlobalSign
   - Type: Code Signing Certificate (OV or EV)

2. **Configure**:
   ```yaml
   # electron-builder.yml
   win:
     certificateFile: "path/to/certificate.pfx"
     certificatePassword: "${env.CERTIFICATE_PASSWORD}"
     signingHashAlgorithms:
       - sha256
     rfc3161TimeStampServer: "http://timestamp.digicert.com"
   ```

3. **Build with Signing**:
   ```bash
   set CERTIFICATE_PASSWORD=your-password
   npm run electron:build:win
   ```

#### macOS Code Signing

1. **Get Apple Developer ID**
   - Enroll in Apple Developer Program ($99/year)
   - Download certificates in Xcode

2. **Configure**:
   ```yaml
   # electron-builder.yml
   mac:
     identity: "Developer ID Application: Your Name (TEAM_ID)"
     hardenedRuntime: true
     gatekeeperAssess: false
     entitlements: "build/entitlements.mac.plist"
   ```

3. **Create Entitlements**:
   ```xml
   <!-- build/entitlements.mac.plist -->
   <?xml version="1.0" encoding="UTF-8"?>
   <!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
   <plist version="1.0">
   <dict>
     <key>com.apple.security.cs.allow-jit</key>
     <true/>
     <key>com.apple.security.cs.allow-unsigned-executable-memory</key>
     <true/>
     <key>com.apple.security.cs.disable-library-validation</key>
     <true/>
   </dict>
   </plist>
   ```

4. **Build and Notarize**:
   ```bash
   # Build
   npm run electron:build:mac
   
   # Notarize (required for macOS 10.15+)
   xcrun altool --notarize-app \
     --primary-bundle-id "com.waas.app" \
     --username "your-apple-id@email.com" \
     --password "@keychain:AC_PASSWORD" \
     --file "release/Wa-aas-1.0.0-arm64.dmg"
   ```

### Auto-Update Configuration

#### Setup Update Server

1. **Configure Update Server**:
   ```yaml
   # electron-builder.yml
   publish:
     provider: github
     owner: your-username
     repo: waas
     private: false
   ```

2. **Add Auto-Update Code**:
   ```javascript
   // electron/main.js
   const { autoUpdater } = require('electron-updater');
   
   app.on('ready', () => {
     autoUpdater.checkForUpdatesAndNotify();
   });
   
   autoUpdater.on('update-available', () => {
     dialog.showMessageBox({
       type: 'info',
       title: 'Update Available',
       message: 'A new version is available. Download?',
       buttons: ['Yes', 'No']
     }).then((result) => {
       if (result.response === 0) {
         autoUpdater.downloadUpdate();
       }
     });
   });
   
   autoUpdater.on('update-downloaded', () => {
     autoUpdater.quitAndInstall();
   });
   ```

3. **Build and Publish**:
   ```bash
   # Build and upload to GitHub Releases
   npm run electron:build:all
   ```

### Performance Optimization

#### Reduce App Size

**1. Remove Unused Dependencies**:
```bash
npm prune --production
```

**2. Enable Compression**:
```yaml
# electron-builder.yml
compression: maximum
```

**3. Exclude Dev Files**:
```yaml
files:
  - "!**/*.map"
  - "!**/*.md"
  - "!**/test/**"
  - "!**/docs/**"
```

#### Improve Startup Speed

**1. Code Splitting** (Already implemented):
- 150+ pages use `React.lazy()`
- Dynamic imports for routes

**2. Preload Critical Resources**:
```javascript
// electron/preload.js
window.addEventListener('DOMContentLoaded', () => {
  // Preload critical assets
  const link = document.createElement('link');
  link.rel = 'prefetch';
  link.href = '/assets/critical.css';
  document.head.appendChild(link);
});
```

**3. Lazy Load Routes**:
Already implemented with React.lazy() for 150+ pages

#### Reduce Memory Usage

**1. Limit Cache Size**:
```javascript
// Settings → Advanced → Cache Size
// Default: 500MB, Recommended: 250MB
```

**2. Virtual Scrolling**:
Already implemented for large lists

**3. Cleanup Intervals**:
```javascript
// Clear cache every 24 hours
setInterval(() => {
  if (cacheSize > MAX_CACHE_SIZE) {
    clearOldCache();
  }
}, 24 * 60 * 60 * 1000);
```

### Custom Data Location

**Set via Environment Variable**:

```bash
# Windows
set WAAS_DATA_PATH=D:\MyData\Waas
Wa-aas.exe

# macOS/Linux
export WAAS_DATA_PATH=~/Documents/waas-data
./Wa-aas
```

**Set via Command Line Argument**:
```bash
# Windows
Wa-aas.exe --data-path="D:\MyData\Waas"

# macOS/Linux
./Wa-aas --data-path="~/Documents/waas-data"
```

### Development Mode

**Enable Developer Features**:

```bash
# Windows
set NODE_ENV=development
npm run electron:dev

# macOS/Linux
NODE_ENV=development npm run electron:dev
```

**Features Enabled**:
- React DevTools
- Redux DevTools
- Source maps
- Hot reload
- Error stack traces
- Performance profiling

### Production Build with Debug Info

```bash
# Build with source maps
npm run build -- --sourcemap

# Build Electron with debug info
electron-builder --win --config.compression=normal --config.debug=true
```

---

## Security Best Practices

### 1. API Key Storage

**❌ Don't**: Store in localStorage
```javascript
// BAD
localStorage.setItem('apiKey', 'key123...');
```

**✅ Do**: Use system keychain
```javascript
// GOOD - Use electron-store with encryption
const Store = require('electron-store');
const store = new Store({ encryptionKey: 'your-encryption-key' });
store.set('apiKey', 'key123...');
```

### 2. Auto-Lock

**Enable Screen Lock**:
1. Settings → Security → Auto-lock
2. Set timeout: 5, 10, 15, or 30 minutes
3. Require password on wake

### 3. Update Management

**Always keep app up-to-date**:
- Enable automatic updates
- Check manually: Help → Check for Updates
- Review changelog before updating

### 4. Permissions

**Grant Only Necessary Permissions**:
- Camera: Only for Camera page
- Microphone: Only for Voice Assistant
- Location: Only for geolocation features
- Notifications: Optional

**Review Permissions**:
- Settings → Privacy → Permissions
- Revoke unused permissions

### 5. HTTPS Only

**All API connections use HTTPS**:
- Airtable API: `https://api.airtable.com`
- OAuth providers: HTTPS endpoints only
- Ably: WSS (WebSocket Secure)

### 6. Content Security Policy

**Built-in CSP Headers**:
```
Content-Security-Policy: 
  default-src 'self'; 
  script-src 'self' 'unsafe-inline' 'unsafe-eval'; 
  style-src 'self' 'unsafe-inline'; 
  img-src 'self' data: https:; 
  connect-src 'self' https://api.airtable.com wss://realtime.ably.io;
```

### 7. Data Encryption

**At Rest**:
- SQLite database encrypted with SQLCipher
- Config files encrypted with AES-256

**In Transit**:
- TLS 1.3 for all network requests
- Certificate pinning for critical APIs

---

## Performance Optimization

### App Size Optimization

**Current Size** (uncompressed):
- Windows: ~150MB
- macOS: ~180MB (Universal)
- Linux: ~140MB (AppImage)

**Optimization Techniques Applied**:
1. Tree-shaking with Vite
2. Code splitting (150+ lazy-loaded pages)
3. Maximum compression
4. Excluded dev dependencies
5. Asset optimization

### Startup Time

**Target**: < 3 seconds on modern hardware

**Optimizations**:
1. Lazy route loading
2. Preload critical CSS
3. Defer non-critical scripts
4. Service worker for caching
5. Resource hints (prefetch, preload)

### Memory Management

**Target**: < 500MB RAM usage

**Optimizations**:
1. Virtual scrolling for large lists
2. Image lazy loading
3. Component memoization
4. Cache cleanup intervals
5. Memory leak detection

### Network Optimization

**Reduce Bandwidth**:
1. Request batching
2. Response compression
3. Delta updates
4. Offline-first architecture
5. Smart caching

---

## Support

### Documentation

- **Main Docs**: https://docs.waas.app
- **API Reference**: https://docs.waas.app/api
- **Video Tutorials**: https://youtube.com/@waas
- **Knowledge Base**: https://help.waas.app

### Community

- **Discord**: https://discord.gg/waas
- **Forum**: https://community.waas.app
- **GitHub Discussions**: https://github.com/your-username/waas/discussions
- **Reddit**: https://reddit.com/r/waas

### Contact Support

- **Email**: support@waas.app
- **Live Chat**: Available in-app (Help → Chat Support)
- **GitHub Issues**: https://github.com/your-username/waas/issues
- **Phone**: +1 (555) 123-4567 (Premium plan only)

### Bug Reports

**Submit via GitHub**:
1. Go to https://github.com/your-username/waas/issues
2. Click "New Issue"
3. Choose "Bug Report" template
4. Provide:
   - OS version
   - App version
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots/logs

**Include Logs**:
- Windows: `%APPDATA%\waas\logs\`
- macOS: `~/Library/Logs/waas/`
- Linux: `~/.config/waas/logs/`

---

## License

Wa-aas Desktop is licensed under the MIT License.

```
MIT License

Copyright (c) 2024 Wa-aas

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

See [LICENSE](LICENSE) file for full details.

---

## Changelog

### Version 1.0.0 (Initial Release) - December 2024

#### Features
- ✅ Full Electron wrapper for React app
- ✅ Windows, macOS, and Linux installers
- ✅ Native menu bar integration with keyboard shortcuts
- ✅ Offline mode with local SQLite caching
- ✅ System tray integration
- ✅ Desktop notifications
- ✅ Airtable backend integration
- ✅ 5 OAuth providers (Google, Microsoft, GitHub, Facebook, LinkedIn)
- ✅ Ethereal aesthetic design system (purple, pink, blue palettes)
- ✅ GSAP animations
- ✅ Team Chat via Ably integration
- ✅ 150+ lazy-loaded pages for performance
- ✅ Hierarchical sidebar navigation
- ✅ Google Zanzibar-inspired ReBAC system
- ✅ Export/Import functionality (JSON, CSV)
- ✅ Timeline charts and analytics
- ✅ CRM System with full contact management
- ✅ Product & Agents systems
- ✅ Automations Manager (300+ automations across 14 categories)
- ✅ Cron-based task scheduling
- ✅ Counter Surveillance Dashboard
- ✅ Token management system
- ✅ Custom dashboard pages

#### Performance
- ⚡ Code splitting for 150+ pages
- ⚡ < 3 second startup time
- ⚡ < 500MB memory usage
- ⚡ Virtual scrolling for large lists
- ⚡ Lazy loading and resource hints

#### Known Issues
- ⚠️ macOS: Requires "Open Anyway" for unsigned app
- ⚠️ Windows: SmartScreen warning for unsigned app
- ⚠️ Auto-update not yet implemented (manual updates only)

---

## Roadmap

### Version 1.1.0 (Q1 2025)

- [ ] Auto-update functionality
- [ ] Code signing for all platforms
- [ ] Enhanced offline mode with conflict resolution UI
- [ ] Mobile companion app sync
- [ ] Advanced caching strategies
- [ ] Performance dashboard
- [ ] Plugin system for custom integrations

### Version 1.2.0 (Q2 2025)

- [ ] Multi-language support (i18n)
- [ ] Advanced theming engine
- [ ] Voice commands integration
- [ ] AI assistant powered by LLMs
- [ ] Screen recording with annotations
- [ ] Enhanced collaboration features
- [ ] Workspace templates

### Version 2.0.0 (Q3 2025)

- [ ] Native mobile apps (iOS, Android)
- [ ] Real-time collaborative editing
- [ ] Advanced automation builder with visual programming
- [ ] Enterprise SSO integration
- [ ] Advanced security features (2FA, biometric)
- [ ] White-label customization
- [ ] Multi-tenant architecture

---

**Last Updated**: December 2024  
**Document Version**: 1.0.0  
**App Version**: 1.0.0
