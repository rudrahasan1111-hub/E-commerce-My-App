
"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="w-full bg-red-500 text-white">
            <div className="max-w-7xl mx-auto px-6 py-8 flex items-center justify-between">

                {/* Logo */}
                <h1 className="text-4xl font-bold">MyApp</h1>

                {/* Desktop Links */}
                <ul className="hidden md:flex gap-7">
                    <li>
                        <Link href="/" className="hover:text-blue-300">
                            Home
                        </Link>
                  
                    </li>
                    <li>
                        <Link href="/about" className="hover:text-blue-300">
                            About
                        </Link>
                    </li>
                    <li>
                        <Link href="/contact" className="hover:text-blue-300">
                            Contact
                        </Link>
                    </li>
                           <li>
                        <Link href="/" className="hover:text-blue-300">
                            Login
                        </Link>
                    </li>
                </ul>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-2xl"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    ☰
                </button>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <ul className="md:hidden bg-red-600 px-6 py-4 space-y-3">
                    <li>
                        <Link href="/" onClick={() => setMenuOpen(false)}>
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link href="/about" onClick={() => setMenuOpen(false)}>
                            About
                        </Link>
                    </li>
                    <li>
                        <Link href="/contact" onClick={() => setMenuOpen(false)}>
                            Contact
                        </Link>
                    </li>
                </ul>
            )}
        </nav>
    );
}
