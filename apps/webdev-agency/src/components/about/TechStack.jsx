import React from 'react';

const TechStack = () => {
    return (
        <section className="py-24 px-4 sm:px-10 lg:px-40 bg-white dark:bg-[#15202b] border-t border-[#f0f2f4] dark:border-gray-800 animate-fade-up">
            <div className="mx-auto w-full max-w-[960px] flex flex-col gap-10">
                <div className="flex flex-col md:flex-row justify-between items-end gap-4 border-b border-gray-200 dark:border-gray-800 pb-6">
                    <div>
                        <h2 className="text-2xl font-bold text-[#111418] dark:text-white">Keahlian & Teknologi</h2>
                        <p className="text-gray-500 mt-2">Perangkat, teknologi, dan sertifikasi standar industri yang kami kuasai.</p>
                    </div>
                    <div className="flex gap-2 text-primary font-medium cursor-pointer hover:underline">
                        Lihat detail teknis <span className="material-symbols-outlined">arrow_forward</span>
                    </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {[
                        { name: "React", icon: "code", color: "#61DAFB", hoverClass: "group-hover:text-[#61DAFB]" },
                        { name: "Next.js", icon: "layers", color: "text-black dark:text-white", hoverClass: "group-hover:text-black dark:group-hover:text-white" },
                        { name: "Tailwind", icon: "style", color: "#38B2AC", hoverClass: "group-hover:text-[#38B2AC]" },
                        { name: "Laravel", icon: "php", color: "#FF2D20", hoverClass: "group-hover:text-[#FF2D20]" },
                        { name: "AWS", icon: "cloud", color: "#FF9900", hoverClass: "group-hover:text-[#FF9900]" },
                        { name: "Google", icon: "public", color: "#4285F4", hoverClass: "group-hover:text-[#4285F4]" },

                    ].map((tech, idx) => (
                        <div key={idx} className="h-24 flex flex-col gap-2 items-center justify-center bg-background-light dark:bg-[#101922] rounded-xl border border-gray-100 dark:border-gray-800 hover:border-primary/50 hover:bg-white dark:hover:bg-[#1a2632] hover:-translate-y-1 hover:shadow-md transition-all group cursor-default" title={tech.name}>
                            <span className={`material-symbols-outlined text-4xl text-gray-400 ${tech.hoverClass} transition-colors`}>{tech.icon}</span>
                            <span className="text-xs font-bold text-gray-500 group-hover:text-[#111418] dark:group-hover:text-white">{tech.name}</span>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default TechStack;
