import React from 'react';

const ServiceCTA = () => {
    return (
        <section className="px-4 md:px-10 py-20 flex justify-center bg-white dark:bg-[#15202b] border-t border-gray-100 dark:border-gray-800 animate-fade-in-up delay-400">
            <div className="w-full max-w-[1200px] flex flex-col md:flex-row items-center justify-between gap-8 rounded-3xl bg-primary p-10 md:p-16 text-center md:text-left relative overflow-hidden shadow-2xl">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "20px 20px" }}></div>
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                <div className="relative z-10 max-w-2xl">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Siap Membangun Website Impian Anda?</h2>
                    <p className="text-white/90 text-lg font-body leading-relaxed">Jangan ragu untuk berkonsultasi dengan tim ahli kami. Kami siap membantu menemukan solusi digital terbaik untuk bisnis Anda.</p>
                </div>
                <div className="relative z-10 flex gap-4 flex-col sm:flex-row">
                    <a href="https://wa.me/6285755812348" target="_blank" rel="noopener noreferrer" className="bg-white text-primary font-bold py-4 px-8 rounded-xl shadow-lg hover:bg-gray-50 hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center gap-2 justify-center">
                        <span className="material-symbols-outlined">chat</span>
                        Konsultasi via WhatsApp
                    </a>
                </div>
            </div>
        </section>
    );
};

export default ServiceCTA;
