import React from 'react';
import { categories, popularPosts } from '../../data/blogData';
import { Link } from 'react-router-dom';

const BlogSidebar = () => {
    return (
        <aside className="w-full lg:w-80 flex flex-col gap-8 flex-shrink-0">
            <div className="reveal-element bg-white dark:bg-[#1a202c] p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                <h3 className="text-lg font-bold mb-4 border-b border-gray-100 dark:border-gray-700 pb-2 text-[#111418] dark:text-white">Categories</h3>
                <div className="flex flex-col gap-2">
                    {categories.map((cat, index) => (
                        <a key={index} className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 group transition-colors cursor-pointer">
                            <span className="text-sm font-medium text-gray-600 dark:text-gray-300 group-hover:text-primary">{cat.name}</span>
                            <span className="bg-gray-100 dark:bg-gray-700 text-xs px-2 py-0.5 rounded-full text-gray-500 group-hover:bg-primary/10 group-hover:text-primary">{cat.count}</span>
                        </a>
                    ))}
                </div>
            </div>

            <div className="reveal-element bg-white dark:bg-[#1a202c] p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                <h3 className="text-lg font-bold mb-4 border-b border-gray-100 dark:border-gray-700 pb-2 text-[#111418] dark:text-white">Popular</h3>
                <div className="flex flex-col gap-4">
                    {popularPosts.map(post => (
                        <Link to="#" key={post.id} className="flex gap-3 group items-start">
                            <div
                                className="w-16 h-16 rounded-lg bg-cover bg-center shrink-0"
                                style={{ backgroundImage: `url("${post.image}")` }}
                            ></div>
                            <div className="flex flex-col">
                                <h4 className="text-sm font-bold leading-tight group-hover:text-primary line-clamp-2 transition-colors text-[#111418] dark:text-white">{post.title}</h4>
                                <span className="text-xs text-gray-500 mt-1">{post.date}</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            <div className="reveal-element bg-primary/5 p-6 rounded-xl border border-primary/20">
                <div className="flex items-center gap-3 mb-3">
                    <span className="material-symbols-outlined text-primary">mail</span>
                    <h3 className="text-lg font-bold text-[#111418] dark:text-white">Newsletter</h3>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Get the latest trends and tutorials delivered to your inbox weekly.</p>
                <form className="flex flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
                    <input className="w-full rounded-lg border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm px-3 py-2 text-[#111418] dark:text-white focus:ring-1 focus:ring-primary focus:border-primary" placeholder="Your email address" type="email" />
                    <button className="w-full bg-primary text-white text-sm font-bold py-2 rounded-lg hover:bg-blue-600 transition-colors">Subscribe</button>
                </form>
            </div>
        </aside>
    );
};

export default BlogSidebar;
