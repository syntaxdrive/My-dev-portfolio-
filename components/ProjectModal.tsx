import React from 'react';
import { Project } from '../types';
import FinanceDashboard from './demos/FinanceDashboard';
import LuxeCommerce from './demos/LuxeCommerce';
import AIStudio from './demos/AIStudio';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  
  const renderDemo = () => {
    switch (project.id) {
      case 1: return <FinanceDashboard />;
      case 2: return <LuxeCommerce />;
      case 3: return <AIStudio />;
      default: return <div className="text-white">Demo not available</div>;
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8 no-print">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative w-full max-w-5xl h-[85vh] bg-neutral-900 border border-white/10 rounded-3xl shadow-2xl flex flex-col md:flex-row overflow-hidden animate-fade-in-up">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-50 bg-black/50 hover:bg-white hover:text-black text-white p-2 rounded-full backdrop-blur transition-all"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>

        {/* Info Sidebar (Left) */}
        <div className="w-full md:w-1/3 p-8 border-b md:border-b-0 md:border-r border-white/5 bg-neutral-900 overflow-y-auto">
          <div className="mb-6">
            <span className="text-primary text-xs font-bold uppercase tracking-widest">{project.category}</span>
            <h2 className="text-3xl font-display font-bold mt-2 mb-4 leading-tight">{project.title}</h2>
            <p className="text-gray-400 text-sm leading-relaxed">{project.description}</p>
          </div>

          <div className="mb-8">
            <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-3">Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t, i) => (
                <span key={i} className="text-xs text-gray-300 bg-white/5 border border-white/5 px-3 py-1.5 rounded-md">
                  {t}
                </span>
              ))}
            </div>
          </div>
          
          <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
            <p className="text-xs text-primary/80">
              ℹ️ <strong>Interactive Demo:</strong> The view on the right is a live, functional micro-app. Feel free to interact with it!
            </p>
          </div>
        </div>

        {/* Demo Area (Right) */}
        <div className="w-full md:w-2/3 bg-black relative overflow-hidden">
          {renderDemo()}
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;