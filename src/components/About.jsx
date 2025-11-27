import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
    return (
        <section id="about" className="about-section">
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    About Me
                </motion.h2>

                <div className="about-content">
                    <motion.div
                        className="about-text"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <p>
                            I am a passionate Full Stack Developer with a strong foundation in building scalable and efficient web applications.
                            My journey in tech has been driven by a curiosity to understand how things work and a desire to create solutions that make a difference.
                        </p>
                        <p>
                            With expertise in modern JavaScript frameworks like React and Node.js, I enjoy tackling complex problems and delivering user-centric products.
                            When I'm not coding, you can find me exploring new technologies, contributing to open source, or enjoying a good cup of coffee.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
