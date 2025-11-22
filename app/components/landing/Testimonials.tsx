"use client";

import Image from "next/image";

const reviews = [
    {
        author: "Terry B.",
        text: "I absolutely love these for gifts! I'll definitely be ordering more for birthdays and Christmas.",
        stars: 5,
    },
    {
        author: "Terry B.",
        text: "I absolutely love these for gifts! I'll definitely be ordering more for birthdays and Christmas.",
        stars: 5,
    },
    {
        author: "Terry B.",
        text: "I absolutely love these for gifts! I'll definitely be ordering more for birthdays and Christmas.",
        stars: 5,
    },
];

export default function Testimonials() {
    return (
        <section className="w-full bg-[#3e61e1] py-24 lg:py-32 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 2xl:px-32 overflow-hidden">
            <div className="w-full">
                <div className="bg-[#e5fbff] rounded-[5rem] p-12 sm:p-20 lg:p-24 shadow-2xl">
                    <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
                        {/* Left Side - Reviews */}
                        <div className="flex-1 w-full lg:w-1/2 z-10">
                            {/* Title */}
                            <div className="mb-16 text-left">
                                <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-[#2a2a72] leading-tight">
                                    People who've tried it,{" "}
                                    <br />
                                    <span className="relative inline-block mt-2">
                                        <span className="relative z-10">loved it</span>
                                        <span className="absolute inset-0 bg-[#c5ffbc] -z-10 transform -rotate-1 rounded-2xl scale-110 origin-center"></span>
                                    </span>
                                </h2>
                            </div>

                            {/* Reviews List */}
                            <div className="space-y-6 flex flex-col">
                                {reviews.map((review, index) => (
                                    <div
                                        key={index}
                                        className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100 w-full max-w-xl"
                                        style={{
                                            alignSelf: index === 0 ? 'flex-start' : index === 1 ? 'center' : 'flex-end',
                                            transform: index === 1 ? 'translateX(20px)' : index === 2 ? 'translateX(40px)' : 'none',
                                        }}
                                    >
                                        <div className="flex items-center justify-between mb-3">
                                            <div className="flex gap-1">
                                                {[...Array(review.stars)].map((_, i) => (
                                                    <svg key={i} className="w-6 h-6 text-yellow-400 fill-current" viewBox="0 0 20 20">
                                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                    </svg>
                                                ))}
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                                                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                    </svg>
                                                </div>
                                                <span className="text-[#2a2a72] font-bold text-lg">{review.author}</span>
                                            </div>
                                        </div>
                                        <p className="text-[#2a2a72] font-medium text-lg leading-snug">
                                            {review.text}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right Side - Image Collage */}
                        <div className="flex-1 w-full lg:w-1/2 relative h-[400px] sm:h-[500px] lg:h-[600px] mt-8 lg:mt-0">
                            <div className="relative w-full h-full scale-[0.55] sm:scale-[0.75] lg:scale-100 origin-center lg:origin-center transition-transform duration-500">
                                {/* Image 1 - Left Large (Kid in car seat) */}
                                <div className="absolute top-10 left-0 w-64 h-64 lg:w-72 lg:h-72 transform -rotate-3 z-10 hover:z-20 transition-all duration-300 hover:scale-105">
                                    <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl">
                                        <Image src="/landing/testimonial-4.png" alt="Happy Customer" fill className="object-cover" />
                                    </div>
                                </div>

                                {/* Image 2 - Top Right (Girl with air freshener) */}
                                <div className="absolute top-0 right-10 w-48 h-48 lg:w-56 lg:h-56 transform rotate-6 z-10 hover:z-20 transition-all duration-300 hover:scale-105">
                                    <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white/50">
                                        <Image src="/landing/testimonial-1.png" alt="Happy Customer" fill className="object-cover" />
                                    </div>
                                </div>

                                {/* Image 3 - Middle Right (Two guys) */}
                                <div className="absolute top-40 right-0 w-44 h-44 lg:w-52 lg:h-52 transform -rotate-6 z-20 hover:z-30 transition-all duration-300 hover:scale-105">
                                    <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white/50">
                                        <Image src="/landing/testimonial-2.png" alt="Happy Customer" fill className="object-cover" />
                                    </div>
                                </div>

                                {/* Image 4 - Bottom Center (Boy face close up) */}
                                <div className="absolute bottom-10 left-1/3 w-40 h-40 lg:w-48 lg:h-48 transform rotate-3 z-30 hover:z-40 transition-all duration-300 hover:scale-105">
                                    <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white/50">
                                        <Image src="/landing/testimonial-4.png" alt="Happy Customer" fill className="object-cover" />
                                    </div>
                                </div>

                                {/* Image 5 - Bottom Right (Girl in car) */}
                                <div className="absolute bottom-0 right-10 w-48 h-64 lg:w-56 lg:h-80 transform -rotate-2 z-20 hover:z-30 transition-all duration-300 hover:scale-105">
                                    <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl">
                                        <Image src="/landing/testimonial-3.png" alt="Happy Customer" fill className="object-cover" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
