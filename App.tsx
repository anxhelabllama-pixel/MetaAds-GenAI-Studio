import React, { useState } from 'react';
import { Header } from './components/Header';
import { TabSelector } from './components/TabSelector';
import { ResultsGrid } from './components/ResultsGrid';
import { InputMode, AdImage } from './types';
import { ASPECT_RATIOS, DEFAULT_ASPECT_RATIO, STYLES } from './constants';
import { generateCreativePrompts, generateImageFromPrompt, fileToBase64 } from './services/geminiService';

const App: React.FC = () => {
  // State
  const [mode, setMode] = useState<InputMode>(InputMode.TEXT);
  
  // Input States
  const [textInput, setTextInput] = useState('');
  const [linkInputs, setLinkInputs] = useState<string[]>(['']); // Array for multiple links
  
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]); // Array for multiple images
  const [previewUrls, setPreviewUrls] = useState<string[]>([]); // Previews for images
  
  const [contextInput, setContextInput] = useState(''); 
  
  // Config State
  const [aspectRatio, setAspectRatio] = useState(DEFAULT_ASPECT_RATIO);
  const [selectedStyle, setSelectedStyle] = useState(STYLES[0].id);
  const [variationCount, setVariationCount] = useState(4); 
  
  // Processing State
  const [isGenerating, setIsGenerating] = useState(false);
  const [loadingStage, setLoadingStage] = useState<string>(''); 
  const [images, setImages] = useState<AdImage[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Handlers for Files
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      const availableSlots = 5 - selectedFiles.length;
      
      if (filesArray.length > availableSlots) {
        alert(`Puoi caricare massimo 5 immagini in totale. Ne sono state aggiunte solo ${availableSlots}.`);
      }

      const newFiles = filesArray.slice(0, availableSlots);
      const newPreviewUrls = newFiles.map(file => URL.createObjectURL(file));

      setSelectedFiles(prev => [...prev, ...newFiles]);
      setPreviewUrls(prev => [...prev, ...newPreviewUrls]);
    }
  };

  const removeFile = (index: number) => {
    const newFiles = [...selectedFiles];
    newFiles.splice(index, 1);
    setSelectedFiles(newFiles);

    const newPreviews = [...previewUrls];
    URL.revokeObjectURL(newPreviews[index]); // Cleanup memory
    newPreviews.splice(index, 1);
    setPreviewUrls(newPreviews);
  };

  // Handlers for Links
  const updateLink = (index: number, value: string) => {
    const newLinks = [...linkInputs];
    newLinks[index] = value;
    setLinkInputs(newLinks);
  };

  const addLinkField = () => {
    if (linkInputs.length < 5) {
      setLinkInputs([...linkInputs, '']);
    }
  };

  const removeLinkField = (index: number) => {
    const newLinks = linkInputs.filter((_, i) => i !== index);
    setLinkInputs(newLinks.length ? newLinks : ['']); // Keep at least one
  };

  const handleGenerate = async () => {
    // Validation
    if (mode === InputMode.TEXT && !textInput.trim()) return setError('Inserisci un testo descrittivo.');
    
    const activeLinks = linkInputs.filter(l => l.trim() !== '');
    if (mode === InputMode.LINK && activeLinks.length === 0) return setError('Inserisci almeno un link valido.');
    
    if (mode === InputMode.IMAGE && selectedFiles.length === 0) return setError('Carica almeno un\'immagine di riferimento.');
    
    setError(null);
    setIsGenerating(true);
    setLoadingStage('Analisi del contesto e creazione prompt...');

    try {
      let base64Images: string[] = [];
      
      // Process Images
      if (mode === InputMode.IMAGE && selectedFiles.length > 0) {
        base64Images = await Promise.all(selectedFiles.map(f => fileToBase64(f)));
      }

      // Determine Input Payload
      let inputPayload: string | string[] = "";
      if (mode === InputMode.TEXT) inputPayload = textInput;
      else if (mode === InputMode.LINK) inputPayload = activeLinks;
      else inputPayload = "Image provided";

      // 1. Generate Prompts
      const prompts = await generateCreativePrompts(
        inputPayload, 
        mode, 
        base64Images, 
        variationCount, 
        contextInput
      );
      
      setLoadingStage(`Preparazione di ${prompts.length} varianti...`);

      // 2. Generate Images Sequentially (to avoid 429 Quota Exceeded)
      const styleDef = STYLES.find(s => s.id === selectedStyle);
      const stylePrompt = styleDef ? styleDef.prompt : '';
      
      for (let i = 0; i < prompts.length; i++) {
        const prompt = prompts[i];
        const progress = Math.round(((i) / prompts.length) * 100);
        setLoadingStage(`Generazione variante ${i + 1} di ${prompts.length} (${progress}%)...`);
        
        try {
          // Artificial delay to prevent Rate Limiting
          // We wait 3 seconds between requests to be safe
          if (i > 0) {
            await new Promise(resolve => setTimeout(resolve, 3000));
          }

          const imageUrl = await generateImageFromPrompt(prompt, aspectRatio, stylePrompt);
          
          const newImage: AdImage = {
            id: crypto.randomUUID(),
            url: imageUrl,
            prompt: prompt,
            aspectRatio: aspectRatio,
            createdAt: new Date()
          };

          // Add image immediately to the grid
          setImages(prev => [newImage, ...prev]);
          
        } catch (e: any) {
          console.error(`Error generating image ${i + 1}`, e);
          
          // If we hit a hard quota limit, we should stop to avoid spamming errors
          if (e.toString().includes('429') || e.toString().includes('Quota')) {
             setError(`Quota API raggiunta dopo ${i} immagini. Generazione interrotta.`);
             break; 
          }
          // For other errors, we try to continue with the next prompt
        }
      }

    } catch (err: any) {
      console.error(err);
      setError(err.message || "Errore durante la generazione.");
    } finally {
      setIsGenerating(false);
      setLoadingStage('');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
          
          {/* LEFT SIDEBAR: INPUTS */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-24">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Configurazione Campagna</h2>
              
              <TabSelector currentMode={mode} onModeChange={(m) => { setMode(m); setError(null); }} />

              {/* Main Input Area */}
              <div className="mb-4">
                {mode === InputMode.TEXT && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Descrivi il tuo prodotto/servizio</label>
                    <textarea
                      rows={4}
                      className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-3 border"
                      placeholder="Es. Una scarpa da corsa ergonomica rossa..."
                      value={textInput}
                      onChange={(e) => setTextInput(e.target.value)}
                    />
                  </div>
                )}

                {mode === InputMode.LINK && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">URL Siti Web / Landing Pages (Max 5)</label>
                    <div className="space-y-2">
                      {linkInputs.map((link, idx) => (
                        <div key={idx} className="flex gap-2">
                          <input
                            type="url"
                            className="flex-1 rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2.5 border"
                            placeholder={`https://sito-${idx + 1}.com`}
                            value={link}
                            onChange={(e) => updateLink(idx, e.target.value)}
                          />
                          {linkInputs.length > 1 && (
                            <button 
                              onClick={() => removeLinkField(idx)}
                              className="text-gray-400 hover:text-red-500 p-2"
                              title="Rimuovi link"
                            >
                              ✕
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                    {linkInputs.length < 5 && (
                      <button 
                        onClick={addLinkField}
                        className="mt-2 text-xs font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1"
                      >
                        + Aggiungi altro link
                      </button>
                    )}
                    <p className="text-xs text-gray-500 mt-3">
                      <span className="inline-block mr-1">⚡</span>
                      Gemini analizzerà i siti tramite Google Search.
                    </p>
                  </div>
                )}

                {mode === InputMode.IMAGE && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Carica Immagini di Riferimento ({selectedFiles.length}/5)
                    </label>
                    
                    {/* Preview Grid */}
                    {selectedFiles.length > 0 && (
                      <div className="grid grid-cols-3 gap-2 mb-3">
                        {previewUrls.map((url, idx) => (
                          <div key={idx} className="relative group aspect-square rounded-lg overflow-hidden border border-gray-200">
                            <img src={url} alt={`Ref ${idx}`} className="w-full h-full object-cover" />
                            <button 
                              onClick={() => removeFile(idx)}
                              className="absolute top-1 right-1 bg-black/50 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-red-600 transition-colors"
                            >
                              ✕
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Upload Button */}
                    {selectedFiles.length < 5 && (
                      <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:bg-gray-50 transition-colors relative">
                        <div className="space-y-1 text-center">
                          <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                            <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          <div className="flex text-sm text-gray-600 justify-center">
                            <label htmlFor="file-upload" className="relative cursor-pointer bg-transparent rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none">
                              <span>Carica file</span>
                              <input 
                                id="file-upload" 
                                name="file-upload" 
                                type="file" 
                                className="sr-only" 
                                onChange={handleFileChange} 
                                accept="image/*"
                                multiple 
                              />
                            </label>
                          </div>
                          <p className="text-xs text-gray-500">PNG, JPG fino a 5MB</p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Additional Context / Audience / Style Input - VISIBLE FOR ALL MODES */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Contesto, Target & Stile <span className="text-gray-400 font-normal">(Opzionale)</span>
                </label>
                <textarea
                  rows={3}
                  className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-3 border bg-blue-50/50"
                  placeholder="Es. Target donne 25-35 anni, stile lussuoso, ambientazione tramonto a Parigi, atmosfera rilassata..."
                  value={contextInput}
                  onChange={(e) => setContextInput(e.target.value)}
                />
                <p className="text-xs text-gray-500 mt-1">
                  Aggiungi dettagli specifici sul pubblico o sull'ambientazione per guidare l'AI.
                </p>
              </div>

              <div className="space-y-4 border-t border-gray-100 pt-6">
                 {/* Settings */}
                 <div>
                   <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Formato</label>
                   <div className="grid grid-cols-3 gap-2">
                      {ASPECT_RATIOS.map(ar => (
                        <button
                          key={ar.value}
                          onClick={() => setAspectRatio(ar.value)}
                          className={`text-xs py-2 px-1 rounded border transition-colors ${aspectRatio === ar.value ? 'bg-blue-50 border-blue-500 text-blue-700 font-bold' : 'border-gray-200 text-gray-600 hover:border-gray-300'}`}
                        >
                          {ar.value}
                        </button>
                      ))}
                   </div>
                 </div>

                 <div>
                   <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Stile Visivo (Preset)</label>
                   <select 
                    value={selectedStyle} 
                    onChange={(e) => setSelectedStyle(e.target.value)}
                    className="block w-full pl-3 pr-10 py-2 text-sm border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-md border"
                   >
                      {STYLES.map(s => (
                        <option key={s.id} value={s.id}>{s.label}</option>
                      ))}
                   </select>
                 </div>

                 <div>
                   <div className="flex justify-between">
                     <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Varianti (Bulk)</label>
                     <span className="text-xs text-blue-600 font-bold">{variationCount}</span>
                   </div>
                   <div className="flex items-center gap-3">
                     <span className="text-xs text-gray-400">1</span>
                     <input 
                        type="range" 
                        min="1" 
                        max="20" 
                        step="1" 
                        value={variationCount} 
                        onChange={(e) => setVariationCount(parseInt(e.target.value))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                     />
                     <span className="text-xs text-gray-400">20</span>
                   </div>
                   <p className="text-xs text-gray-400 mt-1 text-right">Max 20 per batch</p>
                 </div>
              </div>

              {error && (
                <div className="mt-4 p-3 bg-red-50 text-red-700 text-sm rounded-md border border-red-200">
                  {error}
                </div>
              )}

              <button
                onClick={handleGenerate}
                disabled={isGenerating}
                className={`mt-6 w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-bold text-white transition-all ${
                  isGenerating 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 transform hover:-translate-y-0.5'
                }`}
              >
                {isGenerating ? loadingStage : 'Genera Ads'}
              </button>
            </div>
          </div>

          {/* RIGHT SIDEBAR: RESULTS */}
          <div className="lg:col-span-8">
             <ResultsGrid images={images} isGenerating={isGenerating} />
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;