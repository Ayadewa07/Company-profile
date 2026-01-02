import React from 'react';

const FeatureComparison = () => {
    return (
        <section className="px-4 md:px-10 py-10 flex justify-center bg-white dark:bg-[#15202b]">
            <div className="w-full max-w-[1000px] flex flex-col gap-8 animate-fade-in-up delay-200">
                <div className="border-b border-gray-200 dark:border-gray-800 pb-4 text-center md:text-left">
                    <h2 className="text-[#111418] dark:text-white text-2xl font-bold leading-tight tracking-[-0.015em]">Perbandingan Fitur Lengkap</h2>
                </div>
                <div className="overflow-x-auto rounded-xl border border-[#dbe0e6] dark:border-gray-700 bg-white dark:bg-[#1a2632] shadow-sm">
                    <table className="w-full min-w-[700px]">
                        <thead>
                            <tr className="bg-gray-50 dark:bg-[#202e3b]">
                                <th className="px-6 py-5 text-left text-sm font-bold text-[#111418] dark:text-white w-1/3 uppercase tracking-wider">Fitur</th>
                                <th className="px-6 py-5 text-center text-sm font-bold text-[#111418] dark:text-white w-1/5">Starter</th>
                                <th className="px-6 py-5 text-center text-sm font-bold text-primary w-1/5 bg-primary/5">Business</th>
                                <th className="px-6 py-5 text-center text-sm font-bold text-[#111418] dark:text-white w-1/5">Enterprise</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                            {[
                                { feature: "Gratis Domain (.com)", starter: false, business: true, enterprise: true },
                                { feature: "Hosting Storage", starter: "1 GB", business: "5 GB", enterprise: "Unlimited", isText: true },
                                { feature: "SSL Certificate", starter: "Basic", business: "Premium", enterprise: "Premium EV", isText: true },
                                { feature: "Maintenance", starter: "1 Bulan", business: "3 Bulan", enterprise: "1 Tahun", isText: true }
                            ].map((row, index) => (
                                <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                    <td className="px-6 py-4 text-sm font-medium text-gray-600 dark:text-gray-300">{row.feature}</td>

                                    <td className={`px-6 py-4 text-center ${row.isText ? 'text-sm text-gray-600 dark:text-gray-400' : 'text-gray-400'}`}>
                                        {row.isText ? (
                                            row.feature === "Hosting Storage" ? <span className="text-sm font-bold text-[#111418] dark:text-white">{row.starter}</span> : row.starter
                                        ) : (
                                            row.starter ? <span className="material-symbols-outlined text-primary">check</span> : <span className="material-symbols-outlined">close</span>
                                        )}
                                    </td>

                                    <td className={`px-6 py-4 text-center bg-primary/5 ${row.isText ? 'text-sm text-gray-600 dark:text-gray-400' : 'text-primary'}`}>
                                        {row.isText ? (
                                            row.feature === "Hosting Storage" ? <span className="text-sm font-bold text-[#111418] dark:text-white">{row.business}</span> : row.business
                                        ) : (
                                            row.business ? <span className="material-symbols-outlined">check</span> : <span className="material-symbols-outlined">close</span>
                                        )}
                                    </td>

                                    <td className={`px-6 py-4 text-center ${row.isText ? 'text-sm text-gray-600 dark:text-gray-400' : 'text-primary'}`}>
                                        {row.isText ? (
                                            row.feature === "Hosting Storage" ? <span className="text-sm font-bold text-[#111418] dark:text-white">{row.enterprise}</span> : row.enterprise
                                        ) : (
                                            row.enterprise ? <span className="material-symbols-outlined">check</span> : <span className="material-symbols-outlined">close</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    );
};

export default FeatureComparison;
