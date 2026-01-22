"use client";

import { useState } from "react";
import { pricingData } from "@/utils/pricingdata";
import { Check, X } from "lucide-react";
import Container from "./Container";

export default function PricingSection() {
    const services = Object.keys(pricingData);
    const [activeTab, setActiveTab] = useState(services[0]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedPackage, setSelectedPackage] = useState(null);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        countryCode: "+1",
        message: ""
    });

    const currentPackages = pricingData[activeTab].packages;
    const totalSlides = Math.ceil(currentPackages.length / 3);

    const handleTabChange = (service) => {
        setActiveTab(service);
        setCurrentIndex(0);
    };

    const handleGetStarted = (pkg) => {
        setSelectedPackage({ ...pkg, service: activeTab });
        setIsModalOpen(true);
    };

    const formatPhoneNumber = (value) => {
        // Remove all non-digits
        const phoneNumber = value.replace(/\D/g, '');

        // Format as (XXX) XXX-XXXX
        if (phoneNumber.length <= 3) {
            return phoneNumber;
        } else if (phoneNumber.length <= 6) {
            return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3)}`;
        } else {
            return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3, 6)}-${phoneNumber.slice(6, 10)}`;
        }
    };

    const handlePhoneChange = (e) => {
        const formatted = formatPhoneNumber(e.target.value);
        setFormData({ ...formData, phone: formatted });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const fullPhone = `${formData.countryCode} ${formData.phone}`;
        console.log("Form submitted:", { ...formData, phone: fullPhone, package: selectedPackage });
        setIsModalOpen(false);
        setFormData({ name: "", email: "", phone: "", countryCode: "+1", message: "" });
    };

    const visiblePackages = currentPackages.slice(currentIndex * 3, currentIndex * 3 + 3);

    return (
        <>
            <Container>
                <section className="pt-16 md:pt-24">
                    {/* Tabs */}
                    <div className="flex flex-wrap justify-center gap-3 mb-12">
                        {services.map((service) => {
                            const ServiceIcon = pricingData[service].icon;
                            return (
                                <button
                                    key={service}
                                    onClick={() => handleTabChange(service)}
                                    className={`flex items-center gap-2 px-4 py-2 md:px-6 md:py-3 rounded-lg font-semibold transition-all duration-300 text-sm md:text-base ${activeTab === service
                                        ? "bg-[#053b5b] text-white shadow-lg"
                                        : "bg-[#2A2A2A] text-white hover:bg-[#3A3A3A]"
                                        }`}
                                >
                                    <ServiceIcon className="text-lg" />
                                    {service}
                                </button>
                            );
                        })}
                    </div>

                    {/* Pricing Cards */}
                    <div
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-8"
                    >
                        {visiblePackages.map((pkg, index) => (
                            <div
                                key={index}
                                className="rounded-3xl p-6 md:p-8 transition-all duration-300 hover:scale-105 hover:shadow-2xl bg-white border border-gray-200 flex flex-col h-[550px]"
                            >
                                <div className="mb-3">
                                    <h3 className="text-xl font-bold uppercase text-[#1b1525]">
                                        {pkg.name}
                                    </h3>
                                </div>

                                <div className="mb-4">
                                    <p className="text-4xl md:text-5xl font-bold text-[#053b5b]">{pkg.price}</p>
                                </div>

                                <div className="mb-3">
                                    <p className="font-semibold text-[#1b1525]">Package Details:</p>
                                </div>

                                <div
                                    className="flex-1 overflow-y-auto mb-4 pr-2 custom-scrollbar"
                                    onWheel={(e) => e.stopPropagation()}
                                >
                                    <ul className="space-y-2.5">
                                        {pkg.features.map((feature, idx) => (
                                            <li key={idx} className="flex items-start gap-2">
                                                <Check className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#053b5b]" />
                                                <span className="text-sm text-[#6b6780]">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <button
                                    onClick={() => handleGetStarted(pkg)}
                                    className="w-full py-3 rounded-lg font-semibold transition-all duration-300 bg-[#053b5b] text-white hover:bg-[#042a42] shadow-md hover:shadow-lg"
                                >
                                    GET STARTED
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* Dots Indicator */}
                    {totalSlides > 1 && (
                        <div className="flex justify-center gap-2">
                            {Array.from({ length: totalSlides }).map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setCurrentIndex(idx)}
                                    className={`h-3 rounded-full transition-all duration-300 ${idx === currentIndex ? "bg-[#053b5b] w-8" : "bg-gray-400 w-3"
                                        }`}
                                />
                            ))}
                        </div>
                    )}
                </section>

                <style jsx>{`
                    .custom-scrollbar::-webkit-scrollbar {
                        width: 6px;
                    }
                    .custom-scrollbar::-webkit-scrollbar-track {
                        background: #f1f1f1;
                        border-radius: 10px;
                    }
                    .custom-scrollbar::-webkit-scrollbar-thumb {
                        background: #053b5b;
                        border-radius: 10px;
                    }
                    .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                        background: #042a42;
                    }
                `}</style>
            </Container>

            {/* Modal - 2 Column Layout */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl max-w-3xl w-full shadow-2xl relative overflow-hidden">
                        <button
                            onClick={() => setIsModalOpen(false)}
                            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white hover:bg-gray-100 transition-colors shadow-lg"
                        >
                            <X size={20} className="text-gray-700" />
                        </button>

                        <div className="grid md:grid-cols-2">
                            {/* Left Side - Image */}
                            <div className="hidden md:block relative h-full min-h-[500px]">
                                <img
                                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop"
                                    alt="Get Started"
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {/* Right Side - Form */}
                            <div className="p-8">
                                <div className="mb-6">
                                    <p className="text-[#1b1525] mb-2">
                                        Get Started Now
                                    </p>
                                    <p className="text-gray-600 text-sm">
                                        Providing you the perfect solution for your business needs. Let's work together and unlock doors to success.
                                    </p>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-3">
                                    {/* Selected Package as Select Input */}
                                    <div>
                                        <label className="text-xs text-gray-500 mb-1 block">Selected Package</label>
                                        <select
                                            value={`${selectedPackage?.service} - ${selectedPackage?.name} - ${selectedPackage?.price}`}
                                            disabled
                                            className="w-full px-4 py-2.5 rounded-lg border border-gray-300 bg-gray-50 font-semibold text-[#053b5b] text-sm outline-none"
                                        >
                                            <option>{selectedPackage?.service} - {selectedPackage?.name} - {selectedPackage?.price}</option>
                                        </select>
                                    </div>

                                    <input
                                        type="text"
                                        placeholder="Name"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-[#053b5b] focus:ring-1 focus:ring-[#053b5b]/20 outline-none transition-all text-sm"
                                    />

                                    <input
                                        type="email"
                                        placeholder="Email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-[#053b5b] focus:ring-1 focus:ring-[#053b5b]/20 outline-none transition-all text-sm"
                                    />

                                    <div className="flex gap-2">
                                        <select
                                            value={formData.countryCode || "+1"}
                                            onChange={(e) => setFormData({ ...formData, countryCode: e.target.value })}
                                            className="w-24 px-2 py-2.5 rounded-lg bg-gray-50 border border-gray-300 text-center font-medium text-sm outline-none"
                                            disabled
                                        >
                                            <option value="+1">🇺🇸 +1</option>
                                        </select>
                                        <input
                                            type="tel"
                                            placeholder="(712) 716-6147"
                                            required
                                            value={formData.phone}
                                            onChange={handlePhoneChange}
                                            maxLength="14"
                                            className="flex-1 px-4 py-2.5 rounded-lg border border-gray-300 focus:border-[#053b5b] focus:ring-1 focus:ring-[#053b5b]/20 outline-none transition-all text-sm"
                                        />
                                    </div>

                                    <textarea
                                        placeholder="Talk About Your Project"
                                        rows="3"
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-[#053b5b] focus:ring-1 focus:ring-[#053b5b]/20 outline-none transition-all resize-none text-sm"
                                    ></textarea>

                                    <button
                                        type="submit"
                                        className="w-full py-3 rounded-lg font-bold text-white bg-[#053b5b] transition-all duration-300 shadow-lg hover:shadow-xl text-sm uppercase"
                                    >
                                        SUBMIT
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
