import React from 'react';

const CTA = () => {
    return (
        <section className="relative py-28 px-4 flex justify-center overflow-hidden bg-[#111418] dark:bg-[#05090e] text-white">
            <div className="absolute inset-0 z-0 bg-dot-pattern dark:bg-dot-pattern-dark bg-[length:24px_24px] opacity-10"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#111418] to-transparent opacity-80 z-0"></div>
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
            <div className="relative z-10 max-w-[800px] w-full flex flex-col items-center text-center gap-10 animate-fade-up">
                <h2 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight">Siap Untuk <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Go Digital?</span></h2>
                <p className="text-gray-400 text-lg max-w-[600px] leading-relaxed">
                    Jangan biarkan kompetitor mendahului Anda. Diskusikan proyek Anda hari ini dan dapatkan strategi digital gratis dari para ahli kami.
                </p>
                <div className="w-full flex justify-center">
                    <a
                        href="https://wa.me/6285755812348?text=Halo%20Kodeku,%20saya%20tertarik%20untuk%20diskusi%20proyek%20digital"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-primary hover:bg-blue-600 text-white px-10 py-4 rounded-xl font-bold transition-all shadow-lg shadow-primary/30 hover:shadow-primary/50 flex items-center gap-2 text-lg group"
                    >
                        Mulai Konsultasi Gratis
                        <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                    </a>
                </div>
                <div className="flex items-center gap-6 text-sm text-gray-500 mt-2">
                    <span className="flex items-center gap-2"><span className="material-symbols-outlined text-green-500 text-lg">check_circle</span> Gratis Konsultasi</span>
                    <span className="flex items-center gap-2"><span className="material-symbols-outlined text-green-500 text-lg">check_circle</span> Respon Cepat</span>
                </div>
            </div>
        </section>
    );
};

export default CTA;
