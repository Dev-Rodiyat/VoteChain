import React, { useState, useEffect } from 'react';
import { ChevronRight, Shield, Coins, Users, Zap, ArrowRight, Vote, Wallet, Trophy } from 'lucide-react';

const Home = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const FloatingOrb = ({ delay = 0, size = 'w-4 h-4' }) => (
    <div 
      className={`${size} bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full blur-sm absolute animate-pulse opacity-20`}
      style={{
        animation: `float 6s ease-in-out infinite ${delay}s`,
        transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`
      }}
    />
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden relative">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '4s' }}></div>
        
        {/* Floating Orbs */}
        <FloatingOrb delay={0} size="w-2 h-2" />
        <FloatingOrb delay={1} size="w-3 h-3" />
        <FloatingOrb delay={2} size="w-1 h-1" />
      </div>

      {/* Hero Section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <div className={`text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-lg border border-white/20 rounded-full px-4 py-2 mb-6 hover:bg-white/20 transition-all duration-300 group">
            <Zap className="w-4 h-4 text-yellow-400" />
            <span className="text-sm font-medium">Web3 Voting Revolution</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl md:text-8xl font-black mb-6 leading-tight">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent animate-pulse">
              Vote
            </span>
            <span className="text-white">Chain</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed">
            The future of governance is here. Connect, vote, earn rewards, and shape the decentralized world with every decision.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="group relative overflow-hidden bg-gradient-to-r from-purple-600 to-cyan-600 px-8 py-4 rounded-2xl font-semibold text-lg shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative flex items-center gap-2">
                <Vote className="w-5 h-5" />
                Start Voting
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
            
            <button className="group bg-white/10 backdrop-blur-lg border border-white/20 px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-white/20 transition-all duration-300 hover:scale-105">
              <div className="flex items-center gap-2">
                <Wallet className="w-5 h-5" />
                Connect Wallet
              </div>
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 max-w-md mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-cyan-400">10K+</div>
              <div className="text-sm text-gray-400">Active Voters</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400">500+</div>
              <div className="text-sm text-gray-400">Proposals</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-pink-400">$2M+</div>
              <div className="text-sm text-gray-400">Rewards Earned</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative z-10 py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              How It Works
            </h2>
            <p className="text-xl text-gray-400">Three simple steps to join the governance revolution</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Wallet,
                title: "Connect Wallet",
                description: "Seamlessly connect your MetaMask or any Web3 wallet with military-grade security.",
                color: "from-purple-500 to-pink-500",
                delay: "0s"
              },
              {
                icon: Vote,
                title: "Cast Your Vote",
                description: "Participate in governance decisions that shape the future of decentralized systems.",
                color: "from-cyan-500 to-blue-500",
                delay: "0.2s"
              },
              {
                icon: Trophy,
                title: "Earn Rewards",
                description: "Get rewarded with tokens, NFTs, and exclusive badges for active participation.",
                color: "from-yellow-500 to-orange-500",
                delay: "0.4s"
              }
            ].map((step, index) => (
              <div 
                key={index}
                className="group relative"
                style={{ animationDelay: step.delay }}
              >
                <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all duration-500 hover:scale-105 hover:shadow-2xl">
                  <div className={`w-16 h-16 bg-gradient-to-r ${step.color} rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-300`}>
                    <step.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl font-bold text-gray-400">{index + 1}.</span>
                    <h3 className="text-2xl font-bold">{step.title}</h3>
                  </div>
                  
                  <p className="text-gray-400 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Why Choose VoteChain?
            </h2>
            <p className="text-xl text-gray-400">Built for the future of decentralized governance</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "Blockchain Transparency",
                description: "Every vote is immutably recorded on-chain, ensuring complete transparency and verifiability.",
                gradient: "from-green-400 to-emerald-600"
              },
              {
                icon: Coins,
                title: "Real Value Rewards",
                description: "Earn tangible rewards including tokens, NFTs, and governance power for your participation.",
                gradient: "from-yellow-400 to-orange-600"
              },
              {
                icon: Users,
                title: "Beginner Friendly",
                description: "Intuitive interface designed for everyone, from crypto newcomers to DeFi veterans.",
                gradient: "from-blue-400 to-indigo-600"
              }
            ].map((feature, index) => (
              <div key={index} className="group relative">
                <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all duration-500 hover:scale-105">
                  <div className={`w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:shadow-lg transition-all duration-300`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative z-10 py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-purple-600/20 to-cyan-600/20 backdrop-blur-lg border border-white/20 rounded-3xl p-12">
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Ready to Shape the Future?
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Join thousands of voters earning rewards while participating in the next generation of governance.
            </p>
            
            <button className="group relative overflow-hidden bg-gradient-to-r from-purple-600 to-cyan-600 px-12 py-6 rounded-2xl font-bold text-xl shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative flex items-center gap-3">
                <Zap className="w-6 h-6" />
                Launch VoteChain
                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </div>
            </button>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
      `}</style>
    </div>
  );
};

export default Home;