import React, { useEffect } from 'react';

const ProjectDetailModal = ({ project, isOpen, onClose }) => {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => {
            document.body.style.overflow = 'auto';
        }
    }, [isOpen]);

    if (!isOpen || !project) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md overflow-y-auto" role="dialog" aria-modal="true">
            <div className="bg-white dark:bg-slate-800 rounded-3xl w-full max-w-6xl shadow-2xl overflow-hidden relative flex flex-col my-auto max-h-[90vh] animate-fade-up">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-50 p-2 rounded-full bg-white/20 hover:bg-white/40 text-slate-900 dark:text-white transition-colors backdrop-blur-sm shadow-sm"
                >
                    <span className="material-symbols-outlined">close</span>
                </button>
                <div className="flex flex-col lg:flex-row h-full overflow-hidden">
                    <div className="lg:w-2/3 bg-slate-100 dark:bg-slate-900 overflow-y-auto custom-scrollbar">
                        <div className="w-full h-auto min-h-[400px] lg:h-[calc(100%-120px)] bg-cover bg-top" style={{ backgroundImage: `url("${project.image}")` }}></div>
                        <div className="flex p-6 gap-4 overflow-x-auto bg-white dark:bg-[#101922] border-t border-slate-100 dark:border-slate-800">
                            {/* Placeholder thumbnails based on the main image for now, as data is simplified */}
                            <div className="w-32 aspect-video rounded-xl bg-cover bg-center ring-2 ring-primary ring-offset-2 ring-offset-white dark:ring-offset-slate-900 cursor-pointer shrink-0 shadow-md" style={{ backgroundImage: `url("${project.image}")` }}></div>
                            <div className="w-32 aspect-video rounded-xl bg-cover bg-center cursor-pointer shrink-0 grayscale hover:grayscale-0 transition-all opacity-70 hover:opacity-100 hover:scale-105" style={{ backgroundImage: `url("${project.image}")` }}></div>
                        </div>
                    </div>
                    <div className="lg:w-1/3 p-8 lg:p-10 overflow-y-auto max-h-[60vh] lg:max-h-full bg-white dark:bg-slate-800">
                        <div className="mb-8">
                            <div className="flex items-center gap-3 mb-4">
                                <span className="px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary uppercase tracking-wider">{project.category}</span>
                                <span className="flex items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                                    <span className="material-symbols-outlined text-sm">local_mall</span> {project.industry}
                                </span>
                            </div>
                            <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-2 leading-tight">{project.title}</h2>
                            <p className="text-slate-500 dark:text-slate-400 font-medium">{project.date || 'Selesai: Desember 2023'}</p>
                        </div>
                        <div className="space-y-8">
                            <div>
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Teknologi</h4>
                                <div className="flex flex-wrap gap-2">
                                    {project.tech.map((tech, idx) => (
                                        <span key={idx} className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-md bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-300">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Tantangan & Solusi</h4>
                                <div className="space-y-4">
                                    <div>
                                        <h5 className="text-sm font-bold text-slate-900 dark:text-white mb-1">The Challenge</h5>
                                        <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                                            {project.challenge || 'Klien membutuhkan platform yang mampu menangani traffic tinggi sekaligus memberikan pengalaman user yang seamless.'}
                                        </p>
                                    </div>
                                    <div>
                                        <h5 className="text-sm font-bold text-slate-900 dark:text-white mb-1">Our Solution</h5>
                                        <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                                            {project.solution || 'Kami mengimplementasikan arsitektur modern untuk performa maksimal dan fitur interaktif yang ringan.'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-blue-50 dark:bg-slate-700/30 p-5 rounded-xl border border-blue-100 dark:border-slate-700 relative">
                                <span className="material-symbols-outlined absolute top-4 right-4 text-blue-200 text-4xl">format_quote</span>
                                <p className="italic text-slate-700 dark:text-slate-300 text-sm mb-4 relative z-10 font-medium">"Website baru kami meningkatkan konversi penjualan sebesar 150% dalam bulan pertama."</p>
                                <div className="flex items-center gap-3">
                                    <div className="size-8 rounded-full bg-slate-300 bg-cover bg-center" style={{ backgroundImage: `url("${project.image}")` }}></div>
                                    <div>
                                        <p className="text-xs font-bold text-slate-900 dark:text-white">John Doe</p>
                                        <p className="text-[10px] text-slate-500 uppercase tracking-wide">CEO, {project.title}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="pt-4">
                                <a className="flex w-full items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-primary/30" href="#">
                                    <span className="material-symbols-outlined">rocket_launch</span>
                                    Kunjungi Live Site
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectDetailModal;
