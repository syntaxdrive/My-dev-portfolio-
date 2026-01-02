import React, { useState } from 'react';
import { generateCreativeContent } from '../../services/geminiService';

const AIStudio = () => {
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [tone, setTone] = useState('Professional');
  const [length, setLength] = useState('Concise');

  const handleGenerate = async () => {
    if (!prompt) return;
    setLoading(true);
    const fullPrompt = `${prompt} (Tone: ${tone}, Length: ${length})`;
    const text = await generateCreativeContent(fullPrompt);
    setResult(text);
    setLoading(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    // Simple visual feedback could go here
  };

  return (
    <div className="h-screen w-screen bg-white text-slate-800 font-sans flex overflow-hidden">
      
      {/* Sidebar Controls */}
      <div className="w-80 border-r border-slate-200 bg-slate-50 flex flex-col p-6">
        <div className="mb-8">
          <a href="#" className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors text-sm font-medium mb-6">
            ← Back to Portfolio
          </a>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Editor<span className="text-slate-400">.ai</span></h1>
          <p className="text-xs text-slate-500 mt-1">Intelligent drafting environment.</p>
        </div>

        <div className="space-y-6 flex-1">
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Tone of Voice</label>
            <div className="grid grid-cols-2 gap-2">
              {['Professional', 'Casual', 'Persuasive', 'Technical'].map(t => (
                <button 
                  key={t}
                  onClick={() => setTone(t)}
                  className={`px-3 py-2 text-xs rounded-lg border transition-all ${tone === t ? 'bg-slate-900 text-white border-slate-900 shadow-md' : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Output Length</label>
            <div className="flex bg-white rounded-lg border border-slate-200 p-1">
              {['Concise', 'Detailed', 'Expanded'].map(l => (
                <button 
                  key={l}
                  onClick={() => setLength(l)}
                  className={`flex-1 py-1.5 text-xs rounded transition-colors ${length === l ? 'bg-slate-100 text-slate-900 font-medium' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-auto pt-6 border-t border-slate-200">
           <div className="flex items-center gap-3 text-xs text-slate-500">
             <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
             Gemini 3.0 Flash Active
           </div>
        </div>
      </div>

      {/* Main Editor Area */}
      <div className="flex-1 flex flex-col bg-white">
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-3xl mx-auto py-12 px-8">
            {/* Input */}
            <div className="mb-12">
               <textarea
                 value={prompt}
                 onChange={(e) => setPrompt(e.target.value)}
                 placeholder="Type your prompt here... (e.g., 'Write a press release for a new coffee machine')"
                 className="w-full text-2xl font-light text-slate-800 placeholder-slate-300 outline-none resize-none bg-transparent"
                 rows={3}
               />
               <div className="flex justify-between items-center mt-4">
                 <span className="text-xs text-slate-400">{prompt.length} chars</span>
                 <button 
                   onClick={handleGenerate}
                   disabled={!prompt || loading}
                   className="bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white px-6 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 shadow-lg hover:shadow-xl"
                 >
                   {loading ? (
                     <>
                        <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                        Drafting
                     </>
                   ) : 'Generate Draft'}
                 </button>
               </div>
            </div>

            {/* Output */}
            {(result || loading) && (
              <div className="border-t border-slate-100 pt-12 animate-fade-in-up">
                 <div className="flex justify-between items-center mb-6">
                   <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-widest">Result</h3>
                   {result && (
                     <button onClick={handleCopy} className="text-xs text-slate-500 hover:text-slate-900 flex items-center gap-1">
                       <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                       Copy to Clipboard
                     </button>
                   )}
                 </div>
                 
                 {loading ? (
                   <div className="space-y-4">
                     <div className="h-4 bg-slate-100 rounded w-full animate-pulse"></div>
                     <div className="h-4 bg-slate-100 rounded w-5/6 animate-pulse"></div>
                     <div className="h-4 bg-slate-100 rounded w-4/6 animate-pulse"></div>
                   </div>
                 ) : (
                   <div className="prose prose-slate max-w-none text-lg text-slate-600 leading-loose">
                     {result.split('\n').map((line, i) => (
                       <p key={i}>{line}</p>
                     ))}
                   </div>
                 )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIStudio;