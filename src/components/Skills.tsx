import Section from "./Section";

const skills = [
    { category: "Frontend", items: ["React", "TypeScript", "Next.js", "Vite", "Tailwind CSS", "Framer Motion"] },
    { category: "Backend & Cloud", items: ["Node.js", "Vercel", "AWS", "REST APIs"] },
    { category: "AI & Innovation", items: ["AI UI Integration", "Vercel AI SDK", "LLM Integration", "Data Visualization"] }
];

const Skills = () => {
    return (
        <Section id="skills">
             <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">Technical Arsenal</h2>
             <div className="grid md:grid-cols-3 gap-8">
                {skills.map((skillGroup, index) => (
                    <div key={index} className="bg-white/5 p-6 rounded-2xl backdrop-blur-sm border border-white/10 hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-2">
                        <h3 className="text-xl font-bold mb-4 text-gray-200 border-b border-white/10 pb-2">{skillGroup.category}</h3>
                        <div className="flex flex-wrap gap-2">
                            {skillGroup.items.map((skill) => (
                                <span key={skill} className="px-3 py-1 bg-white/10 rounded-full text-sm text-gray-300 hover:bg-blue-500/20 hover:text-blue-200 transition-colors">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
             </div>
        </Section>
    );
};

export default Skills;
