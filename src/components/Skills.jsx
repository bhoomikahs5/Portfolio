import React from 'react'
import { SiMongodb, SiMysql, SiPostgresql, SiPython } from "react-icons/si";
import { FaReact, FaJava, FaHtml5 } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io";
import { BiLogoSpringBoot } from "react-icons/bi";
import { MdCss } from "react-icons/md";
import { SiC } from "react-icons/si";

function Skills() {
  const works = [
    { id: 1, element: <FaJava size={40} />, title: "Java" },
    { id: 2, element: <FaReact size={40} />, title: "React" },
    { id: 3, element: <IoLogoJavascript size={40} />, title: "JavaScript" },
    { id: 4, element: <SiMongodb size={40} />, title: "MongoDB" },
    { id: 5, element: <SiMysql size={40} />, title: "MySQL" },
    { id: 6, element: <BiLogoSpringBoot size={40} />, title: "Spring Boot" },
    { id: 7, element: <FaHtml5 size={40} />, title: "HTML5" },
    { id: 8, element: <SiPostgresql size={40} />, title: "PostgreSQL" },
    { id: 9, element: <SiPython size={40} />, title: "Python" },
    { id: 10, element: <MdCss size={40} />, title: "CSS" },
    { id: 11, element: <SiC size={40} />, title: "C" }
  ];

  return (
    <div name="Skills" className="bg-black text-white min-h-screen px-4 py-10 md:px-10">
      <h1 className="text-2xl md:text-3xl font-bold text-center mb-8">Skills</h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {works.map(({ id, element, title }) => (
          <div
            key={id}
            title={title}
            className="flex flex-col items-center justify-center border border-gray-300 p-6 rounded-xl bg-gray-800 shadow hover:shadow-md transition duration-200 cursor-pointer text-purple-600"
          >
            {element}
            <span className="mt-3 text-sm md:text-base font-medium text-center">{title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;