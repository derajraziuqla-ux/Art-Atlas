
import { Link } from '@inertiajs/react';

export default function Navbar() {
    return (
        <nav className="flex items-center justify-between px-8 py-6">

            <Link
                href="/"
                className="text-2xl font-bold tracking-widest"
            >
                STELLAR
            </Link>

            <div className="flex items-center gap-6">
                <Link
                    href="/login"
                    className="text-gray-300 transition hover:text-white"
                >
                    Login
                </Link>

                <Link
                    href="/register"
                    className="rounded-full bg-white px-5 py-2 text-black transition hover:bg-gray-200"
                >
                    Get Started
                </Link>
            </div>

        </nav>
    );
}
