import { Section, Card, Button } from "@/components/UI";
import { projects } from "@/data/content";
import { FileText, Award, Layers, ExternalLink, Download } from "lucide-react";

const icons: Record<string, any> = {
    "Professional": FileText,
    "Academic": Award,
    "Service": Layers,
    "Professional Development": FileText,
};

export default function PortfolioPage() {
    return (
        <div className="pt-10">
            <Section className="bg-primary/5 pb-32">
                <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in-left">
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-foreground tracking-tight italic">
                        Projects & <span className="text-primary not-italic">Portfolio</span>
                    </h1>
                    <p className="text-xl text-muted leading-relaxed">
                        A showcase of my research, reports, and professional assignments.
                    </p>
                </div>
            </Section>

            <Section className="-mt-8 md:-mt-20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-6xl mx-auto">
                    {projects.map((project, index) => {
                        const Icon = icons[project.category] || FileText;
                        return (
                            <div
                                key={project.title}
                                className="animate-fade-in-right"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <Card
                                    className="bg-white group p-6 md:p-8"
                                    title={project.title}
                                    subtitle={project.category}
                                    icon={<Icon className="h-6 w-6 md:h-8 md:w-8" />}
                                    footer={
                                        <div className="flex gap-4">
                                            <Button variant="ghost" size="sm" className="flex items-center gap-2 p-0 h-auto font-bold opacity-70 group-hover:opacity-100 transition-opacity">
                                                <ExternalLink className="h-4 w-4" /> View Details
                                            </Button>
                                            <Button variant="ghost" size="sm" className="flex items-center gap-2 p-0 h-auto font-bold opacity-70 group-hover:opacity-100 transition-opacity">
                                                <Download className="h-4 w-4" /> Download
                                            </Button>
                                        </div>
                                    }
                                >
                                    <p className="text-base md:text-lg mt-2 text-muted leading-relaxed">
                                        {project.description}
                                    </p>
                                </Card>
                            </div>
                        );
                    })}
                </div>
            </Section>
        </div>
    );
}
