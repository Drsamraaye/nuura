"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X, FileText, ArrowUpRight, ChevronDown, Award, Cpu, Heart, Briefcase, GraduationCap } from "lucide-react";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Experience", href: "/experience" },
    {
        name: "Expertise",
        href: "#",
        subLinks: [
            { name: "Career Objectives", href: "/objectives", icon: <Briefcase className="w-4 h-4" /> },
            { name: "Education", href: "/education", icon: <GraduationCap className="w-4 h-4" /> },
            { name: "Skills", href: "/skills", icon: <Cpu className="w-4 h-4" /> },
            { name: "Volunteer", href: "/volunteer", icon: <Heart className="w-4 h-4" /> },
            { name: "Portfolio", href: "/portfolio", icon: <Award className="w-4 h-4" /> },
        ]
    },
    { name: "Events", href: "/events" },
    { name: "Contact", href: "/contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`sticky top-0 z-50 transition-all duration-500 ${scrolled
                ? "bg-white/80 backdrop-blur-xl shadow-lg border-b border-primary/5 py-2"
                : "bg-transparent py-4"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex-shrink-0 flex items-center space-x-2 md:space-x-3">
                        <Link href="/" className="group flex items-center space-x-2 md:space-x-3">
                            <div className="relative w-10 h-10 md:w-14 md:h-14 rounded-full overflow-hidden border-2 border-primary/20 group-hover:border-primary transition-colors">
                                <Image
                                    src="/serena.jpeg"
                                    alt="Nuura Xuseen"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <span className="text-foreground text-lg md:text-xl font-bold tracking-tight group-hover:text-primary transition-colors">
                                Noura <span className="text-primary italic">Hussein</span>
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Navbar */}
                    <div className="hidden lg:flex items-center space-x-1">
                        {navLinks.map((link) => (
                            <div key={link.name} className="relative group/menuItem">
                                {link.subLinks ? (
                                    <div className="relative">
                                        <button
                                            className="px-3 py-2 text-foreground/70 hover:text-primary hover:bg-primary/5 rounded-full text-sm font-bold uppercase tracking-widest transition-all flex items-center gap-1.5"
                                        >
                                            {link.name}
                                            <ChevronDown className="w-4 h-4 transition-transform group-hover/menuItem:rotate-180" />
                                        </button>

                                        {/* Dropdown Menu */}
                                        <div className="absolute top-full left-0 pt-4 opacity-0 invisible group-hover/menuItem:opacity-100 group-hover/menuItem:visible transition-all duration-300 translate-y-2 group-hover/menuItem:translate-y-0">
                                            <div className="w-64 bg-white/95 backdrop-blur-xl shadow-2xl rounded-3xl border border-primary/5 p-3 grid gap-1">
                                                {link.subLinks.map((sub) => (
                                                    <Link
                                                        key={sub.name}
                                                        href={sub.href}
                                                        className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-primary/5 text-foreground/70 hover:text-primary transition-all group/subItem"
                                                    >
                                                        <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center group-hover/subItem:bg-primary/10 transition-colors">
                                                            {sub.icon}
                                                        </div>
                                                        <span className="text-xs font-bold uppercase tracking-wider">{sub.name}</span>
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <Link
                                        href={link.href}
                                        className="px-3 py-2 text-foreground/70 hover:text-primary hover:bg-primary/5 rounded-full text-sm font-bold uppercase tracking-widest transition-all"
                                    >
                                        {link.name}
                                    </Link>
                                )}
                            </div>
                        ))}
                        <div className="pl-4 ml-4 border-l border-primary/10">
                            <Link
                                href="/resume.pdf"
                                target="_blank"
                                className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-primary/90 transition-all shadow-md hover:shadow-primary/20 group"
                            >
                                Resume <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </Link>
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="lg:hidden flex items-center space-x-4">
                        <Link
                            href="/resume.pdf"
                            target="_blank"
                            className="p-2 text-primary hover:bg-primary/5 rounded-full transition-colors"
                        >
                            <FileText className="h-5 w-5" />
                        </Link>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-full text-foreground hover:text-primary hover:bg-primary/5 focus:outline-none transition-colors"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="lg:hidden bg-white/95 backdrop-blur-xl border-b border-primary/5 animate-fade-in-down max-h-[80vh] overflow-y-auto">
                    {/* Mobile Menu Header/Branding */}
                    <div className="px-6 py-8 border-b border-primary/5 mb-4 bg-primary/5">
                        <div className="flex items-center gap-4">
                            <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-primary/20 shadow-lg">
                                <Image
                                    src="/serena.jpeg"
                                    alt="Nuura Xuseen"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div>
                                <div className="text-foreground font-bold text-xl tracking-tight">Noura <span className="text-primary italic">Hussein</span></div>
                                <p className="text-muted text-xs font-medium mt-1">Social Impact Strategist</p>
                            </div>
                        </div>
                    </div>

                    <div className="px-4 pb-8 space-y-2">
                        {navLinks.map((link) => (
                            <div key={link.name}>
                                {link.subLinks ? (
                                    <div className="space-y-1">
                                        <button
                                            onClick={() => setActiveSubmenu(activeSubmenu === link.name ? null : link.name)}
                                            className="w-full flex items-center justify-between px-4 py-3 text-foreground/70 hover:text-primary hover:bg-primary/5 rounded-2xl text-base font-bold uppercase tracking-widest transition-all"
                                        >
                                            {link.name}
                                            <ChevronDown className={`w-5 h-5 transition-transform ${activeSubmenu === link.name ? 'rotate-180' : ''}`} />
                                        </button>
                                        {activeSubmenu === link.name && (
                                            <div className="pl-6 space-y-1 animate-fade-in-down">
                                                {link.subLinks.map((sub) => (
                                                    <Link
                                                        key={sub.name}
                                                        href={sub.href}
                                                        className="flex items-center gap-3 px-4 py-3 text-foreground/60 hover:text-primary hover:bg-primary/5 rounded-2xl text-sm font-bold uppercase tracking-widest transition-all"
                                                        onClick={() => setIsOpen(false)}
                                                    >
                                                        {sub.icon}
                                                        {sub.name}
                                                    </Link>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <Link
                                        href={link.href}
                                        className="block px-4 py-3 text-foreground/70 hover:text-primary hover:bg-primary/5 rounded-2xl text-base font-bold uppercase tracking-widest transition-all"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {link.name}
                                    </Link>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
}
