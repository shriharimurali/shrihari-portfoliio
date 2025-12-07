import Section from "./Section";

const experiences = [
    {
        role: "Member of Technical Staff - Frontend",
        company: "Axiamatic",
        period: "July 2025 - Present",
        description: "Driving frontend innovation and architecture. Focusing on scalable solutions and high-performance UI components."
    },
    {
        role: "Senior Software Engineer",
        company: "Axiamatic",
        period: "July 2022 - July 2025",
        description: "Developed complex web applications and contributed to core product features."
    },
    {
        role: "Technology Lead",
        company: "GALE Partners",
        period: "June 2016 - May 2022",
        description: "Led a team of developers, managed project delivery, and ensured high code quality standards. Architected solutions for large-scale clients."
    },
     {
        role: "UI Developer",
        company: "INKONIQ",
        period: "March 2015 - June 2016",
        description: "Specialized in user interface development, translating design mockups into responsive, interactive web experiences."
    },
    {
        role: "Frontend Developer",
        company: "Wiredelta",
        period: "Nov 2013 - March 2015",
        description: "Built and maintained frontend features for various web projects, ensuring cross-browser compatibility."
    },
    {
        role: "Web Designer / UI Developer",
        company: "World IT Lab",
        period: "Aug 2012 - Sept 2013",
        description: "Designed and developed web interfaces, bridging the gap between design and technical implementation."
    }
];

const Experience = () => {
    return (
        <Section id="experience">
            <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">Journey</h2>
            <div className="relative border-l border-white/20 ml-4 md:ml-0 space-y-12">
                {experiences.map((exp, index) => (
                    <div key={index} className="relative pl-8 md:pl-12">
                         {/* Dot */}
                        <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.8)]"></div>
                        
                        <div className="flex flex-col md:flex-row gap-2 md:items-center justify-between mb-2">
                             <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                             <span className="text-sm font-mono text-gray-400 bg-white/5 py-1 px-2 rounded">{exp.period}</span>
                        </div>
                        <h4 className="text-lg text-purple-400 mb-2">{exp.company}</h4>
                        <p className="text-gray-400 leading-relaxed max-w-2xl">
                            {exp.description}
                        </p>
                    </div>
                ))}
            </div>
        </Section>
    );
};

export default Experience;
