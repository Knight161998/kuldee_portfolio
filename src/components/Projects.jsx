import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
    const projects = [
        {
            id: 1,
            title: "E-Commerce Platform",
            description: "A fully functional e-commerce website with user authentication, product catalog, shopping cart, and payment gateway integration.",
            tech: ["React", "Node.js", "MongoDB", "Redux"],
            github: "#",
            live: "#",
            image: "https://via.placeholder.com/400x250/1a1a1a/00f2ff?text=Project+1"
        },
        {
            id: 2,
            title: "Task Management App",
            description: "A productivity application to manage tasks, set deadlines, and collaborate with team members in real-time.",
            tech: ["Vue.js", "Firebase", "Tailwind CSS"],
            github: "#",
            live: "#",
            image: "https://via.placeholder.com/400x250/1a1a1a/bd00ff?text=Project+2"
        },
        {
            id: 3,
            title: "Weather Dashboard",
            description: "A weather forecasting app that provides real-time weather data and forecasts for locations worldwide using a third-party API.",
            tech: ["React", "OpenWeatherMap API", "Chart.js"],
            github: "#",
            live: "#",
            image: "https://via.placeholder.com/400x250/1a1a1a/00f2ff?text=Project+3"
        }
    ];

    return (
        <section id="projects" className="projects-section">
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    Featured Projects
                </motion.h2>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            className="project-card card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <div className="project-image">
                                <img src={project.image} alt={project.title} />
                                <div className="project-links">
                                    <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub Repo">
                                        <FaGithub />
                                    </a>
                                    <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label="Live Demo">
                                        <FaExternalLinkAlt />
                                    </a>
                                </div>
                            </div>
                            <div className="project-content">
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                <div className="project-tech">
                                    {project.tech.map((tech, i) => (
                                        <span key={i} className="tech-tag">{tech}</span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
