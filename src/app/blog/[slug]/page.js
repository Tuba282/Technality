
import React from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Container from "../../components/Container";
import { blogs } from "@/data/blogs";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Calendar, Clock, User } from "lucide-react";

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const blog = blogs.find((b) => b.slug === slug);

    if (!blog) return { title: "Blog Not Found" };

    return {
        title: `${blog.title} | WebTechnality Blog`,
        description: blog.excerpt,
    };
}

const SingleBlogPage = async ({ params }) => {
    const { slug } = await params;
    const blog = blogs.find((b) => b.slug === slug);

    if (!blog) {
        notFound();
    }

    // Related blogs (excluding current)
    const relatedBlogs = blogs.filter((b) => b.slug !== slug).slice(0, 5);

    // Calculate reading time
    const wordCount = blog.content.split(/\s+/).length;
    const readingTime = Math.ceil(wordCount / 200);

    return (
        <>
            <Navbar />
            <main className="min-h-screen">
                <Container>
                    <div className="max-w-7xl mx-auto pt-32 md:pt-36 pb-16 md:pb-24 px-6 md:px-5">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16">

                            {/* Left Column: Header & Content */}
                            <div className="lg:col-span-8">
                                {/* Breadcrumbs */}
                                <nav className="flex items-center gap-2 text-gray-400 mb-6 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em]">
                                    <Link href="/" className="hover:text-[#053b5b] transition-colors">Home</Link>
                                    <span>/</span>
                                    <Link href="/blog" className="hover:text-[#053b5b] transition-colors">Blog</Link>
                                    <span>/</span>
                                    <span className="text-[#053b5b] line-clamp-1">{blog.title}</span>
                                </nav>

                                {/* Compact Heading */}
                                <h2 className="text-2xl font-bold text-[#053b5b] leading-[1] mb-8">
                                    {blog.title}
                                </h2>

                                {/* Meta Info */}
                                <div className="flex flex-wrap items-center gap-6 mb-12 text-sm text-gray-500 font-medium">
                                    <div className="flex items-center gap-2">
                                        <div className="w-6 h-6 rounded-full bg-[#053b5b] flex items-center justify-center text-white text-[10px] font-bold">
                                            {blog.author.charAt(0)}
                                        </div>
                                        <span className="text-[#053b5b] font-bold">{blog.author}</span>
                                    </div>
                                    <div className="flex items-center gap-2 border-l border-gray-200 pl-6">
                                        <Calendar size={14} className="text-gray-300" />
                                        <span>{blog.date}</span>
                                    </div>
                                    <div className="flex items-center gap-2 border-l border-gray-200 pl-6">
                                        <Clock size={14} className="text-gray-300" />
                                        <span>{readingTime} min read</span>
                                    </div>
                                </div>

                                {/* Featured Image */}
                                <div className="w-full aspect-[16/9] rounded-[2rem] overflow-hidden mb-16 shadow-sm border border-gray-100">
                                    <img
                                        src={blog.image}
                                        alt={blog.title}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                {/* Article Content */}
                                <article className="prose prose-lg md:prose-xl prose-slate max-w-none">
                                    <div className="text-xl md:text-2xl text-gray-500 leading-relaxed mb-16 font-light">
                                        {blog.excerpt}
                                    </div>

                                    <div className="text-lg md:text-xl text-[#2D3139] leading-[1.8] space-y-10 font-normal">
                                        {blog.content.split('\n\n').map((para, index) => (
                                            <p key={index}>{para}</p>
                                        ))}
                                    </div>
                                </article>
                            </div>

                            <div className="lg:col-span-4">
                                <div className="sticky top-32 pt-16">
                                    <h4 className="text-lg font-bold text-[#053b5b] mb-8 uppercase tracking-widest flex items-center gap-3">
                                        <div className="w-8 h-[2px] bg-[#053b5b]"></div>
                                        You May Like
                                    </h4>

                                    <div className="space-y-8">
                                        {relatedBlogs.map((b) => (
                                            <Link key={b.id} href={`/blog/${b.slug}`} className="group flex gap-5 items-center">
                                                <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 shadow-sm border border-gray-50">
                                                    <img
                                                        src={b.image}
                                                        alt={b.title}
                                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                                    />
                                                </div>
                                                <div className="flex flex-col gap-1">
                                                    <h5 className="text-sm font-bold text-[#053b5b] group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug">
                                                        {b.title}
                                                        Montes
                                                    </h5>
                                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{b.date}</span>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>

                                    {/* Additional Aesthetic detailing to reduce "empty" feel */}
                                    <div className="mt-16 pt-8 border-t border-gray-100">
                                        <p className="text-xs text-gray-400 font-medium leading-relaxed italic">
                                            Stay ahead of the curve with our latest articles on web design, development, and digital marketing trends.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Container>
            </main>
            <Footer />
        </>
    );
};

export default SingleBlogPage;
