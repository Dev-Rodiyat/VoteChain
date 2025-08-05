import React, { useState, useEffect } from 'react';
import { X, Wallet, Zap, ChevronRight, Bell, User, Settings, LogOut, Globe, Shield } from 'lucide-react';

const MobileMenu = ({ setMobileOpen, navLinks, isOpen }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [activeSection, setActiveSection] = useState('main');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setMounted(true);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      setTimeout(() => setMounted(false), 300);
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const NavLink = ({ name, path, icon: Icon, delay = 0 }) => (
    <a
      href={path}
      onClick={() => setMobileOpen(false)}
      className={`
        group flex items-center justify-between p-4 rounded-2xl 
        bg-white/5 backdrop-blur-sm border border-white/10 
        hover:bg-white/10 hover:border-white/20 
        transition-all duration-300 hover:scale-105
        transform ${isOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}
      `}
      style={{ 
        transitionDelay: isOpen ? `${delay}ms` : '0ms'
      }}
    >
      <div className="flex items-center gap-4">
        {Icon && (
          <div className="w-10 h-10 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center group-hover:from-purple-500/30 group-hover:to-cyan-500/30 transition-colors">
            <Icon className="w-5 h-5 text-white/70" />
          </div>
        )}
        <span className="text-lg font-medium text-white group-hover:text-white transition-colors">
          {name}
        </span>
      </div>
      <ChevronRight className="w-5 h-5 text-white/40 group-hover:text-white/70 group-hover:translate-x-1 transition-all" />
    </a>
  );

  const WalletSection = () => (
    <div className={`space-y-4 transform transition-all duration-300 ${activeSection === 'wallet' ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0 absolute inset-0'}`}>
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => setActiveSection('main')}
          className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
        >
          <ChevronRight className="w-5 h-5 rotate-180" />
        </button>
        <h3 className="text-xl font-semibold text-white">Wallet</h3>
      </div>

      {isConnected ? (
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-purple-600/20 to-cyan-600/20 backdrop-blur-lg border border-white/20 rounded-2xl p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-xl flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-white font-medium">0x1234...5678</div>
                <div className="text-white/60 text-sm">Connected</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="bg-white/10 rounded-lg p-3">
                <div className="text-white/60">Balance</div>
                <div className="text-white font-semibold">2.45 ETH</div>
              </div>
              <div className="bg-white/10 rounded-lg p-3">
                <div className="text-white/60">Votes Cast</div>
                <div className="text-white font-semibold">127</div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <button className="w-full flex items-center gap-3 p-4 text-left bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors">
              <Settings className="w-5 h-5 text-white/70" />
              <span className="text-white">Account Settings</span>
            </button>
            <button className="w-full flex items-center gap-3 p-4 text-left bg-white/5 border border-white/10 rounded-xl hover:bg-red-500/10 hover:border-red-500/20 transition-colors">
              <LogOut className="w-5 h-5 text-red-400" />
              <span className="text-red-400">Disconnect Wallet</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Wallet className="w-8 h-8 text-white/70" />
            </div>
            <h4 className="text-xl font-semibold text-white mb-2">Connect Your Wallet</h4>
            <p className="text-white/60 text-sm">Start participating in governance</p>
          </div>

          <button 
            onClick={() => setIsConnected(true)}
            className="w-full bg-gradient-to-r from-purple-600 to-cyan-600 text-white py-4 px-6 rounded-2xl font-semibold hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105"
          >
            <div className="flex items-center justify-center gap-2">
              <Wallet className="w-5 h-5" />
              Connect Wallet
            </div>
          </button>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/5 border border-white/10 rounded-xl p-3 text-center">
              <div className="text-2xl font-bold text-cyan-400">10K+</div>
              <div className="text-xs text-white/60">Active Users</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3 text-center">
              <div className="text-2xl font-bold text-purple-400">$2M+</div>
              <div className="text-xs text-white/60">Rewards Paid</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  if (!mounted && !isOpen) return null;

  return (
    <div className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
        onClick={() => setMobileOpen(false)} 
      />
      
      {/* Menu Panel */}
      <div className={`absolute top-0 right-0 h-full w-full max-w-sm bg-slate-900/95 backdrop-blur-xl border-l border-white/10 transform transition-transform duration-300 ease-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-xl flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                VoteChain
              </span>
              <div className="text-xs text-white/60 -mt-1">Web3 Governance</div>
            </div>
          </div>
          
          <button
            onClick={() => setMobileOpen(false)}
            className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="relative">
            {/* Main Menu */}
            <div className={`space-y-3 transform transition-all duration-300 ${activeSection === 'main' ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0 absolute inset-0'}`}>
              {navLinks.map((link, index) => (
                <NavLink 
                  key={link.name} 
                  name={link.name} 
                  path={link.path}
                  delay={index * 100}
                />
              ))}
              
              {/* Wallet Button */}
              <button
                onClick={() => setActiveSection('wallet')}
                className={`
                  w-full group flex items-center justify-between p-4 rounded-2xl 
                  bg-gradient-to-r from-purple-600/20 to-cyan-600/20 
                  backdrop-blur-sm border border-white/20 
                  hover:from-purple-600/30 hover:to-cyan-600/30 hover:border-white/30
                  transition-all duration-300 hover:scale-105
                  transform ${isOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}
                `}
                style={{ 
                  transitionDelay: isOpen ? `${navLinks.length * 100}ms` : '0ms'
                }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-xl flex items-center justify-center">
                    <Wallet className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-left">
                    <span className="text-lg font-medium text-white block">
                      {isConnected ? 'Wallet' : 'Connect Wallet'}
                    </span>
                    {isConnected && (
                      <span className="text-sm text-white/60">0x1234...5678</span>
                    )}
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-white/70 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Wallet Section */}
            <WalletSection />
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-white/10 space-y-4">
          {/* Network Status */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-white">Network Status</span>
              </div>
              <Globe className="w-4 h-4 text-white/60" />
            </div>
            <div className="text-xs text-white/60 space-y-1">
              <div className="flex justify-between">
                <span>Ethereum Mainnet</span>
                <span className="text-green-400">Online</span>
              </div>
              <div className="flex justify-between">
                <span>Gas Price</span>
                <span>25 gwei</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors">
              <Bell className="w-4 h-4 text-white/70" />
              <span className="text-sm text-white">Alerts</span>
            </button>
            <button className="flex items-center justify-center gap-2 p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors">
              <Shield className="w-4 h-4 text-white/70" />
              <span className="text-sm text-white">Security</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;