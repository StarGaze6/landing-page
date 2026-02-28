"use client";

import { motion } from "@/common/components/motion";
import OurProjects from "@/features/projects/components/OurProjects";

export default function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <OurProjects />
    </motion.div>
  );
}