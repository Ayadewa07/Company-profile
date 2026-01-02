import React from 'react';

const PersonalData = () => {
    return (
        <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-6 shadow-sm border border-transparent dark:border-gray-800 reveal-element delay-600">
            <h3 className="text-lg font-bold leading-tight tracking-[-0.015em] pb-4 flex items-center gap-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary text-xs">4</span>
                Data Diri Anda
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-semibold text-[#111418] dark:text-gray-200">Nama Lengkap <span className="text-red-500">*</span></label>
                    <input className="h-12 rounded-lg border border-[#dbe0e6] dark:border-gray-700 bg-transparent px-4 text-sm text-[#111418] dark:text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-400" placeholder="Masukkan nama Anda" required type="text" />
                </div>
                <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-semibold text-[#111418] dark:text-gray-200">Nama Perusahaan</label>
                    <input className="h-12 rounded-lg border border-[#dbe0e6] dark:border-gray-700 bg-transparent px-4 text-sm text-[#111418] dark:text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-400" placeholder="Nama bisnis Anda (Opsional)" type="text" />
                </div>
                <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-semibold text-[#111418] dark:text-gray-200">Email <span className="text-red-500">*</span></label>
                    <input className="h-12 rounded-lg border border-[#dbe0e6] dark:border-gray-700 bg-transparent px-4 text-sm text-[#111418] dark:text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-400" placeholder="contoh@email.com" required type="email" />
                </div>
                <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-semibold text-[#111418] dark:text-gray-200">WhatsApp / Telepon <span className="text-red-500">*</span></label>
                    <input className="h-12 rounded-lg border border-[#dbe0e6] dark:border-gray-700 bg-transparent px-4 text-sm text-[#111418] dark:text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-400" placeholder="0812xxxx" required type="tel" />
                </div>
                <div className="flex flex-col gap-1.5 md:col-span-2">
                    <label className="text-sm font-semibold text-[#111418] dark:text-gray-200">Catatan Tambahan</label>
                    <textarea className="rounded-lg border border-[#dbe0e6] dark:border-gray-700 bg-transparent px-4 py-3 text-sm text-[#111418] dark:text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-400 resize-none" placeholder="Ceritakan lebih detail tentang kebutuhan website Anda..." rows="3"></textarea>
                </div>
            </div>
        </div>
    );
};

export default PersonalData;
