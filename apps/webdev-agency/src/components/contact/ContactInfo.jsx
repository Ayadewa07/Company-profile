import React from 'react';

const ContactInfo = () => {
    return (
        <div className="mt-16 w-full max-w-[1280px] mx-auto reveal-element delay-700">
            <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-transparent dark:border-gray-800 p-8 lg:p-12">
                <div className="text-center mb-12">
                    <span className="text-primary font-bold tracking-wider text-sm uppercase mb-2 block">Kontak & Dukungan</span>
                    <h2 className="text-3xl font-bold text-[#111418] dark:text-white mb-4">Hubungi Tim Kami</h2>
                    <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
                        Siap memulai proyek website Anda? Hubungi kami melalui salah satu saluran di bawah ini untuk konsultasi gratis.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                    <div className="flex flex-col items-center p-6 rounded-xl border border-[#dbe0e6] dark:border-gray-700 bg-white dark:bg-gray-800/50 hover:border-primary dark:hover:border-primary transition-all hover:shadow-md group cursor-default">
                        <div className="w-14 h-14 rounded-full bg-blue-50 dark:bg-blue-900/20 text-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                            <span className="material-symbols-outlined text-3xl">mail</span>
                        </div>
                        <h4 className="font-bold text-lg text-[#111418] dark:text-white mb-2">Email</h4>
                        <a className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary transition-colors font-medium" href="mailto:info@kodeku.com">info@kodeku.com</a>
                    </div>
                    <div className="flex flex-col items-center p-6 rounded-xl border border-[#dbe0e6] dark:border-gray-700 bg-white dark:bg-gray-800/50 hover:border-primary dark:hover:border-primary transition-all hover:shadow-md group cursor-default">
                        <div className="w-14 h-14 rounded-full bg-blue-50 dark:bg-blue-900/20 text-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                            <span className="material-symbols-outlined text-3xl">call</span>
                        </div>
                        <h4 className="font-bold text-lg text-[#111418] dark:text-white mb-2">Telepon & WhatsApp</h4>
                        <div className="flex flex-col items-center gap-1">
                            <a className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary transition-colors font-medium" href="https://wa.me/6285755812348">+62 857 5581 2348 (WhatsApp)</a>
                        </div>
                    </div>
                    <div className="flex flex-col items-center p-6 rounded-xl border border-[#dbe0e6] dark:border-gray-700 bg-white dark:bg-gray-800/50 hover:border-primary dark:hover:border-primary transition-all hover:shadow-md group cursor-default">
                        <div className="w-14 h-14 rounded-full bg-blue-50 dark:bg-blue-900/20 text-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                            <span className="material-symbols-outlined text-3xl">schedule</span>
                        </div>
                        <h4 className="font-bold text-lg text-[#111418] dark:text-white mb-2">Jam Operasional</h4>
                        <div className="flex flex-col items-center gap-1 text-center">
                            <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">Senin - Jumat: 09:00 - 18:00</span>
                            <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">Sabtu & Minggu: Tutup</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactInfo;
