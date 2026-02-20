import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Globe } from "lucide-react";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-white border-t border-secondary/20 mt-20">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {/* Brand Section */}
                    <div className="space-y-4">
                        <h3 className="text-primary text-xl font-bold italic tracking-tight">Nuura Xuseen</h3>
                        <p className="text-muted text-sm leading-relaxed max-w-xs">
                            Empowering women and youth through community development, social work, and continuous learning.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-foreground font-semibold mb-4 text-sm uppercase tracking-wider">Navigation</h4>
                        <ul className="grid grid-cols-2 gap-2">
                            {[
                                { name: "About", href: "/about" },
                                { name: "Experience", href: "/experience" },
                                { name: "Volunteer", href: "/volunteer" },
                                { name: "Skills", href: "/skills" },
                                { name: "Education", href: "/education" },
                                { name: "Events", href: "/events" },
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-muted hover:text-primary text-sm transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Information */}
                    <div>
                        <h4 className="text-foreground font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h4>
                        <ul className="space-y-3">
                            <li className="flex items-center space-x-3 text-muted">
                                <Mail className="h-4 w-4 text-primary" />
                                <span className="text-sm">nuura9900@gmail.com</span>
                            </li>
                            <li className="flex items-center space-x-3 text-muted">
                                <Phone className="h-4 w-4 text-primary" />
                                <span className="text-sm">+252 636629105</span>
                            </li>
                            <li className="flex items-center space-x-3 text-muted">
                                <MapPin className="h-4 w-4 text-primary" />
                                <span className="text-sm">Hargeisa, Somaliland</span>
                            </li>
                            <li className="pt-2 flex space-x-4">
                                <Link href="https://linkedin.com" target="_blank" className="text-muted hover:text-primary transition-colors">
                                    <Linkedin className="h-5 w-5" />
                                </Link>
                                <Link href="#" className="text-muted hover:text-primary transition-colors">
                                    <Globe className="h-5 w-5" />
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-secondary/10 flex flex-col md:flex-row justify-between items-center bg-transparent">
                    <p className="text-muted/60 text-xs">
                        © {currentYear} Nuura Xuseen. All rights reserved.
                    </p>
                    <p className="text-muted/60 text-xs mt-2 md:mt-0 italic">
                        "Education, empathy, and hard work are key tools for changing lives."
                    </p>
                </div>
            </div>
        </footer>
    );
}
