import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const BlogPostDetail = ({ post }) => {

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [post.id]);

    if (!post) return <div>Loading...</div>;

    return (
        <div className="flex-1 w-full max-w-4xl mx-auto">
            <nav className="reveal-element flex items-center gap-2 text-sm text-gray-500 mb-8">
                <Link to="/blog" className="hover:text-primary">Blog</Link>
                <span className="material-symbols-outlined text-xs">chevron_right</span>
                <span className="hover:text-primary cursor-pointer">{post.category}</span>
                <span className="material-symbols-outlined text-xs">chevron_right</span>
                <span className="text-[#111418] dark:text-white font-medium truncate max-w-[200px] md:max-w-none">{post.title}</span>
            </nav>

            <div className="reveal-element max-w-4xl mx-auto text-center mb-12">
                <span className="inline-block px-3 py-1 mb-4 bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider rounded-full">{post.category}</span>
                <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6 text-[#111418] dark:text-white">
                    {post.title}
                </h1>
                <div className="flex items-center justify-center gap-6 text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                        <img
                            alt={post.author.name}
                            className="size-8 rounded-full border border-gray-200 object-cover"
                            src={post.author.avatar || "https://ui-avatars.com/api/?name=" + post.author.name}
                        />
                        <span className="font-medium text-[#111418] dark:text-gray-200">{post.author.name}</span>
                    </div>
                    <span className="size-1 bg-gray-300 rounded-full"></span>
                    <span>{post.date}</span>
                    <span className="size-1 bg-gray-300 rounded-full"></span>
                    <span>{post.readTime}</span>
                </div>
            </div>

            <div
                className="reveal-element w-full h-[300px] md:h-[500px] rounded-2xl bg-cover bg-center mb-16 shadow-lg"
                style={{ backgroundImage: `url("${post.detailImage || post.image}")` }}
            >
            </div>

            <div className="flex flex-col lg:flex-row gap-12 relative">
                <div className="reveal-element hidden xl:flex flex-col gap-4 sticky top-32 h-fit w-12 z-10">
                    <button className="size-10 rounded-full bg-gray-50 dark:bg-gray-800 text-gray-600 hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center shadow-sm">
                        <span className="material-symbols-outlined text-lg">share</span>
                    </button>
                    <button className="size-10 rounded-full bg-gray-50 dark:bg-gray-800 text-gray-600 hover:bg-[#0077b5] hover:text-white transition-all flex items-center justify-center shadow-sm">
                        <span className="font-body font-bold text-sm">in</span>
                    </button>
                    <button className="size-10 rounded-full bg-gray-50 dark:bg-gray-800 text-gray-600 hover:bg-[#1DA1F2] hover:text-white transition-all flex items-center justify-center shadow-sm">
                        <span className="font-body font-bold text-sm">X</span>
                    </button>
                    <button className="size-10 rounded-full bg-gray-50 dark:bg-gray-800 text-gray-600 hover:bg-gray-200 hover:text-black transition-all flex items-center justify-center shadow-sm">
                        <span className="material-symbols-outlined text-lg">link</span>
                    </button>
                </div>

                <div
                    className="reveal-element flex-1 max-w-3xl mx-auto font-body text-lg leading-relaxed text-[#111418] dark:text-gray-300 blog-content"
                    dangerouslySetInnerHTML={{ __html: post.content }}
                >
                </div>

                <div className="reveal-element hidden lg:block w-64 shrink-0">
                    <div className="sticky top-32 p-6 rounded-xl bg-gray-50 dark:bg-[#151b23] border border-gray-100 dark:border-gray-800">
                        <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-4">Table of Contents</h4>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <a className="block text-primary font-medium border-l-2 border-primary pl-3 -ml-6 py-1" href="#understanding-the-basics">Understanding the Basics</a>
                            </li>
                            <li>
                                <a className="block text-gray-600 dark:text-gray-400 hover:text-primary pl-3 py-1 transition-colors" href="#frontend-technologies">Frontend Technologies</a>
                            </li>
                            <li>
                                <a className="block text-gray-600 dark:text-gray-400 hover:text-primary pl-3 py-1 transition-colors" href="#backend-options">Backend Options</a>
                            </li>
                            <li>
                                <a className="block text-gray-600 dark:text-gray-400 hover:text-primary pl-3 py-1 transition-colors" href="#scalability-factors">Scalability Factors</a>
                            </li>
                        </ul>
                        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                            <p className="text-xs text-gray-500 mb-3">Need help choosing?</p>
                            <Link to="/contact" className="w-full block text-center bg-primary text-white text-xs font-bold py-2 px-4 rounded hover:bg-blue-600 transition-colors">
                                Book a Free Consult
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            <div className="reveal-element mt-24 pt-12 border-t border-gray-200 dark:border-gray-800">
                <h3 className="text-2xl font-bold mb-8 text-[#111418] dark:text-white">Related Articles</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Mock Related - just show first 3 non-current */}
                    {[1, 2, 3].map(i => (
                        <Link to="#" key={i} className="group block">
                            <div className="h-48 rounded-lg bg-cover bg-center mb-4 transition-transform duration-300 group-hover:-translate-y-1 bg-gray-200"></div>
                            <h4 className="font-bold text-lg group-hover:text-primary transition-colors leading-tight mb-2 text-[#111418] dark:text-white">Related Article Title {i}</h4>
                            <p className="text-sm text-gray-500">Category • 5 min read</p>
                        </Link>
                    ))}
                </div>
            </div>

        </div>
    );
};

export default BlogPostDetail;
