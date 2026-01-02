import React from 'react';
import { Experience, Skill } from '../types';

interface CVTemplateProps {
  experiences: Experience[];
  skills: Skill[];
}

const CVTemplate: React.FC<CVTemplateProps> = ({ experiences, skills }) => {
  return (
    <div className="print-only bg-white text-[#1a1a1a] p-[10mm] max-w-[210mm] mx-auto min-h-[297mm] font-serif leading-relaxed box-border">
      
      {/* Header */}
      <header className="border-b border-gray-900 pb-8 mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-5xl font-bold uppercase tracking-tight mb-2 font-sans">Daniel Oyasor</h1>
          <p className="text-xl text-gray-600 font-sans tracking-wide uppercase">Frontend React Engineer</p>
        </div>
        <div className="text-right text-sm text-gray-600 space-y-1 font-sans">
          <p>oyasordaniel@gmail.com</p>
          <p>danieloyasor.dev</p>
          <p>Lagos, Nigeria</p>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-8">
        
        {/* Left Column (Main Content) */}
        <div className="col-span-8 space-y-8">
          
          {/* Summary */}
          <section>
            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4 font-sans">Profile</h2>
            <p className="text-base text-gray-800 leading-7">
              Passionate Creative Developer specializing in building high-performance, visually stunning web applications. 
              With a strong foundation in core web technologies and specialized expertise in the React ecosystem (React 18, Next.js), 
              I bridge the gap between design and engineering. I focus on delivering "Awwwards" quality user experiences 
              with clean, maintainable code.
            </p>
          </section>

          {/* Experience */}
          <section>
            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6 font-sans">Experience</h2>
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div key={index}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-bold text-lg text-gray-900">{exp.role}</h3>
                    <span className="text-xs font-bold bg-gray-100 px-2 py-1 rounded text-gray-600 font-sans">{exp.period}</span>
                  </div>
                  <div className="text-gray-600 font-medium text-sm mb-3 font-sans uppercase tracking-wide">{exp.company}</div>
                  <p className="text-sm text-gray-700 leading-6">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Projects (For CV context) */}
          <section>
            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6 font-sans">Selected Projects</h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-gray-900">Neon Finance Dashboard</h3>
                <p className="text-sm text-gray-700 mt-1">
                  High-frequency crypto analytics terminal engineered with React 18. Features a custom SVG charting engine, sub-millisecond data simulation via WebSockets, and a modular component architecture optimized for performance.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Maison Luxe E-Commerce</h3>
                <p className="text-sm text-gray-700 mt-1">
                  A minimalist, high-performance headless commerce experience. Utilizes React Context for complex global state management (cart/filtering), Tailwind for design system implementation, and micro-interactions for a premium user feel.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Editorial AI Studio</h3>
                <p className="text-sm text-gray-700 mt-1">
                   A distraction-free generative AI writing environment integrated with the Google Gemini API. Implements prompt engineering logic and a polymorphic UI that adapts to user-selected tone and length constraints.
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column (Sidebar) */}
        <div className="col-span-4 space-y-8 pl-8 border-l border-gray-100">
          
          {/* Skills */}
          <section>
            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6 font-sans">Skills</h2>
            
            <div className="mb-6">
              <h3 className="font-bold text-sm mb-2 font-sans">Frontend</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>React 18+</li>
                <li>TypeScript</li>
                <li>Next.js</li>
                <li>Tailwind CSS</li>
                <li>Framer Motion</li>
                <li>HTML5 & SCSS</li>
              </ul>
            </div>

            <div className="mb-6">
              <h3 className="font-bold text-sm mb-2 font-sans">Backend & Tools</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Node.js (Basic)</li>
                <li>WordPress / PHP</li>
                <li>Gemini API Integration</li>
                <li>Git & GitHub</li>
                <li>Figma</li>
              </ul>
            </div>
          </section>

          {/* Education */}
          <section>
            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6 font-sans">Education</h2>
            <div>
              <h3 className="font-bold text-sm">B.Sc Computer Science</h3>
              <p className="text-xs text-gray-600 mb-1">University of Lagos</p>
              <p className="text-xs text-gray-400">2018 — 2022</p>
            </div>
          </section>

          {/* Links */}
          <section>
            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6 font-sans">Connect</h2>
            <div className="text-sm text-gray-700 space-y-2">
              <a href="https://github.com/danieloyasor" className="block hover:underline">github.com/danieloyasor</a>
              <a href="https://linkedin.com/in/danieloyasor" className="block hover:underline">linkedin.com/in/danieloyasor</a>
              <a href="https://x.com/OyasorDaniel" className="block hover:underline">x.com/OyasorDaniel</a>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};

export default CVTemplate;