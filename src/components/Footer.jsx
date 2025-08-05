import React, { useState } from 'react';
import { 
  Zap, 
  Twitter, 
  Github, 
  MessageCircle, 
  Mail, 
  ArrowUp, 
  Globe, 
  Shield, 
  Book, 
  Users, 
  Vote,
  ExternalLink,
  Heart,
  Sparkles
} from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const footerLinks = {
    Product: [
      { name: 'How it Works', href: '/how-it-works', icon: Book },
      { name: 'Vote Now', href: '/vote', icon: Vote },
      { name: 'Governance', href: '/governance', icon: Users },
      { name: 'Rewards', href: '/rewards', icon: Sparkles }
    ],
    Resources: [
      { name: 'Documentation', href: '/docs', icon: Book },
      { name: 'Security', href: '/security', icon: Shield },
      { name: 'API Reference', href: '/api', icon: Globe },
      { name: 'Help Center', href: '/help', icon: MessageCircle }
    ],
    Community: [
      { name: 'Discord', href: 'https://discord.gg/votechain', icon: MessageCircle, external: true },
      { name: 'Twitter', href: 'https://twitter.com/votechain', icon: Twitter, external: true },
      { name: 'GitHub', href: 'https://github.com/votechain', icon: Github, external: true },
      { name: 'Telegram', href: 'https://t.me/votechain', icon: Mail, external: true }
    ]
  };

  const FooterLink = ({ name, href, icon: Icon, external = false }) => (
    <a
      href={href}
      target={external ? '_blank' : '_self'}
      rel={external ? 'noopener noreferrer' : ''}
      className="group flex items-center gap-2 text-white/60 hover:text-white transition-all duration-300 hover:translate-x-1"
    >
      <Icon className="w-4 h-4 group-hover:text-purple-400 transition-colors" />
      {name}
      {external && <ExternalLink className="w-3 h-3 opacity-50" />}
    </a>
  );

  return (
    <footer className="relative bg-slate-900 text-white overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 pt-16 pb-8">
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Brand & Newsletter */}
          <div className="space-y-8">
            {/* Brand */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-2xl flex items-center justify-center">
                <Zap className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                  VoteChain
                </h3>
                <p className="text-white/60 text-sm">Democratizing Web3 Governance</p>
              </div>
            </div>

            {/* Description */}
            <p className="text-white/70 text-lg leading-relaxed max-w-md">
              Empowering communities through transparent, blockchain-based voting. 
              Join the future of decentralized governance and earn rewards for your participation.
            </p>

            {/* Newsletter */}
            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-white">Stay Updated</h4>
              <div className="flex gap-3">
                <div className="flex-1 relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:border-purple-400 focus:outline-none transition-colors"
                  />
                </div>
                <button
                  onClick={handleSubscribe}
                  disabled={isSubscribed}
                  className="bg-gradient-to-r from-purple-600 to-cyan-600 px-6 py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:scale-100"
                >
                  {isSubscribed ? 'Subscribed!' : 'Subscribe'}
                </button>
              </div>
              <p className="text-white/40 text-sm">
                Get updates on new features, governance proposals, and community events.
              </p>
            </div>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category} className="space-y-4">
                <h4 className="text-lg font-semibold text-white">{category}</h4>
                <div className="space-y-3">
                  {links.map((link) => (
                    <FooterLink key={link.name} {...link} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-y border-white/10">
          {[
            { label: 'Total Votes Cast', value: '2.4M+', color: 'text-purple-400' },
            { label: 'Active Communities', value: '150+', color: 'text-cyan-400' },
            { label: 'Rewards Distributed', value: '$5.2M', color: 'text-pink-400' },
            { label: 'Monthly Users', value: '50K+', color: 'text-yellow-400' }
          ].map((stat, index) => (
            <div key={index} className="text-center group">
              <div className={`text-2xl md:text-3xl font-bold ${stat.color} group-hover:scale-110 transition-transform`}>
                {stat.value}
              </div>
              <div className="text-white/60 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8">
          {/* Copyright & Legal */}
          <div className="flex flex-col md:flex-row items-center gap-4 text-white/60 text-sm">
            <div className="flex items-center gap-1">
              <span>&copy; {new Date().getFullYear()} VoteChain.</span>
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-400 animate-pulse" />
              <span>for Web3</span>
            </div>
            <div className="hidden md:block text-white/30">•</div>
            <div className="flex items-center gap-4">
              <a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="/terms" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="/cookies" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>

          {/* Social Links & Scroll to Top */}
          <div className="flex items-center gap-4">
            {/* Social Icons */}
            <div className="flex items-center gap-2">
              {[
                { icon: Twitter, href: 'https://twitter.com/votechain', color: 'hover:text-blue-400' },
                { icon: Github, href: 'https://github.com/votechain', color: 'hover:text-gray-300' },
                { icon: MessageCircle, href: 'https://discord.gg/votechain', color: 'hover:text-indigo-400' },
                { icon: Mail, href: 'https://t.me/votechain', color: 'hover:text-cyan-400' }
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2 text-white/60 ${social.color} bg-white/5 backdrop-blur-lg border border-white/10 rounded-lg hover:bg-white/10 transition-all duration-300 hover:scale-110`}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>

            {/* Scroll to Top */}
            <button
              onClick={scrollToTop}
              className="p-3 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 hover:scale-110 group"
            >
              <ArrowUp className="w-5 h-5 text-white group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Network Status */}
        <div className="mt-8 pt-6 border-t border-white/10">
          <div className="flex items-center justify-center gap-4 text-sm text-white/60">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>All Systems Operational</span>
            </div>
            <div className="hidden md:block text-white/30">•</div>
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4" />
              <span>Ethereum Mainnet</span>
            </div>
            <div className="hidden md:block text-white/30">•</div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              <span>Audited & Secure</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;