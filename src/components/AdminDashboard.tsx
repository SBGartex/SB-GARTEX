import React, { useState, useEffect } from 'react';
import { PortfolioItem, BlogPost } from '../types';
import { Plus, Edit, Trash2, LayoutDashboard, Image as ImageIcon, FileText, Settings } from 'lucide-react';

export default function AdminDashboard() {
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);
  const [blog, setBlog] = useState<BlogPost[]>([]);
  const [activeSection, setActiveSection] = useState<'portfolio' | 'blog' | 'settings'>('portfolio');

  useEffect(() => {
    fetch('/api/portfolio').then(res => res.json()).then(setPortfolio);
    fetch('/api/blog').then(res => res.json()).then(setBlog);
  }, []);

  return (
    <div className="flex min-h-[80vh] glass rounded-3xl overflow-hidden">
      {/* Sidebar */}
      <div className="w-64 bg-navy-800 p-8 border-r border-white/5">
        <div className="flex items-center gap-3 mb-12">
          <LayoutDashboard className="text-turquoise" />
          <h2 className="text-xl font-bold text-white">Admin</h2>
        </div>
        
        <nav className="space-y-2">
          <button 
            onClick={() => setActiveSection('portfolio')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeSection === 'portfolio' ? 'bg-turquoise text-navy-900' : 'text-slate-400 hover:bg-white/5'}`}
          >
            <ImageIcon size={18} /> Portfolio
          </button>
          <button 
            onClick={() => setActiveSection('blog')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeSection === 'blog' ? 'bg-turquoise text-navy-900' : 'text-slate-400 hover:bg-white/5'}`}
          >
            <FileText size={18} /> Blog Posts
          </button>
          <button 
            onClick={() => setActiveSection('settings')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeSection === 'settings' ? 'bg-turquoise text-navy-900' : 'text-slate-400 hover:bg-white/5'}`}
          >
            <Settings size={18} /> Settings
          </button>
        </nav>
      </div>

      {/* Content */}
      <div className="flex-1 p-12 overflow-y-auto">
        <div className="flex justify-between items-center mb-12">
          <h3 className="text-3xl font-bold text-white capitalize">{activeSection} Management</h3>
          {activeSection !== 'settings' && (
            <button className="btn-primary flex items-center gap-2">
              <Plus size={18} /> Add New
            </button>
          )}
        </div>

        {activeSection === 'portfolio' && (
          <div className="grid grid-cols-1 gap-4">
            {portfolio.map(item => (
              <div key={item.id} className="glass p-6 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <img src={item.image_url} className="w-16 h-16 rounded-lg object-cover" />
                  <div>
                    <h4 className="font-bold text-white">{item.title}</h4>
                    <p className="text-sm text-slate-400">{item.category}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-turquoise"><Edit size={18} /></button>
                  <button className="p-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-red-400"><Trash2 size={18} /></button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeSection === 'blog' && (
          <div className="grid grid-cols-1 gap-4">
            {blog.map(post => (
              <div key={post.id} className="glass p-6 rounded-2xl flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-white">{post.title}</h4>
                  <p className="text-sm text-slate-400">By {post.author} • {new Date(post.created_at).toLocaleDateString()}</p>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-turquoise"><Edit size={18} /></button>
                  <button className="p-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-red-400"><Trash2 size={18} /></button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeSection === 'settings' && (
          <div className="glass p-8 rounded-2xl space-y-8 max-w-2xl">
            <div className="space-y-4">
              <label className="block text-sm font-medium text-slate-300">Website Logo URL</label>
              <div className="flex gap-4">
                <input 
                  type="text" 
                  className="flex-1 bg-navy-800 border border-white/10 rounded-lg px-4 py-2 text-white outline-none focus:border-turquoise"
                  defaultValue="https://storage.googleapis.com/aistudio-user-uploads/77392031227/sb_gartex_logo.png"
                />
                <button className="btn-primary">Update</button>
              </div>
              <p className="text-xs text-slate-500">Enter the URL of the image you want to use as the site logo.</p>
            </div>

            <div className="space-y-4">
              <label className="block text-sm font-medium text-slate-300">Hero Image Style</label>
              <select className="w-full bg-navy-800 border border-white/10 rounded-lg px-4 py-2 text-white outline-none focus:border-turquoise">
                <option>Pop Art (Current)</option>
                <option>Basquiat</option>
                <option>Minimalist</option>
                <option>Realistic</option>
              </select>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
