# Wa-aas Desktop Application

Transform your Wa-aas web application into a native desktop app for Windows, macOS, and Linux!

## 🚀 Quick Start

### For End Users (Installing the App)

1. **Download** the installer for your platform:
   - Windows: `Wa-aas-Setup-1.0.0.exe`
   - macOS: `Wa-aas-1.0.0.dmg`
   - Linux: `Wa-aas-1.0.0.AppImage`

2. **Install** by following the platform-specific instructions in [DESKTOP_INSTALLATION.md](./DESKTOP_INSTALLATION.md)

3. **Launch** Wa-aas from your applications menu or desktop shortcut

### For Developers (Building the App)

#### Option 1: Using Build Scripts (Easiest)

**Windows:**
```cmd
build-desktop.bat
```

**macOS/Linux:**
```bash
chmod +x build-desktop.sh
./build-desktop.sh
```

#### Option 2: Using npm Commands

1. **Install dependencies:**
   ```bash
   npm install
   npm install --save-dev electron electron-builder electron-is-dev concurrently wait-on
   ```

2. **Development mode** (hot reload):
   ```bash
   npm run electron:dev
   ```

3. **Build for your platform:**
   ```bash
   # Windows
   npm run electron:build:win

   # macOS
   npm run electron:build:mac

   # Linux
   npm run electron:build:linux

   # All platforms
   npm run electron:build:all
   ```

4. **Find your installer** in the `./release/` directory

## 📦 What's Included

- ✅ Native desktop application wrapper using Electron
- ✅ Windows, macOS, and Linux installers
- ✅ Native menu bar with shortcuts
- ✅ System tray integration
- ✅ Offline mode support
- ✅ Auto-update capability (configurable)
- ✅ File dialogs and native notifications
- ✅ Keyboard shortcuts for common actions
- ✅ Local data caching
- ✅ Export/Import functionality

## 🎯 Key Features

### Native Integration
- **Menu Bar**: Full application menu with File, Edit, View, Workspace, and Help menus
- **Keyboard Shortcuts**: 
  - `Ctrl/Cmd+N`: New Campaign
  - `Ctrl/Cmd+S`: Save
  - `Ctrl/Cmd+1-4`: Quick navigation
  - And many more!
- **System Dialogs**: Native file open/save dialogs
- **Notifications**: Native OS notifications

### Performance
- Faster startup than web browser
- Better memory management
- Hardware acceleration
- Local caching for offline access

### Security
- Sandboxed execution
- Secure context isolation
- Protected API key storage
- HTTPS enforcement

## 📁 File Structure

```
├── electron/
│   ├── main.js           # Electron main process
│   └── preload.js        # Preload script for security
├── build/
│   ├── icon.ico          # Windows icon (256x256)
│   ├── icon.icns         # macOS icon
│   └── icons/            # Linux icons (various sizes)
├── electron-builder.yml   # Build configuration
├── package.electron.json  # Electron-specific package.json
├── build-desktop.sh      # Linux/macOS build script
├── build-desktop.bat     # Windows build script
└── DESKTOP_INSTALLATION.md # Detailed installation guide
```

## 🔧 Configuration

### Adding Icons

Create icons for each platform:

**Windows** (`build/icon.ico`):
- 256x256 pixels
- .ico format

**macOS** (`build/icon.icns`):
- Use Icon Composer or `iconutil`
- Multiple sizes: 16x16 to 512x512

**Linux** (`build/icons/`):
```
build/icons/
├── 16x16.png
├── 32x32.png
├── 48x48.png
├── 64x64.png
├── 128x128.png
├── 256x256.png
└── 512x512.png
```

### Customizing the Build

Edit `electron-builder.yml` to customize:
- App name and ID
- Installation directories
- File associations
- Auto-update settings
- Code signing certificates

## 🎨 Customization

### Adding New Menu Items

Edit `electron/main.js`:

```javascript
{
  label: 'Your Menu Item',
  accelerator: 'CmdOrCtrl+Y',
  click: () => {
    mainWindow.webContents.send('your-event');
  }
}
```

### Handling Menu Events in React

Use the Electron API in your React components:

