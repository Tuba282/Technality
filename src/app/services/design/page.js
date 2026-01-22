"use client";
import React from 'react';
import CategoryPage from '../../components/CategoryPage';
import { servicesData } from '@/utils/data';

const Page = () => {
    const categoryData = servicesData["Design"];

    return (
        <CategoryPage
            categoryKey="Design"
            title="Creative Design Solutions"
            subtitle="We craft visual identities that resonate, inspire, and convert."
            heroImage="/images/design-hero.webp" // Placeholder, will rely on CSS generic BG for now
            description="In a digital world crowded with noise, design is your clarity. Our design philosophy goes beyond aesthetics; we merge strategy with creativity to build brands that stand the test of time. From the pixel-perfect precision of UI/UX to the broad strokes of brand identity, our team ensures every visual element serves a purpose. We don't just decorate; we communicate. Whether you are a startup looking for a face or an enterprise seeking a facelift, our design services are tailored to elevate your market presence."
            services={categoryData.services}
        />
    );
}

export default Page;
