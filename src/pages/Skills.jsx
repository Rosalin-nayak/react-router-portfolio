import React from "react";
import {
  CircularProgressbarWithChildren,
  buildStyles,
} from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { useTheme } from "../context/ThemeContext";

const technicalSkills = [
  { name: "HTML, CSS & JavaScript", level: 95 },
  { name: "React", level: 85 },
  { name: "Node.JS", level: 80 },
  { name: "Express.JS", level: 75 },
  { name: "MongoDB", level: 78 },
];

const softSkills = [
  { name: "Creativity", level: 65 },
  { name: "Communication", level: 65 },
  { name: "Teamwork", level: 90 },
  { name: "Problem Solving", level: 70 },
];

const SkillsSection = () => {
  const { darkMode } = useTheme();
  return (
    <section className="min-h-screen py-14 px-6 md:px-16 bg-gray-100 dark:bg-black  dark:text-white">
      <h2 className="text-4xl font-bold text-center mb-12 text-purple-300">Skills</h2>
      <div className="flex flex-col md:flex-row justify-between gap-12">
        
       
        <div className="flex-1">
          <h3 className="text-2xl font-semibold text-green-400 mb-6">Technical Skills</h3>
          {technicalSkills.map((skill, index) => (
            <div  data-aos="fade-up" key={index} className="mb-4">
              <div data-aos="fade-up" className="flex justify-between mb-1">
                <span>{skill.name}</span>
                <span>{skill.level}%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-green-400 to-blue-500 h-3 rounded-full transition-all duration-1000"
                  style={{ width:`${skill.level}%`}}
                ></div>
              </div>
            </div>
          ))}
        </div>

        
        <div className="flex-1">
          <h3 className="text-2xl font-semibold text-purple-300 mb-6">Soft Skills</h3>
          <div className="grid grid-cols-2 sm:grid-cols-2 gap-x-6 gap-y-6">
            {softSkills.map((skill, index) => (
              <div data-aos="zoom-in" key={index} className="w-30 h-30 mx-auto">
                <CircularProgressbarWithChildren
                data-aos="zoom-in"
                  value={skill.level}
                  styles={buildStyles({
                    pathColor: "#a78bfa",
                    trailColor: "#2d2d2d",
                  })}
                >
                  <div className=" text-lg font-bold">
                    {skill.level}%
                  </div>
                  <div className="text-xs mt-2 text-center">{skill.name}</div>
                </CircularProgressbarWithChildren>
                
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;