import Section from "./Section";

const About = () => {
    return (
        <Section id="about">
            <h2 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">About Me</h2>
            <div className="grid md:grid-cols-2 gap-12 items-center bg-white/5 p-8 rounded-2xl backdrop-blur-sm border border-white/10 hover:border-purple-500/30 transition-colors duration-500">
                <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
                    <p>
                        I’m a <span className="text-white font-bold">Staff Frontend Developer</span> with 13+ years of experience building high-performance web applications using React, TypeScript, and modern JS frameworks.
                    </p>
                    <p>
                        My recent focus is on <span className="text-purple-400">AI-enhanced UIs</span>, data-driven dashboards, and integrating LLMs into product interfaces.
                    </p>
                    <p>
                        I’ve led frontend architecture in cross-functional teams and thrive in fast-paced environments like SaaS and ERP domains.
                    </p>
                </div>
                <div className="relative group perspective-1000">
                    <div className="absolute -inset-1 bg-gradient-to-r from-pink-600 to-purple-600 rounded-lg blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                    <div className="relative p-6 bg-black rounded-lg border border-white/10 transform transition-transform duration-500 group-hover:rotate-y-12 group-hover:scale-105">
                        <div className="flex flex-col gap-4">
                            <div className="flex justify-between items-center border-b border-white/10 pb-2">
                                <span className="text-gray-400">Location</span>
                                <span>Bengaluru, India</span>
                            </div>
                             <div className="flex justify-between items-center border-b border-white/10 pb-2">
                                <span className="text-gray-400">Degree</span>
                                <span>BSc, Computer Science</span>
                            </div>
                            <div className="flex justify-between items-center border-b border-white/10 pb-2">
                                <span className="text-gray-400">Experience</span>
                                <span>13+ Years</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-400">Email</span>
                                <span>shriharim006@gmail.com</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
};

export default About;
