import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { useUserProfile } from '../context/UserProfileContext';

const Headers = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isHoveringDropdown, setIsHoveringDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();
  const { profileData } = useUserProfile();

  const getUserInitial = () => {
    if (!profileData || !profileData.name) {
      return '👤';
    }
    return profileData.name.charAt(0).toUpperCase();
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

  const isActive = (path) => location.pathname === path;

  // Platform data with connection status
  const platforms = [
    { 
      id: 'leetcode', 
      name: 'LeetCode', 
      connected: !!profileData?.leetcode_username,
      colorConnected: 'bg-green-400',
      colorDisconnected: 'bg-red-400'
    },
    { 
      id: 'codeforces', 
      name: 'Codeforces', 
      connected: !!profileData?.codeforces_username,
      colorConnected: 'bg-green-400',
      colorDisconnected: 'bg-red-400'
    },
    { 
      id: 'codechef', 
      name: 'CodeChef', 
      connected: !!profileData?.codechef_username,
      colorConnected: 'bg-green-400',
      colorDisconnected: 'bg-red-400'
    }
  ];

  return (
    <header className="bg-gradient-to-r from-purple-700 via-pink-500 to-red-400 backdrop-blur-md border-b border-rose-300 shadow-md relative z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo and Title - Now clickable and redirects to dashboard */}
        <Link to="/dashboard" className="flex items-center space-x-3">
          <motion.div
            className="flex items-center space-x-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <svg className="w-8 h-8 text-rose-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l3 3-3 3m5 0h3m-11 4h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-200 to-yellow-200">
              CodeTrack
            </h1>
          </motion.div>
        </Link>

        {/* Navigation Menu */}
        <nav className="hidden md:flex space-x-8 relative z-50">
          <Link
            to="/dashboard"
            className={`relative group font-medium transition-all duration-300 ${isActive('/dashboard') ? 'text-yellow-200' : 'text-white hover:text-yellow-100'}`}
          >
            Dashboard
            <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-400 transition-all duration-300 group-hover:w-full ${isActive('/dashboard') ? 'w-full' : ''}`}></span>
          </Link>

          {/* Coding Profiles Dropdown */}
          <div 
            className="relative" 
            ref={dropdownRef}
            onMouseEnter={() => {
              setIsDropdownOpen(true);
              setIsHoveringDropdown(true);
            }}
            onMouseLeave={() => {
              setIsHoveringDropdown(false);
              setTimeout(() => {
                if (!isHoveringDropdown) setIsDropdownOpen(false);
              }, 300);
            }}
          >
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className={`relative group font-medium transition-all duration-300 flex items-center space-x-1 ${
                isActive('/leetcode') || isActive('/codeforces') || isActive('/codechef') 
                  ? 'text-yellow-200' 
                  : 'text-white hover:text-yellow-100'
              }`}
            >
              <span>Connected Platforms</span>
              <motion.span
                animate={{ rotate: isDropdownOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="text-xs"
              >
                ▼
              </motion.span>
              <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-400 transition-all duration-300 group-hover:w-full ${
                isActive('/leetcode') || isActive('/codeforces') || isActive('/codechef') ? 'w-full' : ''
              }`}></span>
            </button>

            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="absolute left-0 mt-3 w-64 bg-gray-800 text-white rounded-xl shadow-2xl z-50 border border-slate-700 overflow-hidden"
                  onMouseEnter={() => setIsHoveringDropdown(true)}
                  onMouseLeave={() => {
                    setIsHoveringDropdown(false);
                    setIsDropdownOpen(false);
                  }}
                >
                  <div className="p-1">
                    <div className="px-4 py-2 text-xs font-semibold text-cyan-300 uppercase tracking-wider">
                      Connected Platforms
                    </div>
                    
                    {platforms.map(platform => (
                      <Link
                        key={platform.id}
                        to={`/${platform.id}`}
                        className={`flex items-center px-4 py-3 text-sm transition-all duration-200 ${
                          platform.connected 
                            ? 'hover:bg-slate-700' 
                            : 'opacity-80 hover:opacity-100 hover:bg-slate-700/50'
                        }`}
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        <div className={`w-2 h-2 rounded-full ${
                          platform.connected ? platform.colorConnected : platform.colorDisconnected
                        } mr-3`}></div>
                        <span className="flex-1">{platform.name}</span>
                        <span className="text-xs text-slate-400">
                          {platform.connected ? 'Connected' : 'Not Connected'}
                        </span>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/contest"
            className={`relative group font-medium transition-all duration-300 ${isActive('/contest') ? 'text-blue-400' : 'text-white hover:text-blue-400'}`}
          >
            Contests
            <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-400 transition-all duration-300 group-hover:w-full ${isActive('/contest') ? 'w-full' : ''}`}></span>
          </Link>
        </nav>

        {/* Right Icons */}
        <motion.div
          className="flex items-center space-x-5"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* GitHub link */}
          <a href="https://github.com/Yash1889/Codetrack" target="_blank" rel="noopener noreferrer" title="GitHub Repository">
            <svg className="w-6 h-6 text-yellow-200 hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.477 2 2 6.484 2 12.021c0 4.426 2.865 8.184 6.839 9.504.5.092.682-.217.682-.483 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.154-1.11-1.461-1.11-1.461-.908-.62.069-.608.069-.608 1.004.07 1.532 1.032 1.532 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.339-2.221-.253-4.555-1.112-4.555-4.951 0-1.093.39-1.987 1.029-2.687-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.295 2.748-1.025 2.748-1.025.546 1.378.203 2.397.1 2.65.64.7 1.028 1.594 1.028 2.687 0 3.847-2.337 4.695-4.566 4.944.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.749 0 .268.18.579.688.481C19.138 20.2 22 16.447 22 12.021 22 6.484 17.523 2 12 2z"/>
            </svg>
          </a>
          <motion.button
            className="p-2 rounded-full hover:bg-slate-700 transition-all duration-300 shadow-md"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg className="w-5 h-5 text-cyan-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </motion.button>

          <motion.div
            className="relative"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link 
              to="/profile" 
              className="w-9 h-9 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg text-white font-medium"
            >
              {getUserInitial()}
            </Link>
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-gray-900"></span>
          </motion.div>
        </motion.div>
      </div>
    </header>
  );
};

export default Headers;