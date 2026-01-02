import React, { useState, useEffect } from 'react';
import CVTemplate from './components/CVTemplate';
import AIChat from './components/AIChat';
import FinanceDashboard from './components/demos/FinanceDashboard';
import LuxeCommerce from './components/demos/LuxeCommerce';
import AIStudio from './components/demos/AIStudio';
import { Experience, Project, Skill, SocialPlatform } from './types';

// Constants and Data
const EXPERIENCE_DATA: Experience[] = [
  {
    role: "Frontend React Engineer",
    company: "Freelance / Contract",
    period: "2023 - Present",
    description: "Specializing in React 18+ and TypeScript. Building high-performance SPAs, implementing complex state management, and integrating AI APIs. Focusing on component reusability and pixel-perfect 'Awwwards' style UI implementation."
  },
  {
    role: "Web Developer (WordPress & Frontend)",
    company: "Digital Agency",
    period: "2021 - 2023",
    description: "Developed custom WordPress themes and plugins. Bridged the gap between design and code using HTML5, CSS3, and Vanilla JS. Optimized site performance and SEO for 20+ clients."
  }
];

const SKILLS_DATA: Skill[] = [
  { name: "React / React Native", level: 90, years: "1 Yr" },
  { name: "TypeScript", level: 85, years: "1 Yr" },
  { name: "HTML/CSS/JS", level: 95, years: "2+ Yrs" },
  { name: "WordPress/PHP", level: 80, years: "2 Yrs" },
  { name: "Tailwind CSS", level: 95, years: "1.5 Yrs" },
];

const PROJECTS_DATA: Project[] = [
  {
    id: 1,
    title: "Neon Finance Dashboard",
    category: "Fintech",
    image: "https://picsum.photos/seed/finance/800/600",
    description: "Professional crypto analytics terminal with SVG charting.",
    tech: ["React", "TypeScript", "Tailwind"]
  },
  {
    id: 2,
    title: "Luxe E-Commerce",
    category: "Retail",
    image: "https://picsum.photos/seed/fashion/800/600",
    description: "Minimalist fashion store with cart state management.",
    tech: ["Next.js", "Framer Motion", "Shopify API"]
  },
  {
    id: 3,
    title: "Editorial AI Studio",
    category: "SaaS",
    image: "https://picsum.photos/seed/tech/800/600",
    description: "Clean, distraction-free writing interface powered by Gemini.",
    tech: ["React", "Gemini API", "Node.js"]
  }
];

