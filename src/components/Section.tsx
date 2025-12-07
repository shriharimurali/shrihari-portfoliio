import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
}

const Section = ({ children, id, className = '' }: SectionProps) => {
  return (
    <section id={id} className={`min-h-screen w-full flex flex-col justify-center items-center p-8 relative z-10 ${className}`}>
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="w-full max-w-6xl mx-auto"
        >
            {children}
        </motion.div>
    </section>
  );
};

export default Section;
