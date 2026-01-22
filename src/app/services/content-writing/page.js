"use client";
import React from 'react';
import CategoryPage from '../../components/CategoryPage';
import { servicesData } from '@/utils/data';

const Page = () => {
    const categoryData = servicesData["Content Writing"];

    return (
        <CategoryPage
            categoryKey="Content Writing"
            title="Compelling Content Writing"
            subtitle="Words that inform, persuade, and build lasting authority."
            heroImage="/images/content-hero.webp"
            description="Content is the voice of your brand. In an information economy, the quality of your content defines your authority and trustworthiness. Our team of expert writers and strategists crafts compelling narratives that resonate with your audience and drive action. Whether it's technical documentation that simplifies the complex, blog posts that boost SEO, or persuasive copy that converts visitors into buyers, we ensure every word earns its place. We don't just fill pages; we build influence."
            services={categoryData.services}
        />
    );
}

export default Page;
