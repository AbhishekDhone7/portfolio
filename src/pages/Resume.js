import React from "react";
import "./Resume.css";

const Resume = () => {
  return (
    <section className="resume">
      <h2>Resume</h2>
      <a href="./AbhishekDhoneFullStack.pdf" className="resume-btn" download>
        Download Resume
      </a>
    </section>
  );
};

export default Resume;
