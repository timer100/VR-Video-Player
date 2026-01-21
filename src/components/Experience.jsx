import React, { useRef, useEffect } from 'react';
import { Canvas, useThree, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import VideoSphere from './VideoSphere';
import * as THREE from 'three';

// Helper component to handle imperative camera controls logic and FOV zoom
const CameraController = ({ resetTrigger }) => {
    const controlsRef = useRef();
    const { camera, gl } = useThree();
    const targetFov = useRef(75); // Initial FOV

    useEffect(() => {
        if (controlsRef.current) {
            controlsRef.current.reset();
            targetFov.current = 75; // Reset zoom too
        }
    }, [resetTrigger]);

    // Smooth Zoom Logic: Update target FOV on wheel, interpolate in useFrame
    useEffect(() => {
        const handleWheel = (event) => {
            event.preventDefault();

            const zoomSensitivity = 0.1;
            const minFov = 30; // 2x zoom roughly
            const maxFov = 75; // Standard wide view

            // Update target, not camera directly
            let newFov = targetFov.current + event.deltaY * zoomSensitivity;
            targetFov.current = THREE.MathUtils.clamp(newFov, minFov, maxFov);
        };

        const canvasEl = gl.domElement;
        canvasEl.addEventListener('wheel', handleWheel, { passive: false });

        return () => {
            canvasEl.removeEventListener('wheel', handleWheel);
        };
    }, [gl]);

    useFrame(() => {
        // Lerp current FOV to target FOV for smoothness
        if (Math.abs(camera.fov - targetFov.current) > 0.1) {
            camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov.current, 0.1);
            camera.updateProjectionMatrix();
        }
    });

    return (
        <OrbitControls
            ref={controlsRef}
            enableZoom={false} // Disable dolly zoom, we use custom FOV zoom
            enablePan={false}
            enableDamping={true}
            dampingFactor={0.05}
            rotateSpeed={-0.5}
        />
    );
};

const Experience = ({ videoUrl, onVideoReady, resetTrigger, onTogglePlay }) => {
    // Logic to distinguish Click vs Drag
    const clickStartPos = useRef({ x: 0, y: 0 });
    const isDragging = useRef(false);

    // We capture events on the container level or mesh level.
    // Since VideoSphere is the main interactive object, we can wrap logic there or here.
    // Let's pass a smart handler to VideoSphere.

    const handlePointerDown = (e) => {
        clickStartPos.current = { x: e.clientX, y: e.clientY };
        isDragging.current = false;
    };

    const handlePointerUp = (e) => {
        const deltaX = Math.abs(e.clientX - clickStartPos.current.x);
        const deltaY = Math.abs(e.clientY - clickStartPos.current.y);
        // If movement is small (< 5px), treat as click
        if (deltaX < 5 && deltaY < 5) {
            onTogglePlay(e);
        }
    };

    return (
        <div className="canvas-container">
            <Canvas
                camera={{ position: [0, 0, 0.1], fov: 75 }}
                gl={{ antialias: true, toneMapping: 0 }}
            >
                <CameraController resetTrigger={resetTrigger} />

                {/* We pass specific pointer events to handle click-vs-drag manually */}
                <VideoSphere
                    videoUrl={videoUrl}
                    onVideoReady={onVideoReady}
                    onPointerDown={handlePointerDown}
                    onPointerUp={handlePointerUp}
                // We don't pass onClick anymore because we handle it via PointerUp logic
                />
            </Canvas>
        </div>
    );
};

export default Experience;
