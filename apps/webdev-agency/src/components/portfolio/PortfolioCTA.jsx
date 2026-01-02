import React from 'react';
import { Link } from 'react-router-dom';

const PortfolioCTA = () => {
    return (
        <section className="py-24 bg-white dark:bg-[#101922] border-t border-slate-100 dark:border-slate-800 animate-fade-up" style={{ animationDelay: '0.3s', animationFillMode: 'both' }}>
            <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-6 tracking-[-0.02em]">Siap Mewujudkan Website Impian Anda?</h2>
                <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                    Diskusikan ide Anda bersama tim ahli kami. Kami siap membantu Anda membangun kehadiran digital yang kuat dan profesional.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="https://wa.me/6285755812348" target="_blank" rel="noopener noreferrer" className="inline-flex h-14 items-center justify-center rounded-full bg-primary px-8 text-base font-bold text-white shadow-xl shadow-primary/30 transition-all hover:bg-primary-dark hover:-translate-y-1">
                        Konsultasi Gratis
                    </a>
                    <Link to="/services" className="inline-flex h-14 items-center justify-center rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-transparent px-8 text-base font-bold text-slate-900 dark:text-white transition-all hover:bg-slate-50 dark:hover:bg-slate-800 hover:-translate-y-1">
                        Lihat Paket Harga
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default PortfolioCTA;
