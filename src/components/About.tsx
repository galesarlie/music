import { 
  Music, 
  Heart, 
  Globe, 
  Zap, 
  Users, 
  Headphones,
  ArrowRight,
  Quote
} from 'lucide-react';

function About() {
  const stats = [
    { value: '12M+', label: 'Active listeners' },
    { value: '80M+', label: 'Tracks streamed' },
    { value: '150+', label: 'Countries' },
    { value: '4.9', label: 'App Store rating' },
  ];

  const values = [
    {
      icon: Heart,
      title: 'Made for Music Lovers',
      description: 'We built Sonic because we were tired of algorithms that missed the point. Every feature starts with one question: does this make the music better?',
      accent: '#ec4899'
    },
    {
      icon: Users,
      title: 'Community First',
      description: 'Playlists are better when shared. We prioritize tools that connect listeners, artists, and curators in meaningful ways.',
      accent: '#8b5cf6'
    },
    {
      icon: Zap,
      title: 'Speed & Simplicity',
      description: 'No bloat. No clutter. Zero friction between you and your next favorite song. The app should disappear; the music should shine.',
      accent: '#f59e0b'
    },
    {
      icon: Globe,
      title: 'Borderless Discovery',
      description: 'From underground scenes in Tokyo to bedroom producers in São Paulo, we believe great music has no zip code.',
      accent: '#06b6d4'
    }
  ];

  const team = [
    { name: 'Maya Chen', role: 'Founder & CEO', initials: 'MC', color: '#1db954' },
    { name: 'Jordan Blake', role: 'Head of Product', initials: 'JB', color: '#3b82f6' },
    { name: 'Sofia Reyes', role: 'Lead Engineer', initials: 'SR', color: '#ec4899' },
    { name: 'Alex Kim', role: 'Design Director', initials: 'AK', color: '#f59e0b' },
  ];

  return (
    <section className="bg-[#0a0a0a] py-20 lg:py-28">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#1db954] mb-4">
            About Sonic
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-5">
            Music is too important<br className="hidden sm:block" /> for bad software.
          </h2>
          <p className="text-gray-500 text-base lg:text-lg max-w-2xl mx-auto leading-relaxed">
            We're a small team of designers, engineers, and obsessive listeners building the music app we always wished existed.
          </p>
        </div>

        {/* Story Block */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center mb-20 lg:mb-28">
          {/* Visual */}
          <div className="relative">
            <div className="aspect-[4/3] bg-[#121212] border border-white/[0.06] rounded-2xl overflow-hidden flex items-center justify-center">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-[#1db954]/10 rounded-full mb-4">
                  <Headphones className="w-10 h-10 text-[#1db954]" />
                </div>
                <p className="text-gray-600 text-sm font-medium">Est. 2023</p>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-[#1db954]/5 rounded-2xl -z-10 hidden lg:block" />
          </div>

          {/* Text */}
          <div className="space-y-6">
            <h3 className="text-2xl lg:text-3xl font-bold text-white tracking-tight">
              It started with a playlist that wouldn't sync.
            </h3>
            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                In 2023, our founder spent three hours building the perfect road-trip playlist, only to have it vanish between devices. That small frustration sparked a bigger question: why is music discovery still so broken?
              </p>
              <p>
                Sonic was born from the belief that technology should amplify your love for music — not get in the way. No aggressive algorithms pushing the same Top 40. No cluttered interfaces. Just you, your music, and tools that actually understand how you listen.
              </p>
              <p>
                Today, we're a team of twelve, spread across four time zones, united by one obsession: building the cleanest, most intuitive music experience on the planet.
              </p>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20 lg:mb-28">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="bg-[#121212] border border-white/[0.06] rounded-2xl p-6 lg:p-8 text-center hover:border-white/10 transition-colors duration-200"
            >
              <p className="text-3xl lg:text-4xl font-black text-white mb-1">{stat.value}</p>
              <p className="text-gray-500 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Values Grid */}
        <div className="mb-20 lg:mb-28">
          <div className="text-center mb-12">
            <h3 className="text-2xl lg:text-3xl font-bold text-white tracking-tight mb-3">
              What we believe
            </h3>
            <p className="text-gray-500 max-w-xl mx-auto">
              Four principles that guide every decision we make.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div 
                  key={index}
                  className="group bg-[#121212] border border-white/[0.06] rounded-2xl p-6 lg:p-8 hover:border-white/15 transition-all duration-300"
                >
                  <div 
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                    style={{ backgroundColor: `${value.accent}15` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: value.accent }} />
                  </div>
                  <h4 className="text-white font-bold text-lg mb-2">{value.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-20 lg:mb-28">
          <div className="text-center mb-12">
            <h3 className="text-2xl lg:text-3xl font-bold text-white tracking-tight mb-3">
              The humans behind it
            </h3>
            <p className="text-gray-500 max-w-xl mx-auto">
              Small team, big ears.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {team.map((member, index) => (
              <div 
                key={index}
                className="bg-[#121212] border border-white/[0.06] rounded-2xl p-6 text-center hover:border-white/15 transition-all duration-300 group"
              >
                <div 
                  className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold text-sm"
                  style={{ backgroundColor: member.color }}
                >
                  {member.initials}
                </div>
                <p className="text-white font-semibold text-sm mb-0.5">{member.name}</p>
                <p className="text-gray-500 text-xs">{member.role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quote Block */}
        <div className="bg-[#121212] border border-white/[0.06] rounded-2xl p-8 lg:p-12 text-center max-w-4xl mx-auto mb-16">
          <Quote className="w-8 h-8 text-[#1db954] mx-auto mb-6 opacity-50" />
          <blockquote className="text-xl lg:text-2xl text-white font-medium leading-relaxed mb-6">
            "We didn't set out to compete with the giants. We set out to build something we'd actually want to use every single day."
          </blockquote>
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 bg-[#1db954] rounded-full flex items-center justify-center text-black font-bold text-sm">
              MC
            </div>
            <div className="text-left">
              <p className="text-white text-sm font-medium">Maya Chen</p>
              <p className="text-gray-500 text-xs">Founder & CEO</p>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <p className="text-gray-500 text-sm mb-4">Want to join the team?</p>
          <a 
            href="#"
            className="inline-flex items-center gap-2 text-white font-semibold text-sm hover:text-[#1db954] transition-colors duration-200 group"
          >
            View open positions
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

      </div>
    </section>
  );
}

export default About;