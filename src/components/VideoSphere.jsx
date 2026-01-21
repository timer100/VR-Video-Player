import React, { useEffect } from 'react';
import { useVideoTexture } from '@react-three/drei';
import * as THREE from 'three';

const VideoSphere = ({ videoUrl, onVideoReady, onPointerDown, onPointerUp }) => {
    const texture = useVideoTexture(videoUrl, {
        unsuspend: 'canplay',
        muted: false,
        loop: true,
        start: false,
        crossOrigin: 'Anonymous'
    });

    useEffect(() => {
        if (texture?.source?.data) {
            const videoElement = texture.source.data;
            videoElement.playsInline = true;
            onVideoReady(videoElement);
        }
    }, [texture, onVideoReady]);

    return (
        <mesh
            scale={[-1, 1, 1]}
            rotation={[0, -Math.PI / 2, 0]}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
        >
            <sphereGeometry args={[500, 60, 40]} />
            <meshBasicMaterial
                map={texture}
                side={THREE.BackSide}
                toneMapped={false}
            />
        </mesh>
    );
};

export default VideoSphere;
