import React from "react";
import "./Projects.css";

const Projects = () => {
  return (
    <section className="projects">
      <h2>Projects</h2>

      <div className="project-card">
        <h3>React Dashboard</h3>
        <p>Admin dashboard with charts, tables and authentication.</p>
      </div>

      <div className="project-card">
        <h3>Full Stack App</h3>
        <p>Node + Express + MongoDB + React integration.</p>
      </div>
    </section>
  );
};

export default Projects;
