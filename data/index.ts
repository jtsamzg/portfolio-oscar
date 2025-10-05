import { links } from "@/config";

export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Testimonials", link: "#testimonials" }
] as const;

export const gridItems = [
  {
    id: 1,
    title: "I prioritize client collaboration, fostering open communication ",
    description: "",
    className: "lg:col-span-3 md:col-span-12 md:row-span-12 lg:min-h-[550px] md:min-h-[400px]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "I maintain flexible communication regardless of time zone.",
    description: "",
    className: "lg:col-span-2 md:col-span-12 md:row-span-12 lg:min-h-[550px] md:min-h-[500px] xs:min-h-[400px]",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My Tech Stacks",
    description: "I constantly try to improve",
    className: "lg:col-span-5 md:col-span-12 md:row-span-4",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Tech enthusiast with a passion for development.",
    description: "",
    className: "lg:col-span-2 md:col-span-12 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },
  {
    id: 5,
    title: "Fast, clear communicator, available to start right away and cooperate with team.",
    description: "The Inside Scoop",
    className: "lg:col-span-3 md:col-span-12 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Scaleable Architecture, Pixel-Perfect Design, Reuseable Component, Clean UX",
    description: "",
    className: "lg:col-span-2 md:col-span-12 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
] as const;

export const projects = [
  {
    id: 1,
    title: "Real-Time App with Stripe",
    des: "Developed a real-time stock and user interaction platform using websocket, featuring secure Stripe payment integration and a high-performance, responsive UI across all devices.",
    img: "/p1.png",
    iconLists: ["/next.svg", "/node.svg", "/tail.svg", "/ts.svg", "/stripe.svg", "/fm.svg", "/dock.svg"],
    link: "https://luxfactor.com",
    sourceCode: "https://github.com/oscaraleman/e-commerce",
  },
  {
    id: 2,
    title: "WordWise – Simple and clearly educational",
    des: "Built an educational multiplayer game using Pixi.js and TypeScript, with animated gameplay. Scaled for 10K+ users via AWS, Nginx, and CI/CD, ensuring smooth play across all devices.",
    img: "/p2.png",
    iconLists: ["/re.svg", "/node.svg", "/ts.svg", "/fm.svg", "/dock.svg"],
    link: "https://www.coolmathgames.com/0-grabble",
    sourceCode: "https://github.com/oscaraleman/multiplayer",
  },
  {
    id: 3,
    title: "Kenzen Landing - HeatMonitor UI System",
    des: "Real-time heat monitoring with wearable sensors, smart alerts, and a web dashboard. Protects workers by tracking vital signs, enabling preventive safety in high-risk environments across industries.",
    img: "/kenzen-landing.png",
    iconLists: ["/re.svg", "/node.svg", "/dock.svg"],
    link: "https://kenzen-landing.vercel.app",
    sourceCode: "https://github.com/oscaraleman/monitoring-landing",
  },
  {
    id: 4,
    title: "Kenzen Admin – Smart Heat Monitoring & Alert System",
    des: "A smart heat-monitoring platform built with React, Tailwind, and Redux. Features real-time alerts, Chart.js analytics, i18n, secure auth, sensor integration, and role-based dashboards.",
    img: "/kenzen-admin.png",
    iconLists: ["/re.svg", "/node.svg", "/ts.svg", "/fm.svg", "/dock.svg"],
    link: "/",
    sourceCode: "https://github.com/oscaraleman/monitoring-admin",
  },
  {
    id: 5,
    title: "Yoom - Video Conferencing App",
    des: "Simplify your video conferencing experience with Yoom. Seamlessly connect with colleagues and friends.",
    img: "/p2.svg",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/stream.svg", "/c.svg"],
    link: "",
    sourceCode: "https://github.com/oscaraleman/zoom-clone",
  },
  {
    id: 6,
    title: "Luxury Niche Fragrances Online",
    des: "Discover bold, luxurious niche perfumes crafted with rare ingredients. Free shipping on orders over $150",
    img: "/p4.png",
    iconLists: ["/next.svg", "/ts.svg", "/stream.svg", "/dock.svg"],
    link: "https://montaleparfums.us/",
    sourceCode: "https://github.com/oscaraleman/heat-monitoring",
  },
] as const;

export const testimonials = [
  {
    quote: `Collaborating with ${links.ownerName} was a game-changer. The real-time features were delivered flawlessly, and the Stripe integration was smooth and secure. ${links.ownerName}'s responsiveness and attention to detail made the entire process seamless.`,
    name: "Emily Carter",
    title: "Product Manager at TradePulse Inc",
  },
  {
    quote: `WordWise turned out even better than we imagined. The smooth real-time gameplay and polished user experience made it a hit with students. The ${links.ownerName}’s technical skill and understanding of educational needs were top-notch.`,
    name: "Ava Thompson",
    title: "Educational Technology Lead at Horizon Learning Group",
  },
  {
    quote: `${links.ownerName} made virtual collaboration effortless for our team. The call quality, reliability, and intuitive interface were a huge upgrade from what we used before. Truly a modern video conferencing solution.`,
    name: "Liam Rodriguez",
    title: "Operations Manager at NovaSync Technologies",
  },
  {
    quote: `Every fragrance I’ve ordered has been stunning—rich, elegant, and truly unique. The packaging, service, and fast shipping make shopping here a luxurious experience from start to finish.`,
    name: "Isabelle Laurent",
    title: "Luxury Lifestyle Blogger & Fragrance Enthusiast",
  },
] as const;

export const workExperience = [
  {
    id: 1,
    title: "Frontend Engineer Intern",
    desc: "Built a responsive web portal from Figma wireframes, delivering a consistent cross-platform UI for web and mobile, which led to a 135% increase in office revenue. Integrated IoT systems with real-time databases and persistent sessions, while using OpenAI to enable intelligent decision-making with 95% accuracy in complex scenarios. Delivered a scalable solution by optimizing frontend performance, boosting efficiency by 30%, and automating deployments via a CI/CD pipeline on Microsoft Azure for a Java microservice architecture.",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
  {
    id: 2,
    title: "Backend Development",
    desc: "Engineered a scalable backend for the Lylu Tablet using AWS, RESTful APIs, microservices, and SQL to ensure high performance and efficient data management. Led WebRTC integration for real-time communication with a 20% latency reduction, implemented a Webflow solution for agile marketing updates, and achieved 95% test coverage using Jest, Cypress, and Mocha/Chai to maintain robust code quality. Delivered the project 25% under budget while fostering a positive team culture, meeting all deadlines, and enhancing collaboration through Jira and milestone celebrations.",
    className: "md:col-span-2", // change to md:col-span-2
    thumbnail: "/exp2.svg",
  },
  {
    id: 3,
    title: "Fullstack Engineer",
    desc: "Developed an interactive, educational multiplayer game with a focus on game animations using Pixi.js for an enhanced user experience, helping children improve their English vocabulary through a gamified interface. Designed a robust and scalable infrastructure to support 10K+ concurrent players, optimizing performance and security using Nginx, AWS CloudFormation, and CI/CD pipelines. Integrated RESTful APIs and refactored the front-end using TypeScript to improve maintainability and reduce development time. Collaborated with designers and animators to ensure smooth transitions and engaging gameplay across mobile, tablet, and desktop platforms.",
    className: "md:col-span-2", // change to md:col-span-2
    thumbnail: "/exp3.svg",
  },
  {
    id: 4,
    title: "Lead Frontend/Backend Developers",
    desc: "Led a team of frontend and backend developers, ensuring seamless collaboration through clear communication, regular stand-ups, and structured task management using Jira. Oversaw version control and code quality via Git workflows, enabling smooth feature integration and rapid iteration. Coordinated cloud deployment and infrastructure setup on AWS, promoting strong cross-functional teamwork to deliver scalable, high-performance solutions on time.",
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
  },
] as const;

export const techStack = {
  stack1: ["React.js", "Next.js", "Vue.js", "Nuxt.js", "Node.js", "Nest.js", "Laravel", "Codeigniter", "Spring Boot", "Solidity", "Web3", "Scraping", "Javascript(ES6)", "Typescript", "PHP", "Java", "Tailwind Css", "Materil UI", "Bootstrap", "Styled Component", "Sass", "SEO", "Cursor"],
  stack2: ["Responsive Pixel-Perfect Web Design", "Mysql", "PostgreSql", "MongoDB","Azure", "AWS", "Docker", "CI/CD pipelines", "Postman", "Isomnia", "Swagger", "Supabase", "Strapi", "Stripe", "Firebase", "GCP", "Git", "Gitlab", "Vercel", "Netlify", "Figma", "Storybook"],
} as const;
