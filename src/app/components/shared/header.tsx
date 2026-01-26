"use client";

import LogoComponent from "./components/LogoComponent";
import NavComponent from "./components/NavComponent";
import { useState } from "react";
import { navItems } from "@/app/data/navItems";
import Link from "next/link";

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="bg-[black] p-4 relative">
            <div className="mx-auto max-w-[1240px]">
                <div className="flex justify-between items-center">
                    <LogoComponent />
                    <NavComponent isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
                </div>
            </div>
            
            {/* Mobile Dropdown Menu - positioned at header level */}
            {isMenuOpen && (
                <div className="absolute top-full left-0 right-0 bg-black border-t border-gray-700 shadow-lg z-[100] md:hidden">
                    <nav className="flex flex-col py-2">
                        {navItems.map((item) => (
                            <Link
                                href={item.href}
                                key={item.name}
                                className="px-4 py-3 text-white hover:bg-gray-800 transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </nav>
                </div>
            )}
        </header>
    )
}

export default Header;