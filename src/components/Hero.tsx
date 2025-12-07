import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="h-screen w-full flex flex-col justify-center items-center relative z-10 px-6">
      <div className="text-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
        >
             <h2 className="text-sm md:text-xl font-medium text-purple-400 tracking-widest uppercase mb-4">
                Member of Technical Staff - Frontend
             </h2>
        </motion.div>
        
        <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-8xl font-black text-white tracking-tighter mb-6"
        >
            BUILDING THE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500">
                DIGITAL FUTURE
            </span>
        </motion.h1>

        <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed"
        >
            Expert in React, Node.js, and Gen AI. <br className="hidden md:block"/>
            Crafting immersive web experiences with modern tech.
        </motion.p>
        
        <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8, delay: 0.6 }}
             className="mt-10 flex justify-center gap-4"
        >
            <a href="#contact" className="px-8 py-3 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition-colors">
                Start a Project
            </a>
             <a href="#experience" className="px-8 py-3 rounded-full border border-white/20 hover:bg-white/10 transition-colors text-white font-semibold">
                View Work
            </a>
        </motion.div>
      </div>
      
       <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
        >
            <span className="text-xs text-gray-500 uppercase tracking-widest">Scroll</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
        </motion.div>
    </section>
  );
};

export default Hero;
