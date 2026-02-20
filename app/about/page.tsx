import { Section, Card } from "@/components/UI";
import { Heart, Target, Lightbulb, Users } from "lucide-react";

export default function AboutPage() {
    return (
        <div className="pt-10">
            {/* Header Section */}
            <Section className="bg-primary/5 pb-32">
                <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in-left">
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-foreground tracking-tight">
                        Passion for <span className="text-primary italic">Growth</span> & Community
                    </h1>
                    <p className="text-xl text-muted leading-relaxed">
                        I believe that education, empathy, and hard work are key tools for changing lives and building strong communities.
                    </p>
                </div>
            </Section>

            {/* Main Content */}
            <Section className="-mt-8 md:-mt-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-start">
                    {/* Professional Summary */}
                    <div className="space-y-8 animate-fade-in-left">
                        <div className="bg-white p-6 md:p-12 rounded-[1.5rem] md:rounded-[2rem] shadow-sm border border-secondary/10 space-y-4 md:space-y-6">
                            <h2 className="text-2xl md:text-3xl font-bold text-primary italic">Professional Summary</h2>
                            <p className="text-muted leading-relaxed text-base md:text-lg">
                                I am a highly motivated and ambitious young woman with a strong passion for community development, social work, volunteering, and personal growth. I am deeply interested in building a meaningful career that contributes positively to society, particularly in empowering women and youth.
                            </p>
                            <p className="text-muted leading-relaxed text-base md:text-lg">
                                I have experience in hospitality, volunteering, research, and report writing, along with solid digital skills in Microsoft Office and Google Applications. I am continuously working to improve my communication, leadership, and project management skills.
                            </p>
                            <p className="text-muted leading-relaxed text-base md:text-lg">
                                My long-term goal is to pursue higher education abroad in fields such as Social Work, Development Studies, Psychology, or Project Management, and to become a professional who creates sustainable social impact at both local and international levels.
                            </p>
                        </div>
                    </div>

                    {/* Personal Profile */}
                    <div className="space-y-8 animate-fade-in-right">
                        <Card className="bg-accent/5 border-accent/20 p-6 md:p-12 h-auto" title="Personal Profile">
                            <div className="space-y-4 md:space-y-6 mt-4">
                                <p className="text-muted text-base md:text-lg leading-relaxed">
                                    My name is <span className="text-foreground font-bold underline decoration-primary/30 decoration-4">Noura Hussein</span>. I am a passionate learner who strongly believes in self-development, discipline, and continuous learning.
                                </p>
                                <p className="text-muted text-base md:text-lg leading-relaxed italic">
                                    "I enjoy improving my English, learning new skills, and engaging in meaningful conversations that help me grow personally and professionally."
                                </p>

                                <div className="grid grid-cols-2 gap-4 mt-8">
                                    <div className="flex items-center gap-3 text-primary bg-white p-4 rounded-2xl shadow-sm border border-secondary/10">
                                        <Heart className="h-5 w-5" />
                                        <span className="font-semibold text-sm">Empathy</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-primary bg-white p-4 rounded-2xl shadow-sm border border-secondary/10">
                                        <Target className="h-5 w-5" />
                                        <span className="font-semibold text-sm">Discipline</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-primary bg-white p-4 rounded-2xl shadow-sm border border-secondary/10">
                                        <Lightbulb className="h-5 w-5" />
                                        <span className="font-semibold text-sm">Learning</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-primary bg-white p-4 rounded-2xl shadow-sm border border-secondary/10">
                                        <Users className="h-5 w-5" />
                                        <span className="font-semibold text-sm">Community</span>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </Section>
        </div>
    );
}
