import { useState } from 'react';
import { Play, Pause, Heart, MoreHorizontal, Clock, Music, TrendingUp } from 'lucide-react';

function Hero() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const featuredPlaylist = {
    title: 'Midnight Vibes',
    description: 'Deep house and lo-fi beats for late-night coding sessions. Curated for focus and flow.',
    author: 'Curated by Sonic',
    songCount: 42,
    totalDuration: '2 hr 18 min',
    coverColor: '#1db954',
  };

  const trendingSongs = [
    { id: 1, title: 'Neon Dreams', artist: 'Lunar Echo', duration: '3:42', plays: '2.4M' },
    { id: 2, title: 'Static Heart', artist: 'The Void', duration: '4:15', plays: '1.8M' },
    { id: 3, title: 'Glass Houses', artist: 'Mirage', duration: '3:28', plays: '3.1M' },
    { id: 4, title: 'Echo Chamber', artist: 'Pulse', duration: '5:01', plays: '956K' },
  ];

  return (
    <section className="bg-[#0a0a0a] min-h-screen pt-16">
      {/* Hero Banner */}
      <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Featured Section */}
        <div className="py-8 lg:py-12">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
            
            {/* Playlist Cover */}
            <div className="relative group flex-shrink-0 mx-auto lg:mx-0">
              <div 
                className="w-52 h-52 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-2xl shadow-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-[1.02]"
                style={{ backgroundColor: featuredPlaylist.coverColor }}
              >
                <Music className="w-24 h-24 text-black/30" />
                
                {/* Hover Play Overlay */}
                <div className="absolute inset-0 bg-black/40 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform duration-200"
                  >
                    {isPlaying ? (
                      <Pause className="w-7 h-7 text-black fill-black" />
                    ) : (
                      <Play className="w-7 h-7 text-black fill-black ml-1" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Playlist Info */}
            <div className="flex-1 flex flex-col justify-end text-center lg:text-left w-full">
              <span className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">
                Featured Playlist
              </span>
              
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white tracking-tight mb-4 leading-tight">
                {featuredPlaylist.title}
              </h1>
              
              <p className="text-gray-400 text-base lg:text-lg max-w-xl mb-6 leading-relaxed">
                {featuredPlaylist.description}
              </p>
              
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-sm text-gray-500 mb-8">
                <span className="font-medium text-white">{featuredPlaylist.author}</span>
                <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
                <span>{featuredPlaylist.songCount} songs</span>
                <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {featuredPlaylist.totalDuration}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-center lg:justify-start gap-4">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="flex items-center gap-2 bg-white text-black px-8 py-3.5 rounded-full font-bold text-sm hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg"
                >
                  {isPlaying ? (
                    <Pause className="w-5 h-5 fill-black" />
                  ) : (
                    <Play className="w-5 h-5 fill-black ml-0.5" />
                  )}
                  {isPlaying ? 'Pause' : 'Play Now'}
                </button>
                
                <button
                  onClick={() => setIsLiked(!isLiked)}
                  className={`p-3.5 rounded-full border transition-all duration-200 ${
                    isLiked 
                      ? 'bg-red-500/10 border-red-500/50 text-red-500' 
                      : 'border-white/10 text-gray-400 hover:text-white hover:border-white/30'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isLiked ? 'fill-red-500' : ''}`} />
                </button>
                
                <button className="p-3.5 rounded-full border border-white/10 text-gray-400 hover:text-white hover:border-white/30 transition-all duration-200">
                  <MoreHorizontal className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Trending Songs Table */}
        <div className="mt-8 lg:mt-12">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-5 h-5 text-[#1db954]" />
            <h2 className="text-xl font-bold text-white">Trending Now</h2>
          </div>

          <div className="bg-[#121212] rounded-2xl border border-white/5 overflow-hidden">
            {/* Table Header */}
            <div className="hidden sm:grid grid-cols-[auto_1fr_1fr_auto_auto] gap-4 px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-white/5">
              <span className="w-8 text-center">#</span>
              <span>Title</span>
              <span>Artist</span>
              <span className="text-right">Plays</span>
              <span className="w-16 text-right"><Clock className="w-3.5 h-3.5 inline" /></span>
            </div>

            {/* Song Rows */}
            <div className="divide-y divide-white/5">
              {trendingSongs.map((song, index) => (
                <div
                  key={song.id}
                  className="group flex items-center gap-4 px-4 sm:px-6 py-3 hover:bg-white/5 transition-colors duration-200 cursor-pointer"
                >
                  {/* Number / Play */}
                  <div className="w-8 text-center flex-shrink-0">
                    <span className="text-sm text-gray-500 group-hover:hidden">{index + 1}</span>
                    <Play className="w-4 h-4 text-white hidden group-hover:block mx-auto fill-white" />
                  </div>

                  {/* Title */}
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-medium text-sm truncate group-hover:text-[#1db954] transition-colors">
                      {song.title}
                    </p>
                    <p className="text-gray-500 text-xs sm:hidden">{song.artist}</p>
                  </div>

                  {/* Artist - Desktop */}
                  <div className="hidden sm:block flex-1 min-w-0">
                    <p className="text-gray-400 text-sm truncate hover:text-white transition-colors">
                      {song.artist}
                    </p>
                  </div>

                  {/* Plays - Desktop */}
                  <div className="hidden sm:block text-right flex-shrink-0">
                    <span className="text-gray-500 text-xs">{song.plays}</span>
                  </div>

                  {/* Duration */}
                  <div className="w-16 text-right flex-shrink-0">
                    <span className="text-gray-500 text-xs">{song.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 mb-12">
          {[
            { label: 'Total Listening Time', value: '142 hrs', sub: 'This month' },
            { label: 'Playlists Created', value: '24', sub: 'All time' },
            { label: 'Liked Songs', value: '1,284', sub: 'Across genres' },
          ].map((stat, i) => (
            <div 
              key={i}
              className="bg-[#121212] border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-colors duration-200"
            >
              <p className="text-gray-500 text-xs uppercase tracking-wider mb-2">{stat.label}</p>
              <p className="text-white text-2xl font-bold mb-1">{stat.value}</p>
              <p className="text-gray-600 text-xs">{stat.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;