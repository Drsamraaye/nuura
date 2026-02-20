module.exports = [
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/data/content.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "careerObjectives",
    ()=>careerObjectives,
    "education",
    ()=>education,
    "events",
    ()=>events,
    "experiences",
    ()=>experiences,
    "projects",
    ()=>projects,
    "softSkills",
    ()=>softSkills,
    "technicalSkills",
    ()=>technicalSkills,
    "volunteerWork",
    ()=>volunteerWork
]);
const experiences = [
    {
        title: "Hospitality Internship – Hostess",
        company: "Hotel Serene Sarovar Premier",
        location: "Hargeisa",
        period: "Recent",
        responsibilities: [
            "Guest welcoming & assistance",
            "Customer service & front desk coordination",
            "Event hosting & guest management",
            "Professional communication",
            "Internship report writing"
        ]
    }
];
const volunteerWork = [
    {
        title: "Community Support Activities",
        organization: "Local Community",
        description: "Engaging in various activities to support local community development."
    },
    {
        title: "Youth & Women Empowerment Initiatives",
        organization: "Empowerment Groups",
        description: "Supporting programs aimed at uplifting youth and women in the region."
    },
    {
        title: "Awareness Programs",
        organization: "Social Awareness NGO",
        description: "Participating in documentation and outreach for social awareness campaigns."
    },
    {
        title: "Research & Documentation",
        organization: "Research Collaborative",
        description: "Assisting in gathering and documenting data for community projects."
    }
];
const technicalSkills = [
    "Microsoft Word",
    "Microsoft Excel",
    "PowerPoint",
    "Google Docs",
    "Google Sheets",
    "Google Forms",
    "Report Writing",
    "Data Entry"
];
const softSkills = [
    "Communication",
    "Teamwork",
    "Leadership",
    "Time Management",
    "Problem Solving",
    "Organization",
    "Adaptability"
];
const education = {
    academic: [
        {
            degree: "Bachelor-level studies",
            field: "Social / Development related fields",
            institution: "Local University",
            status: "Ongoing/Completed"
        }
    ],
    trainings: [
        "Google Workspace Training",
        "Microsoft Office Training",
        "Report Writing & Documentation",
        "Research Skills",
        "Communication Skills"
    ]
};
const events = [
    {
        id: 4,
        title: "DP World Berbera Visit",
        role: "Professional Observer",
        date: "2026",
        organization: "DP World Berbera",
        description: "Visited DP World Berbera to observe and learn from port operations, logistics management, and customer service systems. Gained insights into large-scale operations, organizational efficiency, and professional client engagement, strengthening my understanding of service excellence and operational coordination in dynamic work environments.",
        image: "/DP WORLD.jpeg"
    },
    {
        id: 5,
        title: "Serena Sarovar – Guest Reception",
        role: "Hostess / Front Desk",
        date: "2025",
        organization: "Serena Sarovar Premiere Hargeisa",
        description: "Welcomed and assisted high-profile guests at Serena Sarovar Premiere Hargeisa, ensuring exceptional hospitality and personalized service. Coordinated guest experiences with professionalism and discretion, demonstrating strong interpersonal, communication, and client relations skills critical to high-standard service environments.",
        image: "/in serena sarovar.jpeg"
    },
    {
        id: 6,
        title: "Serena Sarovar – Employee Recognition",
        role: "Recognition Recipient",
        date: "2025",
        organization: "Serena Sarovar Premiere Hargeisa",
        description: "Received recognition as one of the top-performing staff at Serena Sarovar Premiere Hargeisa for outstanding contribution to customer service excellence and team collaboration. This achievement highlights my commitment to professionalism, attention to detail, and consistent performance in hospitality and client-focused roles.",
        image: "/Certificate of serena sarovar.jpeg"
    }
];
const projects = [
    {
        title: "Internship Report – Hospitality Hostess",
        category: "Professional",
        description: "A comprehensive report detailing the internship experience at Hotel Serene Sarovar Premier.",
        link: "#"
    },
    {
        title: "Research Report – Women’s Rights in Islam & Somali Culture",
        category: "Academic",
        description: "In-depth research exploring the intersection of cultural practices and religious rights.",
        link: "#"
    },
    {
        title: "Volunteer Reports",
        category: "Service",
        description: "Collection of reports from various community development activities.",
        link: "#"
    },
    {
        title: "Training Certificates",
        category: "Professional Development",
        description: "Certifications from Google Workspace, Microsoft Office, and Report Writing.",
        link: "#"
    }
];
const careerObjectives = [
    {
        title: "Community Development",
        description: "Participating in social work projects that create sustainable impact.",
        icon: "Users"
    },
    {
        title: "Volunteering",
        description: "Engaging in national & international initiatives for social good.",
        icon: "Heart"
    },
    {
        title: "Master’s Studies",
        description: "Pursuing higher education abroad in Social Work or Development Studies.",
        icon: "GraduationCap"
    },
    {
        title: "Project Coordination",
        description: "Becoming a specialist in development and project management.",
        icon: "Trophy"
    },
    {
        title: "Empowerment",
        description: "Driving initiatives for women empowerment and youth development.",
        icon: "Zap"
    }
];
}),
"[project]/app/volunteer/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>VolunteerPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$UI$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/UI.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/content.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/users.js [app-rsc] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$scroll$2d$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ScrollText$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/scroll-text.js [app-rsc] (ecmascript) <export default as ScrollText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$megaphone$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Megaphone$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/megaphone.js [app-rsc] (ecmascript) <export default as Megaphone>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.js [app-rsc] (ecmascript) <export default as Search>");
;
;
;
;
const icons = {
    "Community Support Activities": __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"],
    "Youth & Women Empowerment Initiatives": __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$scroll$2d$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ScrollText$3e$__["ScrollText"],
    "Awareness Programs": __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$megaphone$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Megaphone$3e$__["Megaphone"],
    "Research & Documentation": __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"]
};
function VolunteerPage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pt-10",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$UI$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Section"], {
                className: "bg-primary/5 pb-32",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-4xl mx-auto text-center space-y-6 animate-fade-in-left",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "text-3xl sm:text-5xl md:text-6xl font-bold text-foreground tracking-tight italic",
                            children: [
                                "Volunteer ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-primary not-italic",
                                    children: "Experience"
                                }, void 0, false, {
                                    fileName: "[project]/app/volunteer/page.tsx",
                                    lineNumber: 18,
                                    columnNumber: 35
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/volunteer/page.tsx",
                            lineNumber: 17,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xl text-muted leading-relaxed",
                            children: "Giving back to the community and driving social impact initiatives."
                        }, void 0, false, {
                            fileName: "[project]/app/volunteer/page.tsx",
                            lineNumber: 20,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/volunteer/page.tsx",
                    lineNumber: 16,
                    columnNumber: 17
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/volunteer/page.tsx",
                lineNumber: 15,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$UI$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Section"], {
                className: "-mt-8 md:-mt-20",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto",
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$content$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["volunteerWork"].map((work, index)=>{
                        const Icon = icons[work.title] || __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"];
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "animate-fade-in-right",
                            style: {
                                animationDelay: `${index * 100}ms`
                            },
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$UI$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Card"], {
                                title: work.title,
                                subtitle: work.organization,
                                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                    className: "h-6 w-6 md:h-8 md:w-8"
                                }, void 0, false, {
                                    fileName: "[project]/app/volunteer/page.tsx",
                                    lineNumber: 39,
                                    columnNumber: 43
                                }, void 0),
                                className: "h-full border-l-4 border-l-primary/40 bg-white p-6 md:p-8",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-base md:text-lg mt-3 text-muted leading-relaxed",
                                    children: work.description
                                }, void 0, false, {
                                    fileName: "[project]/app/volunteer/page.tsx",
                                    lineNumber: 42,
                                    columnNumber: 37
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/volunteer/page.tsx",
                                lineNumber: 36,
                                columnNumber: 33
                            }, this)
                        }, work.title, false, {
                            fileName: "[project]/app/volunteer/page.tsx",
                            lineNumber: 31,
                            columnNumber: 29
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "[project]/app/volunteer/page.tsx",
                    lineNumber: 27,
                    columnNumber: 17
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/volunteer/page.tsx",
                lineNumber: 26,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$UI$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Section"], {
                className: "bg-white py-12 md:py-24",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-3xl mx-auto text-center space-y-6 md:space-y-8 p-8 md:p-12 rounded-[2rem] md:rounded-[3rem] bg-secondary/5 border border-secondary/10 italic animate-fade-in-left",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xl md:text-2xl text-foreground font-medium leading-relaxed",
                            children: '"I believe that education, empathy, and hard work are key tools for changing lives and building strong communities."'
                        }, void 0, false, {
                            fileName: "[project]/app/volunteer/page.tsx",
                            lineNumber: 54,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-1 w-20 bg-primary/30 mx-auto rounded-full"
                        }, void 0, false, {
                            fileName: "[project]/app/volunteer/page.tsx",
                            lineNumber: 57,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/volunteer/page.tsx",
                    lineNumber: 53,
                    columnNumber: 17
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/volunteer/page.tsx",
                lineNumber: 52,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/volunteer/page.tsx",
        lineNumber: 14,
        columnNumber: 9
    }, this);
}
}),
"[project]/app/volunteer/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/volunteer/page.tsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__2e22e2a3._.js.map