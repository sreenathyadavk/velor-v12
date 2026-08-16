import React, { useState, useEffect } from 'react';
import { X, Download, Check, Sparkles, Image as ImageIcon } from 'lucide-react';
import { CarConfigState } from '../../types/car';

interface PhotoModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: CarConfigState;
  canvasElement: HTMLCanvasElement | null;
}

export const PhotoModal: React.FC<PhotoModalProps> = ({
  isOpen,
  onClose,
  config,
  canvasElement,
}) => {
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null);
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (isOpen && canvasElement) {
      try {
        const dataUrl = canvasElement.toDataURL('image/png');
        setPhotoDataUrl(dataUrl);
      } catch {
        // Fallback
      }
    }
  }, [isOpen, canvasElement]);

  if (!isOpen) return null;

  const downloadImage = () => {
    if (!photoDataUrl) return;
    const link = document.createElement('a');
    link.download = `VELOR-V12-${config.paint.name.replace(/\s+/g, '-')}-Config.png`;
    link.href = photoDataUrl;
    link.click();
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl">
      <div className="relative w-full max-w-3xl glass-panel p-6 sm:p-8 rounded-2xl border border-white/20 shadow-2xl flex flex-col space-y-6">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center space-x-2.5">
            <ImageIcon className="text-amber-400" size={20} />
            <h3 className="font-cinzel text-xl text-white font-bold tracking-wider uppercase">
              STUDIO PHOTO CAPTURE
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full border border-white/15 text-neutral-400 hover:text-white hover:border-white/30"
          >
            <X size={18} />
          </button>
        </div>

        {/* Captured Canvas Preview */}
        <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black border border-white/10 flex items-center justify-center">
          {photoDataUrl ? (
            <img
              src={photoDataUrl}
              alt="VÉLOR V12 Configuration Snapshot"
              className="w-full h-full object-contain"
            />
          ) : (
            <div className="text-neutral-500 font-space text-xs uppercase">
              Capturing High-Resolution Frame...
            </div>
          )}

          {/* Watermark Overlay */}
          <div className="absolute bottom-3 left-4 pointer-events-none flex flex-col">
            <span className="font-cinzel text-xs font-bold text-white/80 tracking-[0.25em]">
              VÉLOR V12
            </span>
            <span className="text-[9px] font-space text-amber-400/90 tracking-widest uppercase">
              {config.paint.name} • {config.wheel.name}
            </span>
          </div>
        </div>

        {/* Modal Footer Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <div className="text-xs font-space text-neutral-400">
            <span>Resolution: Studio Render (PNG Lossless)</span>
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-full border border-white/15 text-xs font-space uppercase text-neutral-300 hover:text-white"
            >
              Close
            </button>
            <button
              onClick={downloadImage}
              disabled={!photoDataUrl}
              className="flex-1 sm:flex-initial px-6 py-2.5 rounded-full bg-amber-500 hover:bg-amber-400 text-black font-space font-bold text-xs tracking-wider uppercase flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-lg shadow-amber-500/20"
            >
              {downloaded ? (
                <>
                  <Check size={15} />
                  <span>SAVED TO DEVICE</span>
                </>
              ) : (
                <>
                  <Download size={15} />
                  <span>DOWNLOAD HIGH-RES</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
