// data.js
import { 
  Code, Palette, Zap, Mail, Phone, MapPin, GraduationCap, Award, Briefcase, 
  Github, Linkedin, Twitter, Heart, ExternalLink 
} from 'lucide-react';
import blogImage from './assets/blog_website.jpg';
import profilePicture from './assets/profile_picture.png';
import subTrackerTemplate from './assets/subscription_tracker.png';
import ecommerceTemplate from './assets/e-commerce.png';
import avatarChatbot from './assets/avatar_chatbot.png'
// About & Features
export const aboutData = {
  features: [
    {
      icon: Code,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable code following best practices',
    },
    {
      icon: Palette,
      title: 'Design Focused',
      description: 'Creating beautiful interfaces with attention to detail',
    },
    {
      icon: Zap,
      title: 'Performance',
      description: 'Optimizing for speed and excellent user experience',
    },
  ],
  profileImage: profilePicture,
  aboutTitle: 'Passionate Developer & Designer',
  aboutDescription1:
    'I’m Balamurugan R, a dedicated Computer Science and Design student at R.M.K Engineering College (2022–2026) with a strong passion for software development and problem-solving. I specialize in building full-stack web and mobile applications using technologies like React, Node.js, Express.js, Fastify.js, and PostgreSQL. I’m also proficient in Java and enjoy tackling algorithmic challenges that sharpen my logical thinking and coding efficiency.',
  aboutDescription2:
    "I actively participate in hackathons and technical events, earning recognition for my innovative projects. I thrive in collaborative environments where I can learn, share ideas, and build impactful solutions. Outside of coding, I enjoy playing chess, watching anime, and following football and cricket. My goal is to grow as a full-stack developer and contribute to creating meaningful applications that make a real-world difference.",
};

// Contact
export const contactData = {
  contactInfo: [
    { icon: Mail, label: 'Email', value: 'shakthibala1884@gmail.com' },
    { icon: Phone, label: 'Phone', value: '+91-8925103647' },
    { icon: MapPin, label: 'Location', value: 'Chennai, Tamil Nadu, India' },
  ],
  introTitle: "Let's Talk",
  introText:
    "I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.",
};

// Education & Certifications
export const educationData = {
  education: [
    {
    degree: 'B.E. Computer Science and Design',
    school: 'R.M.K Engineering College',
    period: '2022 - 2026',
    achievements: ['CGPA: 8.19 (upto 6th semester)', 'Vice President of Department'],
  },
  {
    degree: 'HSC (Higher Secondary)',
    school: "St. John's Matriculation Higher Secondary School",
    period: '2021 - 2022',
    achievements: ['Percentage: 88.3%'],
  },
  {
    degree: 'SSLC (Secondary School Leaving Certificate)',
    school: "St. John's Matriculation Higher Secondary School",
    period: '2019 - 2020',
    achievements: ['Percentage: 83.6%'],
  },
  ],
  certifications: [
  'Won Technical Quiz event conducted by SIMATS',
  'Won Best Paper Award conducted by SIMATS',
  'Secured 2nd Place in the Mobile App Development Domain of Techxcelerate Hackathon conducted by BITS Pilani, Hyderabad',
  'Won 3rd prize in photography club competition',

],

};

// Work Experience
export const experienceData = {
  experiences: [
    {
        title: 'SDE Intern',
        company: 'TwinBots Tech',
        period: 'December 2025 - Present',
        description:
          'Contributing to product development by improving UI components and understanding real world application architecture.',
        achievements: [
          'Collaborating with senior developers to learn system architecture and workflows.',
          'Identifying UI bugs and fixing visual inconsistencies across pages.',
          'Enhancing user interface components for better usability.',
          'Applying development best practices in a real production environment.',
        ],
      },
    {
      title: 'FullStack Developer Intern',
      company: 'Presidio Solutions',
      period: 'July 2025 - August 2025',
      description:
        'Developed a full-stack Blog Web Application using React, Fastify, PostgreSQL',
      achievements: [
        'Enhanced knowledge of application architecture and code maintainability.',
        'Gained practical exposure to Docker and containerization basics.',
        'Collaborated with senior developers during code reviews to improve best practices.',
        'Improved mobile responsiveness and optimized UI across multiple pages.',
      ],
    },
    {
      title: 'FullStack Development Intern',
      company: 'Bharat Intern',
      period: 'May 2024 - June 2024',
      description:
        'Worked on Developing an Expense Tracker Application',
      achievements: [
        'Implemented data visualization using Chart.js for expense analytics.',
        'Learned secure JWT-based authentication and authorization workflows.',
        'Collaborated with peers and expanded professional network during project reviews.',
      ],
    },
  ],
};

