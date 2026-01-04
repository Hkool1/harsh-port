import React from "react";
import { experiences } from "../../constants";

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-2"
    >
      <div className="text-center mb-20">
        <h2 className="text-4xl font-bold text-white">EXPERIENCE</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          A collection of my work experience and the roles
        </p>
      </div>

      <div className="relative">
        <div className="absolute left-1/2 top-0 h-full w-[2px] bg-white -translate-x-1/2 hidden sm:block" />

        {experiences.map((experience, index) => (
          <div
            key={experience.id}
            className={`relative flex flex-col sm:flex-row items-center mb-20 ${
              index % 2 === 0 ? "sm:justify-end" : "sm:justify-start"
            }`}
          >

            <div className="absolute left-1/2 -translate-x-1/2 z-10 hidden sm:flex">
              <div className="w-14 h-14 rounded-full border-4 border-[#8245ec] bg-gray-900 flex items-center justify-center">
                <img
                  src={experience.img}
                  alt={experience.company}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
            </div>

            <div
              className={`w-full sm:w-[460px] p-6 sm:p-8 rounded-2xl border border-white bg-gray-900 backdrop-blur-md
              shadow-[0_0_20px_1px_rgba(130,69,236,0.3)]
              transform transition-transform duration-300 hover:scale-105
              ${
                index % 2 === 0
                  ? "sm:mr-[520px]"
                  : "sm:ml-[520px]"
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white rounded-md overflow-hidden">
                  <img
                    src={experience.img}
                    alt={experience.company}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white">
                    {experience.role}
                  </h3>
                  <p className="text-sm text-gray-300">
                    {experience.company}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {experience.date}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-gray-400 text-sm leading-relaxed">
                {experience.desc}
              </p>

              <div className="mt-4">
                <h5 className="text-white font-medium mb-2">Skills</h5>
                <div className="flex flex-wrap gap-2">
                  {experience.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs rounded-lg bg-[#8245ec] text-white border border-gray-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
