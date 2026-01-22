
"use client";
import React from "react";
import Container from "./Container";
import BlogCard from "./BlogCard";
import Fifthsec from "./Fifthsec";
import { blogs } from "@/data/blogs";
import { useRouter } from "next/navigation";

const BlogSection = () => {
    const router = useRouter();
    // Show latest 3 blogs
    const latestBlogs = blogs.slice(0, 3);

    return (
        <section className="py-24 bg-[#EAEAF3]">
            <Container>
                {/* User-requested Heading Style (matching Industries We Serve) */}
                <Fifthsec
                    name="Our Insights"
                    // desc="Stay updated with the latest trends, tips, and insights from the experts at WebTechnality."
                    desc={"Most businesses need efficiently designed websites to reach their target customers. But if you are new to this? Our top-notch web development agency is here to help. For creating robust, empowered and scalable solutions, at WebTechnality, we take matters into our hands. We offer full services, which will include continuous support for 24/7, and our web maintenance will handle extreme yet more complex issues easily."}
                    bgcolour="bg-[#053b5b]"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-16 px-6 md:px-5">
                    {latestBlogs.map((blog) => (
                        <BlogCard key={blog.id} blog={blog} />
                    ))}
                </div>
            </Container>
        </section>
    );
};

export default BlogSection;
