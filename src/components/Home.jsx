import React, { useState } from 'react'
import { BsLinkedin } from "react-icons/bs";
import { SiGithub } from "react-icons/si";
import { SiLeetcode } from "react-icons/si";


function Home() {
    const icons = [
        {
            id: 1,
            element: <BsLinkedin />,
            link:"https://www.linkedin.com/in/bhoomikahs04/"
        },
        {
            id: 2,
            element: <SiGithub />,
            link:"https://github.com/bhoomikahs5"
        },
        {
            id: 3,
            element: <SiLeetcode />,
            link:"https://leetcode.com/u/bhoomihs89/"
        },

    ]

    return (
        <>
            <div name="Home" className='bg-black text-white h-screen w-full max-w-screen overflow-hidden pt-8'>
                <div className='flex flex-col md:flex-row py-16 px-6 md:px-12 items-center md:items-start mt-16 md:mt-24'>

                    {/* Left side */}
                    <div className='w-full md:w-1/2 md:ml-8'>
                        <h1 className='text-4xl md:text-6xl font-bold mb-4'>
                            Hello I'm<br />Bhoomika H S
                        </h1>
                        <div className='text-2xl md:text-4xl font-bold text-purple-700 mb-4'>
                            Developer
                        </div>
                        <p className='text-sm md:text-lg text-justify'>
                            Aspiring software developer with a strong foundation in software engineering and web development,
                            driven by a passion for building intuitive and impactful digital solutions. Eager to contribute to
                            innovative projects and continuously grow within a dynamic and collaborative tech environment.
                        </p>
                    </div>

                    {/* Right side - Social Media */}
                    <div className='w-full md:w-1/2 mt-10 md:mt-0 md:pl-16'>
                        <ul className='space-y-4 text-2xl'>
                            {icons.map(({ id, element,link }) => (
                                <li key={id} className='cursor-pointer hover:text-purple-600 transition-colors duration-200 flex justify-center items-center md:mt-12 py-2'>
                                    <a href={link}> {element} </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                
            </div>

        </>
    )
}

export default Home