```javascript
useEffect(() => {
  if (window.electronAPI) {
    window.electronAPI.onNavigate((path) => {
      navigate(path);
    });
  }
}, [navigate]);
```

### Adding IPC Handlers

In `electron/main.js`:

```javascript
ipcMain.handle('your-handler', async (event, data) => {
  // Your logic here
  return result;
});
```

In `electron/preload.js`:

```javascript
contextBridge.exposeInMainWorld('electronAPI', {
  yourMethod: (data) => ipcRenderer.invoke('your-handler', data),
});
```

## 🔒 Security

The desktop app implements security best practices:

- ✅ Context isolation enabled
- ✅ Node integration disabled in renderer
- ✅ Remote module disabled
- ✅ Content Security Policy
- ✅ Secure IPC communication
- ✅ No `eval()` allowed
- ✅ External links open in default browser

## 📊 Platform Support

| Platform | Supported | Installer Format | Min Version |
|----------|-----------|------------------|-------------|
| Windows  | ✅        | .exe (NSIS)      | 7+          |
| macOS    | ✅        | .dmg, .zip       | 10.13+      |
| Linux    | ✅        | AppImage, deb, rpm| Ubuntu 18.04+ |

## 🐛 Troubleshooting

### Build Issues

**Problem:** Build fails with "Cannot find module"
```bash
# Solution: Reinstall dependencies
rm -rf node_modules
npm install
```

**Problem:** Icons not showing
```bash
# Solution: Ensure icons are in correct format and location
# Windows: build/icon.ico (256x256)
# macOS: build/icon.icns
# Linux: build/icons/ with multiple sizes
```

### Runtime Issues

**Problem:** White screen on launch
- Check if `dist` folder exists and contains built files
- Run `npm run build` before building desktop app

**Problem:** App won't start on macOS
```bash
# Solution: Remove quarantine attribute
xattr -cr /Applications/Wa-aas.app
```

**Problem:** Linux AppImage permissions
```bash
# Solution: Make it executable
chmod +x Wa-aas-*.AppImage
```

See [DESKTOP_INSTALLATION.md](./DESKTOP_INSTALLATION.md) for more troubleshooting help.

## 🚢 Distribution

### Code Signing (Recommended for Production)

**Windows:**
1. Purchase a code signing certificate
2. Add to `electron-builder.yml`:
   ```yaml
   win:
     certificateFile: path/to/cert.pfx
     certificatePassword: ${env.CERT_PASSWORD}
   ```

**macOS:**
1. Enroll in Apple Developer Program
2. Add to `electron-builder.yml`:
   ```yaml
   mac:
     identity: "Developer ID Application: Your Name"
   ```

### Auto-Updates

Uncomment the auto-updater code in `electron/main.js` and configure:

```javascript
const { autoUpdater } = require('electron-updater');
autoUpdater.checkForUpdatesAndNotify();
```

Configure update server in `electron-builder.yml`:
```yaml
publish:
  provider: github
  owner: your-username
  repo: waas
```

## 📈 Performance Tips

1. **Reduce bundle size**: Enable tree-shaking and minification
2. **Lazy load routes**: Use React.lazy() for code splitting
3. **Optimize images**: Compress and use appropriate formats
4. **Cache static assets**: Implement service worker for web fallback
5. **Monitor memory**: Use Electron DevTools to profile

## 🤝 Contributing

To contribute desktop-specific features:

1. Test on all three platforms (Windows, macOS, Linux)
2. Follow Electron security best practices
3. Update documentation
4. Test installers on clean systems

## 📄 License

Same license as the main Wa-aas application (MIT).

## 🆘 Support

- **Documentation**: See [DESKTOP_INSTALLATION.md](./DESKTOP_INSTALLATION.md)
- **Issues**: GitHub Issues
- **Email**: support@waas.app

## 🎉 Credits

Built with:
- [Electron](https://www.electronjs.org/) - Desktop app framework
- [electron-builder](https://www.electron.build/) - Build and packaging
- [React](https://reactjs.org/) - UI framework
- [Vite](https://vitejs.dev/) - Build tool

---

**Ready to build?** Run `./build-desktop.sh` (Linux/macOS) or `build-desktop.bat` (Windows) and start creating your desktop installers! 🚀
