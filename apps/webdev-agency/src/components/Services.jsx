import React from 'react';

const Services = () => {
    return (
        <section className="px-4 py-24 lg:px-20 bg-background-light dark:bg-[#0b1219]">
            <div className="max-w-[1200px] mx-auto flex flex-col gap-12">
                <div className="text-center max-w-3xl mx-auto animate-fade-up">
                    <h2 className="text-primary text-sm font-bold uppercase tracking-wider mb-3">Layanan Kami</h2>
                    <h3 className="text-[#111418] dark:text-white text-3xl md:text-4xl font-bold leading-tight mb-4">Solusi Digital Menyeluruh</h3>
                    <p className="text-gray-500 dark:text-gray-400 text-lg">Pilih paket layanan yang dirancang khusus untuk memenuhi kebutuhan skala dan target bisnis Anda.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="group relative flex flex-col gap-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#15202b] p-8 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-3 hover:border-primary animate-fade-up animation-delay-100">
                        <div className="size-16 rounded-2xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300 shadow-sm">
                            <span className="material-symbols-outlined text-3xl">storefront</span>
                        </div>
                        <div>
                            <h4 className="text-[#111418] dark:text-white text-2xl font-bold mb-3">Company Profile</h4>
                            <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-6 text-sm">Website profesional untuk membangun kredibilitas dan menampilkan informasi bisnis Anda secara elegan.</p>
                            <ul className="space-y-4 mb-8">
                                <li className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300"><span className="material-symbols-outlined text-green-500 text-xl">check_circle</span> 5 Halaman Responsif</li>
                                <li className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300"><span className="material-symbols-outlined text-green-500 text-xl">check_circle</span> SEO Basic Setup</li>
                                <li className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300"><span className="material-symbols-outlined text-green-500 text-xl">check_circle</span> Form Kontak & Maps</li>
                            </ul>
                            <a className="inline-flex items-center text-primary font-bold hover:gap-2 transition-all text-sm uppercase tracking-wide" href="https://wa.me/6285755812348?text=Halo%20Kodeku,%20saya%20ingin%20konsultasi%20paket%20Company%20Profile%20(Mulai%20Rp%203.000.000)" target="_blank" rel="noopener noreferrer">
                                Konsultasi Sekarang <span className="material-symbols-outlined text-lg ml-1">arrow_forward</span>
                            </a>
                        </div>
                    </div>

                    <div className="group relative flex flex-col gap-6 rounded-2xl border-2 border-primary bg-white dark:bg-[#15202b] p-8 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-3 relative overflow-hidden animate-fade-up animation-delay-200 scale-105 md:scale-105 z-10">
                        <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-4 py-1.5 rounded-bl-xl shadow-lg">MOST POPULAR</div>
                        <div className="size-16 rounded-2xl bg-primary flex items-center justify-center text-white transition-colors duration-300 shadow-lg shadow-primary/30">
                            <span className="material-symbols-outlined text-3xl">shopping_cart</span>
                        </div>
                        <div>
                            <h4 className="text-[#111418] dark:text-white text-2xl font-bold mb-3">E-Commerce Pro</h4>
                            <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-6 text-sm">Toko online lengkap dengan sistem pembayaran otomatis dan manajemen produk yang mudah.</p>
                            <ul className="space-y-4 mb-8">
                                <li className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300"><span className="material-symbols-outlined text-green-500 text-xl">check_circle</span> Unlimited Produk</li>
                                <li className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300"><span className="material-symbols-outlined text-green-500 text-xl">check_circle</span> Payment Gateway (QRIS/VA)</li>
                                <li className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300"><span className="material-symbols-outlined text-green-500 text-xl">check_circle</span> Sistem Ongkir Otomatis</li>
                            </ul>
                            <a className="inline-flex items-center text-white w-full justify-center bg-primary py-3 rounded-xl font-bold hover:bg-blue-600 transition-all text-sm uppercase tracking-wide shadow-lg shadow-primary/20" href="https://wa.me/6285755812348?text=Halo%20Kodeku,%20saya%20ingin%20ambil%20paket%20E-Commerce%20Pro%20seharga%20Rp%208.000.000" target="_blank" rel="noopener noreferrer">
                                Pilih Paket Ini
                            </a>
                        </div>
                    </div>

                    <div className="group relative flex flex-col gap-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#15202b] p-8 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-3 hover:border-primary animate-fade-up animation-delay-300">
                        <div className="size-16 rounded-2xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300 shadow-sm">
                            <span className="material-symbols-outlined text-3xl">rocket_launch</span>
                        </div>
                        <div>
                            <h4 className="text-[#111418] dark:text-white text-2xl font-bold mb-3">Custom Web App</h4>
                            <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-6 text-sm">Aplikasi web kompleks dengan fitur khusus sesuai kebutuhan operasional perusahaan Anda.</p>
                            <ul className="space-y-4 mb-8">
                                <li className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300"><span className="material-symbols-outlined text-green-500 text-xl">check_circle</span> Custom Complex Features</li>
                                <li className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300"><span className="material-symbols-outlined text-green-500 text-xl">check_circle</span> API Integration</li>
                                <li className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300"><span className="material-symbols-outlined text-green-500 text-xl">check_circle</span> High Security & Scalable</li>
                            </ul>
                            <a className="inline-flex items-center text-primary font-bold hover:gap-2 transition-all text-sm uppercase tracking-wide" href="https://wa.me/6285755812348?text=Halo%20Kodeku,%20saya%20ingin%20konsultasi%20Custom%20Web%20App" target="_blank" rel="noopener noreferrer">
                                Konsultasi Sekarang <span className="material-symbols-outlined text-lg ml-1">arrow_forward</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;
