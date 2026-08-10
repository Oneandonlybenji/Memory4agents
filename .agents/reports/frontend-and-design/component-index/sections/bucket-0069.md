<!-- bucket 0069 -->

#### server-launcher/launch/apps/OS/src/app/components/apps

### MediaPlayer
- **Path:** `server-launcher/launch/apps/OS/src/app/components/apps/MediaPlayer.tsx`
- **Kind:** react
- **Purpose:** Cyberpunk-styled music player widget with album art, track info, progress bar, and transport controls.
- **Props:** `none`
- **Variants/State:** `isPlaying`, `currentTime` local state; spinning album art animates only while playing.
- **Uses:** lucide-react icons (Play, Pause, SkipBack, SkipForward, Volume2, Shuffle, Repeat) — `—`

### Settings
- **Path:** `server-launcher/launch/apps/OS/src/app/components/apps/Settings.tsx`
- **Kind:** react
- **Purpose:** Large (2364-line) OS settings app panel covering appearance, display/devices, network, security, notifications, users, storage, keyboard, and language sections.
- **Props:** `none` (top-level component; likely internal sub-sections)
- **Variants/State:** Many local `useState` toggles per settings section (theme, wifi, notifications, etc.) — file too large to enumerate exhaustively.
- **Uses:** lucide-react icon set (Palette, Monitor, Wifi, Shield, Bell, User, HardDrive, Keyboard, Globe, Sparkles, etc.) — `—`

### Settings_backup
- **Path:** `server-launcher/launch/apps/OS/src/app/components/apps/Settings_backup.tsx`
- **Kind:** util-with-jsx
- **Purpose:** Empty placeholder file containing only a comment ("Temporary backup - will be deleted"); no exports.
- **Props:** `none`
- **Variants/State:** `—`
- **Uses:** `—`

### SystemMonitor
- **Path:** `server-launcher/launch/apps/OS/src/app/components/apps/SystemMonitor.tsx`
- **Kind:** react
- **Purpose:** Displays live-updating CPU/memory/disk/network usage bars, randomly simulated every 2s via an interval.
- **Props:** `none`
- **Variants/State:** `cpuUsage`, `memoryUsage`, `diskUsage`, `networkUsage`; internal `MetricCard` presentational subcomponent.
- **Uses:** lucide-react icons (Cpu, HardDrive, Activity, Zap) — `—`

### Terminal
- **Path:** `server-launcher/launch/apps/OS/src/app/components/apps/Terminal.tsx`
- **Kind:** react
- **Purpose:** Faux terminal emulator supporting typed commands (help, clear, status, matrix, whoami) rendered as scrolling text lines.
- **Props:** `none`
- **Variants/State:** `lines` (output history), `input` (current command text); auto-scrolls to bottom via ref.
- **Uses:** `—`

#### server-launcher/launch/apps/OS/src/app/components/figma

### ImageWithFallback
- **Path:** `server-launcher/launch/apps/OS/src/app/components/figma/ImageWithFallback.tsx`
- **Kind:** react
- **Purpose:** Image wrapper that swaps in a built-in base64 SVG error placeholder if the source image fails to load.
- **Props:** `React.ImgHTMLAttributes<HTMLImageElement>` (src, alt, style, className, ...rest)
- **Variants/State:** `didError` local state toggled by `onError`.
- **Uses:** `—`

#### server-launcher/launch/apps/OS/src/app/components/modals

### ComputeModal
- **Path:** `server-launcher/launch/apps/OS/src/app/components/modals/ComputeModal.tsx`
- **Kind:** react
- **Purpose:** Popover-style modal showing simulated CPU usage, temperature, frequency, and per-core load bars, updating every 2s.
- **Props:** `{ onClose: () => void }`
- **Variants/State:** `cpuUsage`, `temperature`, `frequency`, generated `cores` array.
- **Uses:** lucide-react icons (Cpu, Zap, Thermometer) — `—`

