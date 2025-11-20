import React from 'react';
import { AdImage } from '../types';

interface ResultsGridProps {
  images: AdImage[];
  isGenerating: boolean;
}

export const ResultsGrid: React.FC<ResultsGridProps> = ({ images, isGenerating }) => {
  if (images.length === 0 && !isGenerating) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-gray-400 border-2 border-dashed border-gray-200 rounded-xl p-12">
        <svg className="w-16 h-16 mb-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <p className="text-lg font-medium">Nessuna immagine generata</p>
        <p className="text-sm mt-1">Compila il modulo a sinistra per iniziare a creare ads.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-bold text-gray-900">Risultati ({images.length})</h2>
        {images.length > 0 && (
          <button 
            onClick={() => alert("Funzionalità di download zip non implementata in questa demo.")}
            className="text-sm text-blue-600 hover:underline"
          >
            Scarica Tutto (ZIP)
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {images.map((img) => (
          <div key={img.id} className="group relative bg-white rounded-xl shadow-sm ring-1 ring-gray-200 overflow-hidden hover:shadow-md transition-shadow">
            <div className={`relative bg-gray-100 w-full ${img.aspectRatio === '1:1' ? 'aspect-square' : img.aspectRatio === '16:9' ? 'aspect-video' : 'aspect-[9/16]'}`}>
              <img 
                src={img.url} 
                alt="Generated Ad" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
              
              {/* Overlay buttons */}
              <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                 <a 
                  href={img.url} 
                  download={`ad-gen-${img.id}.jpg`}
                  className="bg-white/90 backdrop-blur p-2 rounded-full text-gray-700 hover:text-blue-600 shadow-sm"
                  title="Download"
                 >
                   <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                   </svg>
                 </a>
              </div>
            </div>
            
            <div className="p-4">
              <p className="text-xs text-gray-500 uppercase font-semibold tracking-wider mb-1">Prompt Concettuale</p>
              <p className="text-sm text-gray-700 line-clamp-3 leading-relaxed">
                {img.prompt}
              </p>
              <div className="mt-3 flex items-center gap-2 text-xs text-gray-400">
                 <span className="bg-gray-100 px-2 py-1 rounded">{img.aspectRatio}</span>
                 <span>•</span>
                 <span>{img.createdAt.toLocaleTimeString()}</span>
              </div>
            </div>
          </div>
        ))}
        
        {isGenerating && (
          <div className="bg-white rounded-xl shadow-sm ring-1 ring-gray-200 p-4 animate-pulse flex flex-col gap-4 aspect-square justify-center items-center">
             <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
             <p className="text-sm text-gray-500 font-medium">Generazione in corso...</p>
             <p className="text-xs text-gray-400 text-center max-w-[200px]">L'AI sta creando varianti uniche per le tue ads.</p>
          </div>
        )}
      </div>
    </div>
  );
};
