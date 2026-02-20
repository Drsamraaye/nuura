"use client"
import Image from "next/image";
import Link from "next/link";
import { Section, Button } from "@/components/UI";
import { events } from "@/data/content";
import { Calendar, Tag, Image as ImageIcon, ArrowUpRight, Award, ShieldCheck, Zap } from "lucide-react";

export default function EventsPage() {
    return (
        <div className="bg-background">
            {/* Editorial Hero Section */}
            <Section className="pt-24 pb-16 border-b border-primary/5 relative overflow-hidden">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px] -z-10"></div>
                <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-accent/5 rounded-full blur-[100px] -z-10"></div>

                <div className="max-w-5xl mx-auto">
                    <div className="inline-flex items-center space-x-2 bg-primary/5 border border-primary/10 px-4 py-1.5 rounded-full mb-8 animate-fade-in-left">
                        <Award className="w-4 h-4 text-primary" />
                        <span className="text-primary text-[10px] font-bold uppercase tracking-[0.2em]">Professional Milestones</span>
                    </div>

                    <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold text-foreground tracking-tighter leading-[0.9] mb-8 animate-fade-in-left">
                        Engagement <span className="text-primary italic font-serif">&</span> <br />
                        <span className="text-accent underline decoration-accent/20 underline-offset-8">Impact</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-muted leading-relaxed max-w-2xl font-medium animate-fade-in-left delay-100">
                        A curated record of professional exposure, high-standard service excellence, and organizational recognition.
                    </p>
                </div>
            </Section>

            {/* Professional Timeline / Editorial Grid */}
            <Section className="py-12 md:py-20">
                <div className="space-y-20 md:space-y-32">
                    {events.map((event, index) => (
                        <div
                            key={event.id}
                            className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 md:gap-24 items-center group`}
                        >
                            {/* Visual Side */}
                            <div className="flex-1 w-full animate-fade-in-left relative">
                                <div className="absolute inset-0 bg-primary/20 rounded-[2.5rem] blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-1000"></div>
                                <div className="relative aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl border border-secondary/20 bg-secondary/5">
                                    {event.image ? (
                                        <Image
                                            src={event.image}
                                            alt={event.title}
                                            fill
                                            className="object-cover transition-transform duration-1000 group-hover:scale-105"
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-secondary/10 flex items-center justify-center">
                                            <ImageIcon className="w-12 h-12 text-primary/10" />
                                        </div>
                                    )}

                                    {/* Glassmorphism Metadata Overlay */}
                                    <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-white/20 backdrop-blur-xl border border-white/30 shadow-lg translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                        <div className="flex justify-between items-center">
                                            <div className="flex items-center gap-2">
                                                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                                                    <Tag className="w-4 h-4 text-white" />
                                                </div>
                                                <span className="text-white font-bold text-xs uppercase tracking-widest">{event.organization}</span>
                                            </div>
                                            <span className="text-white/80 text-[10px] font-bold tracking-widest">{event.date}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Content Side */}
                            <div className="flex-1 space-y-8 animate-fade-in-right">
                                <div className="flex items-center gap-4">
                                    <div className="h-[2px] w-12 bg-accent/30"></div>
                                    <span className="text-accent text-xs font-bold uppercase tracking-[0.3em]">{event.role}</span>
                                </div>

                                <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-[1.1] transition-colors">
                                    {event.title}
                                </h2>

                                <p className="text-lg text-muted leading-relaxed font-medium">
                                    {event.description}
                                </p>

                                <div className="grid grid-cols-2 gap-6 pt-4">
                                    <div className="p-4 rounded-2xl bg-primary/5 border border-primary/10 flex items-center gap-3">
                                        <ShieldCheck className="w-5 h-5 text-primary" />
                                        <span className="text-[10px] font-bold text-foreground uppercase tracking-widest leading-none">Excellence<br />Verified</span>
                                    </div>
                                    <div className="p-4 rounded-2xl bg-accent/5 border border-accent/10 flex items-center gap-3">
                                        <Zap className="w-5 h-5 text-accent" />
                                        <span className="text-[10px] font-bold text-foreground uppercase tracking-widest leading-none">High-Impact<br />Deliverable</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </Section>

            <Section className="py-12 md:py-32">
                <div className="relative bg-foreground rounded-[2rem] md:rounded-[4rem] p-8 md:p-32 text-center text-white overflow-hidden shadow-3xl">
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/20 to-transparent opacity-50"></div>
                    <div className="absolute -top-24 -right-24 w-96 h-96 bg-accent/10 rounded-full blur-[100px]"></div>

                    <div className="relative z-10 space-y-6 md:space-y-8 max-w-3xl mx-auto">
                        <h2 className="text-2xl md:text-6xl font-bold italic font-serif leading-tight">
                            Elevate your next project with dedicated service.
                        </h2>
                        <p className="text-white/60 text-base md:text-xl font-medium">
                            I am currently open to new collaborations and high-impact social projects where professionalism and excellence are required.
                        </p>
                        <div className="pt-4 md:pt-8 text-center flex justify-center">
                            <Link href="/contact" className="w-full sm:w-auto">
                                <Button size="lg" className="w-full bg-white text-foreground hover:bg-accent border-none shadow-2xl px-8 py-7 rounded-full flex items-center justify-center gap-3 group">
                                    Secure a Collaboration <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </Section>
        </div>
    );
}
