import ContactForm from "./ContactForm";
import ContactBanner from "./ContactBanner";
import Location from "./Location";
import { motion, useInView, useAnimation } from "framer-motion";
import { useRef, useEffect } from "react";

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.3 });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start({
        opacity: 1,
        y: 0,
        transition: { duration: 2 },
      });
    } else {
      controls.start({
        opacity: 0,
        y: 60,
      });
    }
  }, [isInView, controls]);

  return (
    <div>
        <ContactBanner />
      <motion.section
        ref={ref}
        initial={{ opacity: 0, y: 60 }}
        animate={controls}
        className="max-w-6xl mx-auto px-4 py-20"
      >
        
      <Location />
      </motion.section>
      <ContactForm />

    </div>
  );
};

export default Contact;
