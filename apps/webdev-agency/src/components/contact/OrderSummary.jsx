import React from 'react';

const OrderSummary = ({ type, features, timeline, totalPrice }) => {

    const typeLabel = {
        'corporate': 'Corporate',
        'ecommerce': 'E-Commerce',
        'landing': 'Landing Page',
        'custom': 'Custom',
    }[type] || '-';

    // Map feature IDs to readable Labels
    const featureLabels = {
        'seo': 'SEO Optimized',
        'cms': 'CMS (Admin)',
        'multilang': 'Multi-bahasa',
        'payment': 'Integrasi Payment',
        'chat': 'Fitur Chat',
        'analytics': 'Analitik'
    };

    const formatCurrency = (val) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);
    };

    return (
        <div className="w-full lg:w-[380px] flex-shrink-0 reveal-element delay-700">
            <div className="sticky top-28 flex flex-col gap-4">
                <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-6 shadow-lg border border-[#f0f2f4] dark:border-gray-700">
                    <h3 className="text-lg font-bold text-[#111418] dark:text-white mb-4">Estimasi Penawaran</h3>
                    <div className="space-y-4 mb-6">
                        <div className="flex justify-between items-start">
                            <div className="flex gap-2 text-sm text-gray-500 dark:text-gray-400">
                                <span className="material-symbols-outlined text-[20px]">domain</span>
                                <span>Tipe:</span>
                            </div>
                            <span className="text-sm font-bold text-right dark:text-gray-100">{typeLabel}</span>
                        </div>
                        <div className="flex justify-between items-start">
                            <div className="flex gap-2 text-sm text-gray-500 dark:text-gray-400">
                                <span className="material-symbols-outlined text-[20px]">checklist</span>
                                <span>Fitur:</span>
                            </div>
                            <div className="text-right flex flex-col">
                                {features.length > 0 ? (
                                    features.map(f => (
                                        <span key={f} className="text-sm font-medium dark:text-gray-200">{featureLabels[f]}</span>
                                    ))
                                ) : (
                                    <span className="text-sm text-gray-400">-</span>
                                )}
                            </div>
                        </div>
                        <div className="flex justify-between items-start">
                            <div className="flex gap-2 text-sm text-gray-500 dark:text-gray-400">
                                <span className="material-symbols-outlined text-[20px]">schedule</span>
                                <span>Timeline:</span>
                            </div>
                            <span className="text-sm font-bold text-right dark:text-gray-100">{timeline}</span>
                        </div>
                    </div>
                    <hr className="border-[#f0f2f4] dark:border-gray-700 mb-6" />
                    <div className="flex flex-col gap-1 mb-6">
                        <span className="text-sm text-gray-500 dark:text-gray-400">Estimasi Biaya</span>
                        <span className="text-3xl lg:text-4xl font-black text-primary tracking-tight">{formatCurrency(totalPrice)}</span>
                        <span className="text-xs text-gray-400 italic mt-1">*Harga bersifat estimasi, detail final setelah diskusi</span>
                    </div>
                    <div className="flex flex-col gap-3">
                        <a
                            href={`https://wa.me/6285755812348?text=Halo%20Kodeku,%20saya%20tertarik%20dengan%20estimasi:%0A%0A- Type:%20${typeLabel}%0A- Features:%20${features.map(f => featureLabels[f]).join(', ')}%0A- Timeline:%20${timeline}%0A%0AEstimasi:%20${formatCurrency(totalPrice)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] h-14 px-4 text-white text-base font-bold transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                        >
                            <img alt="WA" className="w-6 h-6 invert" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuR8-Lt1oRL6aMhd2OFpNum0qM8YGjkURkzIDm9tUelxd-xWpakv0a-Fj-6834LzfOQ7xtGrK8lffGLPxKeydPPkkZjQLQ5mLqzKUu_7cgjEz2tkDvkny5Lr45f2WrybG4Rrdrz9x8OE58Le6UCcG1-yFXVOaaQYC1ubCn2AVeQbo5_uKk65dh6529UkUYSWN8V1gP2y8aMzKcWS74Bn7z3ekFMV96kwO0E2pCacWL4LKQjk6JhxMy9OTXu1porDEoogj9pZ9ohpI" />
                            <span>Kirim via WhatsApp</span>
                        </a>
                        <a
                            href={`https://wa.me/6285755812348?text=Halo%20Kodeku,%20saya%20ingin%20tanya%20detail%20lebih%20lanjut%20tentang%20penawaran%20ini.`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex w-full items-center justify-center gap-2 rounded-lg bg-white border-2 border-gray-200 dark:bg-transparent dark:border-gray-600 hover:border-primary dark:hover:border-primary hover:text-primary dark:hover:text-primary h-14 px-4 text-[#111418] dark:text-white text-base font-bold transition-all"
                        >
                            <span className="material-symbols-outlined">chat</span>
                            <span>Tanya Detail Lainnya</span>
                        </a>
                    </div>
                </div>
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 flex items-start gap-3 border border-blue-100 dark:border-blue-900/30">
                    <span className="material-symbols-outlined text-primary mt-0.5">verified_user</span>
                    <div className="flex flex-col gap-1">
                        <p className="text-xs font-bold text-[#111418] dark:text-white">Garansi Kepuasan</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">Gratis maintenance 3 bulan dan panduan penggunaan website.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderSummary;