### EnergyModal
- **Path:** `server-launcher/launch/apps/OS/src/app/components/modals/EnergyModal.tsx`
- **Kind:** react
- **Purpose:** Popover modal for power/battery management showing battery level and charging state.
- **Props:** `{ onClose: () => void }`
- **Variants/State:** `batteryLevel`, `isCharging`.
- **Uses:** lucide-react icons (Battery, BatteryCharging, Zap, TrendingDown) — `—`

### GpuModal
- **Path:** `server-launcher/launch/apps/OS/src/app/components/modals/GpuModal.tsx`
- **Kind:** react
- **Purpose:** Popover modal showing simulated GPU usage, temperature, clock frequency, VRAM, and power draw, updating every 2s.
- **Props:** `{ onClose: () => void }`
- **Variants/State:** `gpuUsage`, `temperature`, `frequency`, `memoryUsed`, `power`.
- **Uses:** lucide-react icons (Box, Zap, Thermometer, Activity) — `—`

### LinkDeviceModal
- **Path:** `server-launcher/launch/apps/OS/src/app/components/modals/LinkDeviceModal.tsx`
- **Kind:** react
- **Purpose:** Modal for pairing a new device via a generated connection code / QR code with a countdown timer.
- **Props:** `{ onClose: () => void }`
- **Variants/State:** `connectionCode`, `timeRemaining` (5-min countdown), `linkedDevices` list.
- **Uses:** `QRCodeSVG` from `qrcode.react`, lucide-react icons (X, Smartphone, Link2, RefreshCw, Check) — `—`

### NetworkModal
- **Path:** `server-launcher/launch/apps/OS/src/app/components/modals/NetworkModal.tsx`
- **Kind:** react
- **Purpose:** Popover modal listing available Wi-Fi networks with signal strength, security, and connection status.
- **Props:** `{ onClose: () => void }`
- **Variants/State:** static `networks` list (no local state beyond props).
- **Uses:** lucide-react icons (Wifi, WifiOff, Signal) — `—`

### TimeModal
- **Path:** `server-launcher/launch/apps/OS/src/app/components/modals/TimeModal.tsx`
- **Kind:** react
- **Purpose:** Popover modal showing current time plus a set of world clocks with timezone offsets, ticking every second.
- **Props:** `{ onClose: () => void }`
- **Variants/State:** `time` (updated via `setInterval`).
- **Uses:** lucide-react icons (Clock, Calendar, MapPin, Sunrise, Sunset) — `—`

### TrafficModal
- **Path:** `server-launcher/launch/apps/OS/src/app/components/modals/TrafficModal.tsx`
- **Kind:** react
- **Purpose:** Modal listing traffic routes with status (heavy/moderate/clear), delay estimate, and incident count.
- **Props:** `{ onClose: () => void }`
- **Variants/State:** static `routes` list.
- **Uses:** lucide-react icons (X, Navigation, Clock, AlertTriangle, CheckCircle) — `—`

### VolumeModal
- **Path:** `server-launcher/launch/apps/OS/src/app/components/modals/VolumeModal.tsx`
- **Kind:** react
- **Purpose:** Popover modal with sliders for master/music/mic volume and a mute toggle.
- **Props:** `{ onClose: () => void }`
- **Variants/State:** `masterVolume`, `musicVolume`, `micVolume`, `muted`.
- **Uses:** lucide-react icons (Volume2, VolumeX, Music, Mic) — `—`

### WeatherModal
- **Path:** `server-launcher/launch/apps/OS/src/app/components/modals/WeatherModal.tsx`
- **Kind:** react
- **Purpose:** Full-screen-on-mobile modal showing a 5-day weather forecast with per-day icon/temp/condition.
- **Props:** `{ onClose: () => void }`
- **Variants/State:** static `forecast` array; entrance animation via Tailwind `animate-in zoom-in-95 fade-in`.
- **Uses:** lucide-react icons (X, Cloud, Wind, Droplets, Sun, CloudRain, CloudSnow) — `—`

