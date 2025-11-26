"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const pathname = usePathname();

    const links = [
        { name: "Home", href: "/" },
        { name: "Projects", href: "/projects" },
        { name: "About", href: "/about" },
        { name: "Contact Us", href: "/contact" },
    ];

    return (
        <nav className="w-full bg-blue text-wh-200 sticky top-0 z-50 shadow-lg">
            <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

                {/* --- LOGO IMAGE REPLACING TEXT --- */}
                <Link href="/" className="flex items-center">
                    <img
                        src="/Logo 3.png"
                        alt="AZEJAN Logo"
                        className="h-12 w-auto select-none"
                    />
                </Link>

                {/* Nav Links */}
                <div className="flex gap-6">
                    {links.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={`transition px-3 py-1 rounded-lg
                                ${pathname === link.href
                                ? "bg-blue-200 text-black font-semibold"
                                : "hover:bg-blacke-200/30"}
                            `}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>
            </div>
        </nav>
    );
}
