"use client";

import Image from "next/image";

const features = [
    {
        text: "Customize any photo in any shape",
        icon: (
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
        ),
    },
    {
        text: "Different choices of fragrances",
        icon: (
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
        ),
    },
    {
        text: "No minimum order quantity",
        icon: (
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
        ),
    },
    {
        text: "Presently the best image quality",
        icon: (
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
    },
    {
        text: "Order fulfillment in just 16 hours",
        icon: (
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
    },
    {
        text: "700+ repeat customers",
        icon: (
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
        ),
    },
    {
        text: "Fast shipping",
        icon: (
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        ),
    },
    {
        text: "Supports D2B",
        icon: (
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
        ),
    },
];

export default function WhyChooseUs() {
    return (
        <section className="w-full bg-[#3e61e1] py-24 lg:py-32 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 2xl:px-32 overflow-hidden">
            <div className="w-full">
                <div className="flex flex-col lg:flex-row gap-20 lg:gap-32 items-center">
                    {/* Left Side - Image */}
                    <div className="flex-1 w-full flex justify-center lg:justify-end">
                        <div className="relative w-full max-w-xl lg:max-w-2xl aspect-square">
                            {/* Green Background Shape */}
                            <div className="absolute inset-0 bg-[#c5ffbc] rounded-[4rem] transform -rotate-3 shadow-2xl"></div>

                            {/* Image Container */}
                            <div className="absolute inset-4 rounded-[3.5rem] overflow-hidden flex items-center justify-center">
                                <div className="relative w-full h-full transform transition-transform duration-500 hover:scale-105">
                                    <Image
                                        src="/landing/why-choose-us.png"
                                        alt="Custom Air Freshener in Hand"
                                        fill
                                        className="object-contain p-6"
                                        priority
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Content */}
                    <div className="flex-1 w-full">
                        <div className="bg-[#e5fbff] rounded-[3rem] sm:rounded-[4rem] p-8 sm:p-12 lg:p-20 shadow-2xl relative">
                            {/* Title */}
                            <div className="mb-16 text-center lg:text-left">
                                <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-[#2a2a72] inline-block relative z-10">
                                    Why{" "}
                                    <span className="relative inline-block">
                                        Choose Us?
                                        <span className="absolute bottom-3 left-0 right-0 h-6 bg-[#c5ffbc] -z-10 transform -rotate-1 rounded-full opacity-80"></span>
                                    </span>
                                </h2>
                            </div>

                            {/* Features List */}
                            <div className="space-y-8">
                                {features.map((feature, index) => (
                                    <div key={index} className="flex items-center gap-6 group">
                                        <div className="flex-shrink-0 w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-[#393be7] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                                            {feature.icon}
                                        </div>
                                        <span className="text-[#2a2a72] font-medium text-2xl lg:text-3xl leading-tight group-hover:translate-x-2 transition-transform duration-300">
                                            {feature.text}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
