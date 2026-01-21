# VR "Magic Window" Video Player

A standalone, local WebGL VR video player. Plays 360° equirectangular video files (`.mp4`, `.mkv`) by simply dragging them into the window.

## Features

- **Drag & Drop**: No upload needed. Plays local files instantly.
- **360° Interaction**: Click and drag to look around.
- **Controls**:
  - **Zoom**: Scroll wheel.
  - **Play/Pause**: Spacebar, Click (video), or HUD Button.
  - **Back to Menu**: 'X' button.
  - **Fullscreen**: Toggle support.

## Prerequisites
- Node.js (v16+)

## Installation
```bash
npm install
```

## Run (Dev Mode)
Runs the web version in browser (note: some Electron features might be mocked or unavailable).
```bash
npm run dev
```

## Build (Desktop App)
Builds the standalone `.exe` for Windows.
```bash
npm run electron:build
```
Output will be in `release/win-unpacked/VR 360 Player.exe` (or `setup` if configured).

## License
MIT
