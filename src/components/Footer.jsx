// src/components/Footer.jsx
import React from 'react';
import { FaArrowUp, FaPhoneAlt, FaMapMarkerAlt, FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa';
import { TiArrowRight } from "react-icons/ti";

export default function Footer() {
    return (
        <footer className="bg-black text-gray-300 py-10 px-6">
            {/* Divider */}
            <div className="my-6 border-t border-gray-700" />
            
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
                {/* Section 1 */}
                <div>
                    <h2 className="text-2xl font-bold text-white mb-2">Bhoomika H S</h2>
                    <p className="text-sm">A Front End Web Developer and Java Programmer</p>
                </div>

                {/* Section 2 - Services */}
                <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Services</h3>
                    <ul className="space-y-1 text-sm">
                        <li className="flex items-center gap-2">
                            <TiArrowRight /> Java Projects
                        </li>
                        <li className="flex items-center gap-2">
                            <TiArrowRight /> Web Design
                        </li>
                        <li className="flex items-center gap-2">
                            <TiArrowRight /> Web Development
                        </li>
                        <li className="flex items-center gap-2">
                            <TiArrowRight /> MERN Projects
                        </li>
                    </ul>
                </div>

                {/* Section 3 - Contact */}
                <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Contact Me</h3>
                    <ul className="text-sm space-y-2">
                        <li className="flex items-center gap-2">
                            <FaPhoneAlt className="text-purple-400" />
                            +91 7259475724
                        </li>
                        <li className="flex items-center gap-2">
                            <FaMapMarkerAlt className="text-purple-400" />
                            Bangalore, India
                        </li>
                        <li className="flex items-center gap-2">
                            <FaEnvelope className="text-purple-400" />
                            bhoomihs89@gmail.com
                        </li>
                    </ul>
                </div>
            </div>

            {/* Divider */}
            <div className="my-6 border-t border-gray-700" />

            {/* Bottom Row */}
            <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-center items-center text-sm">
                <p className="text-center sm:text-left">
                    © 2025 All rights reserved | Made by <span className="text-purple-400">Bhoomika H S</span>
                </p>
            </div>
        </footer>
    );
}
