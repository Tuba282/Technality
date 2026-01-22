"use client";
import React from 'react';
import CategoryPage from '../../components/CategoryPage';
import { servicesData } from '@/utils/data';

const Page = () => {
    const categoryData = servicesData["App Development"];

    return (
        <CategoryPage
            categoryKey="App Development"
            title="Innovative App Development"
            subtitle="Turning concepts into powerful, user-centric mobile experiences."
            heroImage="/images/app-hero.webp"
            description="Your customers are on their phones; you should be too. We create mobile applications that are not just functional but essential to your users' daily lives. Specializing in both native (iOS/Android) and cross-platform (Flutter/React Native) solutions, we ensure your app delivers top-tier performance and a seamless user experience. From the initial spark of an idea to the final listing on the App Store, we guide you through every step of the mobile journey, ensuring your app stands out in a crowded marketplace."
            services={categoryData.services}
        />
    );
}

export default Page;
