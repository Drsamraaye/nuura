import { Section, Card } from "@/components/UI";
import { volunteerWork } from "@/data/content";
import { Users, ScrollText, Megaphone, Search } from "lucide-react";

const icons: Record<string, any> = {
    "Community Support Activities": Users,
    "Youth & Women Empowerment Initiatives": ScrollText,
    "Awareness Programs": Megaphone,
    "Research & Documentation": Search,
};

export default function VolunteerPage() {
    return (
        <div className="pt-10">
            <Section className="bg-primary/5 pb-32">
                <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in-left">
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-foreground tracking-tight italic">
                        Volunteer <span className="text-primary not-italic">Experience</span>
                    </h1>
                    <p className="text-xl text-muted leading-relaxed">
                        Giving back to the community and driving social impact initiatives.
                    </p>
                </div>
            </Section>

            <Section className="-mt-8 md:-mt-20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
                    {volunteerWork.map((work, index) => {
                        const Icon = icons[work.title] || Users;
                        return (
                            <div
                                key={work.title}
                                className="animate-fade-in-right"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <Card
                                    title={work.title}
                                    subtitle={work.organization}
                                    icon={<Icon className="h-6 w-6 md:h-8 md:w-8" />}
                                    className="h-full border-l-4 border-l-primary/40 bg-white p-6 md:p-8"
                                >
                                    <p className="text-base md:text-lg mt-3 text-muted leading-relaxed">
                                        {work.description}
                                    </p>
                                </Card>
                            </div>
                        );
                    })}
                </div>
            </Section>

            <Section className="bg-white py-12 md:py-24">
                <div className="max-w-3xl mx-auto text-center space-y-6 md:space-y-8 p-8 md:p-12 rounded-[2rem] md:rounded-[3rem] bg-secondary/5 border border-secondary/10 italic animate-fade-in-left">
                    <p className="text-xl md:text-2xl text-foreground font-medium leading-relaxed">
                        "I believe that education, empathy, and hard work are key tools for changing lives and building strong communities."
                    </p>
                    <div className="h-1 w-20 bg-primary/30 mx-auto rounded-full"></div>
                </div>
            </Section>
        </div>
    );
}
