import { navItems } from "@/app/data/navItems";
import Link from "next/link";

interface NavComponentProps {
    isMenuOpen: boolean;
    setIsMenuOpen: (open: boolean) => void;
}

const NavComponent = ({ isMenuOpen, setIsMenuOpen }: NavComponentProps) => {
    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <div className="relative">
            {/* Desktop Navigation */}
            <nav className="hidden md:flex text-white gap-4 text-2xl">
                {navItems.map((item) => (
                    <Link href={item.href} key={item.name} className="hover:text-gray-300 transition-colors">
                        {item.name}
                    </Link>
                ))}
            </nav>

            {/* Mobile Hamburger Button */}
            <button
                onClick={toggleMenu}
                className="md:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1"
                aria-label="Toggle menu"
            >
                <span
                    className={`w-6 h-0.5 bg-white transition-all duration-300 ${
                        isMenuOpen ? "rotate-45 translate-y-1.5" : ""
                    }`}
                />
                <span
                    className={`w-6 h-0.5 bg-white transition-all duration-300 ${
                        isMenuOpen ? "opacity-0" : ""
                    }`}
                />
                <span
                    className={`w-6 h-0.5 bg-white transition-all duration-300 ${
                        isMenuOpen ? "-rotate-45 -translate-y-1.5" : ""
                    }`}
                />
            </button>
        </div>
    );
};

export default NavComponent;