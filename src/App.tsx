import React, { useEffect, useState } from 'react';
import {
  Terminal,
  ChevronDown,
  Sparkles,
  Check,
  Flame,
  Layers,
  Smartphone,
  Zap,
  Palette,
  Heart,
  Code
} from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('frontend');
  const [activeFaq, setActiveFaq] = useState<string | null>(null);

  useEffect(() => {
    // Initialisation de Unicorn Studio
    const initUnicorn = () => {
      if (window.UnicornStudio) {
        window.UnicornStudio.init();
      } else {
        setTimeout(initUnicorn, 100);
      }
    };
    initUnicorn();

    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const toggleAccordion = (id: string) => {
    setActiveFaq(activeFaq === id ? null : id);
  };

  return (
    <div className="selection:bg-[#0A8F6A] selection:text-white overflow-x-hidden text-neutral-300 relative min-h-screen">
      {/* Background (component) added by Aura */}
      <div
        className="aura-background-component fixed top-0 w-full h-[50vh] md:h-screen -z-10 saturate-0 opacity-80"
        data-alpha-mask="80"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent, black 0%, black 80%, transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 0%, black 80%, transparent)'
        }}
      >
        <div className="aura-background-component top-0 w-full -z-10 absolute h-full">
          <div data-us-project="BqS5vTHVEpn6NiF0g8iJ" className="absolute w-full h-full left-0 top-0 -z-10"></div>
        </div>
      </div>

      {/* Ambient Background Layers */}
      <div className="ambient-light"></div>
      <div className="fixed inset-0 z-[-1] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay pointer-events-none"></div>

      {/* Header */}
      <header className="fixed top-0 w-full z-50 border-b border-white/5 bg-black/60 backdrop-blur-xl supports-[backdrop-filter]:bg-black/30">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative flex items-center justify-center w-6 h-6">
              <Terminal className="text-[#0A8F6A]" size={24} strokeWidth={1.5} />
            </div>
            <span className="font-semibold tracking-tighter text-white text-xs uppercase">
              Terminal Pro Ciel
            </span>
          </div>
          <nav className="hidden md:flex gap-8 text-[11px] font-medium tracking-wide uppercase text-neutral-500">
            <a href="#processus" className="hover:text-white transition-colors duration-300">
              Processus
            </a>
            <a href="#outils" className="hover:text-white transition-colors duration-300">
              Outils
            </a>
            <a href="#defis" className="hover:text-white transition-colors duration-300">
              Défis
            </a>
          </nav>
          <a href="#contact" className="hidden md:flex items-center justify-center px-4 py-1.5 bg-white/5 border border-white/10 text-white text-[11px] font-medium rounded hover:bg-white/10 hover:border-white/20 transition-all backdrop-blur-sm">
            Me Contacter
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="md:pt-48 md:pb-36 flex flex-col overflow-hidden text-center pt-32 pr-6 pb-24 pl-6 relative items-center">
        {/* Static content wrapper */}
        <div className="relative z-10 flex flex-col items-center">
          {/* Badge */}
          <div className="mb-8 px-4 py-2 glass-panel rounded-full">
            <span className="text-[10px] uppercase tracking-widest text-[#0A8F6A] font-medium">Projet Terminal Pro Ciel • Par CodeDoxys</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-medium text-white tracking-tighter mb-8 max-w-5xl mx-auto leading-[0.95] drop-shadow-2xl">
            Une Expérience
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-neutral-400 to-neutral-700">
              Hors du Commun.
            </span>
          </h1>

          <p className="text-neutral-400 text-sm md:text-base max-w-xl mx-auto mb-12 leading-relaxed font-light tracking-wide">
            Nous avons voulu créer quelque chose de différent. Un mood unique, une atmosphère immersive qui repousse les limites du design web traditionnel. Bienvenue dans notre univers.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto items-center justify-center">
            <a href="#outils" className="group isolate inline-flex cursor-pointer overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_8px_rgba(10,143,106,0.35)] rounded-full relative shadow-[0_8px_40px_rgba(10,143,106,0.25)] w-full sm:w-auto justify-center"
              style={{
                '--spread': '90deg',
                '--shimmer-color': 'rgba(255,255,255,0.6)',
                '--radius': '9999px',
                '--speed': '4s',
                '--cut': '1px',
                '--bg': 'rgba(255, 255, 255, 0.05)'
              } as React.CSSProperties}
            >
              <div className="absolute inset-0">
                <div className="absolute inset-[-200%] w-[400%] h-[400%] [animation:rotate-gradient_var(--speed)_linear_infinite]">
                  <div className="absolute inset-0 [background:conic-gradient(from_calc(270deg-(var(--spread)*0.5)),transparent_0,var(--shimmer-color)_var(--spread),transparent_var(--spread))]"></div>
                </div>
              </div>
              <div className="absolute rounded-full [background:var(--bg)] [inset:var(--cut)] backdrop-blur"></div>
              <div className="z-10 flex gap-2 sm:w-auto overflow-hidden text-xs uppercase font-semibold tracking-wider text-white w-full py-3.5 px-8 relative items-center justify-center" style={{ borderRadius: '9999px' }}>
                <div style={{ position: 'absolute', content: ' ', display: 'block', width: '200%', height: '200%', background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2), transparent)', animation: 'borderBeamRotation 4s infinite linear', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', pointerEvents: 'none' }}></div>
                <div style={{ position: 'absolute', inset: '1px', background: 'rgba(10, 143, 106, 0.9)', borderRadius: '9999px', backdropFilter: 'blur(8px)' }}></div>
                <span className="whitespace-nowrap relative z-10">Découvrir le Projet</span>
              </div>
            </a>
            <a href="#defis" className="flex items-center justify-center gap-2 px-8 py-3.5 glass-panel text-neutral-300 hover:text-white text-xs uppercase font-medium tracking-wider rounded-lg transition-colors w-full sm:w-auto group">
              Voir les Défis
              <ChevronDown className="w-3.5 h-3.5 text-neutral-500 group-hover:text-white transition-colors" />
            </a>
          </div>
        </div>

        <div className="mt-32 h-px w-full max-w-[200px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      </section>

      {/* Vision Section */}
      <section className="py-32 px-6 border-b border-white/5 relative z-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="reveal space-y-8">
            <h2 className="text-3xl md:text-4xl font-medium text-white tracking-tighter">
              Notre Vision Créative.
            </h2>
            <div className="space-y-8">
              <div className="flex items-start gap-5 group">
                <div className="w-0.5 h-12 bg-neutral-800 group-hover:bg-neutral-700 transition-colors mt-1"></div>
                <div>
                  <h4 className="text-white text-sm font-medium mb-2">
                    Sortir des Sentiers Battus
                  </h4>
                  <p className="text-neutral-500 text-sm font-light leading-relaxed">
                    Nous ne voulions pas créer un site classique. Notre objectif était de transporter le visiteur dans une expérience visuelle unique, avec une ambiance qui marque les esprits.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-5 group">
                <div className="w-0.5 h-12 bg-[#0A8F6A] shadow-[0_0_15px_rgba(10,143,106,0.5)] mt-1"></div>
                <div>
                  <h4 className="text-white text-sm font-medium mb-2">
                    Un Mood Immersif
                  </h4>
                  <p className="text-neutral-400 text-sm font-light leading-relaxed">
                    Chaque détail compte : les animations fluides, les effets de verre, les dégradés subtils. Nous avons voulu créer une atmosphère qui respire le professionnalisme et l'innovation.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel p-10 rounded-2xl relative overflow-hidden group reveal delay-100">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#0A8F6A]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <div className="absolute top-0 right-0 p-6 opacity-10">
              <Sparkles className="w-16 h-16 text-white" strokeWidth={1.5} />
            </div>
            <p className="text-xl md:text-2xl font-light text-neutral-200 leading-relaxed mb-8 relative z-10">
              "Le design n'est pas juste ce à quoi ça ressemble. Le design, c'est comment ça fonctionne et ce que ça fait ressentir."
            </p>
            <div className="flex items-center gap-3 relative z-10">
              <div className="w-6 h-px bg-[#0A8F6A]"></div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#0A8F6A] font-semibold">
                CodeDoxys — Créateurs
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-6 border-b border-white/5 relative bg-black/20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="glass-panel p-8 rounded-xl text-center reveal group hover:border-[#0A8F6A]/30 transition-all duration-500">
              <div className="text-4xl font-semibold text-white mb-3 tracking-tighter group-hover:text-[#0A8F6A] transition-colors">
                40h+
              </div>
              <div className="h-px w-8 bg-white/10 mx-auto my-4 group-hover:bg-[#0A8F6A]/50 transition-colors"></div>
              <p className="text-xs text-neutral-400 uppercase tracking-widest font-medium mb-2">
                Heures de Travail
              </p>
              <p className="text-[10px] text-neutral-500 leading-relaxed max-w-[180px] mx-auto">
                Des heures de passion investies dans ce projet.
              </p>
            </div>
            <div className="glass-panel p-8 rounded-xl text-center reveal delay-75 group hover:border-[#0A8F6A]/30 transition-all duration-500">
              <div className="text-4xl font-semibold text-white mb-3 tracking-tighter group-hover:text-[#0A8F6A] transition-colors">
                5+
              </div>
              <div className="h-px w-8 bg-white/10 mx-auto my-4 group-hover:bg-[#0A8F6A]/50 transition-colors"></div>
              <p className="text-xs text-neutral-400 uppercase tracking-widest font-medium mb-2">
                Technologies
              </p>
              <p className="text-[10px] text-neutral-500 leading-relaxed max-w-[180px] mx-auto">
                Différents outils combinés pour ce résultat.
              </p>
            </div>
            <div className="glass-panel p-8 rounded-xl text-center reveal delay-150 group hover:border-[#0A8F6A]/30 transition-all duration-500">
              <div className="text-4xl font-semibold text-white mb-3 tracking-tighter group-hover:text-[#0A8F6A] transition-colors">
                100%
              </div>
              <div className="h-px w-8 bg-white/10 mx-auto my-4 group-hover:bg-[#0A8F6A]/50 transition-colors"></div>
              <p className="text-xs text-neutral-400 uppercase tracking-widest font-medium mb-2">
                Responsive
              </p>
              <p className="text-[10px] text-neutral-500 leading-relaxed max-w-[180px] mx-auto">
                Optimisé pour tous les écrans.
              </p>
            </div>
            <div className="glass-panel p-8 rounded-xl text-center reveal delay-200 group hover:border-[#0A8F6A]/30 transition-all duration-500">
              <div className="text-4xl font-semibold text-white mb-3 tracking-tighter group-hover:text-[#0A8F6A] transition-colors">
                ∞
              </div>
              <div className="h-px w-8 bg-white/10 mx-auto my-4 group-hover:bg-[#0A8F6A]/50 transition-colors"></div>
              <p className="text-xs text-neutral-400 uppercase tracking-widest font-medium mb-2">
                Passion
              </p>
              <p className="text-[10px] text-neutral-500 leading-relaxed max-w-[180px] mx-auto">
                L'amour du code et du design.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Outils Section */}
      <section id="outils" className="py-32 px-6 relative">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-20 reveal">
            <h2 className="text-3xl font-medium text-white tracking-tight mb-4">
              Outils &amp; Technologies
            </h2>
            <p className="text-neutral-500 text-sm">
              Les technologies que nous avons utilisées pour créer cette expérience.
            </p>
          </div>

          <div className="w-full reveal delay-100">
            <div className="flex flex-col sm:flex-row justify-center mb-12">
              <div className="inline-flex bg-neutral-900/40 backdrop-blur-md p-1.5 rounded-full border border-white/5">
                <button
                  onClick={() => setActiveTab('frontend')}
                  className={`px-8 py-2.5 text-xs font-medium rounded-full transition-all duration-300 ${activeTab === 'frontend' ? 'bg-white/10 text-white shadow-lg border border-white/10' : 'text-neutral-500 hover:text-white hover:bg-white/5'}`}
                >
                  Frontend
                </button>
                <button
                  onClick={() => setActiveTab('design')}
                  className={`px-8 py-2.5 text-xs font-medium rounded-full transition-all duration-300 ${activeTab === 'design' ? 'bg-white/10 text-white shadow-lg border border-white/10' : 'text-neutral-500 hover:text-white hover:bg-white/5'}`}
                >
                  Design
                </button>
                <button
                  onClick={() => setActiveTab('autres')}
                  className={`px-8 py-2.5 text-xs font-medium rounded-full transition-all duration-300 ${activeTab === 'autres' ? 'bg-white/10 text-white shadow-lg border border-white/10' : 'text-neutral-500 hover:text-white hover:bg-white/5'}`}
                >
                  Autres
                </button>
              </div>
            </div>

            <div className={`tab-content ${activeTab === 'frontend' ? 'active' : ''}`}>
              <div className="glass-panel rounded-2xl p-8 md:p-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 pb-8 border-b border-white/5 relative z-10">
                  <div>
                    <h3 className="text-2xl font-medium text-white mb-2">
                      Technologies Frontend
                    </h3>
                    <p className="text-neutral-400 text-sm font-light">
                      Le cœur technique du projet.
                    </p>
                  </div>
                </div>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12 relative z-10">
                  <li className="flex items-start gap-4 text-sm text-neutral-300">
                    <div className="mt-0.5 p-0.5 rounded-full bg-[#0A8F6A]/20 text-[#0A8F6A]">
                      <Check className="w-3 h-3" />
                    </div>
                    <div>
                      <span className="font-medium text-white">HTML5</span>
                      <span className="font-light"> — Structure sémantique</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 text-sm text-neutral-300">
                    <div className="mt-0.5 p-0.5 rounded-full bg-[#0A8F6A]/20 text-[#0A8F6A]">
                      <Check className="w-3 h-3" />
                    </div>
                    <div>
                      <span className="font-medium text-white">Tailwind CSS</span>
                      <span className="font-light"> — Styling rapide et moderne</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 text-sm text-neutral-300">
                    <div className="mt-0.5 p-0.5 rounded-full bg-[#0A8F6A]/20 text-[#0A8F6A]">
                      <Check className="w-3 h-3" />
                    </div>
                    <div>
                      <span className="font-medium text-white">JavaScript/React</span>
                      <span className="font-light"> — Interactions et animations</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 text-sm text-neutral-300">
                    <div className="mt-0.5 p-0.5 rounded-full bg-[#0A8F6A]/20 text-[#0A8F6A]">
                      <Check className="w-3 h-3" />
                    </div>
                    <div>
                      <span className="font-medium text-white">Lucide Icons</span>
                      <span className="font-light"> — Icônes élégantes</span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className={`tab-content ${activeTab === 'design' ? 'active' : ''}`}>
              <div className="glass-panel rounded-2xl p-8 md:p-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#0A8F6A]/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 pb-8 border-b border-white/5 relative z-10">
                  <div>
                    <h3 className="text-2xl font-medium text-white mb-2">
                      Outils de Design
                    </h3>
                    <p className="text-neutral-400 text-sm font-light">
                      Pour créer l'identité visuelle.
                    </p>
                  </div>
                </div>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12 relative z-10">
                  <li className="flex items-start gap-4 text-sm text-neutral-300">
                    <div className="mt-0.5 p-0.5 rounded-full bg-[#0A8F6A]/20 text-[#0A8F6A]">
                      <Check className="w-3 h-3" />
                    </div>
                    <div>
                      <span className="font-medium text-white">Glassmorphism</span>
                      <span className="font-light"> — Effet de verre moderne</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 text-sm text-neutral-300">
                    <div className="mt-0.5 p-0.5 rounded-full bg-[#0A8F6A]/20 text-[#0A8F6A]">
                      <Check className="w-3 h-3" />
                    </div>
                    <div>
                      <span className="font-medium text-white">CSS Animations</span>
                      <span className="font-light"> — Transitions fluides</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 text-sm text-neutral-300">
                    <div className="mt-0.5 p-0.5 rounded-full bg-[#0A8F6A]/20 text-[#0A8F6A]">
                      <Check className="w-3 h-3" />
                    </div>
                    <div>
                      <span className="font-medium text-white">Google Fonts</span>
                      <span className="font-light"> — Inter &amp; Montserrat</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 text-sm text-neutral-300">
                    <div className="mt-0.5 p-0.5 rounded-full bg-[#0A8F6A]/20 text-[#0A8F6A]">
                      <Check className="w-3 h-3" />
                    </div>
                    <div>
                      <span className="font-medium text-white">Unicorn Studio</span>
                      <span className="font-light"> — Backgrounds animés</span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className={`tab-content ${activeTab === 'autres' ? 'active' : ''}`}>
              <div className="glass-panel rounded-2xl p-8 md:p-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 pb-8 border-b border-white/5 relative z-10">
                  <div>
                    <h3 className="text-2xl font-medium text-white mb-2">
                      Autres Ressources
                    </h3>
                    <p className="text-neutral-400 text-sm font-light">
                      Ce qui a rendu ce projet possible.
                    </p>
                  </div>
                </div>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12 relative z-10">
                  <li className="flex items-start gap-4 text-sm text-neutral-300">
                    <div className="mt-0.5 p-0.5 rounded-full bg-[#0A8F6A]/20 text-[#0A8F6A]">
                      <Check className="w-3 h-3" />
                    </div>
                    <div>
                      <span className="font-medium text-white">Claude AI</span>
                      <span className="font-light"> — Assistance au développement</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 text-sm text-neutral-300">
                    <div className="mt-0.5 p-0.5 rounded-full bg-[#0A8F6A]/20 text-[#0A8F6A]">
                      <Check className="w-3 h-3" />
                    </div>
                    <div>
                      <span className="font-medium text-white">Documentation MDN</span>
                      <span className="font-light"> — Référence technique</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 text-sm text-neutral-300">
                    <div className="mt-0.5 p-0.5 rounded-full bg-[#0A8F6A]/20 text-[#0A8F6A]">
                      <Check className="w-3 h-3" />
                    </div>
                    <div>
                      <span className="font-medium text-white">VS Code</span>
                      <span className="font-light"> — Éditeur de code</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 text-sm text-neutral-300">
                    <div className="mt-0.5 p-0.5 rounded-full bg-[#0A8F6A]/20 text-[#0A8F6A]">
                      <Check className="w-3 h-3" />
                    </div>
                    <div>
                      <span className="font-medium text-white">Inspiration Web</span>
                      <span className="font-light"> — Awwwards, Dribbble</span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Défis Section */}
      <section id="defis" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10 reveal">
            <div className="p-2 rounded bg-white/5 border border-white/10">
              <Flame className="w-4 h-4 text-[#0A8F6A]" />
            </div>
            <h2 className="text-2xl font-medium text-white tracking-tight">
              Défis Rencontrés
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="glass-panel p-8 rounded-xl hover:border-[#0A8F6A]/30 group transition-all duration-500 reveal">
              <div className="w-10 h-10 rounded-lg bg-[#0A8F6A]/10 flex items-center justify-center mb-6 text-[#0A8F6A] group-hover:scale-110 transition-transform duration-500">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-white font-medium mb-2">Glassmorphism</h3>
              <p className="text-xs text-neutral-400 mb-6 font-light leading-relaxed">
                Maîtriser l'effet de verre avec backdrop-filter tout en gardant de bonnes performances.
              </p>
              <span className="text-[10px] px-2 py-1 rounded border border-[#0A8F6A]/30 text-[#0A8F6A]">
                Résolu ✓
              </span>
            </div>

            <div className="glass-panel p-8 rounded-xl hover:border-white/20 group transition-all duration-500 reveal delay-75">
              <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center mb-6 text-neutral-300 group-hover:text-white group-hover:scale-110 transition-transform duration-500">
                <Smartphone className="w-5 h-5" />
              </div>
              <h3 className="text-white font-medium mb-2">Responsive</h3>
              <p className="text-xs text-neutral-400 mb-6 font-light leading-relaxed">
                Adapter le design complexe à tous les formats d'écran sans perdre l'essence visuelle.
              </p>
              <span className="text-[10px] px-2 py-1 rounded border border-[#0A8F6A]/30 text-[#0A8F6A]">
                Résolu ✓
              </span>
            </div>

            <div className="glass-panel p-8 rounded-xl hover:border-white/20 group transition-all duration-500 reveal delay-100">
              <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center mb-6 text-neutral-300 group-hover:text-white group-hover:scale-110 transition-transform duration-500">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-white font-medium mb-2">Animations</h3>
              <p className="text-xs text-neutral-400 mb-6 font-light leading-relaxed">
                Créer des animations fluides avec CSS sans impacter les performances du navigateur.
              </p>
              <span className="text-[10px] px-2 py-1 rounded border border-[#0A8F6A]/30 text-[#0A8F6A]">
                Résolu ✓
              </span>
            </div>

            <div className="glass-panel p-8 rounded-xl hover:border-white/20 group transition-all duration-500 reveal delay-150">
              <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center mb-6 text-neutral-300 group-hover:text-white group-hover:scale-110 transition-transform duration-500">
                <Palette className="w-5 h-5" />
              </div>
              <h3 className="text-white font-medium mb-2">Cohérence Visuelle</h3>
              <p className="text-xs text-neutral-400 mb-6 font-light leading-relaxed">
                Maintenir un mood unique et cohérent sur l'ensemble des sections du site.
              </p>
              <span className="text-[10px] px-2 py-1 rounded border border-[#0A8F6A]/30 text-[#0A8F6A]">
                Résolu ✓
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Processus Section */}
      <section id="processus" className="py-32 px-6 border-t border-white/5 bg-neutral-900/10 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-medium text-white tracking-tight mb-16 text-center reveal">
            Notre Processus Créatif
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative">
            <div className="hidden md:block absolute top-6 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent -z-10"></div>

            <div className="flex flex-col md:items-center md:text-center reveal">
              <div className="w-12 h-12 glass-panel rounded-full flex items-center justify-center text-sm font-bold text-white mb-6 z-10 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
                01
              </div>
              <h3 className="text-sm font-semibold text-white mb-2 uppercase tracking-wide">
                Inspiration
              </h3>
              <p className="text-xs text-neutral-500 leading-relaxed max-w-[200px]">
                Recherche d'inspirations sur Awwwards et Dribbble pour définir le mood.
              </p>
            </div>

            <div className="flex flex-col md:items-center md:text-center reveal delay-75">
              <div className="w-12 h-12 glass-panel rounded-full flex items-center justify-center text-sm font-bold text-white mb-6 z-10 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
                02
              </div>
              <h3 className="text-sm font-semibold text-white mb-2 uppercase tracking-wide">
                Structure
              </h3>
              <p className="text-xs text-neutral-500 leading-relaxed max-w-[200px]">
                Création de la structure HTML et mise en place des composants.
              </p>
            </div>

            <div className="flex flex-col md:items-center md:text-center reveal delay-150">
              <div className="w-12 h-12 bg-[#0A8F6A] rounded-full flex items-center justify-center text-sm font-bold text-white mb-6 z-10 shadow-[0_0_25px_rgba(10,143,106,0.4)] ring-4 ring-black/50">
                03
              </div>
              <h3 className="text-sm font-semibold text-white mb-2 uppercase tracking-wide">
                Styling
              </h3>
              <p className="text-xs text-neutral-500 leading-relaxed max-w-[200px]">
                Application du design avec Tailwind CSS et effets visuels.
              </p>
            </div>

            <div className="flex flex-col md:items-center md:text-center reveal delay-200">
              <div className="w-12 h-12 glass-panel rounded-full flex items-center justify-center text-sm font-bold text-white mb-6 z-10 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
                04
              </div>
              <h3 className="text-sm font-semibold text-white mb-2 uppercase tracking-wide">
                Polish
              </h3>
              <p className="text-xs text-neutral-500 leading-relaxed max-w-[200px]">
                Ajout des animations et optimisation finale.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 relative overflow-hidden">
        <div className="relative max-w-3xl mx-auto text-center reveal">
          <h2 className="text-4xl md:text-5xl font-medium text-white tracking-tighter mb-8">
            Merci d'avoir exploré ce projet.
          </h2>
          <p className="text-neutral-400 mb-16 text-sm font-light max-w-xl mx-auto leading-relaxed">
            Ce projet Terminal Pro Ciel représente des heures de travail, d'apprentissage et de passion. Nous espérons que vous avez apprécié l'expérience autant que nous avons aimé la créer.
          </p>

          <div className="glass-panel p-8 rounded-2xl mb-12">
            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#0A8F6A] to-[#065c45] flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-white">
                  C
                </div>
                <h3 className="text-white font-medium text-lg">CodeDoxys</h3>
                <p className="text-neutral-500 text-xs uppercase tracking-widest mt-1">Créateurs &amp; Développeurs</p>
              </div>
              <div className="h-px w-full md:h-16 md:w-px bg-white/10"></div>
              <div className="text-left space-y-3">
                <p className="text-sm text-neutral-300 font-light">
                  <span className="text-neutral-500">Projet :</span> Terminal Pro Ciel
                </p>
                <p className="text-sm text-neutral-300 font-light">
                  <span className="text-neutral-500">Contexte :</span> Projet scolaire / Personnel
                </p>
                <p className="text-sm text-neutral-300 font-light">
                  <span className="text-neutral-500">Objectif :</span> Créer une expérience unique
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center text-[10px] text-neutral-500 uppercase tracking-widest">
            <div className="flex items-center gap-2">
              <Heart className="w-3 h-3 text-[#0A8F6A]" />
              Fait avec passion
            </div>
            <div className="flex items-center gap-2">
              <Code className="w-3 h-3" />
              Code propre
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-3 h-3" />
              Design unique
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6 border-t border-white/5 bg-black/40">
        <div className="max-w-2xl mx-auto reveal">
          <h2 className="text-2xl font-medium text-white tracking-tight mb-12 text-center">
            Questions sur le Projet
          </h2>

          <div className="space-y-3">
            <div className="border border-white/5 rounded-lg bg-white/[0.02] overflow-hidden">
              <button
                onClick={() => toggleAccordion('faq1')}
                className="w-full flex items-center justify-between p-5 text-left text-sm font-medium text-white hover:bg-white/5 transition-colors"
              >
                Combien de temps a pris ce projet ?
                <ChevronDown className={`w-4 h-4 transition-transform text-neutral-500 ${activeFaq === 'faq1' ? 'rotate-180' : ''}`} />
              </button>
              <div className={`accordion-content ${activeFaq === 'faq1' ? 'open' : ''}`}>
                <div className="overflow-hidden">
                  <div className="p-5 pt-0 text-sm text-neutral-400 font-light leading-relaxed">
                    Ce projet a nécessité plus de 40 heures de travail réparties sur plusieurs semaines. Entre la recherche d'inspiration, le développement et les ajustements, chaque détail a été pensé pour créer cette expérience unique.
                  </div>
                </div>
              </div>
            </div>

            <div className="border border-white/5 rounded-lg bg-white/[0.02] overflow-hidden">
              <button
                onClick={() => toggleAccordion('faq2')}
                className="w-full flex items-center justify-between p-5 text-left text-sm font-medium text-white hover:bg-white/5 transition-colors"
              >
                Quel a été le plus grand défi ?
                <ChevronDown className={`w-4 h-4 transition-transform text-neutral-500 ${activeFaq === 'faq2' ? 'rotate-180' : ''}`} />
              </button>
              <div className={`accordion-content ${activeFaq === 'faq2' ? 'open' : ''}`}>
                <div className="overflow-hidden">
                  <div className="p-5 pt-0 text-sm text-neutral-400 font-light leading-relaxed">
                    Le plus grand défi a été de maîtriser les effets de glassmorphism tout en maintenant de bonnes performances. Les animations CSS complexes et l'adaptation responsive ont également demandé beaucoup d'itérations.
                  </div>
                </div>
              </div>
            </div>

            <div className="border border-white/5 rounded-lg bg-white/[0.02] overflow-hidden">
              <button
                onClick={() => toggleAccordion('faq3')}
                className="w-full flex items-center justify-between p-5 text-left text-sm font-medium text-white hover:bg-white/5 transition-colors"
              >
                Qu'avez-vous appris avec ce projet ?
                <ChevronDown className={`w-4 h-4 transition-transform text-neutral-500 ${activeFaq === 'faq3' ? 'rotate-180' : ''}`} />
              </button>
              <div className={`accordion-content ${activeFaq === 'faq3' ? 'open' : ''}`}>
                <div className="overflow-hidden">
                  <div className="p-5 pt-0 text-sm text-neutral-400 font-light leading-relaxed">
                    Nous avons énormément appris sur les techniques modernes de CSS comme backdrop-filter, les animations performantes, et l'importance de la cohérence visuelle. Ce projet nous a aussi permis de développer notre créativité et notre patience.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t border-white/5 text-center bg-black">
        <div className="flex items-center justify-center gap-2 mb-6">
          <Terminal className="w-5 h-5 text-[#0A8F6A]" strokeWidth={1.5} />
        </div>
        <p className="text-sm font-semibold text-white tracking-tight mb-2">
          TERMINAL PRO CIEL
        </p>
        <p className="text-[10px] text-neutral-600 mb-2">
          Un projet par CodeDoxys
        </p>
        <p className="text-[10px] text-neutral-700 mb-10">
          © 2024 — Tous droits réservés
        </p>

        <div className="flex justify-center gap-8 text-[10px] text-neutral-600 uppercase tracking-widest font-medium">
          <span className="text-neutral-500">Fait avec ❤️ et beaucoup de café</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
