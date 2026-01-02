import React from 'react';

const StepProgress = ({ currentStep }) => {
    // Steps: 1: Jenis Website, 2: Fitur, 3: Budget, 4: Submit
    // We are implementing a single page form, so this might be static or scrollspy based. 
    // The design suggests a static progress bar at the top or one that updates as user scrolls/fills.
    // For this implementation, we'll keep it static or highlighting "active" if we implement multi-step. 
    // However, the HTML shows all inputs at once, suggesting a long scrolling form. 
    // The progress bar in HTML seems to be just a visual indicator of sections. 

    // Let's implement it as a visual guide.

    return (
        <div className="max-w-[1280px] mx-auto w-full mb-8 hidden md:block reveal-element delay-100">
            <div className="flex items-center w-full">
                <div className="flex flex-col items-center relative flex-1">
                    <div className="flex items-center w-full">
                        <div className="flex-1 h-[2px] bg-transparent"></div>
                        <div className="step-circle w-8 h-8 rounded-full border-2 border-primary bg-primary text-white flex items-center justify-center text-sm font-bold z-10 shadow-lg shadow-primary/30">1</div>
                        <div className="flex-1 h-[2px] bg-primary"></div>
                    </div>
                    <span className="mt-2 text-xs font-bold text-primary">Jenis Website</span>
                </div>
                <div className="flex flex-col items-center relative flex-1">
                    <div className="flex items-center w-full">
                        <div className="flex-1 h-[2px] bg-primary"></div>
                        <div className="step-circle w-8 h-8 rounded-full border-2 border-primary bg-primary text-white flex items-center justify-center text-sm font-bold z-10 shadow-lg shadow-primary/30">2</div>
                        <div className="flex-1 h-[2px] bg-primary"></div>
                    </div>
                    <span className="mt-2 text-xs font-bold text-primary">Fitur</span>
                </div>
                <div className="flex flex-col items-center relative flex-1">
                    <div className="flex items-center w-full">
                        <div className="flex-1 h-[2px] bg-primary"></div>
                        <div className="step-circle w-8 h-8 rounded-full border-2 border-primary bg-primary text-white flex items-center justify-center text-sm font-bold z-10 shadow-lg shadow-primary/30">3</div>
                        <div className="flex-1 h-[2px] bg-primary"></div>
                    </div>
                    <span className="mt-2 text-xs font-bold text-primary">Budget</span>
                </div>
                <div className="flex flex-col items-center relative flex-1">
                    <div className="flex items-center w-full">
                        <div className="flex-1 h-[2px] bg-primary"></div>
                        <div className="step-circle w-8 h-8 rounded-full border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-400 flex items-center justify-center text-sm font-bold z-10">4</div>
                        <div className="flex-1 h-[2px] bg-transparent"></div>
                    </div>
                    <span className="mt-2 text-xs font-medium text-gray-500">Submit</span>
                </div>
            </div>
        </div>
    );
};

export default StepProgress;
