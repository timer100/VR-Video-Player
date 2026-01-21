# VR "Magic Window" Video Player

A standalone, local WebGL VR video player built with React, Three.js, and Electron. 
Plays 360° equirectangular video files (`.mp4`, `.mkv`) by simply dragging them into the window.

## Features

- **Drag & Drop**: No upload needed. Plays local files instantly.
- **360° Interaction**: Click and drag to look around.
- **Auto-Play**: Video starts immediately upon loading.
- **Controls**:
  - **Zoom**: Scroll wheel (Smooth FOV interpolation).
  - **Play/Pause**: Spacebar, Click (video), or HUD Button.
  - **Seek**: Bottom progress bar or Left/Right Arrow keys.
  - **Back to Menu**: 'X' button or HUD.
  - **Fullscreen**: Toggle support.
  - **Auto-Hide HUD**: Controls fade out when not in use.

## Tech Stack

- **React + Vite**: Frontend framework.
- **Three.js + React Three Fiber**: 3D scene rendering.
- **Electron**: Desktop application wrapper.
- **Lucide React**: Icons.

## Development

### Prerequisites
- Node.js (v16+)

### Installation
```bash
npm install
```

### Run (Dev Mode)
Runs the web version in browser (note: some Electron features might be mocked or unavailable).
```bash
npm run dev
```

### Build (Desktop App)
Builds the standalone `.exe` for Windows.
```bash
npm run electron:build
```
Output will be in `release/win-unpacked/VR 360 Player.exe` (or `setup` if configured).

## License
MIT
