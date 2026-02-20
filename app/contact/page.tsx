"use client"
import { Section, Card, Button } from "@/components/UI";
import { Mail, Phone, MapPin, Linkedin, Send, MessageCircle } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="pt-10">
            <Section className="bg-primary/5 pb-32">
                <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in-left">
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-foreground tracking-tight italic">
                        Get in <span className="text-primary not-italic">Touch</span>
                    </h1>
                    <p className="text-xl text-muted leading-relaxed">
                        I am always open to new opportunities, collaborations, and meaningful conversations.
                    </p>
                </div>
            </Section>

            <Section className="-mt-8 md:-mt-20">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12 max-w-7xl mx-auto">
                    {/* Contact Information */}
                    <div className="lg:col-span-1 space-y-6 animate-fade-in-left">
                        <h2 className="text-3xl font-bold text-foreground italic mb-8">Contact Details</h2>

                        <div className="space-y-4">
                            <Card className="p-6 border-l-4 border-l-primary group">
                                <div className="flex items-center gap-4">
                                    <div className="bg-primary/10 p-4 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-all">
                                        <Mail className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <p className="text-xs uppercase tracking-widest font-bold text-muted">Email Me</p>
                                        <p className="text-foreground font-bold italic">nuura9900@gmail.com</p>
                                    </div>
                                </div>
                            </Card>

                            <Card className="p-6 border-l-4 border-l-accent group">
                                <div className="flex items-center gap-4">
                                    <div className="bg-accent/10 p-4 rounded-2xl text-accent group-hover:bg-accent group-hover:text-white transition-all">
                                        <MessageCircle className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <p className="text-xs uppercase tracking-widest font-bold text-muted">WhatsApp / Phone</p>
                                        <p className="text-foreground font-bold italic">+252 636629105</p>
                                    </div>
                                </div>
                            </Card>

                            <Card className="p-6 border-l-4 border-l-secondary group">
                                <div className="flex items-center gap-4">
                                    <div className="bg-secondary/10 p-4 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-all">
                                        <MapPin className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <p className="text-xs uppercase tracking-widest font-bold text-muted">Location</p>
                                        <p className="text-foreground font-bold italic">Hargeisa, Somaliland</p>
                                    </div>
                                </div>
                            </Card>

                            <Card className="p-6 border-l-4 border-l-primary/30 group">
                                <div className="flex items-center gap-4">
                                    <div className="bg-primary/5 p-4 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-all">
                                        <Linkedin className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <p className="text-xs uppercase tracking-widest font-bold text-muted">LinkedIn</p>
                                        <p className="text-foreground font-bold italic">@nuura-xuseen</p>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-2 animate-fade-in-right">
                        <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-secondary/10 space-y-8">
                            <h2 className="text-3xl font-bold text-foreground italic tracking-tight">Send a Message</h2>
                            <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={(e) => e.preventDefault()}>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-muted uppercase tracking-wider ml-1">Full Name</label>
                                    <input
                                        type="text"
                                        placeholder="John Doe"
                                        className="w-full bg-secondary/5 border border-secondary/20 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:bg-white transition-all"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-muted uppercase tracking-wider ml-1">Email Address</label>
                                    <input
                                        type="email"
                                        placeholder="john@example.com"
                                        className="w-full bg-secondary/5 border border-secondary/20 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:bg-white transition-all"
                                    />
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-sm font-bold text-muted uppercase tracking-wider ml-1">Subject</label>
                                    <input
                                        type="text"
                                        placeholder="Collaboration Inquiry"
                                        className="w-full bg-secondary/5 border border-secondary/20 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:bg-white transition-all"
                                    />
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-sm font-bold text-muted uppercase tracking-wider ml-1">Message</label>
                                    <textarea
                                        rows={5}
                                        placeholder="How can I help you?"
                                        className="w-full bg-secondary/5 border border-secondary/20 rounded-2xl px-6 py-8 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:bg-white transition-all resize-none"
                                    ></textarea>
                                </div>
                                <div className="md:col-span-2 pt-4 flex flex-col sm:flex-row gap-4">
                                    <Button size="lg" className="w-full sm:w-auto px-10 py-7 rounded-full text-sm font-bold uppercase tracking-widest flex items-center justify-center gap-3 group shadow-2xl shadow-primary/20">
                                        <Send className="h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /> Send Message
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </Section>
        </div>
    );
}
