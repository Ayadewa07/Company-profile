import React from 'react';

const Pricing = () => {
    return (
        <section className="px-4 md:px-10 py-16 flex justify-center bg-background-light dark:bg-background-dark">
            <div className="w-full max-w-[1200px] flex flex-col gap-12">
                <div className="text-center max-w-2xl mx-auto animate-fade-in-up">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#111418] dark:text-white mb-4">Pilihan Paket Terbaik</h2>
                    <p className="text-gray-600 dark:text-gray-400 font-body text-lg">Kami menyediakan berbagai opsi paket yang fleksibel, mulai dari landing page sederhana hingga sistem web yang kompleks.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div className="flex flex-col gap-6 rounded-2xl border border-[#dbe0e6] dark:border-gray-700 bg-white dark:bg-[#1a2632] p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group animate-fade-in-up delay-100">
                        <div className="flex flex-col gap-2">
                            <h3 className="text-[#111418] dark:text-white text-2xl font-bold">Starter</h3>
                            <p className="text-gray-500 dark:text-gray-400 text-sm font-body">Cocok untuk personal branding atau UMKM.</p>
                            <div className="mt-4 flex items-baseline gap-1 text-[#111418] dark:text-white">
                                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Mulai</span>
                                <span className="text-4xl font-black tracking-tight">700rb</span>
                            </div>
                            <span className="text-sm font-medium text-gray-500 dark:text-gray-400 -mt-1">per project</span>
                        </div>
                        <a href="https://wa.me/6285755812348?text=Halo%20Kodeku,%20saya%20tertarik%20paket%20Starter%20seharga%20700rb" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full h-12 rounded-lg bg-[#f0f2f4] dark:bg-gray-700 text-[#111418] dark:text-white font-bold hover:bg-primary hover:text-white dark:hover:bg-primary transition-all duration-300">
                            Pilih Paket
                        </a>
                        <div className="w-full h-px bg-gray-200 dark:bg-gray-700 my-2"></div>
                        <ul className="flex flex-col gap-4">
                            {[
                                "5 Halaman Website",
                                "Desain Responsif",
                                "SEO Basic Setup",
                                "Integrasi WhatsApp",
                                "Revisi 2x"
                            ].map((item, i) => (
                                <li key={i} className="flex gap-3 items-start text-gray-700 dark:text-gray-300 font-body text-sm">
                                    <span className="material-symbols-outlined text-primary text-[20px] shrink-0">check_circle</span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="flex flex-col gap-6 rounded-2xl border-2 border-primary bg-white dark:bg-[#1a2632] p-8 shadow-2xl relative overflow-hidden transform md:-translate-y-4 animate-fade-in-up delay-200 z-10">
                        <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-4 py-1.5 rounded-bl-xl">
                            POPULER
                        </div>
                        <div className="flex flex-col gap-2">
                            <h3 className="text-[#111418] dark:text-white text-2xl font-bold flex items-center gap-2">
                                Business
                                <span className="material-symbols-outlined text-primary text-2xl fill-1">verified</span>
                            </h3>
                            <p className="text-gray-500 dark:text-gray-400 text-sm font-body">Ideal untuk perusahaan berkembang & profesional.</p>
                            <div className="mt-4 flex items-baseline gap-1 text-[#111418] dark:text-white">
                                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Mulai</span>
                                <span className="text-4xl font-black tracking-tight">3.5jt</span>
                            </div>
                            <span className="text-sm font-medium text-gray-500 dark:text-gray-400 -mt-1">per project</span>
                        </div>
                        <a href="https://wa.me/6285755812348?text=Halo%20Kodeku,%20saya%20tertarik%20paket%20Business%20seharga%203.5jt" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full h-12 rounded-lg bg-primary text-white font-bold hover:bg-primary-dark transition-all duration-300 shadow-lg shadow-primary/30 hover:shadow-primary/50">
                            Pilih Paket
                        </a>
                        <div className="w-full h-px bg-gray-200 dark:bg-gray-700 my-2"></div>
                        <ul className="flex flex-col gap-4">
                            {[
                                "10 - 15 Halaman Website",
                                "CMS Admin Panel (Edit Sendiri)",
                                "SEO Advanced & Analytics",
                                "Gratis Domain & Hosting 1 Thn",
                                "Email Bisnis Profesional",
                                "Revisi 5x"
                            ].map((item, i) => (
                                <li key={i} className="flex gap-3 items-start text-[#111418] dark:text-white font-body text-sm font-medium">
                                    <span className="material-symbols-outlined text-primary text-[20px] shrink-0">check_circle</span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="flex flex-col gap-6 rounded-2xl border border-[#dbe0e6] dark:border-gray-700 bg-white dark:bg-[#1a2632] p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group animate-fade-in-up delay-300">
                        <div className="flex flex-col gap-2">
                            <h3 className="text-[#111418] dark:text-white text-2xl font-bold">Enterprise</h3>
                            <p className="text-gray-500 dark:text-gray-400 text-sm font-body">Untuk startup, e-commerce, atau sistem khusus.</p>
                            <div className="mt-4 flex items-baseline gap-1 text-[#111418] dark:text-white min-h-[40px]">
                                <span className="text-3xl font-black tracking-tight text-primary">Hubungi Kami</span>
                            </div>
                            <span className="text-sm font-medium text-gray-500 dark:text-gray-400 -mt-1">harga menyesuaikan</span>
                        </div>
                        <a href="https://wa.me/6285755812348?text=Halo%20Kodeku,%20saya%20ingin%20konsultasi%20paket%20Enterprise" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full h-12 rounded-lg bg-white dark:bg-transparent border-2 border-primary text-primary font-bold hover:bg-primary hover:text-white transition-all duration-300">
                            Hubungi Kami
                        </a>
                        <div className="w-full h-px bg-gray-200 dark:bg-gray-700 my-2"></div>
                        <ul className="flex flex-col gap-4">
                            {[
                                "Halaman Unlimited",
                                "Fitur Custom / Integrasi API",
                                "High Performance Server (VPS)",
                                "Prioritas Support 24/7",
                                "Revisi Unlimited"
                            ].map((item, i) => (
                                <li key={i} className="flex gap-3 items-start text-gray-700 dark:text-gray-300 font-body text-sm">
                                    <span className="material-symbols-outlined text-primary text-[20px] shrink-0">check_circle</span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Pricing;
