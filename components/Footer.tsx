import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Globe, Twitter, Instagram, Facebook, Github, Youtube, MessageCircle } from "lucide-react";
import { cn } from "@/components/UI";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const socialLinks = [
        { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com", color: "hover:text-[#0077B5]" },
        { name: "Twitter", icon: Twitter, href: "https://twitter.com", color: "hover:text-[#1DA1F2]" },
        { name: "Instagram", icon: Instagram, href: "https://instagram.com", color: "hover:text-[#E4405F]" },
        { name: "Facebook", icon: Facebook, href: "https://facebook.com", color: "hover:text-[#1877F2]" },
        { name: "GitHub", icon: Github, href: "https://github.com", color: "hover:text-[#333]" },
        { name: "YouTube", icon: Youtube, href: "https://youtube.com", color: "hover:text-[#FF0000]" },
        { name: "WhatsApp", icon: MessageCircle, href: "https://wa.me/252636629105", color: "hover:text-[#25D366]" },
    ];

    return (
        <footer className="bg-white border-t border-secondary/20 mt-20">
            <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand Section */}
                    <div className="space-y-6 lg:col-span-1">
                        <h3 className="text-primary text-2xl font-bold italic tracking-tight">Noura Hussein</h3>
                        <p className="text-muted text-sm leading-relaxed max-w-xs">
                            Empowering women and youth through community development, social work, and continuous learning.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="lg:col-span-1">
                        <h4 className="text-foreground font-semibold mb-6 text-sm uppercase tracking-wider">Navigation</h4>
                        <ul className="grid grid-cols-1 gap-3">
                            {[
                                { name: "About Me", href: "/about" },
                                { name: "Experience", href: "/experience" },
                                { name: "Volunteer Work", href: "/volunteer" },
                                { name: "Skills", href: "/skills" },
                                { name: "Education", href: "/education" },
                                { name: "Events", href: "/events" },
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-muted hover:text-primary text-sm transition-colors flex items-center gap-2 group">
                                        <span className="w-1.5 h-1.5 bg-primary/20 rounded-full group-hover:bg-primary transition-colors"></span>
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Information */}
                    <div className="lg:col-span-1">
                        <h4 className="text-foreground font-semibold mb-6 text-sm uppercase tracking-wider">Contact</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start space-x-3 text-muted">
                                <Mail className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                                <span className="text-sm break-all">nuura9900@gmail.com</span>
                            </li>
                            <li className="flex items-center space-x-3 text-muted">
                                <Phone className="h-5 w-5 text-primary shrink-0" />
                                <span className="text-sm">+252 636629105</span>
                            </li>
                            <li className="flex items-start space-x-3 text-muted">
                                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                                <span className="text-sm">Hargeisa, Somaliland</span>
                            </li>
                        </ul>
                    </div>

                    {/* Social Media Links */}
                    <div className="lg:col-span-1">
                        <h4 className="text-foreground font-semibold mb-6 text-sm uppercase tracking-wider">Connect With Me</h4>
                        <div className="grid grid-cols-4 gap-4">
                            {socialLinks.map((social) => (
                                <Link
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={cn(
                                        "w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-muted transition-all duration-300 hover:scale-110 hover:bg-white hover:shadow-lg",
                                        social.color
                                    )}
                                    title={social.name}
                                >
                                    <social.icon className="h-5 w-5" />
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-secondary/10 flex flex-col md:flex-row justify-between items-center bg-transparent">
                    <p className="text-muted/60 text-xs">
                        © {currentYear} Noura Hussein. All rights reserved.
                    </p>
                    <p className="text-muted/60 text-xs mt-2 md:mt-0 italic">
                        "Education, empathy, and hard work are key tools for changing lives."
                    </p>
                </div>
            </div>
        </footer>
    );
}
