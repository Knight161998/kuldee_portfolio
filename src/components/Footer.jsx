import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-logo">
                    <a href="#home">KS.</a>
                </div>
                <div className="footer-socials">
                    <a href="https://github.com/Knight161998" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
                    <a href="https://www.linkedin.com/in/kuldeep-saini-442937166/" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
                    <a href="#" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
                </div>
                <div className="footer-copy">
                    <p>&copy; {new Date().getFullYear()} Kuldeep Saini. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
