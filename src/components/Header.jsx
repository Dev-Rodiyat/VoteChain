import React, { useState, useEffect } from 'react';
import { Menu, X, Wallet, Zap, ChevronDown, Bell, User } from 'lucide-react';

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Vote', path: '/vote' },
    { name: 'History', path: '/history' },
  ];

  const NavLink = ({ name, path, mobile = false }) => (
    <a
      href={path}
      className={`
        relative group transition-all duration-300
        ${mobile 
          ? 'block py-3 px-4 text-lg font-medium text-white hover:bg-white/10 rounded-xl' 
          : 'text-white/80 hover:text-white font-medium'
        }
      `}
    >
      {name}
      {!mobile && (
        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-cyan-400 group-hover:w-full transition-all duration-300"></span>
      )}
    </a>
  );

  const MobileMenu = () => (
    <div className={`fixed inset-0 z-50 transition-opacity duration-300 ${mobileOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
      <div className={`absolute top-0 right-0 h-full w-80 bg-slate-900/95 backdrop-blur-lg border-l border-white/10 transform transition-transform duration-300 ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                VoteChain
              </span>
            </div>
            <button
              onClick={() => setMobileOpen(false)}
              className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="space-y-2 mb-8">
            {navLinks.map(link => (
              <NavLink key={link.name} {...link} mobile />
            ))}
          </nav>

          <div className="space-y-4">
            <button className="w-full bg-gradient-to-r from-purple-600 to-cyan-600 text-white py-3 px-4 rounded-xl font-semibold hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300">
              <div className="flex items-center justify-center gap-2">
                <Wallet className="w-5 h-5" />
                Connect Wallet
              </div>
            </button>
            
            <div className="pt-4 border-t border-white/10">
              <div className="flex items-center gap-3 text-sm text-white/60">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                Network: Ethereum Mainnet
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled 
          ? 'bg-slate-900/80 backdrop-blur-lg border-b border-white/10 shadow-2xl' 
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              </div>
              <div className="hidden sm:block">
                <span className="text-2xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                  VoteChain
                </span>
                <div className="text-xs text-white/60 -mt-1">Web3 Governance</div>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map(link => (
                <NavLink key={link.name} {...link} />
              ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-4">
              {isConnected ? (
                <div className="flex items-center gap-3">
                  <button className="relative p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                    <Bell className="w-5 h-5" />
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
                  </button>
                  
                  <div className="relative">
                    <button
                      onClick={() => setShowUserMenu(!showUserMenu)}
                      className="flex items-center gap-2 bg-white/10 backdrop-blur-lg border border-white/20 px-4 py-2 rounded-xl hover:bg-white/20 transition-all duration-300"
                    >
                      <div className="w-6 h-6 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-sm font-medium text-white">0x1234...5678</span>
                      <ChevronDown className="w-4 h-4 text-white/60" />
                    </button>
                    
                    {showUserMenu && (
                      <div className="absolute top-full right-0 mt-2 w-48 bg-slate-800/95 backdrop-blur-lg border border-white/10 rounded-xl p-2 shadow-xl">
                        <a href="/profile" className="block px-3 py-2 text-sm text-white hover:bg-white/10 rounded-lg transition-colors">
                          Profile
                        </a>
                        <a href="/settings" className="block px-3 py-2 text-sm text-white hover:bg-white/10 rounded-lg transition-colors">
                          Settings
                        </a>
                        <hr className="my-2 border-white/10" />
                        <button className="w-full text-left px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
                          Disconnect
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <button 
                  onClick={() => setIsConnected(true)}
                  className="group relative overflow-hidden bg-gradient-to-r from-purple-600 to-cyan-600 px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative flex items-center gap-2 text-white">
                    <Wallet className="w-5 h-5" />
                    Connect Wallet
                  </div>
                </button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Network Status Bar */}
        <div className={`border-t border-white/10 bg-slate-900/50 backdrop-blur-lg transition-all duration-300 ${scrolled ? 'opacity-100' : 'opacity-0'}`}>
          <div className="max-w-7xl mx-auto px-4 py-2">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-4 text-white/60">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span>Ethereum Mainnet</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>Gas: 25 gwei</span>
                </div>
              </div>
              <div className="text-white/60">
                Block: 18,234,567
              </div>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu />
    </>
  );
};

export default Header;