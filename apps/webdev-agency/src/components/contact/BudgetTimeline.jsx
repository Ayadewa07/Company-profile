import React, { useState } from 'react';

const BudgetTimeline = ({ budgetRange, setBudgetRange, timeline, setTimeline }) => {
    // budgetRange is simply an index 1-4 for now to match UI slider
    // 1: Small, 2: Medium, 3: Large, 4: Enterprise

    const budgetLabels = {
        1: "Small (Rp 1jt+)",
        2: "Medium (Rp 5-15jt)",
        3: "Large (Rp 15-50jt)",
        4: "Enterprise (>50jt)"
    };

    // Reverse map for display if needed, but for now we just show the range text
    const getRangeText = (val) => {
        switch (parseInt(val)) {
            case 1: return "Rp 1.000.000+";
            case 2: return "Rp 5.000.000 - Rp 15.000.000";
            case 3: return "Rp 15.000.000 - Rp 50.000.000";
            case 4: return "Lebih dari Rp 50.000.000";
            default: return "";
        }
    };

    return (
        <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-6 shadow-sm border border-transparent dark:border-gray-800 reveal-element delay-500">
            <h3 className="text-lg font-bold leading-tight tracking-[-0.015em] pb-6 flex items-center gap-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary text-xs">3</span>
                Estimasi Budget & Timeline
            </h3>
            <div className="space-y-8">
                <div>
                    <div className="flex justify-between items-center mb-4">
                        <label className="text-sm font-bold text-[#111418] dark:text-gray-200">Budget Anda</label>
                        <span className="text-primary font-bold text-xl">{getRangeText(budgetRange)}</span>
                    </div>
                    <input
                        type="range"
                        min="1"
                        max="4"
                        value={budgetRange}
                        onChange={(e) => setBudgetRange(e.target.value)}
                        className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-primary"
                    />
                    <div className="flex justify-between text-xs font-medium text-gray-500 mt-2">
                        <span>Small</span>
                        <span>Medium</span>
                        <span>Large</span>
                        <span>Enterprise</span>
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-bold text-[#111418] dark:text-gray-200 mb-3">Target Timeline Pengerjaan</label>
                    <div className="flex flex-wrap gap-3">
                        {['< 1 Bulan', '1 - 2 Bulan', '2 - 3 Bulan', '> 3 Bulan'].map((t) => (
                            <label key={t} className="cursor-pointer">
                                <input
                                    type="radio"
                                    name="timeline"
                                    className="peer sr-only"
                                    checked={timeline === t}
                                    onChange={() => setTimeline(t)}
                                />
                                <span className="px-5 py-2.5 rounded-full border border-gray-300 dark:border-gray-600 text-sm font-medium text-gray-700 dark:text-gray-300 transition-all hover:bg-gray-50 dark:hover:bg-gray-700 peer-checked:bg-primary peer-checked:text-white peer-checked:border-primary shadow-sm">
                                    {t}
                                </span>
                            </label>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BudgetTimeline;
