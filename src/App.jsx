import { useState, useEffect, useRef } from 'react';
import './App.css';
import {
  FaCertificate,
  FaGithub,
  FaExternalLinkAlt,
  FaEnvelope,
  FaPhone,
  FaTimes,
  FaLinkedin,
  FaTwitter,
  FaInstagram,
  FaFacebook,
  FaDiscord,
  FaTiktok,
  FaYoutube,
} from 'react-icons/fa';

// Images
import stellaLogo from './assets/stell.png';
import pic1 from './assets/pic1.jpg';
import pic2 from './assets/pic2.jpg';
import pic3 from './assets/pic3.jpg';
import pic4 from './assets/pic4.jpg';
import pic5 from './assets/pic5.jpg';
import pic6 from './assets/pic6.jpg';
import pic7 from './assets/pic7.jpg';

// Hero background videos (slideshow)
import hero1 from './assets/hero1.mp4';
import hero2 from './assets/hero2.mp4';
import hero3 from './assets/hero3.mp4';
import hero4 from './assets/hero4.mp4';
import hero5 from './assets/hero5.mp4';
import hero6 from './assets/hero6.mp4';
import hero7 from './assets/hero7.mp4';

const HERO_VIDEOS = [hero1, hero2, hero3, hero4, hero5, hero6, hero7];
const SLIDE_DURATION = 6000;

const ABOUT_PICS = [pic1, pic2, pic3, pic4, pic5, pic6, pic7];
const ABOUT_SLIDE_DURATION = 5000;

// ============================================
// Contact / identity
// ============================================
const CONTACT_EMAIL = 'stellaonyinyechi@gmail.com';
const CONTACT_PHONE = '07072994042';
const GITHUB_USER = 'queenellaTech';
const GITHUB_URL = `https://github.com/${GITHUB_USER}`;

// ============================================
// Social links (used in reach-out panel)
// ============================================
const SOCIAL_LINKS = [
  { name: 'GitHub',    href: GITHUB_URL,               icon: FaGithub },
  { name: 'LinkedIn',  href: 'https://linkedin.com',   icon: FaLinkedin },
  { name: 'Twitter',   href: 'https://twitter.com',    icon: FaTwitter },
  { name: 'Instagram', href: 'https://instagram.com',  icon: FaInstagram },
  { name: 'Facebook',  href: 'https://facebook.com',   icon: FaFacebook },
  { name: 'Discord',   href: 'https://discord.com',    icon: FaDiscord },
  { name: 'TikTok',    href: 'https://tiktok.com',     icon: FaTiktok },
  { name: 'YouTube',   href: 'https://youtube.com',    icon: FaYoutube },
];

// ============================================
// Projects grid — featured work + open source card
// ============================================
const PROJECTS = [
  {
    type: 'project',
    title: 'Hi-Technivercity',
    description:
      'Founder-led technology education platform. I architected and built the full institutional website — course catalog, admissions portal, and student-facing systems.',
    tags: ['Founder', 'React', 'Node.js', 'REST API'],
    liveUrl: 'https://hi-technivercity.com',
    codeUrl: null,
  },
  {
    type: 'project',
    title: 'VU Omega',
    description:
      'Modern web application deployed on Vercel with a focus on fast load times, clean architecture, and a responsive, mobile-first UI.',
    tags: ['React', 'Vercel', 'Tailwind'],
    liveUrl: 'https://vu-omega.vercel.app/',
    codeUrl: null,
  },
  {
    type: 'project',
    title: 'Biver Homes Ltd',
    description:
      'Corporate real-estate website for a property development company — listings showcase, inquiry workflows, and brand-forward design.',
    tags: ['JavaScript', 'HTML5', 'CSS3'],
    liveUrl: 'https://biverhomesltd.com',
    codeUrl: null,
  },
  {
    type: 'project',
    title: 'AI Bible',
    description:
      'AI-powered scripture companion built with modern web tooling and deployed on Vercel — designed to make scripture exploration conversational and contextual.',
    tags: ['AI', 'React', 'Vercel'],
    liveUrl: 'https://ai-bible-seven.vercel.app',
    codeUrl: null,
  },
  {
    type: 'project',
    title: 'Caliphate Capital Group',
    description:
      'Corporate website for a financial services and investment firm — clean brand-forward design, structured content architecture, and responsive layout.',
    tags: ['React', 'Corporate', 'Finance'],
    liveUrl: 'https://caliphatecapitalgroup.com',
    codeUrl: 'https://github.com/queenellaTech/caliphatecapitalgroup.com',
  },
  {
    type: 'opensource',
    title: 'Open-Source on GitHub',
    description:
      'Explore my full collection of public repositories — spanning software engineering, data science, and AI experiments. Everything from production utilities to research notebooks.',
    tags: ['Open Source', 'Python', 'React', 'AI'],
    liveUrl: `${GITHUB_URL}?tab=repositories`,
    codeUrl: null,
  },
];

