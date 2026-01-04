import React from "react";
import { education } from "../../constants";

const Education = () => {
  return (
    <section
      id="education"
      className="py-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-3"
    >
      <div className="text-center mb-20">
        <h2 className="text-4xl font-bold text-white">EDUCATION</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          My education has been a journey of learning and development
        </p>
      </div>

      <div className="relative">
        <div className="absolute left-1/2 top-0 h-full w-[2px] bg-white/30 -translate-x-1/2"></div>

        {education.map((edu, index) => (
          <div
            key={edu.id}
            className={`relative flex w-full mb-20 ${
              index % 2 === 0 ? "justify-start" : "justify-end"
            }`}
          >
            <div className="absolute left-1/2 top-6 -translate-x-1/2 z-20">
              <div className="w-14 h-14 rounded-full border-4 border-[#8245ec] bg-gray-900 flex items-center justify-center">
                <img
                  src={edu.img}
                  alt={edu.school}
                  className="w-10 h-10 rounded-full object-cover"
                />
              </div>
            </div>

            <div
              className={`w-full sm:w-[420px] bg-gray-900 border border-white/20 rounded-2xl p-6 shadow-[0_0_25px_rgba(130,69,236,0.3)] transition-transform hover:scale-105 ${
                index % 2 === 0
                  ? "sm:mr-[55%]"
                  : "sm:ml-[55%]"
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="w-20 h-14 bg-white rounded-md overflow-hidden">
                  <img
                    src={edu.img}
                    alt={edu.school}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-gray-300">{edu.school}</p>
                  <p className="text-xs text-gray-500 mt-1">{edu.date}</p>
                </div>
              </div>

              <p className="mt-4 text-gray-400 font-semibold">
                Grade: {edu.grade}
              </p>
              <p className="mt-3 text-gray-400 leading-relaxed">
                {edu.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
