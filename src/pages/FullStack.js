// ⭐ I added a new FullStack.jsx component in portfolio

import React from "react";
import { motion } from "framer-motion";

export default function FullStack() {
  const skills = [
    "Node.js", "Express.js", "MongoDB",
    "Java", "Spring Boot", "Microservices",
    "Hadoop", "C#", ".NET Core", "SQL"
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="p-10"
    >
      <h1 className="text-4xl font-bold mb-6">Full-Stack & Backend Expertise</h1>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
        {skills.map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="p-4 bg-white shadow-lg rounded-xl border text-center font-semibold"
          >
            {item}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