#### server-launcher/launch/apps/OS/src/app/components/ui

All of the following are thin barrel re-export shims (`export * from "@wa-aas/ui-kit/primitives"`), not local implementations:

- **accordion** `server-launcher/launch/apps/OS/src/app/components/ui/accordion.tsx` — re-exports ui-kit accordion primitives
- **alert-dialog** `server-launcher/launch/apps/OS/src/app/components/ui/alert-dialog.tsx` — re-exports ui-kit alert-dialog primitives
- **alert** `server-launcher/launch/apps/OS/src/app/components/ui/alert.tsx` — re-exports ui-kit alert primitives
- **aspect-ratio** `server-launcher/launch/apps/OS/src/app/components/ui/aspect-ratio.tsx` — re-exports ui-kit aspect-ratio primitive
- **avatar** `server-launcher/launch/apps/OS/src/app/components/ui/avatar.tsx` — re-exports ui-kit avatar primitives
- **badge** `server-launcher/launch/apps/OS/src/app/components/ui/badge.tsx` — re-exports ui-kit badge primitive
- **breadcrumb** `server-launcher/launch/apps/OS/src/app/components/ui/breadcrumb.tsx` — re-exports ui-kit breadcrumb primitives
- **button** `server-launcher/launch/apps/OS/src/app/components/ui/button.tsx` — re-exports ui-kit button primitive
- **calendar** `server-launcher/launch/apps/OS/src/app/components/ui/calendar.tsx` — re-exports ui-kit calendar primitive
- **card** `server-launcher/launch/apps/OS/src/app/components/ui/card.tsx` — re-exports ui-kit card primitives
- **carousel** `server-launcher/launch/apps/OS/src/app/components/ui/carousel.tsx` — re-exports ui-kit carousel primitives
- **chart** `server-launcher/launch/apps/OS/src/app/components/ui/chart.tsx` — re-exports ui-kit chart primitives
- **checkbox** `server-launcher/launch/apps/OS/src/app/components/ui/checkbox.tsx` — re-exports ui-kit checkbox primitive
- **collapsible** `server-launcher/launch/apps/OS/src/app/components/ui/collapsible.tsx` — re-exports ui-kit collapsible primitives
- **command** `server-launcher/launch/apps/OS/src/app/components/ui/command.tsx` — re-exports ui-kit command-palette primitives
- **context-menu** `server-launcher/launch/apps/OS/src/app/components/ui/context-menu.tsx` — re-exports ui-kit context-menu primitives
- **dialog** `server-launcher/launch/apps/OS/src/app/components/ui/dialog.tsx` — re-exports ui-kit dialog primitives
- **drawer** `server-launcher/launch/apps/OS/src/app/components/ui/drawer.tsx` — re-exports ui-kit drawer primitives
- **dropdown-menu** `server-launcher/launch/apps/OS/src/app/components/ui/dropdown-menu.tsx` — re-exports ui-kit dropdown-menu primitives
- **form** `server-launcher/launch/apps/OS/src/app/components/ui/form.tsx` — re-exports ui-kit form primitives
- **hover-card** `server-launcher/launch/apps/OS/src/app/components/ui/hover-card.tsx` — re-exports ui-kit hover-card primitives
- **input-otp** `server-launcher/launch/apps/OS/src/app/components/ui/input-otp.tsx` — re-exports ui-kit OTP input primitive
- **input** `server-launcher/launch/apps/OS/src/app/components/ui/input.tsx` — re-exports ui-kit input primitive
- **label** `server-launcher/launch/apps/OS/src/app/components/ui/label.tsx` — re-exports ui-kit label primitive
- **menubar** `server-launcher/launch/apps/OS/src/app/components/ui/menubar.tsx` — re-exports ui-kit menubar primitives
