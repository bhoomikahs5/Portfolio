import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "./Project.css";
import VisDB from "../assets/agroconnect.png";
import plcMod from "../assets/placement-module.png";
import jC from "../assets/java console.png";
import portfolio from "../assets/portfolio.png";

const projects = [
    {
        id: 1,
        image: VisDB,
        description: "Developed a user-centric solution to enhance transparency, efficiency, and fairness in agricultural trade through direct stakeholder connectivity",
    },
    {
        id: 2,
        image: plcMod,
        description: "A full-stack Placement Module with a Java backend and React-CSS frontend to manage student registrations, eligibility, and placement tracking.",
    },
    {
        id: 3,
        image: jC,
        description: "Designed a console-based application facilitating students and administrative staff in the seamless entry and updates of data",
    },
    {
        id: 4,
        image: portfolio,
        description: "A personal portfolio website showcasing my projects, skills, and experience as a front-end developer using React and modern UI design.",
    },
    // Add more projects as needed
];

export default function Projects() {
    const [flippedCards, setFlippedCards] = useState({});

    const handleFlip = (id) => {
        setFlippedCards((prev) => ({
            ...prev,
            [id]: !prev[id],
        }));
    };

    return (
        <section name="Projects" className="bg-black text-white py-10 ">
            <h1 className="text-center text-3xl font-bold mb-10">Projects</h1>
            <Swiper
                modules={[Pagination]}
                pagination={{ clickable: true }}
                spaceBetween={30}
                slidesPerView={1}
                breakpoints={{
                    768: { slidesPerView: 2 },
                    1024: { slidesPerView: 3 },
                }}
                className="max-w-7xl mx-auto px-4 pt-12 "
            >
                {projects.map((project) => {
                    const isFlipped = flippedCards[project.id];

                    return (
                        <SwiperSlide key={project.id}>
                            <div className={`card ${isFlipped ? "flipped" : ""}`} onClick={() => handleFlip(project.id)}>
                                <div className="front border-2 border-solid border-purple-100  bg-gray-800">
                                    <img src={project.image} alt="Project" />
                                    <button className="learn-more-btn mt-2"> Tap Know More</button>
                                </div>
                                <div className="back border-2 border-solid border-purple-100 bg-gray-100 ">
                                    <p className="text-lg">{project.description}</p>
                                </div>
                            </div>

                        </SwiperSlide>
                    );
                })}
            </Swiper>
        </section>
    );
}
