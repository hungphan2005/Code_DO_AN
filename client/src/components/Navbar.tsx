import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { Home, MessageCircle, Users, LayoutDashboard, LogOut, Search, Bell, Menu, PlaySquare, Store, MoreHorizontal, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);

  const notifications = [
    { id: 1, user: 'Nguyen Van A', action: 'liked your post', time: '2 minutes ago', read: false, avatar: 'A' },
    { id: 2, user: 'Tran Thi B', action: 'commented on your photo', time: '1 hour ago', read: false, avatar: 'B' },
    { id: 3, user: 'Le Van C', action: 'invited you to join the Engineering Team group', time: '5 hours ago', read: true, avatar: 'C' },
    { id: 4, user: 'Pham Van D', action: 'shared a new update in Corporate Events', time: '1 day ago', read: true, avatar: 'D' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path;

  // Close popup when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 h-14 bg-white shadow-sm z-50 flex items-center justify-between px-4 border-b border-gray-200">
      {/* Left: Logo & Search */}
      <div className="flex items-center gap-2 flex-1">
        <Link to="/" className="w-10 h-10 bg-brand rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-sm">
          C
        </Link>
        <div className="relative hidden md:block max-w-[240px] w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input
            type="text"
            placeholder="Search CorpNet"
            className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-0 placeholder-gray-500"
          />
        </div>
      </div>

      {/* Center: Navigation Icons */}
      <div className="flex items-center justify-center flex-1 h-full max-w-[600px]">
        <Link 
          to="/" 
          className={`flex-1 h-full flex items-center justify-center border-b-4 transition-all ${isActive('/') ? 'border-brand text-brand' : 'border-transparent text-gray-500 hover:bg-gray-100 hover:rounded-lg my-1'}`}
          title="Home"
        >
          <Home size={26} fill={isActive('/') ? 'currentColor' : 'none'} />
        </Link>
        <Link 
          to="/friends" 
          className={`flex-1 h-full flex items-center justify-center border-b-4 transition-all ${isActive('/friends') ? 'border-brand text-brand' : 'border-transparent text-gray-500 hover:bg-gray-100 hover:rounded-lg my-1'}`}
          title="Friends"
        >
          <Users size={26} fill={isActive('/friends') ? 'currentColor' : 'none'} />
        </Link>
        <Link 
          to="/groups" 
          className={`flex-1 h-full flex items-center justify-center border-b-4 transition-all ${isActive('/groups') ? 'border-brand text-brand' : 'border-transparent text-gray-500 hover:bg-gray-100 hover:rounded-lg my-1'}`}
          title="Groups"
        >
          <Users size={26} className="rotate-12" fill={isActive('/groups') ? 'currentColor' : 'none'} />
        </Link>
        <div className="flex-1 h-full hidden sm:flex items-center justify-center border-b-4 border-transparent text-gray-400 cursor-not-allowed">
          <PlaySquare size={26} />
        </div>
        {user?.role === 'admin' && (
          <Link 
            to="/admin" 
            className={`flex-1 h-full flex items-center justify-center border-b-4 transition-all ${isActive('/admin') ? 'border-brand text-brand' : 'border-transparent text-gray-500 hover:bg-gray-100 hover:rounded-lg my-1'}`}
            title="Admin"
          >
            <LayoutDashboard size={26} fill={isActive('/admin') ? 'currentColor' : 'none'} />
          </Link>
        )}
      </div>

      {/* Right: Profile & Actions */}
      <div className="flex items-center justify-end gap-2 flex-1">
        <div className="hidden lg:flex items-center gap-2 p-1 pr-3 hover:bg-gray-100 rounded-full cursor-pointer transition-colors">
          <div className="w-7 h-7 bg-brand/10 rounded-full flex items-center justify-center text-brand font-bold text-xs">
            {user?.name[0]}
          </div>
          <span className="text-sm font-semibold text-gray-900">{user?.name.split(' ')[0]}</span>
        </div>
        
        <div className="flex items-center gap-2 relative" ref={notificationRef}>
          <button className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-900 hover:bg-gray-200 transition-colors">
            <Menu size={20} />
          </button>
          <Link to="/messages" className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${isActive('/messages') ? 'bg-brand/10 text-brand' : 'bg-gray-100 text-gray-900 hover:bg-gray-200'}`}>
            <MessageCircle size={20} fill={isActive('/messages') ? 'currentColor' : 'none'} />
          </Link>
          
          {/* Notification Button */}
          <button 
            onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors relative ${isNotificationsOpen ? 'bg-brand/10 text-brand' : 'bg-gray-100 text-gray-900 hover:bg-gray-200'}`}
          >
            <Bell size={20} fill={isNotificationsOpen ? 'currentColor' : 'none'} />
            <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white">3</span>
          </button>

          {/* Notification Popup */}
          <AnimatePresence>
            {isNotificationsOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute top-12 right-0 w-[360px] bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden"
              >
                <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                  <h3 className="text-xl font-bold text-gray-900">Notifications</h3>
                  <button className="text-brand text-sm font-semibold hover:bg-brand/5 px-2 py-1 rounded-md transition-colors">
                    Mark all as read
                  </button>
                </div>
                
                <div className="max-h-[480px] overflow-y-auto custom-scrollbar">
                  <div className="flex items-center justify-between px-4 py-2">
                    <span className="text-sm font-bold text-gray-900">New</span>
                    <button className="text-brand text-xs font-semibold hover:underline">See all</button>
                  </div>
                  
                  {notifications.map((notif) => (
                    <div 
                      key={notif.id} 
                      className={`flex gap-3 p-2 mx-2 rounded-lg cursor-pointer transition-colors hover:bg-gray-100 ${!notif.read ? 'bg-brand/5' : ''}`}
                    >
                      <div className="relative shrink-0">
                        <div className="w-14 h-14 rounded-full bg-brand/10 flex items-center justify-center text-brand font-bold text-xl">
                          {notif.avatar}
                        </div>
                        <div className="absolute bottom-0 right-0 w-6 h-6 bg-brand rounded-full border-2 border-white flex items-center justify-center text-white">
                          {notif.action.includes('liked') ? <Check size={12} /> : <MessageCircle size={12} fill="white" />}
                        </div>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-900 leading-snug">
                          <span className="font-bold">{notif.user}</span> {notif.action}
                        </p>
                        <p className={`text-xs mt-1 ${!notif.read ? 'text-brand font-bold' : 'text-gray-500'}`}>
                          {notif.time}
                        </p>
                      </div>
                      {!notif.read && (
                        <div className="w-3 h-3 bg-brand rounded-full self-center shrink-0"></div>
                      )}
                    </div>
                  ))}
                </div>
                
                <div className="p-3 border-t border-gray-100 text-center">
                  <button className="text-brand font-bold text-sm hover:underline">
                    View all notifications
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button 
            onClick={handleLogout}
            className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-900 hover:bg-gray-200 transition-colors"
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
