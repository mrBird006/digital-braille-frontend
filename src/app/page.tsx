'use client';

import { useState } from 'react';
import { useDebounce } from './hooks/useDebounce';
import CameraFeed from './components/CameraFeed';
import AnimatedBraillePipeline from './components/AnimatedBraillePipeline';
import ImageGrid from './components/ImageGrid';

export default function BrailleOCRPage() {
  const [ocrText, setOcrText] = useState('');
  const [showGrid, setShowGrid] = useState(false);

  const debouncedOcr = useDebounce((text: string) => {
    setOcrText(text);
    setShowGrid(true);
  }, 300);

  return (
    <div className="space-y-6">
      {showGrid ? (
        <>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setShowGrid(false)}
              className="px-4 py-2 rounded-xl border shadow-sm text-sm hover:bg-gray-50"
            >
              Scan another sample
            </button>
          </div>
          <ImageGrid images={['/images/side.jpg', '/images/frontal.jpg', '/images/back.jpg']} />
        </>
      ) : (
        <CameraFeed onOcrResult={debouncedOcr} />
      )}

      <AnimatedBraillePipeline text={ocrText} />
    </div>
  );
}
