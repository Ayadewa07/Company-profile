import React from 'react';

const Stats = () => {
    return (
        <section className="py-16 bg-white dark:bg-[#15202b] border-y border-[#e5e7eb] dark:border-[#2a3441] animate-fade-up animation-delay-300">
            <div className="max-w-[1200px] mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x-0 md:divide-x divide-gray-100 dark:divide-gray-800">
                    {[
                        { value: "200+", label: "Klien Puas" },
                        { value: "350+", label: "Project Selesai" },
                        { value: "10+", label: "Tahun Pengalaman" },
                        { value: "4.9/5", label: "Rating Rata-rata" }
                    ].map((stat, index) => (
                        <div key={index} className="flex flex-col items-center text-center p-4 hover:-translate-y-1 transition-transform duration-300">
                            <span className="text-4xl md:text-5xl font-bold text-[#111418] dark:text-white mb-2 bg-gradient-to-br from-primary to-secondary bg-clip-text text-transparent">
                                {stat.value}
                            </span>
                            <p className="text-gray-600 dark:text-gray-300 font-semibold text-sm uppercase tracking-wider mt-1">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;
