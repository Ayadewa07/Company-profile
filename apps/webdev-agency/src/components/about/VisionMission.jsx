import React from 'react';

const VisionMission = () => {
    return (
        <section className="px-4 sm:px-10 lg:px-40 py-24 bg-background-light dark:bg-background-dark animate-fade-up delay-200">
            <div className="mx-auto w-full max-w-[960px] flex flex-col gap-12">
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="text-3xl font-bold text-[#111418] dark:text-white mb-4">Visi & Misi Kami</h2>
                    <p className="text-gray-600 dark:text-gray-300">Fondasi nilai yang menggerakkan setiap inovasi dan solusi yang kami ciptakan untuk masa depan digital Anda.</p>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="group relative overflow-hidden rounded-3xl bg-white dark:bg-[#15202b] p-8 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                        <div className="absolute -top-6 -right-6 p-8 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                            <span className="material-symbols-outlined text-[160px] text-primary">visibility</span>
                        </div>
                        <div className="relative z-10 flex flex-col gap-6">
                            <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                <span className="material-symbols-outlined text-3xl">visibility</span>
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-[#111418] dark:text-white mb-3">Visi</h3>
                                <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
                                    Menjadi mitra teknologi global terdepan yang mendefinisikan ulang masa depan digital melalui inovasi yang berdampak, berkelanjutan, dan solusi yang berpusat pada manusia.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="group relative overflow-hidden rounded-3xl bg-white dark:bg-[#15202b] p-8 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                        <div className="absolute -top-6 -right-6 p-8 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                            <span className="material-symbols-outlined text-[160px] text-primary">target</span>
                        </div>
                        <div className="relative z-10 flex flex-col gap-6">
                            <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                <span className="material-symbols-outlined text-3xl">rocket_launch</span>
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-[#111418] dark:text-white mb-3">Misi</h3>
                                <ul className="space-y-4 text-gray-600 dark:text-gray-300">
                                    <li className="flex items-start gap-3">
                                        <span className="material-symbols-outlined text-primary text-xl mt-1">check_circle</span>
                                        <span className="text-lg">Menghadirkan kode berkualitas tinggi yang handal dan scalable.</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="material-symbols-outlined text-primary text-xl mt-1">check_circle</span>
                                        <span className="text-lg">Membangun kemitraan jangka panjang berbasis kepercayaan.</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="material-symbols-outlined text-primary text-xl mt-1">check_circle</span>
                                        <span className="text-lg">Terus beradaptasi dengan tren teknologi mutakhir.</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VisionMission;
