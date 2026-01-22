"use client";
import React from 'react';
import CategoryPage from '../../components/CategoryPage';
import { servicesData } from '@/utils/data';

const Page = () => {
    const categoryData = servicesData["Artificial Intelligence"];

    return (
        <CategoryPage
            categoryKey="Artificial Intelligence"
            title="Future-Ready AI Solutions"
            subtitle="Harnessing the power of machine learning to automate and innovate."
            heroImage="/images/ai-hero.webp"
            description="The future belongs to the intelligent. We help businesses harness the transformative power of Artificial Intelligence to solve complex problems and uncover new opportunities. From intelligent chatbots that revolutionize customer service to predictive analytics that inform strategic decisions, our AI solutions are practical, scalable, and results-driven. We demystify machine learning, integrating sophisticated algorithms seamlessly into your workflows to drive efficiency and innovation. Step into the future with intelligence at the core of your operations."
            services={categoryData.services}
        />
    );
}

export default Page;
