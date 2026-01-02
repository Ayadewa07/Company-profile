import React from 'react';
import BlogCard from './BlogCard';

const BlogGrid = ({ posts }) => {
    return (
        <div className="flex-1">
            <div className="flex items-center justify-between mb-8 reveal-element">
                <h2 className="text-2xl font-bold text-[#111418] dark:text-white">Recent Articles</h2>
                <div className="flex gap-2">
                    <button className="size-8 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-primary hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-lg">grid_view</span>
                    </button>
                    <button className="size-8 flex items-center justify-center rounded-full bg-white dark:bg-[#1a202c] text-gray-400 hover:text-primary transition-colors">
                        <span className="material-symbols-outlined text-lg">list</span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-12">
                {posts.map(post => (
                    <BlogCard key={post.id} post={post} />
                ))}
            </div>

            <div className="reveal-element flex justify-center mt-12 gap-2">
                <button className="size-10 flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1a202c] hover:border-primary text-gray-500 hover:text-primary transition-all">
                    <span className="material-symbols-outlined">chevron_left</span>
                </button>
                <button className="size-10 flex items-center justify-center rounded-lg bg-primary text-white font-bold shadow-md shadow-primary/25">1</button>
                <button className="size-10 flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1a202c] hover:border-primary text-gray-500 hover:text-primary transition-all">2</button>
                <button className="size-10 flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1a202c] hover:border-primary text-gray-500 hover:text-primary transition-all">3</button>
                <button className="size-10 flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1a202c] hover:border-primary text-gray-500 hover:text-primary transition-all">
                    <span className="material-symbols-outlined">chevron_right</span>
                </button>
            </div>
        </div>
    );
};

export default BlogGrid;
