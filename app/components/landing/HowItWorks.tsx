"use client";

import Image from "next/image";

export default function HowItWorks() {
    const steps = [
        {
            id: 1,
            image: "/landing/step-1.png",
            text: "Upload any photo you like and any shape you want",
        },
        {
            id: 2,
            image: "/landing/step-2.png",
            text: "Feel free to choose from our natural scent collections",
        },
        {
            id: 3,
            image: "/landing/step-3.png",
            text: "Hang it in your car, gift it to your loved ones",
        },
    ];

    return (
        <section className="w-full bg-[#e5fbff] py-24 lg:py-32 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 2xl:px-32 overflow-hidden">
            <div className="w-full">
                {/* Title */}
                <div className="text-center mb-24 lg:mb-32">
                    <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-[#2a2a72] inline-block relative z-10">
                        How it{" "}
                        <span className="relative inline-block">
                            works
                            <span className="absolute inset-0 bg-[#c5ffbc] -z-10 transform -rotate-2 scale-110 rounded-xl opacity-80"></span>
                        </span>
                    </h2>
                </div>

                {/* Steps Container */}
                <div className="relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-6 lg:top-7 left-[16.5%] right-[16.5%] h-[3px] bg-gray-300"></div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-12 lg:gap-20">
                        {steps.map((step) => (
                            <div key={step.id} className="flex flex-col items-center relative z-10">
                                {/* Step Indicator */}
                                <div className="flex items-center gap-4 mb-10 bg-[#e5fbff] px-2">
                                    <span className="text-[#2a2a72] font-bold text-2xl lg:text-3xl">Step</span>
                                    <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-[#393be7] flex items-center justify-center text-white font-bold text-xl lg:text-2xl shadow-lg">
                                        {step.id}
                                    </div>
                                </div>

                                {/* Card */}
                                <div className="relative w-full max-w-md aspect-square mb-10 group">
                                    {/* Green Background Shape - Loose Blob */}
                                    <div
                                        className="absolute inset-0 bg-[#c5ffbc] rounded-[3.5rem] transform transition-transform duration-500 group-hover:scale-105 group-hover:rotate-2 shadow-md opacity-80"
                                        style={{
                                            transform: step.id % 2 === 0 ? 'rotate(4deg)' : 'rotate(-4deg)',
                                        }}
                                    ></div>

                                    {/* White Card */}
                                    <div className="absolute inset-4 bg-white rounded-[3rem] shadow-xl flex items-center justify-center p-8 overflow-hidden transition-transform duration-500 group-hover:-translate-y-2 border-[5px] border-white">
                                        <div className="relative w-full h-full">
                                            <Image
                                                src={step.image}
                                                alt={`Step ${step.id}`}
                                                fill
                                                className="object-contain p-4"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Description */}
                                <p className="text-center text-[#2a2a72] font-medium text-xl sm:text-2xl lg:text-3xl max-w-[300px] leading-relaxed">
                                    {step.text}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
