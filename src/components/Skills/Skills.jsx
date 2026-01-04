import React from "react";
import { SkillsInfo } from "../../constants";
import Tilt from "react-parallax-tilt";

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-24 px-[12vw] md:px-[7vw] lg:px-[20vw] font-sans bg-skills-gradient"
    >
      <div className="text-center mb-14">
        <h2 className="text-3xl sm:text-4xl font-bold text-white">
          SKILLS
        </h2>
        <div className="w-24 h-1 bg-[#8245ec] mx-auto mt-3 rounded-full" />
        <p className="text-gray-400 mt-5 text-lg font-medium max-w-3xl mx-auto">
          A collection of my technical skills and expertise honed through various
          projects and professional experiences.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {SkillsInfo.map((category) => (
          <div
            key={category.title}
            className="relative bg-gradient-to-br from-[#0f172a]/80 to-[#020617]/80
                       backdrop-blur-xl rounded-3xl border border-white/10
                       p-8 shadow-[0_0_30px_rgba(130,69,236,0.35)]"
          >

            <h3 className="text-center text-2xl sm:text-3xl font-semibold text-gray-300 mb-10 tracking-wide">
              {category.title}
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
              {category.skills.map((skill) => (
                <Tilt
                  key={skill.name}
                  tiltMaxAngleX={15}
                  tiltMaxAngleY={15}
                  perspective={1200}
                  scale={1.05}
                  transitionSpeed={800}
                  gyroscope
                >
                  <div
                    className="group flex flex-col items-center justify-center gap-2
                              rounded-2xl px-4 py-4
                              bg-white/5 border border-white/10
                              hover:border-[#8245ec] hover:bg-[#8245ec]/10
                              transition-all duration-300 cursor-pointer"
                  >
                    <img
                      src={skill.logo}
                      alt={skill.name}
                      className="w-8 h-8 group-hover:scale-110 transition-transform duration-300"
                    />

                    <span className="text-sm text-gray-300 group-hover:text-white text-center">
                      {skill.name}
                    </span>
                  </div>
                </Tilt>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
