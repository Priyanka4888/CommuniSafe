
import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { CommunityPost } from '../types';
import { POST_TYPES } from '../constants';

const ForumPage: React.FC = () => {
  const { posts, addPost, currentUser } = useData();
  const [filter, setFilter] = useState('All');
  const [isPosting, setIsPosting] = useState(false);
  const [formData, setFormData] = useState({ title: '', content: '', type: 'General' as any });

  const filteredPosts = filter === 'All' ? posts : posts.filter(p => p.type === filter);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addPost({
      ...formData,
      author: currentUser?.name || 'Neighbor'
    });
    setFormData({ title: '', content: '', type: 'General' });
    setIsPosting(false);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-gray-900">Neighborhood Exchange</h2>
          <p className="text-gray-600 font-medium">Connect, help, and share with your neighbors.</p>
        </div>
        <button 
          onClick={() => setIsPosting(!isPosting)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-xl shadow-lg shadow-blue-200 transition-all flex items-center space-x-2"
        >
          <i className="fa-solid fa-pen-to-square"></i>
          <span>Create New Post</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        <button 
          onClick={() => setFilter('All')}
          className={`px-4 py-2 rounded-lg font-bold text-sm transition-all ${filter === 'All' ? 'bg-blue-600 text-white' : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-blue-400'}`}
        >
          All Posts
        </button>
        {POST_TYPES.map(type => (
          <button 
            key={type}
            onClick={() => setFilter(type)}
            className={`px-4 py-2 rounded-lg font-bold text-sm transition-all ${filter === type ? 'bg-blue-600 text-white' : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-blue-400'}`}
          >
            {type.replace(/([A-Z])/g, ' $1').trim()}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {isPosting && (
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-3xl shadow-xl border-2 border-blue-100 space-y-4 animate-slideUp">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-black text-gray-900 uppercase tracking-widest px-1">Post Title</label>
                  <input 
                    required
                    placeholder="E.g. Found a lost cat near Oak Street"
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 bg-white text-gray-900 font-bold placeholder:text-gray-500 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
                    value={formData.title}
                    onChange={e => setFormData({...formData, title: e.target.value})}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-black text-gray-900 uppercase tracking-widest px-1">Post Type</label>
                  <select 
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 bg-white text-gray-900 font-bold focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
                    value={formData.type}
                    onChange={e => setFormData({...formData, type: e.target.value as any})}
                  >
                    {POST_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-black text-gray-900 uppercase tracking-widest px-1">Your Message</label>
                <textarea 
                  required
                  rows={4}
                  placeholder="Tell your neighbors more about this... Events, lost items, or help needed!"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 bg-white text-gray-900 font-bold placeholder:text-gray-500 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all resize-none"
                  value={formData.content}
                  onChange={e => setFormData({...formData, content: e.target.value})}
                />
              </div>
              <div className="flex justify-end space-x-3 pt-2">
                <button type="button" onClick={() => setIsPosting(false)} className="px-6 py-3 rounded-xl font-bold text-gray-600 hover:bg-gray-100 transition-all">Discard</button>
                <button type="submit" className="px-8 py-3 rounded-xl font-black bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-100 transition-all">POST TO FEED</button>
              </div>
            </form>
          )}

          {filteredPosts.length === 0 ? (
            <div className="py-20 text-center text-gray-500 font-medium bg-white rounded-3xl border-2 border-dashed border-gray-200">
              No posts found in this category. Be the first to start a conversation!
            </div>
          ) : (
            filteredPosts.map(post => (
              <div key={post.id} className="bg-white rounded-3xl p-6 shadow-sm border-2 border-transparent hover:border-blue-100 transition-all">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black">
                      {post.author[0]}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{post.author}</p>
                      <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">{new Date(post.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">
                    {post.type}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 leading-tight">{post.title}</h3>
                <p className="text-gray-700 leading-relaxed font-bold">{post.content}</p>
                <div className="mt-6 flex space-x-6 pt-4 border-t border-gray-100">
                  <button className="text-xs font-black text-blue-600 hover:text-blue-800 flex items-center space-x-2">
                    <i className="fa-regular fa-heart"></i>
                    <span>Interested</span>
                  </button>
                  <button className="text-xs font-black text-blue-600 hover:text-blue-800 flex items-center space-x-2">
                    <i className="fa-regular fa-comment"></i>
                    <span>Reply</span>
                  </button>
                  <button className="text-xs font-black text-blue-600 hover:text-blue-800 flex items-center space-x-2">
                    <i className="fa-solid fa-share-nodes"></i>
                    <span>Share</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 border-2 border-gray-100 shadow-sm">
            <h3 className="font-black text-gray-900 mb-4 flex items-center">
              <i className="fa-solid fa-lightbulb text-amber-500 mr-2 text-xl"></i> Community Tips
            </h3>
            <ul className="space-y-4 text-sm text-gray-700 font-bold">
              <li className="flex gap-3">
                <div className="w-6 h-6 rounded bg-blue-600 text-white flex items-center justify-center shrink-0 mt-0.5 font-black text-[10px]">1</div>
                <span>Keep your yard lights on at night to deter suspicious activity.</span>
              </li>
              <li className="flex gap-3">
                <div className="w-6 h-6 rounded bg-blue-600 text-white flex items-center justify-center shrink-0 mt-0.5 font-black text-[10px]">2</div>
                <span>Report any stray animals to the community animal shelter.</span>
              </li>
              <li className="flex gap-3">
                <div className="w-6 h-6 rounded bg-blue-600 text-white flex items-center justify-center shrink-0 mt-0.5 font-black text-[10px]">3</div>
                <span>Join the local WhatsApp group for immediate neighborhood updates.</span>
              </li>
            </ul>
          </div>
          
          <div className="bg-indigo-600 rounded-3xl p-6 text-white shadow-xl shadow-indigo-100">
            <h3 className="text-xl font-black mb-2">Help Forum</h3>
            <p className="text-indigo-100 text-sm mb-6 leading-relaxed font-medium">Need help with home repairs, medical advice, or child care? Ask the community expert group.</p>
            <button className="w-full bg-white text-indigo-600 font-black py-4 rounded-xl hover:bg-indigo-50 transition-all shadow-lg">
              CONSULT EXPERTS
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForumPage;