// ============================================
// Certifications
// ============================================
const CERTIFICATIONS = [
  {
    title: 'Full Stack Web Development',
    org: 'Script Route Academy',
    date: 'Issued: June 2023 · No Expiration',
    desc: 'Comprehensive full-stack development program covering HTML, CSS, JavaScript, React, Node.js, Express, and MongoDB.',
  },
  {
    title: 'Advanced React Development',
    org: 'Meta',
    date: 'Issued: March 2023 · Expires: March 2025',
    desc: 'Advanced React concepts including hooks, context API, performance optimization, and testing with Jest.',
  },
  {
    title: 'Responsive Web Design',
    org: 'FreeCodeCamp',
    date: 'Issued: November 2022 · No Expiration',
    desc: 'Certification covering responsive design principles, CSS flexbox, grid, and accessibility best practices.',
  },
];

// ============================================
// Testimonials — real clients
// ============================================
const TESTIMONIALS = [
  {
    quote:
      "Stella built the AI Bible platform with a level of innovation and technical precision that genuinely impressed us. She understood what we wanted — a scripture companion that feels conversational and modern — and delivered it exactly. Her work has been featured on our radio programme, and the response from our audience has been outstanding.",
    initials: 'FU',
    name: 'Francis Uka',
    role: 'Manager, Udoka FM Enugu',
  },
  {
    quote:
      "Working with Stella on the Caliphate Capital Group website exceeded our expectations. She translated our brand into a clean, professional platform that reflects the trust and credibility our clients expect. The site is fast, responsive, and delivered ahead of schedule.",
    initials: 'LI',
    name: 'Lambert Ifeanyi',
    role: 'Caliphate Capital Group',
  },
  {
    quote:
      "Stella handled our Biver Homes Ltd website with real professionalism. She captured the essence of our brand and built a site that showcases our properties beautifully. Every detail was considered — the result speaks for itself.",
    initials: 'GO',
    name: 'Guiffo Oliver',
    role: 'Biver Homes Ltd',
  },
  {
    quote:
      "Stella delivered the VU Omega application with impressive speed and quality. The user experience is smooth, the design is clean, and it works flawlessly across devices. She's a developer I'd happily work with again.",
    initials: 'AO',
    name: 'Afamefuna Ojinawata',
    role: 'VU Omega',
  },
];

