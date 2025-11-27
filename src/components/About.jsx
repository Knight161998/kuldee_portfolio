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
                        className="about-card"
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="card-glow"></div>
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ staggerChildren: 0.2, delayChildren: 0.3 }}
                        >
                            <motion.p
                                variants={{
                                    hidden: { opacity: 0, y: 20 },
                                    visible: { opacity: 1, y: 0 }
                                }}
                            >
                                I am a passionate <span className="highlight">Full Stack Developer</span> with a strong foundation in building scalable and efficient web applications.
                                My journey in tech has been driven by a curiosity to understand how things work and a desire to create solutions that make a difference.
                            </motion.p>
                            <motion.p
                                variants={{
                                    hidden: { opacity: 0, y: 20 },
                                    visible: { opacity: 1, y: 0 }
                                }}
                            >
                                With expertise in modern JavaScript frameworks like <span className="highlight">React</span> and <span className="highlight">Node.js</span>, I enjoy tackling complex problems and delivering user-centric products.
                                When I'm not coding, you can find me exploring new technologies, contributing to open source, or enjoying a good cup of coffee.
                            </motion.p>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
