
import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Container from "../components/Container";
import BlogCard from "../components/BlogCard";
import InnerHeader from "../components/InnerHeader";
import { blogs } from "@/data/blogs";
import CTASection from "../components/CTASection";

export const metadata = {
    title: "Insights & Trends | WebTechnality Blog",
    description: "Stay ahead of the curve with our latest articles on web design, development, and digital marketing trends.",
};

const BlogPage = () => {
    return (
        <>
            <Navbar />
            <main className="bg-[#EAEAF3]">
                {/* InnerHeader as requested */}
                <InnerHeader
                    title="Our Insights & Blogs"
                    subtitle="Explore our latest thoughts, tutorials, and success stories. We share our expertise to help you build better digital experiences."
                />

                <section className="pb-32">
                    <Container>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 ">
                            {blogs.map((blog) => (
                                <BlogCard key={blog.id} blog={blog} />
                            ))}
                        </div>
                    </Container>
                </section>
            </main>
            <CTASection />
            <Footer />
        </>
    );
};

export default BlogPage;
