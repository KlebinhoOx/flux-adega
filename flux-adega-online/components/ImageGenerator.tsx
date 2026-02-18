import React, { useState } from 'react';
import { Image as ImageIcon, Wand2, Download, Loader2 } from 'lucide-react';
import { generateImageResponse } from '../services/geminiService';
import { GeneratedImage } from '../types';

export const ImageGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);

  const handleGenerate = async () => {
    if (!prompt.trim() || isGenerating) return;

    setIsGenerating(true);
    try {
      const base64Data = await generateImageResponse(prompt);
      
      const newImage: GeneratedImage = {
        id: Date.now().toString(),
        prompt: prompt,
        base64: base64Data,
        timestamp: Date.now(),
      };

      setGeneratedImages(prev => [newImage, ...prev]);
      setPrompt('');
    } catch (error) {
      alert("Falha ao gerar imagem. Tente novamente.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="h-full p-6 md:p-10 overflow-y-auto scrollbar-hide">
      <div className="max-w-6xl mx-auto space-y-10 animate-fade-in">
        
        {/* Header */}
        <div className="text-center space-y-4 py-8">
          <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-purple-500/30 mb-4">
             <Wand2 className="text-purple-400" size={32} />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-white to-cyan-200">
            Estúdio Criativo
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto font-light">
            Transforme ideias em arte visual instantaneamente com o poder do Gemini.
          </p>
        </div>

        {/* Input Section */}
        <div className="sticky top-2 z-30">
          <div className="glass-card p-2 rounded-2xl flex gap-3 max-w-3xl mx-auto shadow-2xl shadow-purple-900/20">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
              placeholder="Descreva sua imaginação... (ex: 'Cyberpunk Tokyo na chuva')"
              className="flex-1 bg-transparent border-none focus:ring-0 text-white placeholder-slate-500 px-4 text-lg"
            />
            <button
              onClick={handleGenerate}
              disabled={!prompt.trim() || isGenerating}
              className={`
                px-8 py-3 rounded-xl font-medium flex items-center gap-2 transition-all duration-300 transform hover:scale-105
                ${!prompt.trim() || isGenerating
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:shadow-lg hover:shadow-purple-500/40'}
              `}
            >
              {isGenerating ? <Loader2 className="animate-spin" size={20} /> : <Wand2 size={20} />}
              <span>Gerar Arte</span>
            </button>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {generatedImages.map((img) => (
            <div key={img.id} className="group relative rounded-3xl overflow-hidden bg-slate-900/50 border border-white/5 shadow-2xl transition-all duration-500 hover:shadow-purple-500/20 hover:-translate-y-2">
              <div className="aspect-square relative overflow-hidden">
                {/* Fixed src: img.base64 already contains data:image/... prefix from generateImageResponse */}
                <img 
                  src={img.base64} 
                  alt={img.prompt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-6">
                   <p className="text-white text-sm font-medium line-clamp-2 mb-4 drop-shadow-md transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                     "{img.prompt}"
                   </p>
                   {/* Fixed href: img.base64 already contains data:image/... prefix */}
                   <a 
                    href={img.base64} 
                    download={`flux-art-${img.id}.jpg`}
                    className="w-full py-3 bg-white/20 backdrop-blur-md rounded-xl text-white font-medium hover:bg-white/30 transition text-center flex items-center justify-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100"
                  >
                    <Download size={18} />
                    Download HD
                  </a>
                </div>
              </div>
              
              {/* Timestamp footer */}
              <div className="absolute top-4 right-4 bg-black/40 backdrop-blur px-3 py-1 rounded-full border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                 <p className="text-[10px] text-white font-mono">
                   {new Date(img.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                 </p>
              </div>
            </div>
          ))}
          
          {generatedImages.length === 0 && !isGenerating && (
            <div className="col-span-full py-24 flex flex-col items-center justify-center text-slate-600 border border-dashed border-slate-800 rounded-3xl bg-slate-900/20">
              <div className="w-20 h-20 bg-slate-800/50 rounded-full flex items-center justify-center mb-6">
                 <ImageIcon size={40} className="text-slate-500 opacity-50" />
              </div>
              <p className="text-lg font-medium text-slate-400">Sua galeria está vazia</p>
              <p className="text-sm text-slate-600">Digite um prompt acima para começar a criar magia.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
