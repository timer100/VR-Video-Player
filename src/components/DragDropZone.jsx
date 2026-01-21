import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileVideo } from 'lucide-react';

const DragDropZone = ({ onFileSelected }) => {
    const onDrop = useCallback((acceptedFiles) => {
        if (acceptedFiles?.length > 0) {
            const file = acceptedFiles[0];
            const videoUrl = URL.createObjectURL(file);
            onFileSelected(videoUrl);
        }
    }, [onFileSelected]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'video/mp4': ['.mp4', '.mkv', '.webm']
        },
        maxFiles: 1
    });

    return (
        <div className="drop-zone-container">
            <div {...getRootProps()} className={`drop-zone ${isDragActive ? 'active' : ''}`}>
                <input {...getInputProps()} />
                {isDragActive ? (
                    <>
                        <FileVideo className="drop-icon" />
                        <div className="drop-text">Drop the video here...</div>
                        <div className="drop-subtext">Preparing the Magic Window</div>
                    </>
                ) : (
                    <>
                        <Upload className="drop-icon" />
                        <div className="drop-text">Drag & Drop your 360° Video</div>
                        <div className="drop-subtext">Supports .mp4, .mkv, .webm</div>
                    </>
                )}
            </div>
        </div>
    );
};

export default DragDropZone;
