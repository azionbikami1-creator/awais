
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';

const data = [
  { name: 'Mon', views: 400, interactions: 240 },
  { name: 'Tue', views: 300, interactions: 139 },
  { name: 'Wed', views: 980, interactions: 520 },
  { name: 'Thu', views: 390, interactions: 280 },
  { name: 'Fri', views: 480, interactions: 390 },
  { name: 'Sat', views: 1200, interactions: 700 },
  { name: 'Sun', views: 800, interactions: 450 },
];

const topPosts = [
  { title: 'Rust Microservices', views: 5400, color: '#4f46e5' },
  { title: 'Gemini 3 Interfaces', views: 3200, color: '#6366f1' },
  { title: 'Clean Code TS', views: 1200, color: '#818cf8' },
];

const AnalyticsBoard: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-slate-900">Dashboard</h1>
        <p className="text-slate-500">Track your performance and reader insights.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-sm font-medium text-slate-500 uppercase tracking-widest mb-1">Total Views</p>
          <div className="flex items-end gap-3">
             <h3 className="text-3xl font-bold text-slate-900">12.4K</h3>
             <span className="text-emerald-500 text-sm font-bold flex items-center gap-1 mb-1">
               <i className="fas fa-arrow-up text-xs"></i> 14%
             </span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-sm font-medium text-slate-500 uppercase tracking-widest mb-1">Avg. Read Time</p>
          <div className="flex items-end gap-3">
             <h3 className="text-3xl font-bold text-slate-900">4:32</h3>
             <span className="text-slate-400 text-sm font-medium mb-1">mins</span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-sm font-medium text-slate-500 uppercase tracking-widest mb-1">Engagements</p>
          <div className="flex items-end gap-3">
             <h3 className="text-3xl font-bold text-slate-900">892</h3>
             <span className="text-rose-500 text-sm font-bold flex items-center gap-1 mb-1">
               <i className="fas fa-arrow-down text-xs"></i> 2%
             </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-slate-900">Audience Growth</h3>
            <select className="text-sm bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 outline-none">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
            </select>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="views" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorViews)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
           <h3 className="font-bold text-slate-900 mb-8">Top Performing Content</h3>
           <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topPosts} layout="vertical">
                <XAxis type="number" hide />
                <YAxis dataKey="title" type="category" stroke="#64748b" fontSize={12} width={120} axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: 'transparent' }} />
                <Bar dataKey="views" radius={[0, 4, 4, 0]} barSize={32}>
                  {topPosts.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
           </div>
           <div className="mt-4 space-y-3">
             {topPosts.map(post => (
               <div key={post.title} className="flex items-center justify-between text-sm">
                 <span className="text-slate-600">{post.title}</span>
                 <span className="font-bold text-slate-900">{(post.views / 1000).toFixed(1)}K</span>
               </div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsBoard;
