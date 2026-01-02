import React from 'react';

const StatsSection = () => {
    return (
        <section className="bg-white dark:bg-[#15202b] border-y border-[#f0f2f4] dark:border-gray-800 animate-fade-up delay-100">
            <div className="px-4 sm:px-10 lg:px-40 py-12 flex justify-center">
                <div className="w-full max-w-[960px]">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        <div className="flex flex-col gap-1 items-center md:items-start">
                            <p className="text-primary text-4xl font-black tracking-tight">5+</p>
                            <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Tahun Pengalaman</p>
                        </div>
                        <div className="flex flex-col gap-1 items-center md:items-start">
                            <p className="text-primary text-4xl font-black tracking-tight">100+</p>
                            <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Proyek Selesai</p>
                        </div>
                        <div className="flex flex-col gap-1 items-center md:items-start">
                            <p className="text-primary text-4xl font-black tracking-tight">15+</p>
                            <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Ahli Digital</p>
                        </div>
                        <div className="flex flex-col gap-1 items-center md:items-start">
                            <p className="text-primary text-4xl font-black tracking-tight">98%</p>
                            <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Klien Puas</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default StatsSection;
