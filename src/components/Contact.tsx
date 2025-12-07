import Section from "./Section";
import { Mail, Send } from "lucide-react";

const Contact = () => {
    return (
         <Section id="contact">
            <h2 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">Get In Touch</h2>
             <div className="max-w-xl mx-auto w-full bg-white/5 p-8 rounded-2xl backdrop-blur-sm border border-white/10 shadow-2xl">
                <p className="text-center text-gray-400 mb-8">
                    Interested in working together? Let's build something amazing.
                </p>
                <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                         <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Name</label>
                            <input type="text" className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all" placeholder="John Doe" />
                        </div>
                         <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                            <input type="email" className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all" placeholder="john@example.com" />
                        </div>
                    </div>
                   
                     <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                        <textarea rows={4} className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all" placeholder="Tell me about your project..." />
                    </div>
                    
                    <button type="button" className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg font-bold text-white hover:opacity-90 transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2 shadow-lg group">
                        <Send size={20} className="group-hover:translate-x-1 transition-transform"/>
                        Send Message
                    </button>
                    
                    <div className="flex justify-center items-center gap-2 text-sm text-gray-500 mt-4">
                        <Mail size={16} />
                        <span>Or email directly: shriharim006@gmail.com</span>
                    </div>
                </form>
             </div>
        </Section>
    );
};

export default Contact;
