import React, { useState, useEffect } from 'react';
import { useAuth } from '../AuthContext';
import { User } from '../types';
import { UserPlus, UserCheck, Search, MoreHorizontal, UserMinus, Users } from 'lucide-react';

const Friends = () => {
  const { user } = useAuth();
  const [colleagues, setColleagues] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      const res = await fetch('/api/admin/users');
      const data = await res.json();
      // Filter out current user
      setColleagues(data.filter((u: User) => u.id !== user?.id));
    };
    fetchUsers();
  }, [user]);

  const filteredColleagues = colleagues.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Friends</h1>
          <p className="text-gray-500 mt-1">Manage your corporate connections and colleagues</p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search colleagues..."
            className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand outline-none shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredColleagues.map((colleague) => (
          <div key={colleague.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
            <div className="h-24 bg-gradient-to-r from-brand/20 to-brand/5"></div>
            <div className="px-4 pb-4 -mt-12 text-center">
              <div className="inline-block relative">
                <div className="w-24 h-24 rounded-full bg-white p-1 shadow-sm">
                  <div className="w-full h-full rounded-full bg-brand flex items-center justify-center text-white text-3xl font-bold border-4 border-white">
                    {colleague.name[0]}
                  </div>
                </div>
                <div className="absolute bottom-1 right-1 w-5 h-5 bg-green-500 border-4 border-white rounded-full"></div>
              </div>
              <h3 className="mt-2 font-bold text-gray-900 text-lg">{colleague.name}</h3>
              <p className="text-sm text-gray-500 capitalize mb-4">{colleague.role}</p>
              
              <div className="flex flex-col gap-2">
                <button className="w-full bg-brand/10 hover:bg-brand/20 text-brand font-bold py-2 rounded-lg transition-colors flex items-center justify-center gap-2">
                  <UserCheck size={18} />
                  Friends
                </button>
                <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-2 rounded-lg transition-colors flex items-center justify-center gap-2">
                  <MessageSquare size={18} />
                  Message
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredColleagues.length === 0 && (
        <div className="text-center py-20 bg-white rounded-2xl border border-gray-200 shadow-sm">
          <Users className="mx-auto text-gray-300 mb-4" size={64} />
          <p className="text-gray-500 font-medium text-xl">No colleagues found matching your search.</p>
        </div>
      )}
    </div>
  );
};

// Helper for MessageSquare icon which was missing in imports
const MessageSquare = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
);

export default Friends;