const App = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [currentVideo, setCurrentVideo] = useState(0);
  const [videoErrors, setVideoErrors] = useState([]);
  const [aboutSlide, setAboutSlide] = useState(0);
  const [reachOutOpen, setReachOutOpen] = useState(false);
  const sections = useRef([]);
  const videoRefs = useRef([]);

  const navItems = ['home', 'about', 'projects', 'testimonials', 'certification'];

  // Hero video slideshow
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentVideo((prev) => (prev + 1) % HERO_VIDEOS.length);
    }, SLIDE_DURATION);
    return () => clearInterval(interval);
  }, []);

  // About picture slideshow
  useEffect(() => {
    const interval = setInterval(() => {
      setAboutSlide((prev) => (prev + 1) % ABOUT_PICS.length);
    }, ABOUT_SLIDE_DURATION);
    return () => clearInterval(interval);
  }, []);

  // Play/pause hero videos
  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;
      if (index === currentVideo) {
        video.currentTime = 0;
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch((err) => {
            console.warn(`[Slideshow] Autoplay blocked for video ${index + 1}:`, err);
          });
        }
      } else {
        video.pause();
      }
    });
  }, [currentVideo]);

  // Section detection on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      sections.current.forEach((section) => {
        if (!section) return;
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        if (
          scrollPosition >= sectionTop &&
          scrollPosition < sectionTop + sectionHeight
        ) {
          setActiveSection(section.id);
        }
      });
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const registerSection = (index) => (el) => {
    sections.current[index] = el;
  };

  // Lock body scroll when the reach-out panel is open
  useEffect(() => {
    document.body.style.overflow = reachOutOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [reachOutOpen]);

  return (
    <div className="app">
      {/* Mobile-only page background slideshow */}
      <div className="page-bg-slideshow" aria-hidden="true">
        {ABOUT_PICS.map((src, index) => (
          <div
            key={`page-bg-${index}`}
            className={`page-bg-slide ${index === aboutSlide ? 'is-active' : ''}`}
            style={{ backgroundImage: `url(${src})` }}
          />
        ))}
        <div className="page-bg-overlay" />
      </div>

      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            <img src={stellaLogo} alt="Stella's Logo" width={60} height={50} />
          </div>
          <div className="nav-links">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`nav-link ${activeSection === item ? 'active' : ''}`}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section id="home" ref={registerSection(0)} className="hero">
        <div className="hero-video-layer" aria-hidden="true">
          {HERO_VIDEOS.map((src, index) => (
            <video
              key={`hero-video-${index}`}
              ref={(el) => {
                videoRefs.current[index] = el;
              }}
              className={`hero-video ${index === currentVideo ? 'is-active' : ''}`}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              onError={() => {
                console.warn(`[Slideshow] Failed to load video ${index + 1}:`, src);
                setVideoErrors((prev) => [...prev, index]);
              }}
            >
              <source src={src} type="video/mp4" />
            </video>
          ))}
        </div>

        <div className="hero-overlay" aria-hidden="true"></div>

        <div className="hero-dots">
          {HERO_VIDEOS.map((_, index) => (
            <button
              key={index}
              className={`hero-dot ${index === currentVideo ? 'is-active' : ''} ${
                videoErrors.includes(index) ? 'is-error' : ''
              }`}
              onClick={() => setCurrentVideo(index)}
              aria-label={`Show video ${index + 1}`}
            />
          ))}
        </div>

        <div className="hero-content">
          <div className="bac-img-twin">
            <h1 className="hero-title">
              <span>Hi, I'm </span> <br />
              <span className="highlight">Stella Onyinyechi</span>
              <span>.</span>
            </h1>
            <h2 className="hero-subtitle">
              Software Engineer · Data Scientist · AI Expert
            </h2>
            <p className="hero-text">
              Founder &amp; CEO of HI-TECHNIVERCITY. I design and ship end-to-end digital
              products — from full-stack web applications to data-driven systems and
              AI-powered solutions that solve real business problems.
            </p>

            <div className="hero-badges">
              <button
                className="hero-badge hero-badge--reach"
                onClick={() => setReachOutOpen(true)}
              >
                <span className="hero-badge-dot hero-badge-dot--green" />
                Reach out
              </button>

              <span className="hero-badge hero-badge--building">
                <span className="hero-badge-dot hero-badge-dot--green-live" />
                Actively building
              </span>
            </div>
          </div>
        </div>

        <div className="scroll-indicator">
          <div className="chevron"></div>
        </div>
      </section>

      {/* About */}
      <section id="about" ref={registerSection(1)} className="about">
        <div className="section-container">
          <h2 className="section-title">
            <span className="highlight">About</span> Me
          </h2>

          <div className="about-content">
            <div className="about-image-container">
              {ABOUT_PICS.map((src, index) => (
                <div
                  key={`about-pic-${index}`}
                  className={`about-image ${index === aboutSlide ? 'is-active' : ''}`}
                  style={{ backgroundImage: `url(${src})` }}
                />
              ))}
            </div>

            <div className="about-text">
              <h3>Who I Am</h3>
              <p>
                I'm a multidisciplinary technologist and the <strong>Founder &amp; CEO of
                HI-TECHNIVERCITY</strong> — a technology education and innovation brand.
                My work sits at the intersection of software engineering, data science,
                and artificial intelligence.
              </p>
              <p>
                Over the past 3+ years I've designed and shipped production web
                applications, built data pipelines and analytics dashboards, and developed
                AI-driven solutions for clients across education, real estate, and retail.
                As a founder, I lead both product and engineering — from architecture and
                data modeling to AI systems and the interfaces people actually use.
              </p>

              <h3>What I Do</h3>
              <div className="skills-grid">
                {[
                  'Software Engineering',
                  'Data Analysis',
                  'Data Science',
                  'AI Expert',
                  'Full-Stack Development',
                  'Founder & CEO',
                ].map((skill) => (
                  <div key={skill} className="skill-card">
                    <div className="skill-icon">{skill.charAt(0)}</div>
                    <span>{skill}</span>
                  </div>
                ))}
              </div>

              <h3>Tools &amp; Technologies</h3>
              <div className="skills-grid">
                {[
                  'JavaScript',
                  'React',
                  'Node.js',
                  'Python',
                  'MongoDB',
                  'SQL',
                  'Pandas',
                  'TensorFlow',
                ].map((skill) => (
                  <div key={skill} className="skill-card">
                    <div className="skill-icon">{skill.charAt(0)}</div>
                    <span>{skill}</span>
                  </div>
                ))}
              </div>

              <button className="download-button">Download Resume</button>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" ref={registerSection(2)} className="projects">
        <div className="section-container">
          <h2 className="section-title">
            My <span className="highlight">Projects</span>
          </h2>
          <p className="section-subtitle">
            Live client work, deployed products, and open-source contributions.
          </p>

          <div className="projects-grid">
            {PROJECTS.map((item) => {
              const isOpenSource = item.type === 'opensource';
              const CardWrapper = isOpenSource ? 'a' : 'div';

              const cardProps = isOpenSource
                ? {
                    href: item.liveUrl,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                  }
                : {};

              return (
                <CardWrapper
                  key={item.title}
                  className={`project-card ${
                    isOpenSource ? 'project-card--opensource project-card--link' : ''
                  }`}
                  {...cardProps}
                >
                  <div
                    className={`project-image ${
                      isOpenSource ? 'project-image--github' : ''
                    }`}
                  ></div>
                  <div className="project-content">
                    <h3>
                      {isOpenSource && <FaGithub style={{ marginRight: '0.5rem' }} />}
                      {item.title}
                    </h3>
                    <p>{item.description}</p>
                    <div className="project-tags">
                      {item.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <div className="project-links">
                      {item.liveUrl && !isOpenSource && (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Live site for ${item.title}`}
                        >
                          <FaExternalLinkAlt /> Live Site
                        </a>
                      )}
                      {item.codeUrl && (
                        <a
                          href={item.codeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Code for ${item.title}`}
                        >
                          <FaGithub /> GitHub
                        </a>
                      )}
                      {isOpenSource && (
                        <span className="project-link-static">
                          <FaExternalLinkAlt /> View all repositories
                        </span>
                      )}
                    </div>
                  </div>
                </CardWrapper>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" ref={registerSection(3)} className="testimonials">
        <div className="section-container">
          <h2 className="section-title">
            Client <span className="highlight">Testimonials</span>
          </h2>
          <p className="section-subtitle">
            Here's what clients and colleagues have to say about working with me.
          </p>

          <div className="testimonials-grid">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="testimonial-card">
                <div className="quote-icon">"</div>
                <p className="testimonial-content">"{t.quote}"</p>
                <div className="testimonial-author">
                  <div className="author-image">{t.initials}</div>
                  <div className="author-details">
                    <span className="author-name">{t.name}</span>
                    <span className="author-role">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section id="certification" ref={registerSection(4)} className="certification">
        <div className="section-container">
          <h2 className="section-title">
            My <span className="highlight">Certifications</span>
          </h2>
          <p className="section-subtitle">
            Here are some of the certifications I've earned to enhance my skills and
            knowledge.
          </p>

          <div className="certifications-grid">
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.title} className="certification-card">
                <div className="certification-header">
                  <div className="certification-icon">
                    <FaCertificate />
                  </div>
                  <h3 className="certification-title">{cert.title}</h3>
                </div>
                <div className="certification-body">
                  <div className="certification-org">{cert.org}</div>
                  <div className="certification-date">{cert.date}</div>
                  <p className="certification-desc">{cert.desc}</p>
                  <a href="#" className="certification-link">
                    View Certificate
                    <span className="link-icon">→</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="copyright">
            © {new Date().getFullYear()} Stella Onyinyechi — CEO &amp; Founder, HI-TECHNIVERCITY
          </div>
        </div>
      </footer>

      {/* Reach-out overlay panel */}
      <div
        className={`reach-panel-backdrop ${reachOutOpen ? 'is-open' : ''}`}
        onClick={() => setReachOutOpen(false)}
        aria-hidden={!reachOutOpen}
      >
        <div
          className="reach-panel"
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label="Reach out"
        >
          <button
            className="reach-panel-close"
            onClick={() => setReachOutOpen(false)}
            aria-label="Close"
          >
            <FaTimes />
          </button>

          <h3 className="reach-panel-title">Reach out</h3>
          <p className="reach-panel-sub">
            Have a project, a role, or an idea worth building? Let's talk.
          </p>

          <a href={`mailto:${CONTACT_EMAIL}`} className="reach-panel-item">
            <span className="reach-panel-icon"><FaEnvelope /></span>
            <span className="reach-panel-text">
              <span className="reach-panel-label">Email</span>
              <span className="reach-panel-value">{CONTACT_EMAIL}</span>
            </span>
          </a>

          <a href={`tel:${CONTACT_PHONE}`} className="reach-panel-item">
            <span className="reach-panel-icon"><FaPhone /></span>
            <span className="reach-panel-text">
              <span className="reach-panel-label">Phone</span>
              <span className="reach-panel-value">{CONTACT_PHONE}</span>
            </span>
          </a>

          <div className="reach-panel-socials">
            <span className="reach-panel-socials-label">Find me online</span>
            <div className="reach-panel-socials-grid">
              {SOCIAL_LINKS.map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="reach-social-icon"
                  aria-label={name}
                  title={name}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <small className="reach-panel-note">
            CEO &amp; Founder — HI-TECHNIVERCITY
          </small>
        </div>
      </div>
    </div>
  );
};

export default App;