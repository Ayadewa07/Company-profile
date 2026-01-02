import React from 'react';

const FeatureDetails = () => {
    return (
        <section className="px-4 md:px-10 py-10 flex justify-center bg-background-light dark:bg-background-dark">
            <div className="w-full max-w-[1000px] flex flex-col gap-6 animate-fade-in-up delay-300">
                <div className="mb-2 text-center md:text-left">
                    <h2 className="text-[#111418] dark:text-white text-2xl font-bold">Detail Fitur per Paket</h2>
                    <p className="text-gray-500 dark:text-gray-400 text-sm font-body mt-2">Penjelasan mendalam mengenai spesifikasi teknis setiap paket.</p>
                </div>

                {[
                    {
                        title: "Detail Paket Starter",
                        icon: "rocket_launch",
                        color: "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300",
                        open: false,
                        items: [
                            { title: "Fast Loading Basic", icon: "speed", desc: "Optimasi gambar dan kode standar untuk kecepatan akses yang optimal bagi pengguna mobile." },
                            { title: "Mobile Responsive", icon: "smartphone", desc: "Tampilan menyesuaikan layar HP, Tablet, dan Desktop secara otomatis tanpa zoom." }
                        ]
                    },
                    {
                        title: "Detail Paket Business (Recommended)",
                        icon: "storefront",
                        color: "bg-primary/10 text-primary",
                        textColor: "text-primary",
                        open: true,
                        items: [
                            { title: "CMS User Friendly", icon: "edit_document", desc: "Dashboard admin intuitif. Anda bisa update berita, produk, dan galeri sendiri kapan saja tanpa bantuan programmer." },
                            { title: "Google Analytics", icon: "analytics", desc: "Data lengkap pengunjung website: asal negara, perangkat yang digunakan, hingga halaman paling populer." },
                            { title: "Weekly Backup", icon: "backup", desc: "Pencadangan data otomatis setiap minggu ke server terpisah untuk keamanan data maksimal." },
                            { title: "Live Chat Integration", icon: "forum", desc: "Tombol chat melayang yang terhubung langsung ke WhatsApp bisnis Anda atau aplikasi chat lain." }
                        ]
                    },
                    {
                        title: "Detail Paket Enterprise",
                        icon: "domain",
                        color: "bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400",
                        open: false,
                        items: [
                            { title: "Custom API Integration", icon: "api", desc: "Integrasi kompleks dengan sistem pihak ketiga seperti ERP, CRM Salesforce, atau Payment Gateway khusus." },
                            { title: "Dedicated Resources", icon: "dns", desc: "Server VPS private yang tidak dibagi dengan user lain untuk performa maksimal saat traffic spike." }
                        ]
                    }
                ].map((section, idx) => (
                    <details key={idx} className="group rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1a2632] overflow-hidden [&_summary::-webkit-details-marker]:hidden shadow-sm hover:shadow-md transition-shadow" open={section.open}>
                        <summary className="flex cursor-pointer items-center justify-between p-6 text-[#111418] dark:text-white font-bold hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors select-none">
                            <div className="flex items-center gap-4">
                                <div className={`p-3 rounded-full ${section.color}`}>
                                    <span className="material-symbols-outlined">{section.icon}</span>
                                </div>
                                <span className={`text-lg ${section.textColor || ''}`}>{section.title}</span>
                            </div>
                            <span className="material-symbols-outlined transition duration-300 group-open:-rotate-180">expand_more</span>
                        </summary>
                        <div className="p-6 pt-0 border-t border-gray-100 dark:border-gray-700/50">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                                {section.items.map((item, i) => (
                                    <div key={i} className="flex gap-4 p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                                        <span className="material-symbols-outlined text-primary text-3xl shrink-0">{item.icon}</span>
                                        <div>
                                            <h4 className="font-bold text-base dark:text-white">{item.title}</h4>
                                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 font-body">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </details>
                ))}
            </div>
        </section>
    );
};

export default FeatureDetails;
