# VR "Magic Window" Video Player

A standalone, local WebGL VR video player. It allows you to play 360° equirectangular video files (`.mp4`, `.mkv`) on a 2D screen by simply dragging them into the window.

## Features

- **Drag & Drop**: No upload needed. Plays local files instantly using browser Blob URLs.
- **360° Interaction**: Click and drag to look around the scene.
- **Controls**:
  - **Zoom**: Mouse scroll wheel.
  - **Play/Pause**: Spacebar, Click video.
  - **Back to Menu**: 'X' button.

## Prerequisites

- [Node.js](https://nodejs.org/)
- [Git](https://git-scm.com/)

## Installation (For Developers)

If you want to modify the code or run it locally, follow these steps:

1. **Clone the repository**
   ```bash
   git clone https://github.com/timer100/VR-Video-Player.git
   cd VR-Video-Player
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

## Usage

### Run in Development Mode
Starts the local web server. 
```bash
npm run dev
```

### Build for Web
Creates a production-ready web folder
```bash
npm run build
```

### Build for Desktop
Builds the standalone `.exe` for Windows.
```bash
npm run electron:build
```
Output will be in `release/win-unpacked/VR 360 Player.exe`.

## License
MIT
