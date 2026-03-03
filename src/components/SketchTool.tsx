import React, { useRef, useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Plus, Trash2, Download } from 'lucide-react';
import { cn } from '../types';

interface SpecMarker {
  id: string;
  x: number;
  y: number;
  label: string;
  value: string;
}

export default function SketchTool() {
  const { t } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [markers, setMarkers] = useState<SpecMarker[]>([]);
  const [selectedMarker, setSelectedMarker] = useState<string | null>(null);
  const [image, setImage] = useState<HTMLImageElement | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => setImage(img);
        img.src = event.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!image) return;
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newMarker: SpecMarker = {
      id: Math.random().toString(36).substr(2, 9),
      x,
      y,
      label: 'New Spec',
      value: '0cm'
    };
    setMarkers([...markers, newMarker]);
    setSelectedMarker(newMarker.id);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (image) {
      const ratio = Math.min(canvas.width / image.width, canvas.height / image.height);
      const x = (canvas.width - image.width * ratio) / 2;
      const y = (canvas.height - image.height * ratio) / 2;
      ctx.drawImage(image, x, y, image.width * ratio, image.height * ratio);
    }

    markers.forEach(marker => {
      ctx.beginPath();
      ctx.arc(marker.x, marker.y, 8, 0, Math.PI * 2);
      ctx.fillStyle = marker.id === selectedMarker ? '#64FFDA' : '#ffffff';
      ctx.fill();
      ctx.strokeStyle = '#0A192F';
      ctx.lineWidth = 2;
      ctx.stroke();
      
      ctx.fillStyle = '#ffffff';
      ctx.font = '12px sans-serif';
      ctx.fillText(marker.label, marker.x + 12, marker.y + 4);
    });
  }, [image, markers, selectedMarker]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 p-8">
      <div className="lg:col-span-3 glass rounded-xl overflow-hidden relative min-h-[600px] flex items-center justify-center">
        {!image && (
          <div className="text-center p-12">
            <input type="file" id="sketch-upload" className="hidden" onChange={handleImageUpload} accept="image/*" />
            <label htmlFor="sketch-upload" className="btn-primary cursor-pointer inline-flex items-center gap-2">
              <Plus size={20} /> Upload Sketch
            </label>
            <p className="mt-4 text-slate-400">Upload a technical drawing to start adding specs</p>
          </div>
        )}
        <canvas 
          ref={canvasRef} 
          width={800} 
          height={600} 
          onClick={handleCanvasClick}
          className="max-w-full h-auto cursor-crosshair"
        />
      </div>

      <div className="glass rounded-xl p-6 space-y-6">
        <h3 className="text-xl font-bold text-turquoise">Spec Details</h3>
        <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
          {markers.map(marker => (
            <div 
              key={marker.id} 
              className={cn(
                "p-4 rounded-lg border transition-all cursor-pointer",
                selectedMarker === marker.id ? "border-turquoise bg-turquoise/10" : "border-white/10"
              )}
              onClick={() => setSelectedMarker(marker.id)}
            >
              <div className="flex justify-between items-start mb-2">
                <input 
                  className="bg-transparent border-none text-white font-medium focus:ring-0 w-full"
                  value={marker.label}
                  onChange={(e) => {
                    setMarkers(markers.map(m => m.id === marker.id ? { ...m, label: e.target.value } : m));
                  }}
                />
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setMarkers(markers.filter(m => m.id !== marker.id));
                  }}
                  className="text-red-400 hover:text-red-300"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              <input 
                className="bg-navy-800 border border-white/10 rounded px-2 py-1 text-sm text-turquoise w-full"
                value={marker.value}
                onChange={(e) => {
                  setMarkers(markers.map(m => m.id === marker.id ? { ...m, value: e.target.value } : m));
                }}
              />
            </div>
          ))}
        </div>
        
        {markers.length > 0 && (
          <button className="w-full btn-outline flex items-center justify-center gap-2">
            <Download size={18} /> Export Tech Pack
          </button>
        )}
      </div>
    </div>
  );
}
