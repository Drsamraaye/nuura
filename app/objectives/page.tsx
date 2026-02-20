import { Section, Card } from "@/components/UI";
import { careerObjectives } from "@/data/content";
import { Users, Heart, GraduationCap, Trophy, Zap, Target } from "lucide-react";

const icons: Record<string, any> = {
    Users: Users,
    Heart: Heart,
    GraduationCap: GraduationCap,
    Trophy: Trophy,
    Zap: Zap,
};

export default function ObjectivesPage() {
    return (
        <div className="pt-10">
            <Section className="bg-primary/5 pb-32">
                <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in-left">
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-foreground tracking-tight italic">
                        Career <span className="text-primary not-italic">Objectives</span>
                    </h1>
                    <p className="text-xl text-muted leading-relaxed">
                        My vision for professional development and meaningful impact.
                    </p>
                </div>
            </Section>

            <Section className="-mt-8 md:-mt-20">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {careerObjectives.map((obj, index) => {
                        const Icon = icons[obj.icon] || Target;
                        return (
                            <div
                                key={obj.title}
                                className="animate-fade-in-right"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <Card
                                    title={obj.title}
                                    icon={<Icon className="h-6 w-6 md:h-8 md:w-8" />}
                                    className="h-full border-b-4 border-b-primary/40 p-6 md:p-8"
                                >
                                    <p className="text-base md:text-lg mt-2 text-muted-foreground">{obj.description}</p>
                                </Card>
                            </div>
                        );
                    })}
                </div>
            </Section>
        </div>
    );
}
