import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { Users, Globe, Lock, Shield, Camera, X, ArrowLeft } from 'lucide-react';

const CreateGroup = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [privacy, setPrivacy] = useState<'public' | 'private'>('public');

  const handleCreateGroup = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/groups', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        name, 
        description, 
        userId: user?.id,
        privacy // Note: backend needs to handle this if we want it persisted, but for now we use existing API
      })
    });
    if (res.ok) {
      navigate('/groups');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row">
      {/* Left Sidebar: Form */}
      <div className="w-full md:w-[360px] bg-white shadow-xl z-10 p-4 flex flex-col h-screen sticky top-0">
        <div className="flex items-center gap-4 mb-6">
          <button 
            onClick={() => navigate('/groups')}
            className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors"
          >
            <X size={20} />
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Create Group</h1>
        </div>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-brand flex items-center justify-center text-white font-bold">
            {user?.name[0]}
          </div>
          <div>
            <p className="font-semibold text-gray-900 leading-tight">{user?.name}</p>
            <p className="text-xs text-gray-500">Admin</p>
          </div>
        </div>

        <form onSubmit={handleCreateGroup} className="space-y-4 flex-1 overflow-y-auto pr-2 custom-scrollbar">
          <div>
            <input
              type="text"
              required
              placeholder="Group name"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand outline-none transition-all"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="relative">
            <select
              className="w-full px-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand outline-none appearance-none bg-white transition-all"
              value={privacy}
              onChange={(e) => setPrivacy(e.target.value as 'public' | 'private')}
            >
              <option value="public">Public</option>
              <option value="private">Private</option>
            </select>
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
              {privacy === 'public' ? <Globe size={20} /> : <Lock size={20} />}
            </div>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
          </div>

          <textarea
            placeholder="Group description"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand outline-none resize-none h-32 transition-all"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
            <h3 className="text-sm font-bold text-gray-700 mb-2">Invite Friends (Optional)</h3>
            <div className="flex items-center gap-2 text-gray-500 italic text-xs">
              <Users size={16} />
              <span>You can invite colleagues after creating the group.</span>
            </div>
          </div>
        </form>

        <div className="pt-4 mt-4 border-t border-gray-100">
          <button
            onClick={handleCreateGroup}
            disabled={!name.trim()}
            className="w-full bg-brand hover:bg-brand-dark disabled:bg-gray-200 disabled:text-gray-400 text-white font-bold py-3 rounded-lg transition-all shadow-lg shadow-brand/20"
          >
            Create
          </button>
        </div>
      </div>

      {/* Right Side: Preview */}
      <div className="flex-1 p-4 md:p-10 flex items-center justify-center">
        <div className="w-full max-w-[940px] bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-200">
          <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
            <span className="text-sm font-bold text-gray-500 uppercase tracking-wider">Desktop Preview</span>
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
          </div>
          
          {/* Mock Group Header */}
          <div className="h-48 md:h-64 bg-gray-200 relative">
            <div className="absolute inset-0 flex items-center justify-center text-gray-400">
              <Camera size={48} />
            </div>
          </div>
          
          <div className="p-6">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-1">
              {name || 'Group Name'}
            </h2>
            <div className="flex items-center gap-2 text-gray-500 text-sm font-semibold mb-6">
              <div className="flex items-center gap-1">
                {privacy === 'public' ? <Globe size={16} /> : <Lock size={16} />}
                <span className="capitalize">{privacy} group</span>
              </div>
              <span>•</span>
              <span>1 member</span>
            </div>
            
            <div className="flex gap-2 border-t border-gray-100 pt-4">
              <div className="h-10 w-24 bg-gray-100 rounded-lg"></div>
              <div className="h-10 w-24 bg-gray-100 rounded-lg"></div>
              <div className="h-10 w-24 bg-gray-100 rounded-lg"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateGroup;
