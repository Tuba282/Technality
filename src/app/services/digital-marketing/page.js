"use client";
import React from 'react';
import CategoryPage from '../../components/CategoryPage';
import { servicesData } from '@/utils/data';

const Page = () => {
    const categoryData = servicesData["Digital Marketing"];

    return (
        <CategoryPage
            categoryKey="Digital Marketing"
            title="Data-Driven Digital Marketing"
            subtitle="Amplifying your voice and accelerating growth in the digital marketplace."
            heroImage="/images/marketing-hero.webp"
            description="Great products deserve to be seen. Our digital marketing services are designed to cut through the noise and place your brand directly in front of your ideal audience. We combine creative storytelling with rigorous data analysis to continuously optimize campaigns for maximum ROI. Whether it's dominating search results with SEO, engaging communities on social media, or driving immediate traffic with PPC, our strategies are tailored to meet your specific business KPIs. We turn clicks into customers and customers into loyal advocates."
            services={categoryData.services}
        />
    );
}

export default Page;
