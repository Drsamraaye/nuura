import { Section, Card } from "@/components/UI";
import { experiences } from "@/data/content";
import { Hotel, MapPin, Calendar, CheckCircle2 } from "lucide-react";

export default function ExperiencePage() {
    return (
        <div className="pt-10">
            <Section className="bg-primary/5 pb-32">
                <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in-left">
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-foreground tracking-tight italic">
                        Professional <span className="text-primary not-italic">Experience</span>
                    </h1>
                    <p className="text-xl text-muted leading-relaxed">
                        My journey in hospitality and professional service coordination.
                    </p>
                </div>
            </Section>

            <Section className="-mt-8 md:-mt-20">
                <div className="max-w-4xl mx-auto space-y-8 md:space-y-12">
                    {experiences.map((exp, index) => (
                        <div key={exp.company} className="animate-fade-in-right">
                            <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-secondary/10 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-8 text-secondary/10 group-hover:text-secondary/20 transition-colors">
                                    <Hotel className="h-32 w-32" />
                                </div>

                                <div className="relative z-10 space-y-8">
                                    <div className="space-y-2">
                                        <h2 className="text-2xl md:text-3xl font-bold text-primary italic">{exp.title}</h2>
                                        <p className="text-lg md:text-xl font-semibold text-foreground">{exp.company}</p>
                                    </div>

                                    <div className="flex flex-wrap gap-6 text-muted font-medium">
                                        <div className="flex items-center gap-2">
                                            <MapPin className="h-4 w-4 text-primary" />
                                            {exp.location}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Calendar className="h-4 w-4 text-primary" />
                                            {exp.period}
                                        </div>
                                    </div>

                                    <div className="space-y-4 pt-4">
                                        <h3 className="text-sm uppercase tracking-widest font-bold text-muted">Key Responsibilities</h3>
                                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                                            {exp.responsibilities.map((resp) => (
                                                <li key={resp} className="flex items-start gap-3 bg-secondary/5 p-4 rounded-2xl border border-secondary/10 hover:bg-white transition-colors">
                                                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                                                    <span className="text-muted text-sm md:text-base font-medium">{resp}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </Section>
        </div>
    );
}
