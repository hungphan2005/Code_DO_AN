import React, { useState, useEffect } from 'react';
import { useAuth } from '../AuthContext';
import { Post, User } from '../types';
import { Image, Video, Send, MoreHorizontal, Heart, MessageCircle, Share2, Plus, Smile, Video as VideoIcon, Users, Bookmark, Clock, ChevronDown, Monitor, Search, X, MapPin, UserPlus } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const Feed = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newPostContent, setNewPostContent] = useState('');
  const [mediaType, setMediaType] = useState<'image' | 'video' | undefined>();
  const [mediaUrl, setMediaUrl] = useState('');

  const fetchPosts = async () => {
    const res = await fetch('/api/posts');
    const data = await res.json();
    setPosts(data);
  };

  const fetchUsers = async () => {
    const res = await fetch('/api/admin/users');
    const data = await res.json();
    setUsers(data.slice(0, 8));
  };

  useEffect(() => {
    fetchPosts();
    fetchUsers();
  }, []);

  const handleCreatePost = async () => {
    if (!newPostContent.trim() && !mediaUrl) return;

    const res = await fetch('/api/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: user?.id,
        content: newPostContent,
        mediaType,
        mediaUrl
      })
    });

    if (res.ok) {
      setNewPostContent('');
      setMediaType(undefined);
      setMediaUrl('');
      setIsModalOpen(false);
      fetchPosts();
    }
  };

  return (
    <div className="flex justify-between max-w-[1600px] mx-auto min-h-screen bg-gray-100 pt-4">
      {/* Create Post Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-[500px] rounded-xl shadow-2xl border border-gray-200 overflow-hidden animate-in fade-in zoom-in duration-200">
            {/* Modal Header */}
            <div className="relative p-4 border-b border-gray-200 flex items-center justify-center">
              <h2 className="text-xl font-bold text-gray-900">Create post</h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute right-4 w-9 h-9 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center text-gray-600 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-brand flex items-center justify-center text-white font-bold">
                  {user?.name[0]}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 leading-tight">{user?.name}</p>
                  <div className="flex items-center gap-1 bg-gray-100 px-2 py-0.5 rounded-md mt-1 w-fit">
                    <Users size={12} className="text-gray-600" />
                    <span className="text-[11px] font-bold text-gray-600">Friends</span>
                    <ChevronDown size={12} className="text-gray-600" />
                  </div>
                </div>
              </div>

              <textarea
                autoFocus
                className="w-full min-h-[150px] text-xl text-gray-900 placeholder-gray-500 border-none focus:ring-0 resize-none p-0"
                placeholder={`What's on your mind, ${user?.name.split(' ')[0]}?`}
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
              />

              {mediaUrl && (
                <div className="relative mt-2 rounded-lg border border-gray-200 overflow-hidden group">
                  {mediaType === 'image' ? (
                    <img src={mediaUrl} className="w-full h-auto max-h-[300px] object-cover" />
                  ) : (
                    <video src={mediaUrl} controls className="w-full h-auto max-h-[300px]" />
                  )}
                  <button 
                    onClick={() => { setMediaUrl(''); setMediaType(undefined); }}
                    className="absolute top-2 right-2 w-8 h-8 bg-white shadow-md rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-100"
                  >
                    <X size={18} />
                  </button>
                </div>
              )}

              {/* Add to your post */}
              <div className="mt-4 p-3 border border-gray-300 rounded-lg flex items-center justify-between">
                <span className="text-sm font-bold text-gray-700">Add to your post</span>
                <div className="flex items-center gap-1">
                  <button 
                    onClick={() => {
                      const url = prompt('Enter image URL:');
                      if (url) { setMediaUrl(url); setMediaType('image'); }
                    }}
                    className="w-9 h-9 hover:bg-gray-100 rounded-full flex items-center justify-center text-green-500 transition-colors"
                    title="Photo/video"
                  >
                    <Image size={24} />
                  </button>
                  <button className="w-9 h-9 hover:bg-gray-100 rounded-full flex items-center justify-center text-blue-500 transition-colors" title="Tag people">
                    <UserPlus size={24} />
                  </button>
                  <button className="w-9 h-9 hover:bg-gray-100 rounded-full flex items-center justify-center text-yellow-500 transition-colors" title="Feeling/activity">
                    <Smile size={24} />
                  </button>
                  <button className="w-9 h-9 hover:bg-gray-100 rounded-full flex items-center justify-center text-red-500 transition-colors" title="Check in">
                    <MapPin size={24} />
                  </button>
                  <button className="w-9 h-9 hover:bg-gray-100 rounded-full flex items-center justify-center text-gray-500 transition-colors">
                    <MoreHorizontal size={24} />
                  </button>
                </div>
              </div>

              <button
                onClick={handleCreatePost}
                disabled={!newPostContent.trim() && !mediaUrl}
                className="w-full mt-4 bg-brand hover:bg-brand-dark disabled:bg-gray-200 disabled:text-gray-400 text-white font-bold py-2 rounded-lg transition-colors"
              >
                Post
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Left Sidebar: Shortcuts */}
      <div className="hidden xl:flex flex-col w-[360px] sticky top-18 h-[calc(100vh-5rem)] overflow-y-auto px-2 space-y-1">
        <div className="flex items-center gap-3 p-2 hover:bg-gray-200 rounded-lg cursor-pointer transition-colors">
          <div className="w-9 h-9 bg-brand/10 rounded-full flex items-center justify-center text-brand font-bold">
            {user?.name[0]}
          </div>
          <span className="font-semibold text-gray-900">{user?.name}</span>
        </div>
        <div className="flex items-center gap-3 p-2 hover:bg-gray-200 rounded-lg cursor-pointer transition-colors">
          <Users size={24} className="text-brand" />
          <span className="font-semibold text-gray-900">Friends</span>
        </div>
        <div className="flex items-center gap-3 p-2 hover:bg-gray-200 rounded-lg cursor-pointer transition-colors">
          <Clock size={24} className="text-brand" />
          <span className="font-semibold text-gray-900">Memories</span>
        </div>
        <div className="flex items-center gap-3 p-2 hover:bg-gray-200 rounded-lg cursor-pointer transition-colors">
          <Bookmark size={24} className="text-purple-500" />
          <span className="font-semibold text-gray-900">Saved</span>
        </div>
        <div className="flex items-center gap-3 p-2 hover:bg-gray-200 rounded-lg cursor-pointer transition-colors">
          <Monitor size={24} className="text-brand" />
          <span className="font-semibold text-gray-900">Watch</span>
        </div>
        <div className="flex items-center gap-3 p-2 hover:bg-gray-200 rounded-lg cursor-pointer transition-colors">
          <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center">
            <ChevronDown size={16} />
          </div>
          <span className="font-semibold text-gray-900">See more</span>
        </div>
        
        <div className="border-t border-gray-300 my-2 pt-2">
          <h3 className="px-2 text-gray-500 font-semibold mb-2">Your shortcuts</h3>
          <div className="flex items-center gap-3 p-2 hover:bg-gray-200 rounded-lg cursor-pointer transition-colors">
            <div className="w-9 h-9 bg-gray-300 rounded-lg"></div>
            <span className="font-semibold text-gray-900">Engineering Team</span>
          </div>
          <div className="flex items-center gap-3 p-2 hover:bg-gray-200 rounded-lg cursor-pointer transition-colors">
            <div className="w-9 h-9 bg-gray-300 rounded-lg"></div>
            <span className="font-semibold text-gray-900">Corporate Events</span>
          </div>
        </div>
      </div>

      {/* Center: Feed */}
      <div className="flex-1 max-w-[680px] mx-auto px-4">
        {/* Stories */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2 no-scrollbar">
          <div className="min-w-[112px] h-[200px] bg-white rounded-xl shadow-sm border border-gray-200 relative overflow-hidden cursor-pointer group">
            <div className="h-[140px] bg-gray-200 overflow-hidden">
              <div className="w-full h-full bg-brand/5 flex items-center justify-center text-brand font-bold text-2xl">
                {user?.name[0]}
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-[60px] bg-white flex flex-col items-center justify-center">
              <div className="absolute -top-4 w-8 h-8 bg-brand rounded-full border-4 border-white flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                <Plus size={20} />
              </div>
              <span className="text-xs font-bold mt-2">Create story</span>
            </div>
          </div>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="min-w-[112px] h-[200px] bg-gray-300 rounded-xl shadow-sm relative overflow-hidden cursor-pointer group">
              <img src={`https://picsum.photos/seed/${i+10}/200/400`} className="w-full h-full object-cover group-hover:scale-105 transition-transform" referrerPolicy="no-referrer" />
              <div className="absolute top-2 left-2 w-8 h-8 rounded-full border-4 border-brand overflow-hidden">
                <img src={`https://picsum.photos/seed/${i+20}/40/40`} referrerPolicy="no-referrer" />
              </div>
              <div className="absolute bottom-2 left-2 right-2">
                <span className="text-white text-xs font-bold shadow-sm">User {i}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Create Post */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-4">
          <div className="flex gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-brand flex items-center justify-center text-white font-bold shrink-0">
              {user?.name[0]}
            </div>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex-1 bg-gray-100 hover:bg-gray-200 rounded-full px-4 py-2 text-left text-gray-500 transition-colors"
            >
              What's on your mind, {user?.name.split(' ')[0]}?
            </button>
          </div>
          <div className="border-t border-gray-100 pt-2 flex items-center justify-between">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600 font-semibold text-sm"
            >
              <VideoIcon size={24} className="text-red-500" />
              Live video
            </button>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600 font-semibold text-sm"
            >
              <Image size={24} className="text-green-500" />
              Photo/video
            </button>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600 font-semibold text-sm"
            >
              <Smile size={24} className="text-yellow-500" />
              Feeling/activity
            </button>
          </div>
        </div>

        {/* Posts List */}
        <div className="space-y-4">
          {posts.map((post) => (
            <div key={post.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand/10 flex items-center justify-center text-brand font-bold">
                    {post.userName[0]}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 hover:underline cursor-pointer">{post.userName}</h3>
                    <p className="text-xs text-gray-500 flex items-center gap-1">
                      {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })} • <Users size={12} />
                    </p>
                  </div>
                </div>
                <button className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-100 rounded-full transition-colors">
                  <MoreHorizontal size={20} />
                </button>
              </div>

              <div className="px-4 pb-3">
                <p className="text-gray-900 whitespace-pre-wrap">{post.content}</p>
              </div>

              {post.mediaUrl && (
                <div className="bg-gray-100">
                  {post.mediaType === 'image' ? (
                    <img src={post.mediaUrl} alt="Post content" className="w-full h-auto max-h-[600px] object-contain mx-auto" referrerPolicy="no-referrer" />
                  ) : (
                    <video src={post.mediaUrl} controls className="w-full h-auto max-h-[600px] mx-auto" />
                  )}
                </div>
              )}

              <div className="px-4 py-2 flex items-center justify-between border-b border-gray-100">
                <div className="flex items-center gap-1">
                  <div className="w-5 h-5 bg-brand rounded-full flex items-center justify-center text-white">
                    <Heart size={12} fill="white" />
                  </div>
                  <span className="text-sm text-gray-500">12</span>
                </div>
                <div className="flex gap-3">
                  <span className="text-sm text-gray-500 hover:underline cursor-pointer">4 comments</span>
                  <span className="text-sm text-gray-500 hover:underline cursor-pointer">2 shares</span>
                </div>
              </div>

              <div className="px-1 py-1 flex items-center gap-1">
                <button className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600 font-semibold text-sm">
                  <Heart size={20} />
                  Like
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600 font-semibold text-sm">
                  <MessageCircle size={20} />
                  Comment
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600 font-semibold text-sm">
                  <Share2 size={20} />
                  Share
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Sidebar: Contacts */}
      <div className="hidden lg:flex flex-col w-[360px] sticky top-18 h-[calc(100vh-5rem)] overflow-y-auto px-4">
        <div className="flex items-center justify-between text-gray-500 font-semibold mb-4">
          <span>Contacts</span>
          <div className="flex gap-4">
            <VideoIcon size={18} />
            <Search size={18} />
            <MoreHorizontal size={18} />
          </div>
        </div>
        <div className="space-y-1">
          {users.map((u) => (
            <div key={u.id} className="flex items-center gap-3 p-2 hover:bg-gray-200 rounded-lg cursor-pointer transition-colors relative">
              <div className="relative">
                <div className="w-9 h-9 bg-brand/10 rounded-full flex items-center justify-center text-brand font-bold">
                  {u.name[0]}
                </div>
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
              </div>
              <span className="font-semibold text-gray-900 text-sm">{u.name}</span>
            </div>
          ))}
        </div>
        
        <div className="border-t border-gray-300 mt-4 pt-4">
          <h3 className="text-gray-500 font-semibold mb-2">Group conversations</h3>
          <div className="flex items-center gap-3 p-2 hover:bg-gray-200 rounded-lg cursor-pointer transition-colors">
            <div className="w-9 h-9 bg-gray-200 rounded-full flex items-center justify-center text-gray-500">
              <Plus size={20} />
            </div>
            <span className="font-semibold text-gray-900 text-sm">Create new group</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Feed;
