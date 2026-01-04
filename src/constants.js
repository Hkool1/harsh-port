// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.PNG';
import cssLogo from './assets/tech_logo/css.PNG';
import javascriptLogo from './assets/tech_logo/javascript.PNG';
import reactjsLogo from './assets/tech_logo/reactjs.PNG';
import reduxLogo from './assets/tech_logo/redux.PNG';
import nextjsLogo from './assets/tech_logo/nextjs.PNG';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.PNG';
import materialuiLogo from './assets/tech_logo/materialui.PNG';
import nodejsLogo from './assets/tech_logo/nodejs.PNG';
import mysqlLogo from './assets/tech_logo/mysql.PNG';
import mongodbLogo from './assets/tech_logo/mongodb.PNG';
import javaLogo from './assets/tech_logo/java.PNG';
import typescriptLogo from './assets/tech_logo/typescript.PNG';
import gitLogo from './assets/tech_logo/git.PNG';
import githubLogo from './assets/tech_logo/github.PNG';
import vscodeLogo from './assets/tech_logo/vscode.PNG';
import postmanLogo from './assets/tech_logo/postman.PNG';
import netlifyLogo from './assets/tech_logo/netlify.PNG';
import postgreLogo from './assets/tech_logo/postgre.PNG';

// Experience Section Logo's
import newLogo from './assets/company_logo/newgen_logo.PNG';

// Education Section Logo's
import akgLogo from './assets/education_logo/akgec_logo.PNG';
import slpsLogo from './assets/education_logo/slps_logo.PNG';
import ingLogo from './assets/education_logo/ingraham_logo.PNG';

// Project Section Logo's
import chatbotLogo from './assets/work_logo/chatbot-logo.PNG';
import videocallLogo from './assets/work_logo/videocall-logo.PNG';
import blogLogo from './assets/work_logo/blog-logo.PNG';


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Redux', logo: reduxLogo },
      { name: 'Next JS', logo: nextjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Material UI', logo: materialuiLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'PostgreSQL', logo: postgreLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'Java', logo: javaLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'TypeScript', logo: typescriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Netlify', logo: netlifyLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: newLogo,
      role: "Application Engineer",
      company: "Newgen Software",
      date: "July 2023 - Present",
      desc: "Successfully designed and delivered three client-focused software projects for organizations across Africa, the UAE, and the Caribbean, ensuring timely delivery and high client satisfaction. Possessing a deep understanding of Newgen’s full-stack development ecosystem, I contributed to building and optimizing scalable enterprise applications. I provided technical support to major financial institutions, including First Bank of Nigeria, Equity Bank Kenya, First Abu Dhabi Bank, and National Commercial Bank Jamaica, improving their operational efficiency and system reliability. Through direct client interactions, I gathered detailed business requirements and resolved system issues to ensure smooth application performance. This experience strengthened my ability to analyze complex problems and drive continuous product enhancement and innovation.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React JS",
        "Node JS",
        "Tailwind CSS",
        "MongoDb",
        "Redux",
        "Next Js",
      ],
    },
    {
      id: 1,
      img: newLogo,
      role: "Application Engineer-Trainee",
      company: "Newgen Software",
      date: "January 2023 - June 2023",
      desc: "During training period we had focus on learning and covered the fundamentals of Java, database application and Newgen Products. Hands-on projects honed practical skills, professionalism, collaboration project delivery",
      skills: [
        "ReactJS",
        "Redux",
        "JavaScript",
        "HTML",
        "CSS",
        "SQL",
      ],
    },
  ];
  
  export const education = [
    {
      id: 0,
      img: akgLogo,
      school: "Ajay Kumar Garg Engineering College, Ghaziabad",
      date: "August 2019 - July 2023",
      grade: "7.81 CGPA",
      desc: "I have completed my Bachelor's degree in Electrical & Electronics Engineering from Ajay Kumar Garg Engineering College, Ghaziabad. During my time at AKGEC, I gained a strong foundation in programming, software development, and computer science principles. I have studied courses such as Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Web Development, and Software Engineering. I actively participated in various workshops and technical events, which enhanced my skills and knowledge. My experience at my college has been instrumental in shaping my technical abilities and professional growth.",
      degree: "Bachelor's degree in Electrical & Electronics Engineering - BTECH",
    },
    {
      id: 1,
      img: slpsLogo,
      school: "Silver Line Prestige School, Ghaziabad",
      date: "Apr 2018 - March 2019",
      grade: "75.25%",
      desc: "I completed my class 12 education from Silver Line Prestige School, Ghaziabad, under the CBSE board, where I studied Physics, Chemistry, and Mathematics (PCM) with Physical Education.",
      degree: "CBSE(XII) - PCM with Physical Education",
    },
    {
      id: 2,
      img: ingLogo,
      school: "Ingraham Institute English School, Ghaziabad",
      date: "Apr 2016 - March 2017",
      grade: "72.33%",
      desc: "I completed my class 10 education from Ingraham Institute English School, Ghaziabad, under the ICSE board, where I studied Science with Physical Education.",
      degree: "CBSE(X), Science with Physical Education",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "ChatBot using React",
      description:
        "Integrated a free public API to simulate real-time conversations with dynamic responses, implementing features such as typing indicators, auto-scroll, error handling, and responsive design. This project strengthened my expertise in API integration, component-based UI development, and React state management.",
      image: chatbotLogo,
      tags: ["HTML", "CSS", "JavaScript", "React JS", "API"],
      github: "https://github.com/Hkool1/CHATBOTAI-REACT",
      webapp: "https://hkool-chatbot.netlify.app/",
    },
    {
      id: 1,
      title: "React Video Calling App",
      description:
        "Integrated video calling functionality using API and token-based authentication to ensure secure access. Implemented peer-to-peer streaming, dynamic room creation, and a responsive user interface, gaining hands-on experience in real-time communication and secure API integration.",
      image: videocallLogo,
      tags: ["HTML", "CSS", "JavaScript", "React JS", "API"],
      github: "https://github.com/Hkool1/react-videocalling",
      webapp: "https://hkool-vc.netlify.app/",
    },
    {
      id: 2,
      title: "Blog App",
      description:
        "Built a responsive Blog App using HTML, CSS, and JavaScript, enabling users to create, edit, and delete posts with data stored in localStorage. Focused on clean UI, smooth interactions, and core front-end development skills.",
      image: blogLogo,
      tags: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/Hkool1/Blog-app",
      webapp: "https://blog-app-hkool1.netlify.app/",
    },
  ];  