import React from 'react';

const CompanyStory = () => {
    return (
        <section className="px-4 sm:px-10 lg:px-40 py-24 bg-white dark:bg-[#15202b] border-y border-[#f0f2f4] dark:border-gray-800 animate-fade-up delay-300">
            <div className="mx-auto w-full max-w-[960px]">
                <div className="text-center mb-16">
                    <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full uppercase tracking-wider mb-4 inline-block">Company Story</span>
                    <h2 className="text-3xl font-bold text-[#111418] dark:text-white mb-4">Perjalanan Perusahaan</h2>
                    <p className="text-gray-600 dark:text-gray-300">Jejak langkah kami bertumbuh dari ide kecil menjadi agensi terpercaya.</p>
                </div>
                <div className="relative">
                    <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-gray-200 dark:bg-gray-700 md:-ml-[1px]"></div>
                    <div className="relative flex flex-col md:flex-row gap-8 mb-16 md:justify-between items-start group">
                        <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-white dark:bg-[#15202b] border-[4px] border-primary z-10 mt-1.5 shadow-[0_0_0_4px_rgba(19,127,236,0.2)]"></div>
                        <div className="ml-16 md:ml-0 md:w-[45%] md:text-right p-6 bg-background-light dark:bg-[#101922] rounded-2xl border border-transparent hover:border-primary/20 transition-all hover:shadow-lg">
                            <span className="inline-block px-3 py-1 bg-white dark:bg-white/10 text-primary text-xs font-bold rounded-full mb-3 shadow-sm">2018</span>
                            <h3 className="text-xl font-bold text-[#111418] dark:text-white mb-2">Awal Mula</h3>
                            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">DevStudio lahir dari sebuah garasi kecil dengan 2 founder. Fokus awal kami adalah membantu UMKM lokal memiliki website profesional.</p>
                        </div>
                        <div className="hidden md:block md:w-[45%]"></div>
                    </div>
                    <div className="relative flex flex-col md:flex-row gap-8 mb-16 md:justify-between items-start group">
                        <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-white dark:bg-[#15202b] border-[4px] border-gray-300 dark:border-gray-600 group-hover:border-primary transition-colors z-10 mt-1.5"></div>
                        <div className="hidden md:block md:w-[45%]"></div>
                        <div className="ml-16 md:ml-0 md:w-[45%] p-6 bg-background-light dark:bg-[#101922] rounded-2xl border border-transparent hover:border-primary/20 transition-all hover:shadow-lg">
                            <span className="inline-block px-3 py-1 bg-white dark:bg-white/10 text-primary text-xs font-bold rounded-full mb-3 shadow-sm">2020</span>
                            <h3 className="text-xl font-bold text-[#111418] dark:text-white mb-2">Ekspansi Tim & Layanan</h3>
                            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">Kami merekrut 15 talenta baru dan memperluas layanan ke pengembangan aplikasi mobile dan sistem ERP kompleks.</p>
                        </div>
                    </div>
                    <div className="relative flex flex-col md:flex-row gap-8 md:justify-between items-start group">
                        <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-white dark:bg-[#15202b] border-[4px] border-gray-300 dark:border-gray-600 group-hover:border-primary transition-colors z-10 mt-1.5"></div>
                        <div className="ml-16 md:ml-0 md:w-[45%] md:text-right p-6 bg-background-light dark:bg-[#101922] rounded-2xl border border-transparent hover:border-primary/20 transition-all hover:shadow-lg">
                            <span className="inline-block px-3 py-1 bg-white dark:bg-white/10 text-primary text-xs font-bold rounded-full mb-3 shadow-sm">2023 - Sekarang</span>
                            <h3 className="text-xl font-bold text-[#111418] dark:text-white mb-2">Go National & Awards</h3>
                            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">Dipercaya oleh berbagai korporasi nasional dan memenangkan penghargaan "Best Creative Tech Agency" tahun ini.</p>
                        </div>
                        <div className="hidden md:block md:w-[45%]"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CompanyStory;
