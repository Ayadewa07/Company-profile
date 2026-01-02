import React from 'react';

const PortfolioHero = () => {
    return (
        <section className="relative bg-background-light dark:bg-background-dark py-12 md:py-20 animate-fade-up">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-6 bg-cover bg-center bg-no-repeat rounded-3xl overflow-hidden min-h-[350px] relative items-center justify-center p-8 text-center shadow-lg"
                    style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.8)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAz4g26wdz_yAqUzQ06nfnsJp570U-cS7MoSoC8HYLarpyYq3n0qP9G2b-OxoikWefRCHT4MabWiM32xzbmeHuJGKqTz8ygkat8mHC6yeILs5AzyfWVnuaIgBXARkCWBtmvWdfaSND1MFtIt-3XmO6R2_NCClUkGQxp_8HNopqiSN1h0R3HSFv0MlSOpcB8JUpkfP6coU5WJJgFlFJnGCsTZRpeY7tGAMwaaxdwXbWo4JmNDLjmqEGP_DdnLtsqdxtBHAjq1PHMj78")` }}>
                    <div className="flex flex-col gap-3 relative z-10 max-w-3xl">
                        <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs font-bold tracking-wider uppercase mx-auto">Portofolio & Studi Kasus</span>
                        <h1 className="text-white text-4xl md:text-6xl font-black leading-tight tracking-[-0.033em]">
                            Karya Digital Terbaik
                        </h1>
                        <h2 className="text-slate-200 text-lg md:text-xl font-normal leading-relaxed max-w-2xl mx-auto">
                            Eksplorasi inovasi kami dalam membangun solusi digital dari E-commerce hingga Aplikasi Kustom untuk berbagai industri.
                        </h2>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PortfolioHero;
