import { motion } from "framer-motion";
import { easeOut } from "../../lib/utils.js";

/** Fades its children up into place the first time they scroll into view. */
export default function Reveal({ as = "div", delay = 0, y = 24, className, children, ...rest }) {
  const Component = motion[as] ?? motion.div;
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: easeOut }}
      {...rest}
    >
      {children}
    </Component>
  );
}
