import React from 'react';

const Testimonials = () => {
    return (
        <section className="py-24 bg-background-light dark:bg-[#0b1219] border-t border-gray-200 dark:border-gray-800">
            <div className="max-w-[1000px] mx-auto px-4 flex flex-col items-center gap-10 animate-fade-up">
                <div className="flex flex-col items-center gap-4 text-center">
                    <h2 className="text-primary text-sm font-bold uppercase tracking-wider">Testimoni</h2>
                    <h3 className="text-[#111418] dark:text-white text-3xl font-bold">Apa Kata Klien Kami?</h3>
                    <div className="flex p-1.5 bg-white dark:bg-gray-800 rounded-full mt-4 w-fit shadow-sm border border-gray-200 dark:border-gray-700">
                        <button className="px-6 py-2 rounded-full bg-primary text-white shadow-md text-sm font-bold transition-all">Video</button>
                        <button className="px-6 py-2 rounded-full bg-transparent text-sm font-medium text-gray-500 hover:text-gray-900 dark:hover:text-white transition-all">Text</button>
                    </div>
                </div>
                <div className="w-full relative">
                    <button className="absolute top-1/2 -left-4 md:-left-12 -translate-y-1/2 size-10 rounded-full bg-white dark:bg-gray-800 shadow-lg border border-gray-100 dark:border-gray-700 flex items-center justify-center text-gray-500 hover:text-primary z-10 transition-colors hidden md:flex">
                        <span className="material-symbols-outlined">chevron_left</span>
                    </button>
                    <button className="absolute top-1/2 -right-4 md:-right-12 -translate-y-1/2 size-10 rounded-full bg-white dark:bg-gray-800 shadow-lg border border-gray-100 dark:border-gray-700 flex items-center justify-center text-gray-500 hover:text-primary z-10 transition-colors hidden md:flex">
                        <span className="material-symbols-outlined">chevron_right</span>
                    </button>
                    <div className="w-full bg-white dark:bg-[#15202b] rounded-3xl p-6 md:p-10 flex flex-col md:flex-row gap-8 items-center border border-gray-100 dark:border-gray-800 shadow-xl">
                        <div className="w-full md:w-5/12 relative group cursor-pointer overflow-hidden rounded-2xl">
                            <div className="aspect-[4/3] relative">
                                <img alt="Client Video" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEyaWNulXsMs3hGWVC_2pINPjh9jaq6DYpEP_p8MncPnO0mXXh4a5PHVWN606Re6pi1S2-RMIt8TxN3x7fRGmN9afb9onovwamTXLW32w9FgPxPXf29QHubfuTUZUFxjkt9oUPJEPkDH7YoDbRdWrda7b1GtO5J44kQXVkXKI7hY-Ce9jD0oNXUGvXG6Edo1NVnx2t7acel89-KHxIjbAGU4lu63qf9__hmLgh2qouSZoG5XfhVjBbWbqMMkHd-x6PcPoANXDooLg" />
                                <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                                    <div className="size-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/50 group-hover:scale-110 transition-transform shadow-lg">
                                        <span className="material-symbols-outlined text-white text-4xl ml-1">play_arrow</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="w-full md:w-7/12 flex flex-col gap-6">
                            <div className="flex gap-1 text-yellow-400">
                                {[...Array(5)].map((_, i) => (
                                    <span key={i} className="material-symbols-outlined fill-current">star</span>
                                ))}
                            </div>
                            <blockquote className="text-xl md:text-2xl font-medium leading-relaxed text-[#111418] dark:text-white">
                                "Website baru kami tidak hanya terlihat fantastis, tetapi juga meningkatkan penjualan kami sebesar 200% dalam 3 bulan pertama. Tim Kodeku sangat responsif dan profesional."
                            </blockquote>
                            <div className="flex flex-col border-l-4 border-primary pl-4">
                                <cite className="not-italic font-bold text-lg text-[#111418] dark:text-white">Sarah Jenkins</cite>
                                <span className="text-sm text-gray-500">CEO, DiamondCorp</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-center gap-2 mt-8">
                        <div className="h-2 w-8 bg-primary rounded-full"></div>
                        <div className="h-2 w-2 bg-gray-300 dark:bg-gray-700 rounded-full hover:bg-primary/50 transition-colors cursor-pointer"></div>
                        <div className="h-2 w-2 bg-gray-300 dark:bg-gray-700 rounded-full hover:bg-primary/50 transition-colors cursor-pointer"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
