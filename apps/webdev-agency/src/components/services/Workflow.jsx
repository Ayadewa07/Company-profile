import React from 'react';

const Workflow = () => {
    const steps = [
        { title: "1. Konsultasi", icon: "forum", desc: "Diskusi kebutuhan, tujuan bisnis, dan referensi desain." },
        { title: "2. Desain", icon: "design_services", desc: "Pembuatan mockup UI/UX dan persetujuan layout." },
        { title: "3. Development", icon: "code", desc: "Proses coding front-end, back-end, dan integrasi fitur." },
        { title: "4. Testing", icon: "bug_report", desc: "Uji coba fungsionalitas, kecepatan, dan responsivitas." },
        { title: "5. Launch", icon: "rocket_launch", desc: "Deploy ke server live, serah terima, dan training." }
    ];

    return (
        <section className="px-4 md:px-10 py-20 flex justify-center bg-white dark:bg-[#15202b]">
            <div className="w-full max-w-[1200px] flex flex-col items-center gap-16 animate-fade-in-up delay-200">
                <div className="text-center max-w-2xl">
                    <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">Workflow</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-[#111418] dark:text-white">Alur Kerja Kami</h2>
                    <p className="text-gray-500 dark:text-gray-400 font-body mt-4 text-lg">Proses transparan dan terstruktur untuk memastikan website Anda selesai tepat waktu dengan kualitas terbaik.</p>
                </div>
                <div className="w-full relative px-4">
                    <div className="hidden md:block absolute top-[28px] left-[10%] right-[10%] h-0.5 bg-gray-200 dark:bg-gray-700 z-0"></div>
                    <div className="relative z-10 grid grid-cols-1 md:grid-cols-5 gap-12 md:gap-4">
                        {steps.map((step, index) => (
                            <div key={index} className="flex flex-col items-center text-center gap-6 group">
                                <div className="relative">
                                    <div className="w-14 h-14 rounded-full bg-white dark:bg-[#202e3b] border-2 border-primary flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300 z-10 relative">
                                        <span className="material-symbols-outlined text-2xl">{step.icon}</span>
                                    </div>
                                    {index < steps.length - 1 && (
                                        <div className="md:hidden absolute top-14 left-1/2 -translate-x-1/2 w-0.5 h-12 bg-gray-200 dark:bg-gray-700"></div>
                                    )}
                                </div>
                                <div className="flex flex-col gap-2">
                                    <h4 className="text-lg font-bold text-[#111418] dark:text-white group-hover:text-primary transition-colors">{step.title}</h4>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 font-body px-2">{step.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Workflow;
