import Link from "next/link";
import Image from "next/image";
import { Section, Card, Button } from "@/components/UI";
import { experiences, volunteerWork, technicalSkills, softSkills } from "@/data/content";
import { ArrowRight, Linkedin, Mail, Heart, Zap, Award } from "lucide-react";

export default function Home() {
    return (
        <div>
            {/* Hero Section */}
            <Section className="bg-background pt-20 md:pt-32 pb-16 md:pb-32 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10"></div>
                <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-accent/5 rounded-full blur-[100px] -z-10"></div>

                <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-24">
                    <div className="flex-[1.2] space-y-10 animate-fade-in-left flex flex-col items-center md:items-start text-center md:text-left">
                        <div className="inline-flex items-center space-x-3 bg-primary/5 border border-primary/10 px-5 py-2 rounded-full">
                            <span className="w-2.5 h-2.5 bg-primary rounded-full animate-pulse"></span>
                            <span className="text-primary text-[10px] font-bold uppercase tracking-[0.2em]">Open for Collaboration</span>
                        </div>

                        <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold text-foreground leading-[0.95] tracking-tighter">
                            Empowering <span className="text-primary font-serif italic">Communities</span> <br className="hidden md:block" />
                            through <span className="text-accent underline decoration-accent/20 underline-offset-8">Dedication</span>.
                        </h1>

                        <p className="text-xl md:text-2xl text-muted leading-relaxed max-w-2xl font-medium">
                            I am <span className="text-foreground font-bold border-b-2 border-accent/20">Noura Hussein</span>, a social impact strategist focused on community development and sustainable social work.
                        </p>

                        <div className="flex flex-wrap justify-center md:justify-start gap-4 md:gap-6 pt-4">
                            <Link href="/contact" className="w-full sm:w-auto">
                                <Button size="lg" className="w-full px-10 py-7 rounded-full text-sm font-bold uppercase tracking-widest flex items-center justify-center gap-3 group shadow-2xl shadow-primary/20">
                                    Collaborate With Me <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </Link>
                            <Link href="/resume.pdf" target="_blank" className="w-full sm:w-auto">
                                <Button variant="outline" size="lg" className="w-full px-10 py-7 rounded-full text-sm font-bold uppercase tracking-widest flex items-center justify-center gap-3 border-2 border-primary/20 hover:border-primary transition-all">
                                    Download CV <Zap className="h-4 w-4" />
                                </Button>
                            </Link>
                        </div>
                    </div>

                    <div className="flex-1 relative animate-fade-in-right w-full">
                        <div className="relative w-full aspect-[4/5] max-w-lg mx-auto group">
                            {/* Decorative Background Elements */}
                            <div className="absolute inset-0 bg-primary/20 rounded-[3rem] blur-3xl opacity-20 -z-10 group-hover:opacity-40 transition-opacity duration-1000"></div>
                            <div className="absolute -inset-4 border border-primary/10 rounded-[3.5rem] -rotate-2 group-hover:rotate-0 transition-transform duration-700"></div>

                            {/* Main Image Container */}
                            <div className="w-full h-full rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white relative z-10 transition-transform duration-700 group-hover:-translate-y-2">
                                <Image
                                    src="/serena.jpeg"
                                    alt="Noura Hussein"
                                    fill
                                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                            </div>

                            {/* Achievement Badge */}
                            <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 bg-white p-4 md:p-6 rounded-2xl md:rounded-3xl shadow-2xl border border-primary/5 z-20 animate-float">
                                <div className="flex items-center gap-3 md:gap-4">
                                    <div className="w-10 h-10 md:w-12 md:h-12 bg-accent/10 rounded-full flex items-center justify-center">
                                        <Award className="h-5 w-5 md:h-6 md:w-6 text-accent" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[8px] md:text-[10px] font-bold text-accent uppercase tracking-widest">Excellence</span>
                                        <span className="text-xs md:text-sm font-bold text-foreground">Social Impact</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Section>

            {/* Quick Highlights Section */}
            <Section className="bg-white">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">Highlighting My Contributions</h2>
                    <p className="text-muted max-w-2xl mx-auto">
                        A glance at my core focus areas and professional journey.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <Card
                        title="Professional Experience"
                        subtitle="Hospitality & Service"
                        icon={<Zap className="h-6 w-6" />}
                    >
                        <p className="mb-4">Internalized high-end customer service and hospitality coordination at Hotel Serene Sarovar Premier.</p>
                        <Link href="/experience" className="text-primary font-bold text-sm flex items-center gap-1 group">
                            View Experience <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </Card>

                    <Card
                        title="Volunteer Impact"
                        subtitle="Community Empowerment"
                        icon={<Heart className="h-6 w-6" />}
                    >
                        <p className="mb-4">Active participant in youth development and community support programs across Hargeisa.</p>
                        <Link href="/volunteer" className="text-primary font-bold text-sm flex items-center gap-1 group">
                            View Volunteer Work <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </Card>

                    <Card
                        title="Core Skills"
                        subtitle="Digital & Leadership"
                        icon={<Award className="h-6 w-6" />}
                    >
                        <p className="mb-4">Proficient in Google Workspace, Microsoft Office, and advanced Report Writing & Documentation.</p>
                        <Link href="/skills" className="text-primary font-bold text-sm flex items-center gap-1 group">
                            View All Skills <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </Card>
                </div>
            </Section>

            <Section className="bg-primary/5 py-12 md:py-24">
                <div className="bg-primary rounded-[2rem] md:rounded-[3rem] p-8 md:p-20 text-center text-white space-y-6 md:space-y-8 relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl"></div>

                    <h2 className="text-3xl md:text-5xl font-bold max-w-3xl mx-auto leading-tight italic">
                        Looking for a dedicated professional for your next social project?
                    </h2>
                    <p className="text-white/70 text-base md:text-lg max-w-xl mx-auto">
                        I am always open to meaningful conversations and new opportunities to serve the community.
                    </p>
                    <div className="flex justify-center pt-4">
                        <Link href="/contact" className="w-full sm:w-auto">
                            <Button size="lg" className="w-full bg-white text-primary hover:bg-secondary px-12 py-7 rounded-full font-bold">
                                Contact Me
                            </Button>
                        </Link>
                    </div>
                </div>
            </Section>
        </div>
    );
}
