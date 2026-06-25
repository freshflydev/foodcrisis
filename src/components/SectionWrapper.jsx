import { motion } from "framer-motion";

const Section = ({ children, className = "" }) => (
  <motion.section 
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    viewport={{ once: true, amount: 0.2 }}
    className={`min-h-screen flex items-center px-6 md:px-24 ${className}`}
  >
    {children}
  </motion.section>
);

export default Section;
