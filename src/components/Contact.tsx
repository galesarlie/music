import { useState, type FormEvent } from 'react';
import { 
  Mail, 
  MapPin, 
  Send, 
  MessageSquare, 
  CheckCircle2,
  ArrowUpRight
} from 'lucide-react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'support',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const contactCards = [
    {
      icon: Mail,
      title: 'Email Us',
      value: 'hello@sonic.fm',
      description: 'We reply within 24 hours',
      href: 'mailto:hello@sonic.fm',
      accent: '#3b82f6'
    },
    {
      icon: MapPin,
      title: 'Studio',
      value: 'Brooklyn, NY',
      description: 'Come vibe with us',
      href: '#',
      accent: '#ec4899'
    },
    {
      icon: MessageSquare,
      title: 'Community',
      value: 'Discord Server',
      description: 'Join 12K+ music lovers',
      href: '#',
      accent: '#8b5cf6'
    }
  ];

  return (
    <section className="bg-[#0a0a0a] py-20 lg:py-28">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#1db954] mb-4">
            Get in Touch
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-5">
            Let's make noise together.
          </h2>
          <p className="text-gray-500 text-base lg:text-lg max-w-2xl mx-auto leading-relaxed">
            Questions, feedback, or just want to talk music? We're all ears.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          
          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="bg-[#121212] border border-white/[0.06] rounded-2xl p-6 sm:p-8 lg:p-10">
              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-16 h-16 bg-[#1db954]/10 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-8 h-8 text-[#1db954]" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Message sent!</h3>
                  <p className="text-gray-500">We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2.5">
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        placeholder="Alex Chen"
                        className="w-full bg-[#0a0a0a] text-white placeholder-gray-600 rounded-xl px-4 py-3.5 text-sm border border-white/10 focus:border-[#1db954]/50 focus:outline-none focus:ring-1 focus:ring-[#1db954]/20 transition-all duration-200"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2.5">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        placeholder="alex@example.com"
                        className="w-full bg-[#0a0a0a] text-white placeholder-gray-600 rounded-xl px-4 py-3.5 text-sm border border-white/10 focus:border-[#1db954]/50 focus:outline-none focus:ring-1 focus:ring-[#1db954]/20 transition-all duration-200"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2.5">
                      Subject
                    </label>
                    <div className="relative">
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({...formData, subject: e.target.value})}
                        className="w-full bg-[#0a0a0a] text-white rounded-xl px-4 py-3.5 text-sm border border-white/10 focus:border-[#1db954]/50 focus:outline-none focus:ring-1 focus:ring-[#1db954]/20 transition-all duration-200 appearance-none cursor-pointer"
                      >
                        <option value="support">Support</option>
                        <option value="feedback">Feedback</option>
                        <option value="partnership">Partnership</option>
                        <option value="press">Press</option>
                        <option value="other">Other</option>
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                        <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2.5">
                      Message
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      placeholder="Tell us what's on your mind..."
                      className="w-full bg-[#0a0a0a] text-white placeholder-gray-600 rounded-xl px-4 py-3.5 text-sm border border-white/10 focus:border-[#1db954]/50 focus:outline-none focus:ring-1 focus:ring-[#1db954]/20 transition-all duration-200 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-white text-black font-bold text-sm px-8 py-3.5 rounded-full hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg"
                  >
                    <Send className="w-4 h-4" />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Info Cards + Status */}
          <div className="lg:col-span-2 space-y-4">
            {contactCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <a
                  key={index}
                  href={card.href}
                  className="group flex items-start gap-4 bg-[#121212] border border-white/[0.06] rounded-2xl p-6 hover:border-white/15 transition-all duration-300"
                >
                  <div 
                    className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${card.accent}15` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: card.accent }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-white font-semibold text-sm">{card.title}</h3>
                      <ArrowUpRight className="w-4 h-4 text-gray-600 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
                    </div>
                    <p className="text-white font-medium text-base mb-0.5">{card.value}</p>
                    <p className="text-gray-500 text-xs">{card.description}</p>
                  </div>
                </a>
              );
            })}

            {/* Status Badge */}
            <div className="bg-[#121212] border border-white/[0.06] rounded-2xl p-6 flex items-center gap-3">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1db954] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#1db954]"></span>
              </span>
              <div>
                <p className="text-white text-sm font-medium">All systems operational</p>
                <p className="text-gray-600 text-xs">Last checked: just now</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;