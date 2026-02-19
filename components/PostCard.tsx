
import React from 'react';
import { Post } from '../types';

interface PostCardProps {
  post: Post;
  onClick: (post: Post) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onClick }) => {
  return (
    <article 
      className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:shadow-slate-200 transition-all duration-300 cursor-pointer flex flex-col h-full"
      onClick={() => onClick(post)}
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={post.imageUrl} 
          alt={post.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-indigo-600 uppercase tracking-wider">
            {post.category}
          </span>
        </div>
      </div>
      
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
          <span>{post.date}</span>
          <span className="w-1 h-1 rounded-full bg-slate-300"></span>
          <span>{post.readTime} read</span>
        </div>
        
        <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors line-clamp-2">
          {post.title}
        </h3>
        
        <p className="text-slate-600 text-sm mb-4 line-clamp-3 leading-relaxed">
          {post.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-100">
          <div className="flex items-center gap-2">
             <img src="https://picsum.photos/seed/alex/100/100" alt={post.author} className="w-6 h-6 rounded-full" />
             <span className="text-xs font-medium text-slate-700">{post.author}</span>
          </div>
          <div className="flex items-center gap-3 text-slate-400 text-sm">
            <span className="flex items-center gap-1">
              <i className="far fa-eye"></i> {post.views}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};

export default PostCard;
