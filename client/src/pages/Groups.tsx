import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { Group } from '../types';
import { Users, Plus, MessageSquare, Info, Search, Settings, MoreHorizontal } from 'lucide-react';

const Groups = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [groups, setGroups] = useState<Group[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchGroups = async () => {
    const res = await fetch('/api/groups');
    const data = await res.json();
    setGroups(data);
  };

  useEffect(() => {
    fetchGroups();
  }, []);

  const filteredGroups = groups.filter(g => 
    g.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex justify-between max-w-[1600px] mx-auto min-h-screen bg-gray-100 pt-4">
      {/* Left Sidebar */}
      <div className="hidden lg:flex flex-col w-[360px] sticky top-18 h-[calc(100vh-5rem)] overflow-y-auto px-4 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Groups</h1>
          <button className="w-9 h-9 bg-gray-200 rounded-full flex items-center justify-center text-gray-700 hover:bg-gray-300 transition-colors">
            <Settings size={20} />
          </button>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input
            type="text"
            placeholder="Search groups"
            className="w-full pl-10 pr-4 py-2 bg-gray-200 rounded-full text-sm focus:outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <Link
          to="/groups/create"
          className="w-full bg-brand/10 hover:bg-brand/20 text-brand font-bold py-2 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          <Plus size={20} />
          Create New Group
        </Link>

        <div className="border-t border-gray-300 pt-4">
          <h3 className="font-bold text-gray-900 mb-2">Groups you've joined</h3>
          <div className="space-y-1">
            {groups.slice(0, 3).map(g => (
              <div key={g.id} className="flex items-center gap-3 p-2 hover:bg-gray-200 rounded-lg cursor-pointer transition-colors">
                <div className="w-12 h-12 bg-brand/10 rounded-lg flex items-center justify-center text-brand">
                  <Users size={24} />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{g.name}</p>
                  <p className="text-xs text-gray-500">Last active 2 days ago</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 max-w-[1000px] mx-auto px-4">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Suggested for you</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredGroups.map((group) => (
              <div key={group.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                <div className="h-32 bg-gray-200 relative">
                  <img src={`https://picsum.photos/seed/${group.id+50}/600/200`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{group.name}</h3>
                  <p className="text-sm text-gray-500 mb-4 line-clamp-2">{group.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400 font-medium">1.2K members • 10+ posts a day</span>
                    <button className="bg-brand hover:bg-brand-dark text-white px-4 py-1.5 rounded-lg font-bold text-sm transition-colors">
                      Join Group
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {filteredGroups.length === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-200 shadow-sm">
            <Info className="mx-auto text-gray-300 mb-4" size={64} />
            <p className="text-gray-500 font-medium text-xl">No groups found. Try a different search or create one!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Groups;
