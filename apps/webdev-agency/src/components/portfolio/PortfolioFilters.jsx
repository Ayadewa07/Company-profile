import React from 'react';

const PortfolioFilters = ({ activeCategory, setActiveCategory, activeIndustry, setActiveIndustry, categories, industries }) => {
    return (
        <section className="pb-8 animate-fade-up" style={{ animationDelay: '0.1s', animationFillMode: 'both' }}>
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white dark:bg-[#101922] rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm mb-12 flex flex-col gap-6 sticky top-24 z-30">
                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                        <div className="w-full md:w-32 pt-1">
                            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                                <span className="material-symbols-outlined text-lg">category</span>
                                <h3 className="text-sm font-bold uppercase tracking-wider">Kategori</h3>
                            </div>
                        </div>
                        <div className="flex flex-wrap gap-2 flex-1 no-scrollbar overflow-x-auto pb-1 md:pb-0">
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    onClick={() => setActiveCategory(category)}
                                    className={`flex h-9 items-center justify-center rounded-full px-5 transition-all border ${activeCategory === category
                                        ? 'bg-primary text-white shadow-lg shadow-primary/20 hover:bg-primary-dark border-transparent'
                                        : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border-transparent hover:border-slate-300 dark:hover:border-slate-600'
                                        }`}
                                >
                                    <span className={`text-sm ${activeCategory === category ? 'font-bold' : 'font-medium'}`}>{category}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="h-px bg-slate-100 dark:bg-slate-800 w-full"></div>
                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                        <div className="w-full md:w-32 pt-1">
                            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                                <span className="material-symbols-outlined text-lg">domain</span>
                                <h3 className="text-sm font-bold uppercase tracking-wider">Industri</h3>
                            </div>
                        </div>
                        <div className="flex flex-wrap gap-2 flex-1 no-scrollbar overflow-x-auto pb-1 md:pb-0">
                            {industries.map((industry) => (
                                <button
                                    key={industry}
                                    onClick={() => setActiveIndustry(industry)}
                                    className={`flex h-8 items-center justify-center rounded-full border px-4 transition-all ${activeIndustry === industry
                                        ? 'bg-primary/10 border-primary text-primary'
                                        : 'border-slate-200 dark:border-slate-700 bg-transparent hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
                                        }`}
                                >
                                    <span className="text-xs font-semibold">{industry}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PortfolioFilters;
