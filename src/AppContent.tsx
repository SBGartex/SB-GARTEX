import React, { useEffect, useState } from 'react';
import { useLanguage } from './context/LanguageContext';
import { Globe, Menu, X, ChevronRight, Instagram, Linkedin, Mail, Lock } from 'lucide-react';
import Visualizer from './components/Visualizer';
import SketchTool from './components/SketchTool';
import AdminDashboard from './components/AdminDashboard';
import ContactForm from './components/ContactForm';
import { motion } from 'motion/react';
import { generateBasquiatArt } from './services/imageService';

export default function App() {
  const { language, setLanguage, t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState('home');
  const [heroImage, setHeroImage] = useState('https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=2000');
  
  // The logo provided by the user
  const logoUrl = "https://storage.googleapis.com/aistudio-user-uploads/77392031227/sb_gartex_logo.png"; // Placeholder for the actual uploaded image path

  const scrollToContact = () => {
    setActiveTab('home');
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  useEffect(() => {
    const loadArt = async () => {
      try {
        const art = await generateBasquiatArt();
        if (art) {
          setHeroImage(art);
        } else {
          // Fallback to a high-quality relevant image if generation fails
          setHeroImage('https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=2000');
        }
      } catch (error) {
        console.error("Failed to generate Basquiat art:", error);
        setHeroImage('https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=2000');
      }
    };
    loadArt();
  }, []);

  return (
    <div className="min-h-screen bg-navy-900 selection:bg-turquoise/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={logoUrl} alt="SB Gartex Logo" className="h-12 w-auto object-contain brightness-0 invert" referrerPolicy="no-referrer" />
          </div>

          <div className="hidden md:flex items-center gap-8">
            {['home', 'portfolio', 'visualizer', 'sketch', 'blog'].map((item) => (
              <button 
                key={item}
                onClick={() => setActiveTab(item)}
                className={`text-sm font-medium transition-colors hover:text-turquoise ${activeTab === item ? 'text-turquoise' : 'text-slate-400'}`}
              >
                {t(`nav.${item}`)}
              </button>
            ))}
            <div className="h-4 w-px bg-white/10" />
            <button 
              onClick={() => setActiveTab('admin')}
              className={`text-slate-400 hover:text-turquoise transition-colors ${activeTab === 'admin' ? 'text-turquoise' : ''}`}
            >
              <Lock size={18} />
            </button>
            <button 
              onClick={() => setLanguage(language === 'en' ? 'ko' : 'en')}
              className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white"
            >
              <Globe size={16} />
              {language.toUpperCase()}
            </button>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      <main className="pt-20">
        {activeTab === 'home' && (
          <>
            {/* Hero Section */}
            <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-b from-navy-900/40 via-navy-900/80 to-navy-900" />
                <img 
                  src={heroImage} 
                  className="w-full h-full object-cover opacity-60"
                  alt="Pop Art Style Sewing and Apparel Art"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  <span className="inline-block px-4 py-1 rounded-full bg-turquoise/10 text-turquoise text-xs font-bold tracking-widest uppercase mb-6 border border-turquoise/20">
                    Premium OEM/ODM Vendor
                  </span>
                  <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
                    {t('hero.title')}
                  </h1>
                  <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                    {t('hero.subtitle')}
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button className="btn-primary w-full sm:w-auto" onClick={() => setActiveTab('portfolio')}>
                      {t('hero.cta')}
                    </button>
                    <button 
                      onClick={scrollToContact}
                      className="btn-outline w-full sm:w-auto flex items-center justify-center gap-2"
                    >
                      Contact Us <ChevronRight size={18} />
                    </button>
                  </div>
                </motion.div>
              </div>
            </section>

            {/* Partners Section */}
            <section className="py-24 max-w-7xl mx-auto px-6">
              <div className="text-center mb-12">
                <h2 className="text-2xl font-bold text-white mb-2">Our Global Partners</h2>
                <p className="text-slate-400">Collaborating with the world's most prestigious brands</p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center opacity-50 hover:opacity-100 transition-opacity">
                {[
                  'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Logo_NIKE.svg/1200px-Logo_NIKE.svg.png',
                  'https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Adidas_Logo.svg/1200px-Adidas_Logo.svg.png',
                  'https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/H%26M-Logo.svg/1200px-H%26M-Logo.svg.png',
                  'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Zara_Logo.svg/1200px-Zara_Logo.svg.png',
                  'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Uniqlo_logo.svg/1200px-Uniqlo_logo.svg.png'
                ].map((logo, i) => (
                  <div key={i} className="flex justify-center">
                    <img src={logo} alt="Partner Logo" className="h-12 w-auto object-contain brightness-0 invert" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
            </section>

            {/* Contact Section */}
            <section className="py-24 px-6">
              <ContactForm />
            </section>
          </>
        )}

        {activeTab === 'visualizer' && (
          <section className="py-12 max-w-7xl mx-auto">
            <Visualizer />
          </section>
        )}

        {activeTab === 'sketch' && (
          <section className="py-12 max-w-7xl mx-auto">
            <SketchTool />
          </section>
        )}

        {activeTab === 'portfolio' && (
          <section className="py-24 max-w-7xl mx-auto px-6">
             <h2 className="text-4xl font-bold mb-12">Production Portfolio</h2>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { title: 'Premium Tech Hoodie', category: 'Activewear', img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800' },
                  { title: 'Performance T-Shirt', category: 'Sportswear', img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800' },
                  { title: 'Urban Cargo Pants', category: 'Streetwear', img: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&q=80&w=800' }
                ].map((item, i) => (
                  <div key={i} className="group relative overflow-hidden rounded-2xl aspect-[3/4]">
                    <img src={item.img} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-transparent opacity-80" />
                    <div className="absolute bottom-0 left-0 p-8">
                      <span className="text-turquoise text-xs font-bold uppercase tracking-widest">{item.category}</span>
                      <h3 className="text-xl font-bold mt-2">{item.title}</h3>
                    </div>
                  </div>
                ))}
             </div>
          </section>
        )}

        {activeTab === 'admin' && (
          <section className="py-12 max-w-7xl mx-auto px-6">
            <AdminDashboard />
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-navy-800 border-t border-white/5 py-20 mt-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <img src={logoUrl} alt="SB Gartex Logo" className="h-10 w-auto object-contain brightness-0 invert" referrerPolicy="no-referrer" />
            </div>
            <p className="text-slate-400 max-w-md mb-8">
              Leading the future of apparel manufacturing through innovation, sustainability, and technical excellence.
            </p>
            <div className="flex gap-4">
              <button className="w-10 h-10 rounded-full glass flex items-center justify-center text-slate-400 hover:text-turquoise transition-colors">
                <Instagram size={20} />
              </button>
              <button className="w-10 h-10 rounded-full glass flex items-center justify-center text-slate-400 hover:text-turquoise transition-colors">
                <Linkedin size={20} />
              </button>
              <button className="w-10 h-10 rounded-full glass flex items-center justify-center text-slate-400 hover:text-turquoise transition-colors">
                <Mail size={20} />
              </button>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><button onClick={() => setActiveTab('home')} className="hover:text-turquoise">Home</button></li>
              <li><button onClick={() => setActiveTab('portfolio')} className="hover:text-turquoise">Portfolio</button></li>
              <li><button onClick={() => setActiveTab('visualizer')} className="hover:text-turquoise">3D Visualizer</button></li>
              <li><button onClick={() => setActiveTab('sketch')} className="hover:text-turquoise">Sketch Tool</button></li>
              <li><button onClick={scrollToContact} className="hover:text-turquoise">Contact</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Contact</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li>Seoul, South Korea</li>
              <li>info@sbgartex.com</li>
              <li>+82 2-1234-5678</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/5 text-center text-slate-500 text-xs">
          © 2026 SB GARTEX. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
