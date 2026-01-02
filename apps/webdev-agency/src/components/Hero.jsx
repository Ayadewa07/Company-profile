import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section className="relative px-4 pt-16 pb-20 lg:px-20 lg:pt-28 lg:pb-32 flex justify-center overflow-hidden bg-[#0f172a]">
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-primary/20 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-secondary/20 rounded-full blur-[120px] animate-pulse animation-delay-400"></div>
                <div className="absolute top-[40%] left-[40%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[100px] animate-pulse animation-delay-200"></div>
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] opacity-20"></div>
            </div>
            <div className="flex flex-col max-w-[1280px] flex-1 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                    <div className="flex flex-col gap-8 lg:w-1/2 text-center lg:text-left animate-fade-up">
                        <div className="flex flex-col gap-6">
                            <div className="inline-flex w-fit mx-auto lg:mx-0 items-center gap-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md px-4 py-1.5 text-sm font-medium text-blue-300">
                                <span className="flex h-2 w-2 relative">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                                </span>
                                Partner Transformasi Digital #1
                            </div>
                            <h1 className="text-white text-5xl lg:text-7xl font-bold leading-[1.1] tracking-[-0.02em]">
                                Bangun Identitas <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-secondary text-glow">Digital</span> Bisnis Anda
                            </h1>
                            <p className="text-gray-400 text-lg lg:text-xl font-normal leading-relaxed max-w-xl mx-auto lg:mx-0">
                                Kami mengubah visi bisnis Anda menjadi website berkinerja tinggi. Desain memukau, teknologi terkini, dan strategi konversi yang terbukti.
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row flex-wrap gap-4 pt-2 justify-center lg:justify-start">
                            <a
                                href="https://wa.me/6285755812348"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex h-14 min-w-[180px] cursor-pointer items-center justify-center rounded-full bg-primary hover:bg-blue-600 text-white text-base font-bold transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-1"
                            >
                                Konsultasi Gratis
                                <span className="material-symbols-outlined ml-2 group-hover:translate-x-1 transition-transform">arrow_forward</span>
                            </a>
                            <Link
                                to="/portfolio"
                                className="group flex h-14 min-w-[180px] cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/5 backdrop-blur-sm hover:bg-white/10 text-white text-base font-bold transition-all hover:-translate-y-1"
                            >
                                <span className="mr-2 material-symbols-outlined text-xl group-hover:scale-110 transition-transform">layers</span>
                                Lihat Portofolio
                            </Link>
                        </div>

                    </div>
                    <div className="lg:w-1/2 w-full relative perspective-1000 group animate-fade-up animation-delay-200">
                        <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition duration-1000 animate-pulse"></div>
                        <div className="relative transform transition-transform duration-700 group-hover:rotate-y-2 group-hover:rotate-x-2 group-hover:scale-[1.02] animate-float">
                            <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-[#1e293b]">
                                <div className="h-10 bg-[#0f172a] border-b border-white/10 flex items-center px-4 gap-2">
                                    <div className="flex gap-1.5">
                                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                    </div>
                                    <div className="ml-4 flex-1 h-6 bg-white/5 rounded-md flex items-center justify-center text-[10px] text-gray-500 font-mono">
                                        <span className="material-symbols-outlined text-[12px] mr-1">lock</span> kodeku.com
                                    </div>
                                </div>
                                <img alt="3D Website Mockup" className="w-full object-cover opacity-90 hover:opacity-100 transition-opacity" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmhJEWjrLDanYGlhdXNT8YkxsoWCb6NovzpKPUAw5Iv5Fg4awBaDmS-tTAUKC0OV0v1RX-SrOTjh56KdQREdT_kPi82BoXDVSpoaDUCjQ1PGY1RteP9KVu4maBatRO9gHHH6_ZvBPbbm29A0ZbiW_kLekFp5XLsSS9XM5Ox151goAJLDBdJ9WIMdOtCEvZe1rRz-nMi7l34MUKPHY8qITIldEw9crkKFWm9ZAleG_rwOCn7zshxleThiVbRNDadB-F_Qi3dOcAOMU" />
                            </div>
                            <div className="absolute -bottom-6 -left-6 bg-white dark:bg-[#1e293b]/90 backdrop-blur-xl p-4 rounded-xl shadow-xl border border-white/10 animate-bounce" style={{ animationDuration: '4s' }}>
                                <div className="flex items-center gap-4">
                                    <div className="bg-green-100 dark:bg-green-500/20 p-2.5 rounded-lg text-green-600 dark:text-green-400">
                                        <span className="material-symbols-outlined">trending_up</span>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Conversion Rate</p>
                                        <p className="text-xl font-bold text-[#111418] dark:text-white">+125%</p>
                                    </div>
                                </div>
                            </div>
                            <div className="absolute -top-6 -right-6 bg-white dark:bg-[#1e293b]/90 backdrop-blur-xl p-4 rounded-xl shadow-xl border border-white/10 animate-bounce" style={{ animationDuration: '5s', animationDelay: '1s' }}>
                                <div className="flex items-center gap-4">
                                    <div className="bg-blue-100 dark:bg-blue-500/20 p-2.5 rounded-lg text-blue-600 dark:text-blue-400">
                                        <span className="material-symbols-outlined">speed</span>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Performance</p>
                                        <p className="text-xl font-bold text-[#111418] dark:text-white">99/100</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
