import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-md">
              M
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                Meta<span className="text-blue-600">Ads</span> Studio
              </h1>
              <p className="text-xs text-gray-500">Powered by Gemini & Imagen</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
             <a 
                href="https://ai.google.dev/" 
                target="_blank" 
                rel="noreferrer"
                className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
             >
               Google AI Docs
             </a>
             <button className="bg-gray-900 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-800 transition-colors">
               Nuovo Progetto
             </button>
          </div>
        </div>
      </div>
    </header>
  );
};
