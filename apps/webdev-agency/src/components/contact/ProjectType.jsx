import React from 'react';

const ProjectType = ({ selectedType, onChange }) => {
    return (
        <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-6 shadow-sm border border-transparent dark:border-gray-800 reveal-element delay-300">
            <h3 className="text-lg font-bold leading-tight tracking-[-0.015em] pb-4 flex items-center gap-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary text-xs">1</span>
                Pilih Jenis Website
            </h3>
            <div className="flex flex-wrap gap-3">
                {[
                    { id: 'corporate', label: 'Corporate', icon: 'domain' },
                    { id: 'ecommerce', label: 'E-Commerce', icon: 'shopping_cart' },
                    { id: 'landing', label: 'Landing Page', icon: 'rocket_launch' },
                    { id: 'custom', label: 'Custom', icon: 'code' },
                ].map((type) => (
                    <label key={type.id} className="group relative cursor-pointer flex-1 min-w-[140px]">
                        <input
                            type="radio"
                            name="website_type"
                            className="peer sr-only"
                            value={type.id}
                            checked={selectedType === type.id}
                            onChange={() => onChange(type.id)}
                        />
                        <div className="flex flex-col items-center justify-center rounded-lg border border-[#dbe0e6] dark:border-gray-700 bg-transparent px-4 py-3 h-28 text-center transition-all hover:bg-gray-50 dark:hover:bg-gray-800 peer-checked:border-primary peer-checked:border-2 peer-checked:bg-primary/5 dark:peer-checked:bg-primary/10 shadow-sm">
                            <span className="material-symbols-outlined text-gray-400 peer-checked:text-primary mb-2 text-3xl transition-colors text-[#111418] dark:text-gray-200">{type.icon}</span>
                            <span className="text-sm font-bold text-[#111418] dark:text-gray-200 peer-checked:text-primary transition-colors">{type.label}</span>
                        </div>
                    </label>
                ))}
            </div>
        </div>
    );
};

export default ProjectType;
