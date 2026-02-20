import { Section, Card } from "@/components/UI";
import { education } from "@/data/content";
import { GraduationCap, Award, BookOpen, FileCheck } from "lucide-react";

export default function EducationPage() {
    return (
        <div className="pt-10">
            <Section className="bg-primary/5 pb-32">
                <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in-left">
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-foreground tracking-tight italic">
                        Education & <span className="text-primary not-italic">Training</span>
                    </h1>
                    <p className="text-xl text-muted leading-relaxed">
                        Academic achievements and professional certifications that shape my expertise.
                    </p>
                </div>
            </Section>

            <Section className="-mt-8 md:-mt-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto">
                    {/* Academic Background */}
                    <div className="animate-fade-in-left">
                        <h2 className="text-3xl font-bold text-foreground mb-8 flex items-center gap-3 italic">
                            <GraduationCap className="h-8 w-8 text-primary" /> Academic Background
                        </h2>
                        <div className="space-y-6">
                            {education.academic.map((edu) => (
                                <div
                                    key={edu.degree}
                                    className="bg-white p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] shadow-sm border border-secondary/10 relative overflow-hidden group"
                                >
                                    <div className="absolute top-0 right-0 p-6 text-secondary/10 group-hover:text-secondary/20 transition-colors">
                                        <BookOpen className="h-16 w-16" />
                                    </div>
                                    <div className="relative z-10 space-y-2">
                                        <h3 className="text-xl md:text-2xl font-bold text-primary italic">{edu.degree}</h3>
                                        <p className="text-base md:text-lg font-semibold text-foreground">{edu.field}</p>
                                        <p className="text-muted">{edu.institution}</p>
                                        <div className="inline-block mt-4 px-4 py-1 bg-accent/10 text-accent rounded-full text-sm font-bold">
                                            {edu.status}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Professional Trainings */}
                    <div className="animate-fade-in-right">
                        <h2 className="text-3xl font-bold text-foreground mb-8 flex items-center gap-3 italic">
                            <Award className="h-8 w-8 text-primary" /> Professional Trainings
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {education.trainings.map((training) => (
                                <Card
                                    key={training}
                                    className="p-5 border-l-4 border-l-accent/40 flex items-center gap-4 bg-white"
                                >
                                    <FileCheck className="h-5 w-5 text-accent shrink-0" />
                                    <span className="font-semibold text-muted text-sm">{training}</span>
                                </Card>
                            ))}
                        </div>
                    </div>
                </div>
            </Section>
        </div>
    );
}
