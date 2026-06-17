import React, { useState, useEffect } from 'react';

// Centralized Data Object for easy updates
const portfolioData = {
  name: "Santosh Verma",
  tagline: "I build things for the web.",
  bio: "An aspiring Software Engineer and Computer Science undergraduate specializing in full-stack web development using the MERN stack. I focus on building scalable web applications, real-time communication systems, and sharpening my problem-solving skills through data structures and algorithms.",
  email: "santoshverma66786@gmail.com",
  github: "https://github.com/SANTOSH-0001",
  leetcode: "https://leetcode.com/u/o1KENyVShb",
  location: "Lucknow, UP, India",
  skills: [
    {
      category: "Languages & Databases",
      items: ["Java", "JavaScript (ES6+)", "SQL", "HTML5 / CSS3", "MongoDB", "MySQL"]
    },
    {
      category: "Frameworks & Architecture",
      items: ["React.js", "Node.js", "Express.js", "Redux Toolkit", "Context API", "RESTful APIs", "Socket.io"]
    },
    {
      category: "Tools & Core CS",
      items: ["Git / GitHub", "Postman", "VS Code", "Data Structures & Algorithms", "OOP", "Operating Systems", "Computer Networks"]
    }
  ],
  projects: [
    {
      title: "Real-Time Chat Application",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.io"],
      highlights: [
        "Developed a full-stack real-time messaging platform enabling instant user-to-user communication.",
        "Implemented Socket.io for bidirectional communication, ensuring low-latency message delivery and live updates.",
        "Built secure authentication and authorization workflows using JWT.",
        "Integrated Redux Toolkit for scalable, centralized state management.",
        "Designed MongoDB data models with Mongoose for efficient storage and retrieval of users/messages.",
        "Implemented online/offline status indicators, typing notifications, and persistent chat history."
      ]
    }
  ]
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Smooth appearance trigger imitation using CSS classes
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div style={styles.appContainer}>
      {/* NAVBAR */}
      <header style={styles.header}>
        <nav style={styles.navContainer}>
          <a href="#hero" style={styles.logo}>
            {portfolioData.name.split(' ')[0].toUpperCase()}
            <span style={{ color: 'var(--accent)' }}> {portfolioData.name.split(' ')[1].toUpperCase() || 'V'}</span>
          </a>
          
          {/* Mobile Hamburger Button */}
          <button style={styles.menuToggle} onClick={() => setIsMenuOpen(!isMenuOpen)}>
            ☰
          </button>

          <ul style={{ ...styles.navLinks, ...(isMenuOpen ? styles.navLinksOpen : {}) }}>
            <li><a href="#about" style={styles.navLink} onClick={() => setIsMenuOpen(false)}>About</a></li>
            <li><a href="#skills" style={styles.navLink} onClick={() => setIsMenuOpen(false)}>Skills</a></li>
            <li><a href="#projects" style={styles.navLink} onClick={() => setIsMenuOpen(false)}>Projects</a></li>
            <li><a href="#education" style={styles.navLink} onClick={() => setIsMenuOpen(false)}>Education</a></li>
            <li><a href="#contact" style={styles.navLink} onClick={() => setIsMenuOpen(false)}>Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section id="hero" style={styles.heroSection}>
        <p style={styles.heroIntro}>Hi, my name is</p>
        <h1 style={styles.heroName}>{portfolioData.name}.</h1>
        <h2 style={styles.heroTagline}>{portfolioData.tagline}</h2>
        <p style={styles.heroDesc}>{portfolioData.bio}</p>
        <div>
          <a href="#projects" className="btn-accent" style={styles.btn}>View My Work</a>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="animate-on-scroll" style={styles.section}>
        <h2 style={styles.sectionTitle}>About Me</h2>
        <div style={styles.aboutText}>
          <p style={{ marginBottom: '1rem' }}>
            I am a dedicated Computer Science student with a strong foundation in core software principles including Data Structures, Algorithms, Object-Oriented Programming, DBMS, Operating Systems, and Computer Networks.
          </p>
          <p style={{ marginBottom: '1rem' }}>
            As an active LeetCode problem solver, I regularly practice competitive programming to keep my analytical skills sharp. I love tackling complex backend structural challenges just as much as building sleek, responsive user interfaces.
          </p>
          <p>
            Currently, I am looking for <strong>Software Development Internship opportunities</strong> to contribute my technical toolkit and collaborative spirit to real-world production environments.
          </p>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="animate-on-scroll" style={styles.section}>
        <h2 style={styles.sectionTitle}>Technical Skills</h2>
        <div style={styles.skillsGrid}>
          {portfolioData.skills.map((cat, idx) => (
            <div key={idx} style={styles.skillCategory}>
              <h3 style={styles.skillCategoryTitle}>{cat.category}</h3>
              <ul style={styles.skillList}>
                {cat.items.map((item, sIdx) => (
                  <li key={sIdx} style={styles.skillItem}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="animate-on-scroll" style={styles.section}>
        <h2 style={styles.sectionTitle}>Featured Projects</h2>
        <div style={styles.projectsGrid}>
          {portfolioData.projects.map((proj, idx) => (
            <div key={idx} style={styles.projectCard}>
              <div>
                <h3 style={styles.projectTitle}>{proj.title}</h3>
                <ul style={styles.projectDesc}>
                  {proj.highlights.map((highlight, hIdx) => (
                    <li key={hIdx} style={styles.projectBullet}>{highlight}</li>
                  ))}
                </ul>
              </div>
              <ul style={styles.projectTech}>
                {proj.tech.map((t, tIdx) => (
                  <li key={tIdx} style={styles.techTag}>{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* EDUCATION SECTION */}
      <section id="education" className="animate-on-scroll" style={styles.section}>
        <h2 style={styles.sectionTitle}>Education & Milestones</h2>
        <div style={styles.timeline}>
          <div style={styles.timelineItem}>
            <div style={styles.timelineTitle}>Bachelor of Technology (B.Tech) in Computer Science & Engineering</div>
            <div style={styles.timelineSub}>Dr. A.P.J. Abdul Kalam Technical University (AKTU)</div>
            <div style={styles.timelineDate}>Expected Graduation: 2027</div>
          </div>
          <div style={styles.timelineItem}>
            <div style={styles.timelineTitle}>Competitive Programming & Problem Solving</div>
            <div style={styles.timelineSub}>LeetCode & Open Source Platforms</div>
            <div style={styles.timelineDate}>Ongoing</div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              Active platform problem solver with a deep focus on Data Structures, Algorithms, and logical optimization patterns.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="animate-on-scroll" style={styles.section}>
        <h2 style={styles.sectionTitle}>Get In Touch</h2>
        <div style={styles.contactContainer}>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
            I am currently seeking Software Development Internship opportunities! Whether you have a question, want to talk about a project opportunity, or just say hi, feel free to drop a message.
          </p>
          <a href={`mailto:${portfolioData.email}`} style={styles.btn}>Say Hello</a>
          
          <div style={styles.contactLinks}>
            <a href={`mailto:${portfolioData.email}`} style={styles.contactLink}>Email</a>
            <a href={portfolioData.github} target="_blank" rel="noreferrer" style={styles.contactLink}>GitHub</a>
            <a href={portfolioData.leetcode} target="_blank" rel="noreferrer" style={styles.contactLink}>LeetCode</a>
            <span style={{ color: 'var(--text-muted)', cursor: 'default' }}>📍 {portfolioData.location}</span>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <p>Designed & Built by {portfolioData.name} &copy; 2026</p>
      </footer>
    </div>
  );
}

// --- INLINE JAVASCRIPT STYLES Object ---
const styles = {
  appContainer: {
    backgroundColor: '#0f172a',
    color: '#f8fafc',
    minHeight: '100vh',
    fontFamily: "'Segoe UI', Roboto, sans-serif",
  },
  header: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    backgroundColor: 'rgba(15, 23, 42, 0.9)',
    backdropFilter: 'blur(10px)',
    zIndex: 1000,
    borderBottom: '1px solid rgba(148, 163, 184, 0.1)',
  },
  navContainer: {
    maxWidth: '1100px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1.2rem 2rem',
  },
  logo: {
    fontSize: '1.4rem',
    fontWeight: '700',
    color: '#f8fafc',
    textDecoration: 'none',
    letterSpacing: '1px',
  },
  menuToggle: {
    display: 'none',
    background: 'none',
    border: 'none',
    color: '#f8fafc',
    fontSize: '1.5rem',
    cursor: 'pointer',
  },
  navLinks: {
    display: 'flex',
    listStyle: 'none',
    gap: '2rem',
  },
  navLink: {
    color: '#94a3b8',
    textDecoration: 'none',
    fontWeight: '500',
    transition: 'color 0.3s',
  },
  section: {
    padding: '7rem 2rem 3rem 2rem',
    maxWidth: '1100px',
    margin: '0 auto',
  },
  sectionTitle: {
    fontSize: '1.8rem',
    marginBottom: '2.5rem',
    borderBottom: '3px solid #38bdf8',
    display: 'inline-block',
    paddingBottom: '5px',
  },
  heroSection: {
    padding: '12rem 2rem 6rem 2rem',
    maxWidth: '1100px',
    margin: '0 auto',
    minHeight: '90vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  heroIntro: {
    color: '#38bdf8',
    fontSize: '1rem',
    fontFamily: 'monospace',
    marginBottom: '1rem',
  },
  heroName: {
    fontSize: '3.8rem',
    fontWeight: '800',
    lineHeight: '1.1',
    color: '#f8fafc',
  },
  heroTagline: {
    fontSize: '2.4rem',
    fontWeight: '700',
    color: '#94a3b8',
    marginBottom: '1.5rem',
  },
  heroDesc: {
    maxWidth: '650px',
    color: '#94a3b8',
    fontSize: '1.05rem',
    lineHeight: '1.6',
    marginBottom: '3rem',
  },
  btn: {
    display: 'inline-block',
    padding: '0.75rem 1.8rem',
    border: '2px solid #38bdf8',
    color: '#38bdf8',
    textDecoration: 'none',
    fontWeight: '600',
    borderRadius: '4px',
    cursor: 'pointer',
    background: 'transparent',
  },
  aboutText: {
    maxWidth: '800px',
    color: '#94a3b8',
    fontSize: '1.05rem',
  },
  skillsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '1.5rem',
  },
  skillCategory: {
    backgroundColor: '#1e293b',
    padding: '1.8rem',
    borderRadius: '8px',
    border: '1px solid rgba(148, 163, 184, 0.05)',
  },
  skillCategoryTitle: {
    color: '#38bdf8',
    fontSize: '1.1rem',
    marginBottom: '1.2rem',
  },
  skillList: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.6rem',
    listStyle: 'none',
    padding: 0,
  },
  skillItem: {
    backgroundColor: '#0f172a',
    padding: '0.3rem 0.7rem',
    borderRadius: '4px',
    fontSize: '0.85rem',
    color: '#94a3b8',
    border: '1px solid rgba(148, 163, 184, 0.1)',
  },
  projectsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '2rem',
  },
  projectCard: {
    backgroundColor: '#1e293b',
    borderRadius: '8px',
    padding: '2rem',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    border: '1px solid rgba(148, 163, 184, 0.05)',
  },
  projectTitle: {
    fontSize: '1.3rem',
    marginBottom: '1rem',
    color: '#f8fafc',
  },
  projectDesc: {
    color: '#94a3b8',
    fontSize: '0.92rem',
    marginBottom: '1.5rem',
    paddingLeft: '0',
    listStyle: 'none',
  },
  projectBullet: {
    marginBottom: '0.6rem',
    position: 'relative',
    paddingLeft: '1.2rem',
  },
  projectTech: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
    listStyle: 'none',
    padding: 0,
    marginTop: 'auto',
  },
  techTag: {
    fontFamily: 'monospace',
    fontSize: '0.78rem',
    color: '#38bdf8',
    background: 'rgba(56, 189, 248, 0.1)',
    padding: '0.2rem 0.5rem',
    border_radius: '4px',
  },
  timeline: {
    maxWidth: '800px',
  },
  timelineItem: {
    paddingLeft: '2rem',
    borderLeft: '2px solid #1e293b',
    position: 'relative',
    paddingBottom: '2.5rem',
  },
  timelineTitle: {
    fontSize: '1.15rem',
    fontWeight: '600',
  },
  timelineSub: {
    color: '#38bdf8',
    fontSize: '0.95rem',
    fontWeight: '500',
    margin: '0.2rem 0',
  },
  timelineDate: {
    fontSize: '0.85rem',
    color: '#94a3b8',
    marginBottom: '0.8rem',
  },
  contactContainer: {
    textAlign: 'center',
    maxWidth: '600px',
    margin: '0 auto',
  },
  contactLinks: {
    display: 'flex',
    justifyContent: 'center',
    gap: '1.5rem',
    marginTop: '2.5rem',
    flexWrap: 'wrap',
  },
  contactLink: {
    color: '#f8fafc',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '0.95rem',
  },
  footer: {
    textAlign: 'center',
    padding: '2.5rem 2rem',
    color: '#94a3b8',
    fontSize: '0.85rem',
    borderTop: '1px solid rgba(148, 163, 184, 0.1)',
    marginTop: '5rem',
  }
};