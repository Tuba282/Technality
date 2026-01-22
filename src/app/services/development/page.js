"use client";
import React from 'react';
import CategoryPage from '../../components/CategoryPage';
import { servicesData } from '@/utils/data';

const Page = () => {
    const categoryData = servicesData["Development"];

    return (
        <CategoryPage
            categoryKey="Development"
            title="Robust Web Development"
            subtitle="Scalable, secure, and high-performance engineering for the modern web."
            heroImage="/images/dev-hero.webp"
            description="Code is the backbone of your digital existence. Our development team specializes in building robust, scalable architectures that power your business logic with efficiency and speed. We don't just write code; we engineer solutions. From complex backend systems handling millions of requests to lightning-fast frontend interfaces that delight users, we ensure your technology stack is future-proof. We leverage the latest frameworks and best practices to deliver software that is secure, maintainable, and built for growth."
            services={categoryData.services}
        />
    );
}

export default Page;
