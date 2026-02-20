import { Section, Card } from "@/components/UI";
import { technicalSkills, softSkills } from "@/data/content";
import { Check, Cpu, UserCheck } from "lucide-react";

export default function SkillsPage() {
    return (
        <div className="pt-10">
            <Section className="bg-primary/5 pb-32">
                <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in-left">
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-foreground tracking-tight italic">
                        Skills & <span className="text-primary not-italic">Competencies</span>
                    </h1>
                    <p className="text-xl text-muted leading-relaxed">
                        A combination of technical proficiency and essential interpersonal abilities.
                    </p>
                </div>
            </Section>

            <Section className="-mt-8 md:-mt-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto">
                    {/* Technical Skills */}
                    <div className="animate-fade-in-left">
                        <h2 className="text-3xl font-bold text-foreground mb-8 flex items-center gap-3 italic">
                            <Cpu className="h-8 w-8 text-primary" /> Technical Skills
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {technicalSkills.map((skill) => (
                                <div
                                    key={skill}
                                    className="bg-white p-5 rounded-2xl shadow-sm border border-secondary/10 flex items-center gap-4 hover:border-primary/30 transition-colors"
                                >
                                    <div className="bg-primary/10 p-2 rounded-lg">
                                        <Check className="h-4 w-4 text-primary" />
                                    </div>
                                    <span className="font-semibold text-foreground">{skill}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Soft Skills */}
                    <div className="animate-fade-in-right">
                        <h2 className="text-3xl font-bold text-foreground mb-8 flex items-center gap-3 italic">
                            <UserCheck className="h-8 w-8 text-primary" /> Soft Skills
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {softSkills.map((skill) => (
                                <div
                                    key={skill}
                                    className="bg-white p-5 rounded-2xl shadow-sm border border-secondary/10 flex items-center gap-4 hover:border-accent/30 transition-colors"
                                >
                                    <div className="bg-accent/10 p-2 rounded-lg">
                                        <Check className="h-4 w-4 text-accent" />
                                    </div>
                                    <span className="font-semibold text-foreground">{skill}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </Section>

            <Section className="py-12 md:py-24">
                <div className="bg-primary p-8 md:p-12 rounded-[2rem] md:rounded-[3.5rem] text-center text-white space-y-4 shadow-xl">
                    <h3 className="text-xl md:text-2xl font-bold italic">Continuous Learning Mindset</h3>
                    <p className="text-white/70 text-sm md:text-base max-w-2xl mx-auto">
                        I am continuously working to improve my communication, leadership, and project management skills to better serve the community.
                    </p>
                </div>
            </Section>
        </div>
    );
}
