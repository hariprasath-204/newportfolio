import { useState } from 'react';
import { ExternalLink, Code2, Image, Sparkles } from 'lucide-react';

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Featured', 'Full Stack & Web', 'Event Platforms', 'Tools & Compilers', 'Mobile & Games'];

  const projects = [
    {
      title: 'Try-It-Compiler (Web IDE)',
      category: 'Tools & Compilers',
      featured: true,
      description: 'A real-time web IDE for C++, C, Python, and Java using Monaco Editor, xterm.js terminal, and Socket.IO for live execution via the Wandbox API, with local file editing via the Web File System Access API.',
      github: 'https://github.com/hariprasath-204/try-it-compiler',
      live: 'https://try-it-compiler.vercel.app',
      tags: ['React', 'Monaco Editor', 'Socket.IO', 'Tailwind CSS', 'Wandbox API', 'Docker']
    },
    {
      title: 'Staff Management System',
      category: 'Full Stack & Web',
      featured: true,
      description: 'A full-stack HR and staff management web application featuring role-based access, analytics charts, S3 file storage, and database-backed workflows.',
      github: 'https://github.com/hariprasath-204/test-staff-management',
      live: 'https://test-staff-management.vercel.app',
      tags: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'AWS S3', 'Recharts', 'Zod']
    },
    {
      title: 'Intra-Codathon Coding Platform',
      category: 'Event Platforms',
      featured: true,
      description: 'Competitive coding contest platform built with Next.js and TypeScript featuring Monaco Editor, kiosk mode, Firebase realtime sync, and Excel leaderboard exports.',
      github: 'https://github.com/hariprasath-204/Intra-codathon-coding',
      live: 'https://intra-codathon-coding.vercel.app',
      tags: ['Next.js', 'TypeScript', 'Monaco Editor', 'Firebase', 'Framer Motion', 'XLSX']
    },
    {
      title: 'Intra-Codathon Debugging Platform',
      category: 'Event Platforms',
      description: 'Interactive debugging competition platform with Monaco Editor, grand finals kiosk mode, automated scoring, and live leaderboard calculation.',
      github: 'https://github.com/hariprasath-204/Intra-codathon-debugging',
      live: 'https://intra-codathon-debugging.vercel.app',
      tags: ['Next.js', 'TypeScript', 'Monaco Editor', 'Firebase', 'Tailwind CSS']
    },
    {
      title: 'Intra-Codathon Quiz Platform',
      category: 'Event Platforms',
      description: 'Real-time quiz competition platform with Firestore security rules, kiosk mode, and automated leaderboard and Excel report generation.',
      github: 'https://github.com/hariprasath-204/Intra-codathon-quiz',
      live: 'https://intra-codathon-quiz.vercel.app',
      tags: ['Next.js', 'TypeScript', 'Firebase', 'Firestore', 'Tailwind CSS', 'XLSX']
    },
    {
      title: 'Intra-Codathon Live Leaderboard',
      category: 'Event Platforms',
      description: 'Centralized real-time leaderboard dashboard aggregating contest scores with PDF report generation and automated email notifications.',
      github: 'https://github.com/hariprasath-204/intra-leaderboard',
      live: 'https://intra-leaderboard.vercel.app',
      tags: ['Next.js', 'TypeScript', 'Firebase', 'jsPDF', 'Nodemailer']
    },
    {
      title: 'Intra-Meet Event Registration Portal',
      category: 'Event Platforms',
      description: 'Event registration system featuring Firebase Admin backend, Firestore rules, automated PDF entry pass generation, and email confirmations.',
      github: 'https://github.com/hariprasath-204/intrameetregister',
      live: 'https://intrameetregister.vercel.app',
      tags: ['Next.js', 'TypeScript', 'Firebase Admin', 'html2pdf.js', 'Nodemailer']
    },
    {
      title: 'National Level Debugging Platform',
      category: 'Event Platforms',
      description: 'National-level debugging contest platform supporting kiosk mode, Monaco code editor, Firebase realtime backend, and Excel result exports.',
      github: 'https://github.com/hariprasath-204/nl-debugging',
      live: 'https://nl-debugging.vercel.app',
      tags: ['Next.js', 'TypeScript', 'Monaco Editor', 'Firebase', 'Tailwind CSS']
    },
    {
      title: 'National Level Quiz Platform',
      category: 'Event Platforms',
      description: 'National-level quiz event platform built with Next.js, TypeScript, and Firebase featuring anti-cheat kiosk mode and instant scoring.',
      github: 'https://github.com/hariprasath-204/nl-quiz',
      live: 'https://nl-quiz.vercel.app',
      tags: ['Next.js', 'TypeScript', 'Firebase', 'Framer Motion', 'XLSX']
    },
    {
      title: 'UG Debugging Contest Platform',
      category: 'Event Platforms',
      description: 'Undergraduate debugging contest web app powered by React, Monaco Editor, Express, and Supabase with automated PDF simulation reports.',
      github: 'https://github.com/hariprasath-204/UGDEBUG',
      live: 'https://ugdebug.vercel.app',
      tags: ['React', 'Vite', 'Monaco Editor', 'Supabase', 'Express', 'html2pdf.js']
    },
    {
      title: 'TeamChallenge Coding Arena',
      category: 'Event Platforms',
      description: 'Team-based coding challenge platform featuring collaborative problem solving with Monaco Editor, Firebase, and Framer Motion animations.',
      github: 'https://github.com/hariprasath-204/TeamChallenge',
      live: 'https://team-challenge-bice.vercel.app',
      tags: ['Next.js', 'TypeScript', 'Monaco Editor', 'Firebase', 'Tailwind CSS']
    },
    {
      title: 'College Codathon Event Platform',
      category: 'Event Platforms',
      description: 'Comprehensive web application designed to manage participants, code submissions, PDF certificates, and live leaderboards for a college Codathon event.',
      github: 'https://github.com/hariprasath-204/CODATHAN',
      live: 'https://codathan.vercel.app',
      tags: ['React', 'Monaco Editor', 'Firebase', 'Socket.IO', 'jsPDF', 'Vercel']
    },
    {
      title: 'College Debugging Event Platform',
      category: 'Event Platforms',
      description: 'Dynamic web platform built to host and manage a competitive college debugging event with Monaco Editor, Express backend, and PDF exports.',
      github: 'https://github.com/hariprasath-204/DEBBUGING',
      live: 'https://debbuging.vercel.app',
      tags: ['React', 'Monaco Editor', 'Express', 'Firebase', 'html2pdf.js', 'Vercel']
    },
    {
      title: 'College Quiz Event Platform',
      category: 'Event Platforms',
      description: 'Interactive real-time quiz application built for college events, featuring live scoring, Framer Motion transitions, and real-time leaderboards.',
      github: 'https://github.com/hariprasath-204/quiz-app',
      live: 'https://quiz-app-two-theta-61.vercel.app',
      tags: ['React', 'Tailwind CSS', 'Firebase', 'Framer Motion', 'Vercel']
    },
    {
      title: 'Qmaze PPT Event Platform',
      category: 'Event Platforms',
      description: 'Paper presentation (PPT) event registration and evaluation platform built with React, Tailwind CSS, Firebase, and automated jsPDF table reports.',
      github: 'https://github.com/hariprasath-204/Qmaze-Ppt',
      live: 'https://qmaze-ppt.vercel.app',
      tags: ['React', 'Tailwind CSS', 'Firebase', 'jsPDF', 'Framer Motion']
    },
    {
      title: 'Qmaze Admin Backend',
      category: 'Full Stack & Web',
      description: 'Node.js and Express REST API backend with MySQL and bcrypt authentication for managing Qmaze event participants and submissions.',
      github: 'https://github.com/hariprasath-204/adminqmaze',
      tags: ['Node.js', 'Express', 'MySQL', 'bcryptjs']
    },
    {
      title: 'R.K. Bajaj Showroom Website',
      category: 'Full Stack & Web',
      featured: true,
      description: 'Full-stack vehicle showroom website to showcase inventory, book test drives and services, generate PDF receipts, and send SMS/email notifications.',
      github: 'https://github.com/hariprasath-204/BikeIndex',
      tags: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express', 'MySQL', 'PDFKit', 'Twilio']
    },
    {
      title: 'R.K. Bajaj Admin Dashboard',
      category: 'Full Stack & Web',
      description: 'Dedicated admin portal for the R.K. Bajaj showroom with JWT authentication, image uploads via Multer, PDF invoicing, and Nodemailer alerts.',
      github: 'https://github.com/hariprasath-204/Bikeadmin',
      tags: ['JavaScript', 'Node.js', 'Express', 'MySQL', 'JWT', 'Nodemailer', 'PDFKit']
    },
    {
      title: 'C++ Online Compiler Backend',
      category: 'Tools & Compilers',
      description: 'Express.js backend service with session management and CORS support for compiling and executing C++ code requests.',
      github: 'https://github.com/hariprasath-204/cpp-compiler',
      tags: ['Node.js', 'Express', 'express-session', 'CORS']
    },
    {
      title: 'Ganesh Math Interactive Quiz',
      category: 'Full Stack & Web',
      description: 'Interactive mathematics quiz web application built with Next.js, TypeScript, Firebase, and celebratory animations.',
      github: 'https://github.com/hariprasath-204/Ganesh-math',
      live: 'https://ganesh-math.vercel.app',
      tags: ['Next.js', 'TypeScript', 'Firebase', 'Framer Motion', 'Tailwind CSS']
    },
    {
      title: 'MathsQuiz Web App',
      category: 'Full Stack & Web',
      description: 'Engaging math quiz platform with Firestore rules, real-time score tracking, and smooth UI transitions.',
      github: 'https://github.com/hariprasath-204/MATHSQUIZ',
      live: 'https://mathsquiz-sigma.vercel.app',
      tags: ['Next.js', 'TypeScript', 'Firebase', 'Framer Motion', 'Tailwind CSS']
    },
    {
      title: 'Interactive UI Showcase',
      category: 'Full Stack & Web',
      description: 'Modern frontend web application built with React, Vite, Framer Motion, and Lucide icons.',
      github: 'https://github.com/hariprasath-204/jhj',
      live: 'https://jhj-puce.vercel.app',
      tags: ['React', 'Vite', 'Framer Motion', 'CSS']
    },
    {
      title: 'Classic Portfolio (HTML/CSS/JS)',
      category: 'Full Stack & Web',
      description: 'My initial personal developer portfolio crafted with semantic HTML, CSS, and vanilla JavaScript.',
      github: 'https://github.com/hariprasath-204/portfolio',
      tags: ['HTML', 'CSS', 'JavaScript']
    },
    {
      title: 'Musical Instruments Platform',
      category: 'Full Stack & Web',
      description: 'An internship project featuring a full-stack platform for browsing and managing musical instruments inventory.',
      tags: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'MySQL', 'Render']
    },
    {
      title: 'Calculator App',
      category: 'Mobile & Games',
      description: 'A fully functional native Android calculator application built with a responsive user interface.',
      tags: ['Java', 'XML', 'Android']
    },
    {
      title: 'Coin Catcher Game',
      category: 'Mobile & Games',
      featured: true,
      description: 'An interactive 2D arcade-style coin catcher game developed using the Unity Engine and C#.',
      screenshots: 'coinCatcher',
      tags: ['Unity', 'C#', 'Game Development']
    },
    {
      title: 'Taskflow UI Design',
      category: 'Mobile & Games',
      description: 'A clean, modern mobile application UI design for a task and project management application built using Flutter and Dart.',
      screenshots: 'taskFlow',
      tags: ['Flutter', 'Dart', 'UI/UX Design', 'Mobile App']
    }
  ];

  const sortedProjects = [...projects].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));

  const filteredProjects = activeCategory === 'All'
    ? sortedProjects
    : activeCategory === 'Featured'
      ? sortedProjects.filter((project) => project.featured)
      : sortedProjects.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="section container">
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <h2 className="text-gradient" style={{ fontSize: '2.5rem' }}>Projects</h2>
        <p style={{ color: 'var(--text-secondary)', marginTop: '1rem', fontSize: '1.1rem' }}>
          Full-stack web apps, competitive event platforms, developer tools, and mobile/game projects.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem', marginTop: '1.75rem' }}>
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                style={{
                  padding: '0.55rem 1.2rem',
                  borderRadius: '25px',
                  border: isActive ? '1px solid var(--accent-primary)' : '1px solid var(--glass-border)',
                  background: isActive ? 'var(--accent-primary)' : 'rgba(255, 255, 255, 0.04)',
                  color: isActive ? '#000000' : 'var(--text-secondary)',
                  fontWeight: '600',
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease'
                }}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
        {filteredProjects.map((project, index) => (
          <div
            key={project.title}
            className="glass animate-fade-in"
            style={{
              padding: '2rem',
              borderRadius: '16px',
              animationDelay: `${Math.min(index, 6) * 0.08}s`,
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              border: project.featured ? '1px solid rgba(0, 255, 135, 0.45)' : '1px solid var(--glass-border)',
              background: project.featured
                ? 'linear-gradient(145deg, rgba(0, 255, 135, 0.08), rgba(10, 20, 20, 0.75))'
                : 'var(--glass-bg)',
              boxShadow: project.featured ? '0 8px 28px rgba(0, 255, 135, 0.08)' : 'none'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 255, 135, 0.18)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = project.featured ? '0 8px 28px rgba(0, 255, 135, 0.08)' : 'none';
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem', marginBottom: '0.9rem' }}>
                <h3 style={{ fontSize: '1.4rem', color: 'var(--text-primary)' }}>
                  {project.title}
                </h3>
                {project.featured && (
                  <span style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    padding: '0.25rem 0.65rem',
                    borderRadius: '20px',
                    background: 'rgba(0, 255, 135, 0.15)',
                    border: '1px solid rgba(0, 255, 135, 0.4)',
                    color: 'var(--accent-primary)',
                    fontSize: '0.75rem',
                    fontWeight: '700',
                    whiteSpace: 'nowrap'
                  }}>
                    <Sparkles size={12} /> Featured
                  </span>
                )}
              </div>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem', lineHeight: '1.6', fontSize: '0.95rem' }}>
                {project.description}
              </p>

              {(project.github || project.live || project.screenshots) && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.1rem', marginTop: '0.5rem', marginBottom: '1.25rem' }}>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        color: 'var(--accent-primary)',
                        fontSize: '0.9rem',
                        fontWeight: '600',
                        textDecoration: 'none'
                      }}
                    >
                      <Code2 size={15} /> GitHub
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        color: 'var(--accent-secondary)',
                        fontSize: '0.9rem',
                        fontWeight: '600',
                        textDecoration: 'none'
                      }}
                    >
                      <ExternalLink size={15} /> Live Demo
                    </a>
                  )}
                  {project.screenshots && (
                    <a
                      href={`#screenshots-${project.screenshots}`}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        color: '#ffb86c',
                        fontSize: '0.9rem',
                        fontWeight: '600',
                        textDecoration: 'none'
                      }}
                    >
                      <Image size={15} /> View Screenshots
                    </a>
                  )}
                </div>
              )}
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.5rem',
                paddingTop: '1.25rem',
                borderTop: '1px solid var(--glass-border)'
              }}
            >
              {project.tags.map((tag, i) => (
                <span
                  key={i}
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid var(--glass-border)',
                    color: 'var(--text-secondary)',
                    padding: '0.35rem 0.75rem',
                    borderRadius: '20px',
                    fontSize: '0.82rem',
                    fontWeight: '500'
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
