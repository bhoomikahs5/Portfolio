import React from 'react';
import { MdOutlineFileDownload } from "react-icons/md";
import resumePDF from "../assets/Bhoomika H S _Resume.pdf";

function About() {
    return (
        <div name="About" className="min-h-screen justify-center px-4 py-10 md:px-16 max-w-screen mx-auto flex flex-col items-center bg-black text-white">
            <h1 className="text-2xl md:text-3xl font-bold text-center">About Me</h1>

            <div className="mt-6 max-w-3xl text-center">
                <p className="mb-4 text-sm md:text-lg">
                    Hello! I'm a passionate and detail-oriented software developer with a strong focus on front-end web development. I specialize in crafting responsive, user-friendly interfaces using technologies like HTML, CSS, JavaScript, React, and Tailwind CSS.
                </p>
                <p className="mb-4 text-sm md:text-lg">
                    With a solid foundation in both frontend and backend development, I bring strong skills in Java, Python, and database technologies such as SQL, PostgreSQL, and MongoDB. I thrive on building clean, interactive user experiences and am always eager to take on new challenges that push me to learn and grow.
                </p>
                <p className="text-sm md:text-lg">
                    Currently, I'm focused on deepening my expertise in React.js and modern web development best practices, while continuously exploring new tools and technologies that enhance performance and usability.
                </p>
            </div>

            <div className="mt-10">
                <table className="border-separate border-spacing-x-6 text-center">
                    <thead className="text-2xl md:text-3xl font-extrabold">
                        <tr>
                            <th>3+</th>
                            <th>5+</th>
                            <th>2+</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm md:text-base">
                        <tr>
                            <td>projects<br />completed</td>
                            <td>software<br />worked</td>
                            <td>years<br />experience</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div className="mt-10">
                <a
                    href={resumePDF}
                    download="Bhoomika_Resume.pdf"
                    className="flex text-black items-center gap-2 px-4 py-2 text-lg rounded-2xl bg-purple-500 hover:bg-purple-600 border border-purple-400 cursor-pointer"
                >
                    Download CV <MdOutlineFileDownload size={24} />
                </a>
            </div>

        </div>
    );
}

export default About;