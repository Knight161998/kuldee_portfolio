import React, { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import { FaBriefcase, FaCalendarAlt } from 'react-icons/fa';
import './Experience.css';

const Experience = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "center center"]
    });

    const experiences = [
        {
            id: 1,
            role: "Full Stack Developer",
            company: "Tech Company Name",
            duration: "Jan 2023 - Present",
            description: "Developing and maintaining web applications using React, Node.js, and MongoDB. Collaborating with cross-functional teams to define, design, and ship new features."
        },
        {
            id: 2,
            role: "Frontend Developer Intern",
            company: "Startup Name",
            duration: "Jun 2022 - Dec 2022",
            description: "Assisted in the development of the company website. Implemented responsive design and ensured cross-browser compatibility."
        }
    ];

    return (
        <section id="experience" className="experience-section">
            <div className="container" ref={ref}>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    Work Experience
                </motion.h2>

                <div className="timeline">
                    <motion.div
                        className="timeline-line"
                        style={{ scaleY: scrollYProgress }}
                    />
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={exp.id}
                            className="timeline-item"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                        >
                            <div className="timeline-dot"></div>
                            <motion.div
                                className="timeline-content card"
                                whileHover={{ scale: 1.03 }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                <div className="role-header">
                                    <h3><FaBriefcase className="icon-small" /> {exp.role}</h3>
                                    <span className="company">{exp.company}</span>
                                </div>
                                <div className="duration">
                                    <FaCalendarAlt className="icon-small" /> {exp.duration}
                                </div>
                                <p>{exp.description}</p>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
