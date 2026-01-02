import React from 'react';

const Features = ({ selectedFeatures, onChange }) => {
    const featuresList = [
        { id: 'seo', label: 'SEO Optimization', desc: 'Optimasi agar mudah ditemukan di Google' },
        { id: 'cms', label: 'CMS (Admin Panel)', desc: 'Kelola konten website sendiri dengan mudah' },
        { id: 'multilang', label: 'Multi-bahasa', desc: 'Dukungan Bahasa Indonesia & Inggris' },
        { id: 'payment', label: 'Integrasi Payment', desc: 'Pembayaran otomatis (Midtrans/Xendit)' },
        { id: 'chat', label: 'Fitur Chat / WA', desc: 'Tombol chat terapung untuk customer' },
        { id: 'analytics', label: 'Analitik & Tracking', desc: 'Google Analytics & Facebook Pixel' },
    ];

    const handleToggle = (id) => {
        if (selectedFeatures.includes(id)) {
            onChange(selectedFeatures.filter(f => f !== id));
        } else {
            onChange([...selectedFeatures, id]);
        }
    };

    return (
        <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-6 shadow-sm border border-transparent dark:border-gray-800 reveal-element delay-400">
            <h3 className="text-lg font-bold leading-tight tracking-[-0.015em] pb-4 flex items-center gap-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary text-xs">2</span>
                Pilih Fitur Tambahan
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {featuresList.map((feature) => (
                    <label key={feature.id} className={`flex items-center gap-3 p-3 rounded-lg border border-[#dbe0e6] dark:border-gray-700 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors ${selectedFeatures.includes(feature.id) ? 'border-primary bg-primary/5 dark:bg-primary/10' : ''}`}>
                        <input
                            type="checkbox"
                            name="features"
                            className="rounded border-gray-300 text-primary focus:ring-primary h-5 w-5"
                            checked={selectedFeatures.includes(feature.id)}
                            onChange={() => handleToggle(feature.id)}
                        />
                        <div className="flex flex-col">
                            <span className="text-sm font-medium text-[#111418] dark:text-gray-200">{feature.label}</span>
                            <span className="text-xs text-gray-500">{feature.desc}</span>
                        </div>
                    </label>
                ))}
            </div>
        </div>
    );
};

export default Features;