// Footer Social Links
export const footerData = {
  socialLinks: [
    { icon: Github, href: 'https://github.com/Bala1884', label: 'GitHub' },
    { icon: Linkedin, href: 'www.linkedin.com/in/balamurugan-r-74612b263', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:shakthibala1884@gmail.com', label: 'Email' },
  ],
  copyright: {
    text: 'Made with',
    icon: Heart,
    author: 'Balamurugan R',
    year: 2025,
  },
};

// Projects
export const projectsData = [
  {
    title: 'NextBuy - Full Stack E-commerce Platform',
    description: 'Built a dynamic e-commerce site with product listings, authentication, cart, and admin dashboard. Secured routes with JWT, integrated image uploads using Cloudinary, and implemented order management features.',
    image: ecommerceTemplate,
    tech: ['React.js', 'Node.js', 'Express', 'Sequelize', 'PostgreSQL', 'Cloudinary', 'Tailwind CSS', 'JWT'],
    github: 'https://github.com/Bala1884/NextBuy-Ecommerce',
    demo: '#',
  },
  {
    title: 'TechTales - Full Stack Blog Website',
    description: 'Built a full-stack blogging platform with JWT authentication, rich-text posts, image uploads, comments, and likes. Optimized performance using Redis for session management and Sequelize ORM with PostgreSQL for relational data.',
    image: blogImage,
    tech: ['React.js (TypeScript)', 'Fastify (TypeScript)', 'PostgreSQL', 'Sequelize', 'Redis', 'Cloudinary', 'Tailwind CSS', 'JWT'],
    github: 'https://github.com/Bala1884/Tech_Tales-A_Blog_Website',
    demo: '#',
  },
  {
    title: 'Subscription Tracker – Backend Service',
    description: 'Developed a backend service using Express.js with modular routes, secured by JWT-based authentication and role-based authorization. Integrated MongoDB with Mongoose for managing subscription data and implemented scheduled email reminders for upcoming renewals.',
    image: subTrackerTemplate,
    tech: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT'],
    github: 'https://github.com/Bala1884/Subscription-Tracker',
    demo: '#',
  },
  {
    title: 'Avatar Chatbot',
    description: 'Created a 3D avatar interface using Three.js, allowing users to interact through voice input and receive dynamic responses. Fetched responses from Google Studio AI via a FastAPI backend, enabling real-time conversational flow.',
    image: avatarChatbot,
    tech: ['React.js', 'Three.js', 'FastAPI', 'Google Studio API'],
    github: 'https://github.com/Bala1884/Avatar-Chatbot',
    demo: '#',
  },
];


// Skills
export const skillsData = [
    {
        title:'Languages',
        skills:['Java', 'JavaScript', 'SQL', 'Python'],
    },
  {
    title: 'Frontend',
    skills: ['React', 'TypeScript','HTML', 'CSS', 'Bootstrap', 'Tailwind CSS', 'Redux'],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express.js', 'Fastify.js', 'RestAPI', 'JWT', 'Redis', 'Sequelize'],
  },
  {
    title: 'Tools',
    skills: ['Git','Github', 'Docker', 'Postman', 'Figma'],
  },
  {
    title:'Databases',
    skills:['PostgreSQL', 'MongoDB'],
  }
];
