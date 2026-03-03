import React, { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, PerspectiveCamera } from '@react-three/drei';
import { useLanguage } from '../context/LanguageContext';

function GarmentModel({ color, style }: { color: string, style: string }) {
  // In a real app, we would load different GLTF models based on 'style'
  // For this demo, we use a simple box/cylinder to represent the garment
  return (
    <mesh castShadow receiveShadow>
      {style === 'hoodie' ? (
        <boxGeometry args={[1, 1.2, 0.4]} />
      ) : (
        <cylinderGeometry args={[0.5, 0.5, 1.2, 32]} />
      )}
      <meshStandardMaterial color={color} roughness={0.3} metalness={0.2} />
    </mesh>
  );
}

export default function Visualizer() {
  const { t } = useLanguage();
  const [config, setConfig] = useState({
    style: 't-shirt',
    color: '#64FFDA',
    chest: 52,
    length: 70
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-8">
      <div className="lg:col-span-2 glass rounded-2xl overflow-hidden h-[600px] relative">
        <Canvas shadows dpr={[1, 2]}>
          <Suspense fallback={null}>
            <Stage environment="city" intensity={0.6}>
              <GarmentModel color={config.color} style={config.style} />
            </Stage>
            <OrbitControls makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 1.75} />
            <PerspectiveCamera makeDefault position={[0, 0, 4]} fov={50} />
          </Suspense>
        </Canvas>
        <div className="absolute bottom-4 left-4 glass px-4 py-2 rounded-lg text-xs">
          Drag to rotate • Scroll to zoom
        </div>
      </div>

      <div className="glass rounded-2xl p-8 space-y-8">
        <div>
          <h3 className="text-2xl font-bold text-white mb-2">{t('visualizer.title')}</h3>
          <p className="text-slate-400 text-sm">Configure your custom apparel specifications</p>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">{t('visualizer.style')}</label>
            <select 
              className="w-full bg-navy-800 border border-white/10 rounded-lg px-4 py-2 text-white outline-none focus:border-turquoise"
              value={config.style}
              onChange={(e) => setConfig({ ...config, style: e.target.value })}
            >
              <option value="t-shirt">T-Shirt</option>
              <option value="hoodie">Hoodie</option>
              <option value="sweatshirt">Sweatshirt</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">{t('visualizer.color')}</label>
            <div className="flex gap-3">
              {['#64FFDA', '#0A192F', '#FFFFFF', '#FF4D4D', '#FFD700'].map(c => (
                <button 
                  key={c}
                  className={`w-8 h-8 rounded-full border-2 ${config.color === c ? 'border-white' : 'border-transparent'}`}
                  style={{ backgroundColor: c }}
                  onClick={() => setConfig({ ...config, color: c })}
                />
              ))}
              <input 
                type="color" 
                className="w-8 h-8 rounded-full bg-transparent border-none cursor-pointer"
                value={config.color}
                onChange={(e) => setConfig({ ...config, color: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">{t('visualizer.chest')}</label>
              <input 
                type="number" 
                className="w-full bg-navy-800 border border-white/10 rounded-lg px-4 py-2 text-white outline-none focus:border-turquoise"
                value={config.chest}
                onChange={(e) => setConfig({ ...config, chest: parseInt(e.target.value) })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">{t('visualizer.length')}</label>
              <input 
                type="number" 
                className="w-full bg-navy-800 border border-white/10 rounded-lg px-4 py-2 text-white outline-none focus:border-turquoise"
                value={config.length}
                onChange={(e) => setConfig({ ...config, length: parseInt(e.target.value) })}
              />
            </div>
          </div>
        </div>

        <button className="w-full btn-primary">
          Generate Quote
        </button>
      </div>
    </div>
  );
}
