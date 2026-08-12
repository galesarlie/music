import { 
  Headphones, 
  Download, 
  Smartphone, 
  Users, 
  Mic2, 
  Radio, 
  Zap, 
  Shield,
  ArrowRight
} from 'lucide-react';

function Features() {
  const features = [
    {
      icon: Zap,
      title: 'Smart Recommendations',
      description: 'AI-powered discovery learns your taste and serves personalized playlists that hit different every time.',
      size: 'large',
      accent: '#1db954',
    },
    {
      icon: Headphones,
      title: 'Hi-Fi Audio',
      description: 'Lossless quality up to 24-bit/192kHz. Hear every detail.',
      size: 'small',
      accent: '#3b82f6',
    },
    {
      icon: Download,
      title: 'Offline Mode',
      description: 'Download up to 10,000 tracks. No signal, no problem.',
      size: 'small',
      accent: '#f59e0b',
    },
    {
      icon: Smartphone,
      title: 'Cross-Device Sync',
      description: 'Seamlessly switch between phone, desktop, and web. Your queue follows you everywhere.',
      size: 'medium',
      accent: '#8b5cf6',
    },
    {
      icon: Users,
      title: 'Collaborative Playlists',
      description: 'Build the perfect mix with friends in real-time. Vote on tracks and keep the vibe alive.',
      size: 'medium',
      accent: '#ec4899',
    },
    {
      icon: Mic2,
      title: 'Live Lyrics',
      description: 'Sing along with synced lyrics. Karaoke mode included.',
      size: 'small',
      accent: '#ef4444',
    },
    {
      icon: Radio,
      title: 'Live Radio',
      description: 'Thousands of stations worldwide. Discover local gems and global hits.',
      size: 'small',
      accent: '#06b6d4',
    },
    {
      icon: Shield,
      title: 'Privacy First',
      description: 'Your listening data stays yours. No ads based on your conversations.',
      size: 'large',
      accent: '#10b981',
    },
  ];

  return (
    <section className="bg-[#0a0a0a] py-20 lg:py-28">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#1db954] mb-4">
            Why Sonic
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-5">
            Everything you need.<br className="hidden sm:block" /> Nothing you don't.
          </h2>
          <p className="text-gray-500 text-base lg:text-lg max-w-2xl mx-auto leading-relaxed">
            Built for music lovers who refuse to compromise. Clean design, powerful features, zero clutter.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isLarge = feature.size === 'large';
            const isMedium = feature.size === 'medium';

            return (
              <div
                key={index}
                className={`
                  group relative bg-[#121212] border border-white/[0.06] rounded-2xl p-6 lg:p-8
                  hover:border-white/15 transition-all duration-300 cursor-default
                  ${isLarge ? 'sm:col-span-2 lg:col-span-2 lg:row-span-2' : ''}
                  ${isMedium ? 'sm:col-span-2' : ''}
                  ${isLarge ? 'flex flex-col justify-between min-h-[320px]' : ''}
                `}
              >
                {/* Glow Effect */}
                <div 
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ 
                    background: `radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${feature.accent}08, transparent 40%)` 
                  }}
                />

                <div className="relative z-10">
                  {/* Icon */}
                  <div 
                    className={`
                      inline-flex items-center justify-center rounded-xl mb-5
                      ${isLarge ? 'w-14 h-14' : 'w-11 h-11'}
                    `}
                    style={{ backgroundColor: `${feature.accent}15` }}
                  >
                    <Icon 
                      className={isLarge ? 'w-7 h-7' : 'w-5 h-5'} 
                      style={{ color: feature.accent }}
                    />
                  </div>

                  {/* Content */}
                  <h3 className={`font-bold text-white mb-2 ${isLarge ? 'text-2xl lg:text-3xl' : 'text-lg'}`}>
                    {feature.title}
                  </h3>
                  <p className={`text-gray-500 leading-relaxed ${isLarge ? 'text-base lg:text-lg max-w-md' : 'text-sm'}`}>
                    {feature.description}
                  </p>
                </div>

                {/* CTA for large cards */}
                {isLarge && (
                  <div className="relative z-10 mt-6">
                    <button className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-white group/btn transition-colors">
                      Learn more 
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 lg:mt-20 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-[#121212] border border-white/[0.06] rounded-2xl px-8 py-6 lg:px-12 lg:py-8">
            <div className="text-center sm:text-left">
              <p className="text-white font-bold text-lg mb-1">Ready to upgrade your sound?</p>
              <p className="text-gray-500 text-sm">Start free. No credit card required.</p>
            </div>
            <button className="flex-shrink-0 bg-white text-black font-bold text-sm px-8 py-3.5 rounded-full hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg">
              Get Started Free
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Features;