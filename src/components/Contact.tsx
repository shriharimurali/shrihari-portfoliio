import Section from "./Section";
import { Mail, ArrowRight } from "lucide-react";

const Contact = () => {
    return (
         <Section id="contact">
            <h2 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">Get In Touch</h2>
             <div className="max-w-3xl mx-auto w-full bg-white/5 p-12 rounded-2xl backdrop-blur-sm border border-white/10 shadow-2xl relative overflow-hidden text-center">
                
                <h3 className="text-3xl font-bold text-white mb-6">Let's Build the Future Together</h3>
                
                <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                    I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. 
                    Whether you have a question or just want to say hi, my inbox is open!
                </p>

                <div className="flex flex-col items-center gap-6">
                    <a 
                        href="mailto:shriharim006@gmail.com"
                        className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full font-bold text-white text-lg hover:opacity-90 transition-all transform hover:scale-105 shadow-lg hover:shadow-purple-500/25"
                    >
                        <Mail className="w-6 h-6" />
                        <span>Send me an Email</span>
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </a>

                    <p className="text-gray-500 text-sm">
                        shriharim006@gmail.com
                    </p>
                </div>

             </div>
        </Section>
    );
};

export default Contact;