function App() {
  const [currentView, setCurrentView] = useState<string>('home');
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle Hash Change for "Page" Navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      setCurrentView(hash || 'home');
      window.scrollTo(0, 0);
    };

    // Set initial view
    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handlePrint = () => {
    window.print();
  };

  // Render the active project or the portfolio home
  if (currentView === 'project-1') return <FinanceDashboard />;
  if (currentView === 'project-2') return <LuxeCommerce />;
  if (currentView === 'project-3') return <AIStudio />;

  // Social Icons Helper
  const SocialIcon = ({ platform }: { platform: SocialPlatform }) => {
    switch (platform) {
      case SocialPlatform.Instagram:
        return <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>;
      case SocialPlatform.Twitter:
        return <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16z" /><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" /></svg>;
      case SocialPlatform.WhatsApp:
        return <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>;
      case SocialPlatform.Email:
        return <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>;
    }
  };

  return (
    <>
      <CVTemplate experiences={EXPERIENCE_DATA} skills={SKILLS_DATA} />

      <div className="no-print min-h-screen bg-neutral-950 text-white font-sans selection:bg-primary selection:text-black">
        
        {/* Navigation */}
        <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${isScrolled ? 'py-4 bg-black/80 backdrop-blur-md border-b border-white/5' : 'py-8'}`}>
          <div className="container mx-auto px-6 flex justify-between items-center">
            <a href="#" className="font-display text-2xl font-bold tracking-tighter">
              DO<span className="text-primary">.</span>
            </a>
            
            <div className="flex items-center gap-6">
              <a href="#work" className="hidden md:block text-sm text-gray-400 hover:text-white transition-colors">Work</a>
              <a href="#about" className="hidden md:block text-sm text-gray-400 hover:text-white transition-colors">About</a>
              <button 
                onClick={handlePrint}
                className="flex items-center gap-2 border border-white/20 px-4 py-2 rounded-full text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300"
              >
                <span>Export CV</span>
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
              </button>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <header className="relative pt-48 pb-32 px-6 overflow-hidden">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-secondary/20 rounded-full blur-[100px] pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>

          <div className="container mx-auto max-w-6xl relative z-10">
            <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-bold leading-[0.9] tracking-tighter mb-8">
              Creative<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-gray-600">Frontend</span><br />
              <span className="text-primary">Engineer</span>
            </h1>
            
            <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-12 mt-16">
              <div className="max-w-md">
                <p className="text-gray-400 text-lg leading-relaxed">
                  I'm <strong className="text-white">Daniel Oyasor</strong>. A React specialist crafting award-winning digital experiences. 
                  Merging 2+ years of foundational web expertise with modern frontend architecture.
                </p>
              </div>
              
              <div className="flex gap-4">
                <a href="https://www.instagram.com/oyasordaniel25?igsh=cm42ZHJlZHNobHM=" target="_blank" rel="noreferrer" className="p-3 border border-white/10 rounded-full hover:bg-white hover:text-black transition-colors">
                  <SocialIcon platform={SocialPlatform.Instagram} />
                </a>
                <a href="https://x.com/OyasorDaniel" target="_blank" rel="noreferrer" className="p-3 border border-white/10 rounded-full hover:bg-white hover:text-black transition-colors">
                  <SocialIcon platform={SocialPlatform.Twitter} />
                </a>
                <a href="https://wa.me/qr/SDKR3534D4T6K1" target="_blank" rel="noreferrer" className="p-3 border border-white/10 rounded-full hover:bg-white hover:text-black transition-colors">
                  <SocialIcon platform={SocialPlatform.WhatsApp} />
                </a>
                <a href="mailto:oyasordaniel@gmail.com" className="p-3 border border-white/10 rounded-full hover:bg-white hover:text-black transition-colors">
                  <SocialIcon platform={SocialPlatform.Email} />
                </a>
              </div>
            </div>
          </div>
        </header>

        {/* Marquee Separator */}
        <div className="w-full bg-primary overflow-hidden py-3 mb-24 rotate-1 scale-105">
          <div className="whitespace-nowrap animate-marquee">
            <span className="text-black font-display font-bold text-xl mx-4">REACT 18+</span>
            <span className="text-black font-display font-bold text-xl mx-4">•</span>
            <span className="text-black font-display font-bold text-xl mx-4">TYPESCRIPT</span>
            <span className="text-black font-display font-bold text-xl mx-4">•</span>
            <span className="text-black font-display font-bold text-xl mx-4">NEXT.JS</span>
            <span className="text-black font-display font-bold text-xl mx-4">•</span>
            <span className="text-black font-display font-bold text-xl mx-4">TAILWIND</span>
            <span className="text-black font-display font-bold text-xl mx-4">•</span>
            <span className="text-black font-display font-bold text-xl mx-4">WORDPRESS</span>
            <span className="text-black font-display font-bold text-xl mx-4">•</span>
          </div>
        </div>

        {/* Work Section */}
        <section id="work" className="container mx-auto px-6 py-24">
          <div className="flex items-end justify-between mb-16">
            <h2 className="font-display text-5xl md:text-7xl font-bold">Selected<br/>Work</h2>
            <span className="text-gray-500 hidden md:inline-block">2021 — 2024</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS_DATA.map((project) => (
              <a 
                href={`#project-${project.id}`}
                key={project.id} 
                className="group cursor-pointer block"
              >
                <div className="relative overflow-hidden rounded-2xl aspect-[4/3] mb-6 border border-white/5">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
                  {/* View Project Button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20">
                    <span className="bg-white text-black px-6 py-3 rounded-full font-bold uppercase tracking-widest text-xs transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      Launch App
                    </span>
                  </div>
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute top-4 right-4 z-20 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium border border-white/10">
                    {project.category}
                  </div>
                </div>
                <h3 className="text-2xl font-display font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-3">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t, i) => (
                    <span key={i} className="text-xs text-gray-500 border border-white/10 px-2 py-1 rounded">{t}</span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* About & Skills Bento Grid */}
        <section id="about" className="container mx-auto px-6 py-24">
           <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Bio */}
              <div className="lg:col-span-8 bg-neutral-900/50 border border-white/5 rounded-3xl p-10 flex flex-col justify-between">
                <div>
                   <h2 className="font-display text-4xl font-bold mb-6">Experience</h2>
                   <div className="space-y-8">
                      {EXPERIENCE_DATA.map((exp, i) => (
                        <div key={i} className="border-l-2 border-primary/30 pl-6 relative">
                          <div className="absolute w-3 h-3 bg-primary rounded-full -left-[7px] top-1.5"></div>
                          <h4 className="text-xl font-bold text-white">{exp.role}</h4>
                          <p className="text-primary text-sm mb-2">{exp.company} • {exp.period}</p>
                          <p className="text-gray-400 text-sm leading-relaxed max-w-lg">{exp.description}</p>
                        </div>
                      ))}
                   </div>
                </div>
              </div>

              {/* Stack */}
              <div className="lg:col-span-4 bg-gradient-to-br from-neutral-900 to-neutral-900/50 border border-white/5 rounded-3xl p-10">
                 <h2 className="font-display text-3xl font-bold mb-6">Tech Stack</h2>
                 <div className="space-y-4">
                    {SKILLS_DATA.map((skill, i) => (
                      <div key={i}>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm font-medium">{skill.name}</span>
                          <span className="text-xs text-gray-400">{skill.years}</span>
                        </div>
                        <div className="w-full bg-white/5 rounded-full h-1.5">
                          <div className="bg-primary h-1.5 rounded-full" style={{ width: `${skill.level}%` }}></div>
                        </div>
                      </div>
                    ))}
                 </div>
              </div>

              {/* Contact CTA */}
              <div className="lg:col-span-12 bg-primary rounded-3xl p-12 md:p-24 text-center relative overflow-hidden group">
                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                 <div className="relative z-10">
                   <h2 className="font-display text-4xl md:text-6xl text-black font-bold mb-8 leading-tight">
                     Have a project in mind?<br/>Let's build something great.
                   </h2>
                   <div className="flex flex-col sm:flex-row gap-4 justify-center">
                     <a href="mailto:oyasordaniel@gmail.com" className="bg-black text-white px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform">
                       oyasordaniel@gmail.com
                     </a>
                     <button onClick={handlePrint} className="bg-transparent border-2 border-black text-black px-8 py-4 rounded-full font-bold hover:bg-black hover:text-white transition-colors">
                       Download CV
                     </button>
                   </div>
                 </div>
              </div>
           </div>
        </section>

        {/* Footer */}
        <footer className="container mx-auto px-6 py-12 border-t border-white/5 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Daniel Oyasor. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="https://www.instagram.com/oyasordaniel25?igsh=cm42ZHJlZHNobHM=" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">Instagram</a>
            <a href="https://x.com/OyasorDaniel" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">Twitter (X)</a>
            <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
          </div>
        </footer>

        <AIChat />
      </div>
    </>
  );
}

export default App;