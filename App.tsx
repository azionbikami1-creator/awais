
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import PostCard from './components/PostCard';
import SmartEditor from './components/SmartEditor';
import AnalyticsBoard from './components/AnalyticsBoard';
import { INITIAL_POSTS } from './constants';
import { Post } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'editor' | 'dashboard'>('home');
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  const handleSavePost = (newPostData: any) => {
    const post: Post = {
      id: Math.random().toString(36).substr(2, 9),
      ...newPostData,
      author: 'Alex Sterling',
      imageUrl: `https://picsum.photos/seed/${Math.random()}/800/400`,
      status: 'published',
      views: 0
    };
    setPosts([post, ...posts]);
    setView('home');
  };

  const renderHome = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Featured Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-900 text-white mb-16 shadow-2xl shadow-indigo-200">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/90 to-transparent z-10"></div>
        <img 
          src="https://picsum.photos/seed/tech/1600/600" 
          alt="Hero" 
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="relative z-20 p-8 md:p-16 max-w-2xl">
          <span className="inline-block px-3 py-1 rounded-full bg-indigo-600/30 text-indigo-300 text-xs font-bold uppercase tracking-widest mb-6">Featured Insight</span>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">Engineering the future of Web3 at scale.</h1>
          <p className="text-lg text-slate-300 mb-8 leading-relaxed">
            Exploring the deep architectural shifts in decentralized compute and high-performance frontend engineering.
          </p>
          <div className="flex items-center gap-6">
            <button className="bg-white text-slate-900 px-8 py-3 rounded-full font-bold hover:bg-slate-100 transition-all transform hover:-translate-y-1">
              Read Story
            </button>
            <div className="flex items-center gap-3">
               <img src="https://picsum.photos/seed/alex/100/100" alt="Author" className="w-10 h-10 rounded-full border-2 border-white/20" />
               <div className="text-sm">
                 <p className="font-bold">Alex Sterling</p>
                 <p className="text-slate-400">Oct 24, 2023</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-slate-900">Latest Engineering Feed</h2>
        <div className="flex items-center gap-4">
          <button className="text-sm font-medium text-indigo-600 px-3 py-1 rounded-full bg-indigo-50">All Posts</button>
          <button className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">Popular</button>
          <button className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">Recommended</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map(post => (
          <PostCard key={post.id} post={post} onClick={setSelectedPost} />
        ))}
      </div>
    </div>
  );

  const renderPostDetail = () => {
    if (!selectedPost) return null;
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <button 
          onClick={() => setSelectedPost(null)}
          className="mb-8 flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors font-medium"
        >
          <i className="fas fa-arrow-left"></i> Back to feed
        </button>
        
        <header className="mb-10 text-center">
          <span className="text-indigo-600 font-bold uppercase tracking-widest text-sm mb-4 inline-block">{selectedPost.category}</span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">{selectedPost.title}</h1>
          <div className="flex items-center justify-center gap-4 text-slate-500">
             <div className="flex items-center gap-2">
                <img src="https://picsum.photos/seed/alex/100/100" alt="Alex" className="w-8 h-8 rounded-full" />
                <span className="font-medium text-slate-900">{selectedPost.author}</span>
             </div>
             <span>•</span>
             <span>{selectedPost.date}</span>
             <span>•</span>
             <span>{selectedPost.readTime} read</span>
          </div>
        </header>

        <img src={selectedPost.imageUrl} className="w-full h-96 object-cover rounded-3xl mb-12 shadow-lg" alt="Cover" />

        <div className="prose prose-lg prose-indigo max-w-none text-slate-700 leading-relaxed">
          <p className="text-xl text-slate-500 mb-8 font-medium italic">
            {selectedPost.excerpt}
          </p>
          <p className="mb-6">
            LuminaWrite content engine dynamically renders professional insights using optimized layouts. 
            This is a mock implementation of the article content which would typically be stored as Markdown or structured blocks in a headless CMS like Contentful or Strapi.
          </p>
          <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-6">The Evolution of Modern Architecture</h2>
          <p className="mb-6">
            The core philosophy behind our development approach rests on three pillars: scalability, maintainability, and user-centricity. 
            By leveraging Gemini AI for content synthesis, we reduce the cognitive load for creators while maintaining high-quality outputs.
          </p>
          <blockquote className="border-l-4 border-indigo-500 pl-6 my-10 text-2xl font-serif italic text-slate-800">
            "Software architecture is not about the software, it's about the humans who build and use it."
          </blockquote>
          <p>
            Stay tuned as we continue to push the boundaries of what's possible with the modern web stack.
          </p>
        </div>

        <div className="mt-16 pt-10 border-t border-slate-200 flex items-center justify-between">
          <div className="flex gap-4">
             <button className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors">
               <i className="far fa-heart"></i> 124 claps
             </button>
             <button className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors">
               <i className="far fa-comment"></i> 12 comments
             </button>
          </div>
          <div className="flex gap-4">
             <button className="text-slate-400 hover:text-indigo-600"><i className="fab fa-twitter"></i></button>
             <button className="text-slate-400 hover:text-indigo-600"><i className="fab fa-linkedin"></i></button>
             <button className="text-slate-400 hover:text-indigo-600"><i className="fas fa-link"></i></button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar activeView={view} onNavigate={setView} />
      
      <main className="flex-1 bg-slate-50">
        {selectedPost ? (
          renderPostDetail()
        ) : (
          <>
            {view === 'home' && renderHome()}
            {view === 'editor' && (
              <SmartEditor 
                onSave={handleSavePost} 
                onCancel={() => setView('home')} 
              />
            )}
            {view === 'dashboard' && <AnalyticsBoard />}
          </>
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
             <div className="col-span-1 md:col-span-2">
               <div className="flex items-center gap-2 mb-6">
                <div className="bg-indigo-600 p-1.5 rounded-lg">
                  <i className="fas fa-feather-alt text-white"></i>
                </div>
                <span className="text-xl font-bold tracking-tight text-slate-900">LuminaWrite</span>
               </div>
               <p className="text-slate-500 max-w-sm mb-6">
                 Elevating the blogging experience with AI-first architecture and developer-centric design. Built for those who build the future.
               </p>
               <div className="flex gap-4 text-slate-400">
                 <a href="#" className="hover:text-indigo-600 transition-colors"><i className="fab fa-github text-xl"></i></a>
                 <a href="#" className="hover:text-indigo-600 transition-colors"><i className="fab fa-twitter text-xl"></i></a>
                 <a href="#" className="hover:text-indigo-600 transition-colors"><i className="fab fa-medium text-xl"></i></a>
               </div>
             </div>
             <div>
               <h4 className="font-bold text-slate-900 mb-6">Explore</h4>
               <ul className="space-y-4 text-sm text-slate-500">
                 <li><a href="#" className="hover:text-indigo-600">Newsletter</a></li>
                 <li><a href="#" className="hover:text-indigo-600">Documentation</a></li>
                 <li><a href="#" className="hover:text-indigo-600">Open Source</a></li>
                 <li><a href="#" className="hover:text-indigo-600">Style Guide</a></li>
               </ul>
             </div>
             <div>
               <h4 className="font-bold text-slate-900 mb-6">Legal</h4>
               <ul className="space-y-4 text-sm text-slate-500">
                 <li><a href="#" className="hover:text-indigo-600">Privacy Policy</a></li>
                 <li><a href="#" className="hover:text-indigo-600">Terms of Service</a></li>
                 <li><a href="#" className="hover:text-indigo-600">Cookie Policy</a></li>
               </ul>
             </div>
           </div>
           <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400 font-medium uppercase tracking-widest">
              <span>© 2024 LuminaWrite Studio. All rights reserved.</span>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                System Operational
              </div>
           </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
