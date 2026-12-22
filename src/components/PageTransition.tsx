
import { ReactNode, useEffect } from "react";
import { motion } from "framer-motion";

type PageTransitionProps = {
  children: ReactNode;
};

// The first page is already on screen as prerendered HTML, so only later pages fade in.
// This also keeps the prerendered HTML visible when JavaScript never runs.
let firstPageShown = false;

export function PageTransition({ children }: PageTransitionProps) {
  useEffect(() => {
    firstPageShown = true;
  }, []);

  return (
    <motion.div
      initial={firstPageShown ? { opacity: 0, y: 10 } : false}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ 
        duration: 0.4, 
        ease: [0.22, 1, 0.36, 1] 
      }}
      className="w-full"
    >
      {children}
    </motion.div>
  );
}
