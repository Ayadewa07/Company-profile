import React from 'react';

const ProjectCard = ({ project, onOpenModal }) => {
    return (
        <div className="group relative flex flex-col bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-2xl hover:scale-[1.02] transition-all duration-300">
            <div className="relative overflow-hidden aspect-[4/3]">
                <div className="absolute inset-0 bg-cover bg-top" style={{ backgroundImage: `url("${project.image}")` }}></div>
                <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-sm z-10">
                    <button
                        onClick={() => onOpenModal(project)}
                        className="flex items-center justify-center size-12 rounded-full bg-white text-primary hover:bg-primary hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300"
                        title="Lihat Detail"
                    >
                        <span className="material-symbols-outlined">visibility</span>
                    </button>
                </div>
                <div className="absolute top-4 right-4 z-20">
                    <span className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-primary text-xs font-bold px-3 py-1.5 rounded-full shadow-lg border border-white/20">
                        {project.category}
                    </span>
                </div>
            </div>
            <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase text-slate-400 tracking-wider flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">local_mall</span> {project.industry}
                    </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-slate-100 dark:border-slate-700/50">
                    {project.tech.map((tech, index) => (
                        <span key={index} className="text-[11px] font-medium bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-2.5 py-1 rounded-md">{tech}</span>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProjectCard;
