'use client';

import { useEffect, useRef, useState } from 'react';
type Props = {
    onOcrResult?: (text: string) => void;
};

export default function CameraFeed({ onOcrResult }: Props) {

    const videoRef = useRef<HTMLVideoElement>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const lastTapRef = useRef<number>(0);

    const [videoDevices, setVideoDevices] = useState<MediaDeviceInfo[]>([]);
    const [audioDevices, setAudioDevices] = useState<MediaDeviceInfo[]>([]);
    const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);
    const [selectedAudioId, setSelectedAudioId] = useState<string | null>(null);
    const [message, setMessage] = useState('');
    const [showSettings, setShowSettings] = useState(false);

    useEffect(() => {
        navigator.mediaDevices.enumerateDevices().then(devices => {
            const videos = devices.filter(d => d.kind === 'videoinput');
            const audios = devices.filter(d => d.kind === 'audioinput');
            setVideoDevices(videos);
            setAudioDevices(audios);
            if (videos.length > 0) setSelectedVideoId(videos[0].deviceId);
            if (audios.length > 0) setSelectedAudioId(audios[0].deviceId);
        });
    }, []);

    useEffect(() => {
        const startStream = async () => {
            try {
                if (streamRef.current) {
                    streamRef.current.getTracks().forEach(t => t.stop());
                }

                const stream = await navigator.mediaDevices.getUserMedia({
                    video: selectedVideoId ? { deviceId: { exact: selectedVideoId } } : true,
                    audio: selectedAudioId ? { deviceId: { exact: selectedAudioId } } : true,
                });

                streamRef.current = stream;
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
            } catch (err) {
                console.error('Media error:', err);
                setMessage('Failed to access media devices');
            }
        };

        if (selectedVideoId || selectedAudioId) {
            startStream();
        }

        return () => {
            streamRef.current?.getTracks().forEach(t => t.stop());
        };
    }, [selectedVideoId, selectedAudioId]);

    const captureScreenshot = async () => {
        const video = videoRef.current;
        if (!video) return;
      
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
      
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/png');
      
        try {
          const res = await fetch('http://localhost:8000/api/ocr/convert', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ image: dataUrl }),
          });
          const json = await res.json();
          setMessage("OCR succeeded");
          if (onOcrResult) onOcrResult(json.result);
        } catch (err) {
          console.error('OCR error:', err);
          setMessage('OCR failed');
        }
      };
      

    const handleTapOrClick = () => {
        const now = Date.now();
        if (now - lastTapRef.current < 300) {
            captureScreenshot();
        }
        lastTapRef.current = now;
    };

    return (
        <div
            onClick={handleTapOrClick}
            onTouchStart={handleTapOrClick}
            className="relative w-full max-w-md mx-auto"
        >
            {/* Camera Video */}
            <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                className="rounded-lg w-full border shadow"
            />

            {/* Take Photo Button */}
            <button
                onClick={captureScreenshot}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 transform px-4 py-2 bg-blue-600 text-white rounded-full shadow-md"
            >
                Take Photo
            </button>

            {/* Gear Icon */}
            <button
                onClick={(e) => {
                    e.stopPropagation();
                    setShowSettings(!showSettings);
                }}
                className="absolute top-2 right-2 bg-white p-2 rounded-full shadow"
                title="Settings"
            >
                <span role="img" aria-label="gear">⚙️</span>
            </button>

            {/* Settings Panel */}
            {showSettings && (
                <div
                    className="absolute top-12 right-2 bg-white border rounded-lg p-4 w-64 shadow z-50"
                    onClick={e => e.stopPropagation()}
                >
                    <h4 className="font-semibold mb-2">Camera Settings</h4>

                    <label className="block text-sm mb-1">Video Source</label>
                    <select
                        className="w-full mb-3 border rounded px-2 py-1"
                        value={selectedVideoId ?? ''}
                        onChange={(e) => setSelectedVideoId(e.target.value)}
                    >
                        {videoDevices.map(d => (
                            <option key={d.deviceId} value={d.deviceId}>{d.label || `Camera ${d.deviceId}`}</option>
                        ))}
                    </select>

                    <label className="block text-sm mb-1">Audio Source</label>
                    <select
                        className="w-full border rounded px-2 py-1"
                        value={selectedAudioId ?? ''}
                        onChange={(e) => setSelectedAudioId(e.target.value)}
                    >
                        {audioDevices.map(d => (
                            <option key={d.deviceId} value={d.deviceId}>{d.label || `Mic ${d.deviceId}`}</option>
                        ))}
                    </select>
                </div>
            )}

            {/* Status message */}
            {message && (
                <div className="text-center mt-3 text-sm text-gray-600">{message}</div>
            )}
        </div>
    );
}
