import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Maximize, Minimize, X } from 'lucide-react';

const UIControls = ({
    videoRef,
    isPlaying,
    togglePlay,
    onResetView,
    onBack
}) => {
    const [progress, setProgress] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [volume, setVolume] = useState(1);
    const [isMuted, setIsMuted] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const updateProgress = () => {
            setCurrentTime(video.currentTime);
            setProgress((video.currentTime / video.duration) * 100);
            setDuration(video.duration || 0);
        };

        video.addEventListener('timeupdate', updateProgress);
        setVolume(video.volume);
        setIsMuted(video.muted);

        return () => {
            video.removeEventListener('timeupdate', updateProgress);
        };
    }, [videoRef, isPlaying]);

    const handleSeek = (e) => {
        const video = videoRef.current;
        if (!video) return;

        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const width = rect.width;
        const percentage = Math.max(0, Math.min(1, x / width));

        video.currentTime = percentage * video.duration;
        setProgress(percentage * 100);
    };

    const toggleMute = () => {
        const video = videoRef.current;
        if (video) {
            video.muted = !video.muted;
            setIsMuted(video.muted);
        }
    };

    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch((e) => {
                console.error(`Error attempting to enable fullscreen mode: ${e.message}`);
            });
            setIsFullscreen(true);
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
                setIsFullscreen(false);
            }
        }
    };

    // Listen for native full screen changes (ESC key interactions)
    useEffect(() => {
        const handleFsChange = () => {
            setIsFullscreen(!!document.fullscreenElement);
        };
        document.addEventListener('fullscreenchange', handleFsChange);
        return () => document.removeEventListener('fullscreenchange', handleFsChange);
    }, []);

    const formatTime = (time) => {
        if (!time || isNaN(time)) return "0:00";
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    };

    return (
        <div className="hud-trigger-zone">
            <div className="hud-overlay">
                <button className="hud-btn" onClick={onBack} title="Close / Back to Menu">
                    <X size={20} />
                </button>

                <button className="hud-btn primary" onClick={togglePlay}>
                    {isPlaying ? <Pause size={24} /> : <Play size={24} />}
                </button>

                <button className="hud-btn" onClick={onResetView} title="Reset View">
                    <RotateCcw size={20} />
                </button>

                <div className="progress-container">
                    <div className="progress-bar" onClick={handleSeek}>
                        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
                    </div>
                    <div className="time-display">
                        <span>{formatTime(currentTime)}</span>
                        <span>{formatTime(duration)}</span>
                    </div>
                </div>

                <button className="hud-btn" onClick={toggleMute}>
                    {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                </button>

                <button className="hud-btn" onClick={toggleFullscreen} title="Fullscreen">
                    {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
                </button>
            </div>
        </div>
    );
};

export default UIControls;
