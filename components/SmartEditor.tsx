
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';
import { CATEGORIES } from '../constants';

interface SmartEditorProps {
  onSave: (post: any) => void;
  onCancel: () => void;
}

const SmartEditor: React.FC<SmartEditorProps> = ({ onSave, onCancel }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [seoAdvice, setSeoAdvice] = useState<any>(null);

  const handleAiDraft = async () => {
    if (!aiPrompt) return;
    setIsGenerating(true);
    try {
      const draft = await geminiService.generateDraft(aiPrompt);
      setTitle(draft.title);
      setContent(draft.content);
      setExcerpt(draft.excerpt);
      setCategory(draft.category || CATEGORIES[0]);
    } catch (error) {
      console.error("AI Generation failed", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSeoCheck = async () => {
    if (!content) return;
    setIsGenerating(true);
    try {
      const advice = await geminiService.getSEOAdvice(title, content);
      setSeoAdvice(advice);
    } catch (error) {
      console.error("SEO Check failed", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-8 px-4">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Editor Main Section */}
        <div className="flex-1 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <i className="fas fa-edit text-indigo-600"></i> Editor
            </h2>
            <div className="flex items-center gap-3">
              <button 
                onClick={onCancel}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900"
              >
                Cancel
              </button>
              <button 
                onClick={() => onSave({ title, content, excerpt, category, date: new Date().toLocaleDateString(), readTime: '5 min' })}
                className="bg-indigo-600 text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-all shadow-sm"
              >
                Publish Post
              </button>
            </div>
          </div>

          <div className="p-8 space-y-6">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Post Title</label>
              <input 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter a compelling title..."
                className="w-full text-3xl font-bold border-none focus:ring-0 placeholder-slate-200 outline-none"
              />
            </div>

            <div className="flex gap-4">
               <div className="flex-1 space-y-1">
                 <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Category</label>
                 <select 
                   value={category}
                   onChange={(e) => setCategory(e.target.value)}
                   className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-100 outline-none"
                 >
                   {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                 </select>
               </div>
               <div className="flex-1 space-y-1">
                 <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Featured Image</label>
                 <div className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-400 cursor-pointer hover:bg-slate-100 transition-colors flex items-center gap-2">
                   <i className="far fa-image"></i> Upload image...
                 </div>
               </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Summary/Excerpt</label>
              <textarea 
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="Briefly describe what this post is about..."
                className="w-full h-20 bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-indigo-100 outline-none resize-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Main Content</label>
              <textarea 
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Start writing your masterpiece..."
                className="w-full h-96 border-none focus:ring-0 text-slate-700 leading-relaxed text-lg outline-none resize-none"
              />
            </div>
          </div>
        </div>

        {/* AI Sidebar */}
        <div className="w-full lg:w-80 space-y-6">
          <div className="bg-indigo-900 rounded-2xl p-6 text-white shadow-xl shadow-indigo-200">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <i className="fas fa-magic"></i> AI Studio
            </h3>
            <p className="text-indigo-200 text-sm mb-4">
              Need inspiration? Let LuminaAI help you draft your next big piece.
            </p>
            <div className="space-y-3">
              <textarea 
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="What should we write about today?"
                className="w-full h-24 bg-white/10 border border-white/20 rounded-xl p-3 text-sm placeholder-indigo-300 focus:bg-white/20 outline-none resize-none"
              />
              <button 
                onClick={handleAiDraft}
                disabled={isGenerating || !aiPrompt}
                className="w-full bg-white text-indigo-900 py-2.5 rounded-xl font-bold text-sm hover:bg-indigo-50 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isGenerating ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-wand-sparkles"></i>}
                Generate Draft
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
             <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2 uppercase tracking-widest">
               <i className="fas fa-search text-slate-400"></i> SEO Assistant
             </h3>
             <button 
                onClick={handleSeoCheck}
                disabled={isGenerating || !content}
                className="w-full border-2 border-slate-100 py-2 rounded-xl text-slate-600 font-semibold text-sm hover:bg-slate-50 transition-colors disabled:opacity-50 mb-4"
              >
                {isGenerating ? 'Analyzing...' : 'Analyze SEO'}
             </button>

             {seoAdvice && (
               <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
                 <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Suggested Keywords</label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {seoAdvice.keywords.map((kw: string) => (
                        <span key={kw} className="px-2 py-1 bg-slate-100 rounded text-xs text-slate-600 font-medium">#{kw}</span>
                      ))}
                    </div>
                 </div>
                 <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Meta Description</label>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{seoAdvice.metaDescription}</p>
                 </div>
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SmartEditor;
