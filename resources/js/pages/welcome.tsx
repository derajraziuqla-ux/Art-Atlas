import Navbar from '@/components/navbar';

import { Head, Link } from '@inertiajs/react';

export default function Welcome() {
    return (
        <>
            <Head title="STELLAR - Discover Beyond Earth" />

            <div className="min-h-screen bg-[#080B18] text-white">

                {/* Navigation */}
                <Navbar />

                {/* Hero Section */}
                
                <main className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-[url('https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=2000')] bg-cover bg-center px-6 text-center">

                    {/* Dark overlay */}
                    <div className="absolute inset-0 bg-[#080B18]/65"></div>

                            {/* Hero content */}
                        <div className="relative z-10 max-w-4xl">

                                <p className="mb-6 text-sm uppercase tracking-[0.4em] text-blue-300">
                                    Your journey through the cosmos
                                </p>

                                    <h2 className="text-5xl font-bold leading-tight md:text-7xl">
                                            Discover Beyond Earth.
                                    </h2>

                                <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-300">
                                    Explore the wonders of our universe, discover
                                    celestial objects, and create your own
                                        personal observatory.
                                </p>

                            <Link
                                href="/register"
                                className="mt-10 inline-block rounded-full bg-blue-500 px-8 py-4 font-semibold transition hover:scale-105 hover:bg-blue-400"
                                >
                                Begin Your Journey
                            </Link>

                        </div>

                </main>


            </div>
        </>
    );
}
