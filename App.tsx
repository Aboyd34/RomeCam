import React, { useState, useRef, useEffect } from 'react';
import { CameraMode, CapturedImage, LensProfile, FilterType, NeuralSkin } from './types';
import CameraInterface, { CameraInterfaceHandle } from './components/CameraInterface';
import AIAssistant from './components/AIAssistant';
import { editImageMagic, enhanceImage, applyNeuralStyle } from './services/geminiService';

const App: React.FC = () => {
  const [mode, setMode] = useState<CameraMode>(CameraMode.PHOTO);
  const [lens, setLens] = useState<LensProfile>(LensProfile.STANDARD);
  const [gallery, setGallery] = useState<CapturedImage[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedImage, setSelectedImage] = useState<CapturedImage | null>(null);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const cameraRef = useRef<CameraInterfaceHandle>(null);

  const handleCapture = (image: CapturedImage) => {
    setGallery(prev => [image, ...prev]);
    setSelectedImage(image);
  };

  const modes = Object.values(CameraMode);

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-black select-none text-white">
      <header className="px-6 py-6 flex justify-between items-center z-50 absolute top-0 left-0 right-0 pointer-events-none">
        <h1 className="text-xl font-black tracking-tighter uppercase italic pointer-events-auto flex items-center gap-2">
          Rome<span className="text-indigo-500">Cam</span> 
          <span className="px-1.5 py-0.5 bg-indigo-600 rounded text-[7px] not-italic tracking-normal">GEN-3</span>
        </h1>
        <div className="flex items-center gap-4 pointer-events-auto">
          <div className="w-10 h-10 rounded-full glass border border-white/5 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
          </div>
        </div>
      </header>

      <main className="flex-1 relative">
        <AIAssistant 
          onTriggerCapture={() => cameraRef.current?.triggerCapture()}
          onSetMode={(m) => setMode(m as CameraMode)}
          onSetLens={(l) => setLens(l as LensProfile)}
        />
        
        <CameraInterface 
          ref={cameraRef}
          mode={mode} 
          onCapture={handleCapture} 
          isProcessing={isProcessing}
          setIsProcessing={setIsProcessing}
          activeLens={lens}
          onLensChange={setLens}
        />

        {/* Tactical Mode Dial */}
        <div className="absolute bottom-[170px] left-0 right-0 flex justify-center z-50 pointer-events-none">
          <div className="relative flex items-center justify-center pointer-events-auto">
            <div className="flex items-center gap-4 overflow-x-auto no-scrollbar px-24 py-3 bg-black/40 backdrop-blur-xl rounded-full border border-white/5 shadow-2xl">
              {modes.map((m) => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`relative px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest transition-all ${
                    mode === m 
                      ? 'text-white scale-110' 
                      : 'text-white/20 hover:text-white/40'
                  }`}
                >
                  {m.replace('_', ' ')}
                  {mode === m && (
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-indigo-500" />
                  )}
                </button>
              ))}
            </div>
            {/* Focal Point Indicator */}
            <div className="absolute left-1/2 -translate-x-1/2 top-0 -translate-y-2 w-px h-3 bg-indigo-500" />
          </div>
        </div>

        {/* Gallery Thumb */}
        <div className="absolute bottom-8 left-6 z-50">
          <button 
            onClick={() => setIsGalleryOpen(true)}
            className="w-12 h-12 rounded-xl overflow-hidden border border-white/20 bg-zinc-950 shadow-2xl active:scale-90 transition-all group"
          >
            {gallery.length > 0 ? (
              <img src={gallery[0].url} className="w-full h-full object-cover" alt="Last" />
            ) : (
              <div className="w-full h-full flex items-center justify-center opacity-20">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
              </div>
            )}
          </button>
        </div>
      </main>

      {/* Gallery & Inspector Logic Remains Similar but with darkened UI */}
      {isGalleryOpen && (
        <div className="fixed inset-0 z-[110] bg-black p-6 flex flex-col animate-in slide-in-from-bottom-full duration-500">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h2 className="text-[10px] font-black tracking-[0.4em] text-indigo-500 mb-1 uppercase">Director's Archive</h2>
              <p className="text-[8px] mono opacity-40 uppercase">{gallery.length} Records Detected</p>
            </div>
            <button onClick={() => setIsGalleryOpen(false)} className="w-12 h-12 rounded-full glass flex items-center justify-center border-white/10">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          <div className="flex-1 overflow-y-auto no-scrollbar">
            <div className="grid grid-cols-3 gap-2 pb-20">
              {gallery.map((img) => (
                <button key={img.id} onClick={() => setSelectedImage(img)} className="aspect-square rounded-xl overflow-hidden border border-white/5 active:scale-95 transition-all">
                  <img src={img.url} className="w-full h-full object-cover" alt="Capture" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {selectedImage && (
        <div className="fixed inset-0 z-[120] bg-black flex flex-col animate-in fade-in duration-300">
           <header className="p-6 flex justify-between items-center border-b border-white/5">
              <span className="text-[9px] font-black tracking-[0.3em] uppercase text-indigo-400">Analysis Mode</span>
              <button onClick={() => setSelectedImage(null)} className="text-[9px] font-black uppercase opacity-40">Close</button>
           </header>
           <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden bg-zinc-950 border border-white/10 shadow-2xl">
                 <img src={selectedImage.url} className="w-full h-full object-cover" alt="Capture" />
              </div>
              <div className="bg-[#0A0A0A] p-6 rounded-[2rem] border border-white/5">
                 <div className="flex items-center gap-2 mb-3">
                    <div className="w-1 h-1 rounded-full bg-indigo-500" />
                    <span className="text-[8px] font-black mono text-indigo-400 uppercase tracking-widest">Computational Intelligence</span>
                 </div>
                 <p className="text-sm leading-relaxed font-medium text-white/70 italic">"{selectedImage.analysis}"</p>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default App;