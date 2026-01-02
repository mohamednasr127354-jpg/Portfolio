
import React, { useState, useEffect } from 'react';
import { 
  Code, 
  Layers, 
  Zap, 
  Github, 
  Facebook, 
  ExternalLink, 
  ArrowRight,
  Mail,
  ChevronRight,
  Send,
  Search,
  CheckCircle,
  Clock,
  TrendingUp,
  ShieldCheck,
  Rocket
} from 'lucide-react';
import { SiteContent } from './types';
import { DEFAULT_CONTENT, FB_LINK } from './constants';
import { translateContent } from './services/geminiService';
import { LanguageSwitcher } from './components/LanguageSwitcher';

const App: React.FC = () => {
  const [content, setContent] = useState<SiteContent>(DEFAULT_CONTENT);
  const [isTranslating, setIsTranslating] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  const [formData, setFormData] = useState({
    name: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Manage Page Direction (RTL for Arabic, LTR for others)
  useEffect(() => {
    // Simple check for Arabic/Hebrew script to toggle direction
    const isRtl = /[\u0600-\u06FF\u0590-\u05FF]/.test(content.hero.name);
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = isRtl ? 'ar' : 'en';
  }, [content]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) - 0.5,
        y: (e.clientY / window.innerHeight) - 0.5,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-up');
          entry.target.classList.remove('opacity-0');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [content]);

  const handleLanguageSelect = async (langName: string) => {
    setIsTranslating(true);
    try {
      const translated = await translateContent(langName, DEFAULT_CONTENT);
      setContent(translated);
    } catch (error) {
      console.error(error);
    } finally {
      setIsTranslating(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const fbId = "61558095912382";
    setTimeout(() => {
      window.open(`https://m.me/${fbId}`, '_blank');
      setIsSubmitting(false);
      setFormData({ name: '', subject: '', message: '' });
    }, 1000);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code': return <Code className="w-10 h-10 text-emerald-400" />;
      case 'Layers': return <Layers className="w-10 h-10 text-blue-400" />;
      case 'Zap': return <Zap className="w-10 h-10 text-yellow-400" />;
      case 'Search': return <Search className="w-10 h-10 text-purple-400" />;
      case 'CheckCircle': return <CheckCircle className="w-10 h-10 text-emerald-400" />;
      case 'Clock': return <Clock className="w-10 h-10 text-blue-400" />;
      case 'TrendingUp': return <TrendingUp className="w-10 h-10 text-orange-400" />;
      case 'ShieldCheck': return <ShieldCheck className="w-10 h-10 text-indigo-400" />;
      default: return <Code className="w-10 h-10 text-emerald-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-emerald-500/30 overflow-x-hidden">
      {/* Background Overlay */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(52,211,153,0.1)_0%,transparent_50%)] animate-pulse"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-[100] glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-2 group cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center font-bold text-white text-xl shadow-lg shadow-emerald-500/20 group-hover:rotate-12 transition-transform duration-500">
                MN
              </div>
              <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent hidden sm:block">
                Mohamed Nasr
              </span>
            </div>

            <div className="flex items-center gap-4">
              <LanguageSwitcher onLanguageSelect={handleLanguageSelect} isLoading={isTranslating} />
            </div>
          </div>
        </div>
      </nav>

      <main className="relative z-10 pt-20">
        {/* Hero Section */}
        <section id="home" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-4">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[140px] -z-10 transition-transform duration-1000 cubic-bezier(0.16, 1, 0.3, 1)" style={{ transform: `translate(${mousePosition.x * 35}px, ${mousePosition.y * 35}px)` }}></div>
          <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[140px] -z-10 transition-transform duration-1000 cubic-bezier(0.16, 1, 0.3, 1)" style={{ transform: `translate(${mousePosition.x * -20}px, ${mousePosition.y * -20}px)` }}></div>
          
          <div className="max-w-5xl mx-auto text-center space-y-8 relative">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full glass border border-emerald-500/20 text-emerald-400 text-sm font-medium animate-fade-up opacity-0">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              {content.hero.greeting}
            </div>
            
            <h1 className="text-5xl md:text-8xl font-extrabold tracking-tight animate-fade-up delay-100 opacity-0 leading-tight">
              <span className="block">{content.hero.name}</span>
              <span className="gradient-text mt-4 block leading-tight">{content.hero.title}</span>
            </h1>

            <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed animate-fade-up delay-200 opacity-0">
              {content.hero.description}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4 animate-fade-up delay-300 opacity-0">
              <a href={FB_LINK} target="_blank" rel="noopener noreferrer" className="group relative px-10 py-5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-2xl transition-all shadow-xl shadow-emerald-500/30 flex items-center gap-3 overflow-hidden active:scale-95">
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                <span className="relative z-10">{content.hero.cta}</span>
                <ArrowRight className="w-6 h-6 relative z-10 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-32 reveal opacity-0">
          <div className="max-w-4xl mx-auto px-4 text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold">{content.about.title}</h2>
            <p className="text-xl md:text-2xl text-slate-400 leading-relaxed font-light italic">
              "{content.about.description}"
            </p>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-32 bg-slate-900/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20 reveal opacity-0">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">{content.servicesTitle}</h2>
              <div className="w-32 h-1.5 bg-gradient-to-r from-emerald-400 to-blue-500 mx-auto rounded-full shadow-lg shadow-emerald-500/20"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {content.services.map((service, index) => (
                <div key={service.id} className={`group p-8 glass rounded-[2rem] border border-white/5 hover:border-emerald-500/30 transition-all hover:-translate-y-4 reveal opacity-0 delay-${(index + 1) * 100}`}>
                  <div className="mb-8 p-6 bg-slate-800/50 rounded-3xl w-fit group-hover:scale-110 group-hover:bg-emerald-500/10 transition-all duration-500 relative">
                    <div className="relative">{getIcon(service.icon)}</div>
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-white group-hover:text-emerald-400 transition-colors">{service.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Me Section */}
        <section className="py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20 reveal opacity-0">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">{content.whyChooseMeTitle}</h2>
              <div className="w-32 h-1.5 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {content.whyChooseMeItems.map((item, index) => (
                <div key={item.id} className={`p-8 glass rounded-[2rem] border border-white/5 reveal opacity-0 delay-${(index + 1) * 100} text-center`}>
                  <div className="mb-6 flex justify-center">{getIcon(item.icon)}</div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-slate-400 text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="space-y-10 reveal opacity-0">
                <h2 className="text-5xl md:text-8xl font-black leading-tight tracking-tighter">{content.contactTitle}</h2>
                <p className="text-2xl text-slate-400 leading-relaxed max-w-xl">{content.contactSubtitle}</p>
                <div className="grid grid-cols-1 gap-6 pt-6">
                  <a href={`mailto:${content.contactEmail}`} className="flex items-center gap-6 p-6 glass rounded-[2rem] border border-white/5 hover:border-emerald-500/20 transition-all group">
                    <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-slate-950 transition-all duration-500">
                      <Mail className="w-8 h-8" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-500 uppercase">{content.contactEmailLabel}</p>
                      <p className="text-xl font-bold break-all">{content.contactEmail}</p>
                    </div>
                  </a>

                  <a href={FB_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 p-6 glass rounded-[2rem] border border-white/5 hover:border-blue-500/20 transition-all group">
                    <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-all duration-500">
                      <Facebook className="w-8 h-8" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-500 uppercase">Facebook Messenger</p>
                      <p className="text-xl font-bold">Mohamed Nasr</p>
                    </div>
                  </a>
                </div>
              </div>

              <div className="relative reveal opacity-0 delay-300">
                <form onSubmit={handleFormSubmit} className="glass p-10 md:p-14 rounded-[3.5rem] border border-white/10 space-y-8 shadow-2xl relative">
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-slate-400 px-2 uppercase">{content.formLabels.name}</label>
                    <input required type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-slate-900/50 border-2 border-white/5 rounded-[1.5rem] px-8 py-5 focus:outline-none focus:border-emerald-500/50 transition-all text-lg" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-slate-400 px-2 uppercase">{content.formLabels.subject}</label>
                    <input required type="text" value={formData.subject} onChange={(e) => setFormData({...formData, subject: e.target.value})} className="w-full bg-slate-900/50 border-2 border-white/5 rounded-[1.5rem] px-8 py-5 focus:outline-none focus:border-emerald-500/50 transition-all text-lg" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-slate-400 px-2 uppercase">{content.formLabels.message}</label>
                    <textarea required rows={4} value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} className="w-full bg-slate-900/50 border-2 border-white/5 rounded-[1.5rem] px-8 py-5 focus:outline-none focus:border-emerald-500/50 transition-all resize-none text-lg"></textarea>
                  </div>
                  <button type="submit" disabled={isSubmitting} className="w-full group relative py-6 bg-gradient-to-r from-emerald-500 to-blue-600 hover:from-emerald-400 hover:to-blue-500 text-white font-black rounded-[1.5rem] transition-all shadow-2xl flex items-center justify-center gap-4 disabled:opacity-50">
                    {isSubmitting ? <span className="text-xl">...</span> : <><span className="text-xl">{content.formLabels.button}</span><Send className="w-6 h-6" /></>}
                  </button>
                  <p className="text-center text-sm text-slate-500 italic">{content.formLabels.messengerNote}</p>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-20 border-t border-white/5 bg-slate-950 relative z-10">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-6">
          <div className="flex items-center justify-center gap-4">
             <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center font-bold text-white">MN</div>
             <span className="text-xl font-bold">Mohamed Nasr</span>
          </div>
          <div className="flex flex-col gap-2">
            <a href={`mailto:${content.contactEmail}`} className="text-slate-400 hover:text-emerald-400 transition-colors text-sm">{content.contactEmail}</a>
            <p className="text-slate-500 text-sm font-medium">&copy; {new Date().getFullYear()} Mohamed Nasr. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
