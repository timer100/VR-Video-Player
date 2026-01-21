import React, { useState, useRef, useCallback, useEffect } from 'react';
import DragDropZone from './components/DragDropZone';
import Experience from './components/Experience';
import UIControls from './components/UIControls';

function App() {
  const [videoSrc, setVideoSrc] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [resetTrigger, setResetTrigger] = useState(0);
  const videoRef = useRef(null);

  const handleFileSelected = (url) => {
    setVideoSrc(url);
    setIsPlaying(false);
  };

  const handleVideoReady = useCallback((videoElement) => {
    videoRef.current = videoElement;
    // Auto-play when ready
    videoElement.play().then(() => {
      setIsPlaying(true);
    }).catch(e => {
      console.error("Autoplay failed:", e);
    });
  }, []);

  const togglePlay = useCallback((e) => {
    // If event comes from 3D scene (has stopPropagation), we might want to use it
    // But basic toggle is simple enough
    if (e && e.stopPropagation) e.stopPropagation();

    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  }, []);

  const handleResetView = () => {
    setResetTrigger(prev => prev + 1);
  };

  const handleBackToMenu = useCallback(() => {
    // Explicitly stop video to ensure audio stops
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.src = "";
      videoRef.current.load();
    }

    // Revoke old URL to free memory
    if (videoSrc) {
      URL.revokeObjectURL(videoSrc);
    }
    setVideoSrc(null);
    setIsPlaying(false);
  }, [videoSrc]);

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!videoSrc) return; // Only if video is loaded

      switch (e.code) {
        case 'Escape': // Add Escape to also back to menu? Optionally. Let's stick to just HUD button or maybe ESC if not fullscreen.
          // Check fullscreen status to avoid conflict.
          if (!document.fullscreenElement) {
            // Optional: handleBackToMenu();
          }
          break;
        case 'Space':
          e.preventDefault(); // Prevent scrolling
          togglePlay();
          break;
        case 'ArrowRight':
          if (videoRef.current) videoRef.current.currentTime = Math.min(videoRef.current.duration, videoRef.current.currentTime + 5);
          break;
        case 'ArrowLeft':
          if (videoRef.current) videoRef.current.currentTime = Math.max(0, videoRef.current.currentTime - 5);
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [togglePlay, videoSrc, handleBackToMenu]);

  return (
    <>
      {!videoSrc ? (
        <DragDropZone onFileSelected={handleFileSelected} />
      ) : (
        <>
          <Experience
            videoUrl={videoSrc}
            onVideoReady={handleVideoReady}
            resetTrigger={resetTrigger}
            onTogglePlay={togglePlay}
          />
          <UIControls
            videoRef={videoRef}
            isPlaying={isPlaying}
            togglePlay={togglePlay}
            onResetView={handleResetView}
            onBack={handleBackToMenu}
          />
        </>
      )}
    </>
  );
}

export default App;
