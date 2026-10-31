import { useEffect, useRef, useState } from 'react';
import clientLogo1 from '../assets/Logo/1.jpeg';
import clientLogo2 from '../assets/Logo/2.jpg';
import clientLogo3 from '../assets/Logo/3.png';
import clientLogo4 from '../assets/Logo/4.webp';
import clientLogo5 from '../assets/Logo/5.webp';
import clientLogo6 from '../assets/Logo/6.webp';
import clientLogo7 from '../assets/Logo/7.webp';
import clientLogo10 from '../assets/Logo/10.webp';
import clientLogo11 from '../assets/Logo/11.webp';
import clientLogo12 from '../assets/Logo/12.webp';
import clientLogo21 from '../assets/Logo/21.jpg';
import clientLogo22 from '../assets/Logo/22.jpg';
import clientLogo23 from '../assets/Logo/23.jpg';
import clientLogo24 from '../assets/Logo/24.jpg';
import clientLogo25 from '../assets/Logo/25.jpg';

const services = [
  {
    title: 'Website Development',
    description:
      'High-converting corporate websites, landing pages, and business portals designed to communicate clearly and convert confidently.',
    icon: 'fa-solid fa-laptop-code',
    accent: 'blue',
  },
  {
    title: 'MERN Stack Solutions',
    description:
      'Scalable full-stack web applications built with MongoDB, Express, React, and Node.js for modern product and business workflows.',
    icon: 'fa-solid fa-code',
    accent: 'purple',
  },
  {
    title: 'UI/UX Design',
    description:
      'User-first interfaces with intuitive flows, clean interactions, and premium visual systems tailored to your business goals.',
    icon: 'fa-solid fa-paintbrush',
    accent: 'orange',
  },
  {
    title: 'Software Development',
    description:
      'Custom tools, dashboards, and digital systems that help teams automate processes, improve visibility, and scale faster.',
    icon: 'fa-solid fa-cubes',
    accent: 'green',
  },
  {
    title: 'Maintenance & Support',
    description:
      'Reliable maintenance, quick issue resolution, performance checks, and continuous improvement for long-term business stability.',
    icon: 'fa-solid fa-screwdriver-wrench',
    accent: 'red',
  },
  {
    title: 'Digital Solutions',
    description:
      'Tailored digital strategies, workflows, and integrations that connect business operations with modern online experiences.',
    icon: 'fa-solid fa-diagram-project',
    accent: 'gold',
  },
  {
    title: 'Search Engine Optimization (SEO)',
    description:
      'Improve your search visibility with technical and on-page SEO, keyword research, local search optimization, and useful content planning.',
    icon: 'fa-solid fa-magnifying-glass-chart',
    accent: 'green',
  },
  {
    title: 'Digital Marketing',
    description:
      'Reach the right audience through focused content and paid campaigns, supported by conversion tracking and clear performance reporting.',
    icon: 'fa-solid fa-bullhorn',
    accent: 'orange',
  },
];

const technologies = [
  'React',
  'Node.js',
  'MongoDB',
  'Express',
  'Tailwind CSS',
  'UI/UX Design',
  'REST APIs',
  'SEO Foundations',
  'Performance Optimization',
  'Analytics & Reporting',
  'Cloud Deployment',
  'Maintenance & QA',
];

const clientLogos = [
  { serial: 1, image: clientLogo1 },
  { serial: 2, image: clientLogo2 },
  { serial: 3, image: clientLogo3 },
  { serial: 4, image: clientLogo4 },
  { serial: 5, image: clientLogo5 },
  { serial: 6, image: clientLogo6 },
  { serial: 7, image: clientLogo7 },
  { serial: 10, image: clientLogo10 },
  { serial: 11, image: clientLogo11 },
  { serial: 12, image: clientLogo12 },
  { serial: 21, image: clientLogo21 },
  { serial: 22, image: clientLogo22 },
  { serial: 23, image: clientLogo23 },
  { serial: 24, image: clientLogo24 },
  { serial: 25, image: clientLogo25 },
];

const reasons = [
  {
    title: 'Strategy-first execution',
    description:
      'We start by understanding your goals, audience, and operations so every design and development decision supports meaningful outcomes.',
    icon: 'fa-solid fa-lightbulb',
  },
  {
    title: 'Modern technical standards',
    description:
      'From responsive frontends to scalable backends, our solutions are built for speed, reliability, and future growth.',
    icon: 'fa-solid fa-rocket',
  },
  {
    title: 'Transparent collaboration',
    description:
      'You get clear milestones, practical recommendations, and a responsive team that values consistency and accountability.',
    icon: 'fa-solid fa-people-arrows',
  },
  {
    title: 'Reliable long-term support',
    description:
      "Our work doesn't stop after launch. We stay available for upgrades, maintenance, and continuous optimization.",
    icon: 'fa-solid fa-headset',
  },
];

const processSteps = [
  {
    number: '01',
    title: 'Discovery',
    description:
      'We align on your goals, current challenges, audience, and desired business impact before touching design or code.',
  },
  {
    number: '02',
    title: 'Design',
    description:
      'We build the user journey, information architecture, and premium visual direction that fits your brand and market.',
  },
  {
    number: '03',
    title: 'Development',
    description:
      'We turn approved concepts into reliable, responsive, and high-performing digital experiences using modern best practices.',
  },
  {
    number: '04',
    title: 'Launch & Support',
    description:
      'We help with final testing, deployment, optimization, and ongoing care so your platform keeps delivering value.',
  },
];

const faqs = [
  {
    question: 'What types of projects does ATITECH INNOVATION take on?',
    answer:
      'We support website development, UI/UX design, MERN stack applications, software development, digital transformation projects, and ongoing maintenance and support for growing businesses.',
  },
  {
    question: 'Do you work with businesses that need both design and development?',
    answer:
      'Yes. We can handle end-to-end delivery from strategy and design through development, launch, and long-term support, all under one streamlined process.',
  },
  {
    question: 'Can you improve an existing website or application?',
    answer:
      'Absolutely. We regularly help businesses refresh old websites, improve conversion paths, upgrade technical foundations, and add better usability or new features.',
  },
  {
    question: 'Do you offer maintenance after launch?',
    answer:
      'Yes. We provide ongoing support, performance tuning, content updates, feature additions, and technical maintenance to keep your digital platform operating reliably.',
  },
  {
    question: 'Can you help improve our search visibility and digital marketing?',
    answer:
      'Yes. We can assess your website, recommend SEO improvements, plan useful content, and support digital campaigns with conversion tracking and clear reporting. Search results take time and are not guaranteed, so we focus on sustainable work and measurable progress.',
  },
  {
    question: 'How do we start a project with ATITECH?',
    answer:
      'It starts with a discovery conversation. We learn about your goals, timeline, and current challenges, then propose a practical solution tailored to your needs.',
  },
];

const aboutPillars = [
  {
    title: 'Strategy before screens',
    description: 'Start with your business goals, audience, and priorities.',
  },
  {
    title: 'Design with purpose',
    description: 'Create clear, intuitive experiences shaped around real users.',
  },
  {
    title: 'Built to keep growing',
    description: 'Launch a strong foundation that can evolve with your needs.',
  },
];

function TypewriterText({ as: Element = 'h2', className = '', children }) {
  const headingRef = useRef(null);
  const [visibleText, setVisibleText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    const heading = headingRef.current;

    if (!heading) {
      return undefined;
    }

    let typingTimer;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        return;
      }

      observer.disconnect();

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setVisibleText(children);
        return;
      }

      setIsTyping(true);
      let characterIndex = 0;
      typingTimer = window.setInterval(() => {
        characterIndex += 1;
        setVisibleText(children.slice(0, characterIndex));

        if (characterIndex >= children.length) {
          window.clearInterval(typingTimer);
          setIsTyping(false);
        }
      }, 28);
    }, { threshold: 0.1 });

    observer.observe(heading);

    return () => {
      observer.disconnect();
      window.clearInterval(typingTimer);
    };
  }, [children]);

  return (
    <Element ref={headingRef} className={className} aria-label={children}>
      <span className={isTyping ? 'typewriter-text is-typing' : 'typewriter-text'} aria-hidden="true" aria-live="off">
        {visibleText}
      </span>
    </Element>
  );
}

function AnimatedMetric({ value, suffix = '' }) {
  const metricRef = useRef(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const metric = metricRef.current;

    if (!metric) {
      return undefined;
    }

    let animationFrame;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        return;
      }

      observer.disconnect();

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setCount(value);
        return;
      }

      const duration = 8000;
      let startTime;
      const animate = (timestamp) => {
        startTime ??= timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        setCount(Math.round(value * progress));

        if (progress < 1) {
          animationFrame = window.requestAnimationFrame(animate);
        }
      };

      animationFrame = window.requestAnimationFrame(animate);
    }, { threshold: 0.1 });

    observer.observe(metric);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(animationFrame);
    };
  }, [value]);

  return (
    <strong ref={metricRef} aria-label={`${value}${suffix}`}>
      <span aria-hidden="true">{count}{suffix}</span>
    </strong>
  );
}

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });
  const [submitState, setSubmitState] = useState('idle');
  const [submitMessage, setSubmitMessage] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    revealElements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitState('sending');
    setSubmitMessage('');

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Unable to send inquiry right now.');
      }

      setSubmitState('success');
      setSubmitMessage('Inquiry sent successfully.');
      setFormData({ name: '', email: '', phone: '', company: '', message: '' });
    } catch (error) {
      setSubmitState('error');
      setSubmitMessage(error.message || 'Something went wrong while sending your inquiry.');
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <>
      <header className="site-header">
        <div className="container nav-wrap">
          <a className="brand" href="#home" aria-label="ATITECH home">
            <img src="/assets/logo.jpg" alt="ATITECH logo" className="brand-logo" />
            <div className="brand-copy">
              <span className="brand-name">ATITECH INNOVATION</span>
              <span className="brand-tag">Digital Growth Studio</span>
            </div>
          </a>

          <button
            className="nav-toggle"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="primary-navigation"
            type="button"
            onClick={() => setMobileMenuOpen((state) => !state)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav id="primary-navigation" className={`main-nav ${mobileMenuOpen ? 'mobile-open' : ''}`} aria-label="Main navigation">
            <a href="#home" onClick={() => setMobileMenuOpen(false)}>Home</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)}>About</a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)}>Services</a>
            <a href="#technologies" onClick={() => setMobileMenuOpen(false)}>Technologies</a>
            <a href="#clients" onClick={() => setMobileMenuOpen(false)}>Our Clients</a>
            <a href="#process" onClick={() => setMobileMenuOpen(false)}>Process</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)}>FAQ</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
          </nav>

          <a className="nav-cta" href="#contact">Book a Call</a>
        </div>
      </header>

      <main>
        <section className="hero reveal-on-scroll" id="home">
          <div className="container hero-grid">
            <div className="hero-copy reveal-on-scroll">
              <div className="trust-badge">
                <i className="fa-solid fa-shield-check" />
                Web, software &amp; digital growth services
              </div>

              <h1>
                Build a sharper digital presence with{' '}
                <span className="hero-script">ATITECH INNOVATION.</span>
              </h1>

              <TypewriterText as="p" className="lead">
                We design and develop premium websites, custom web platforms, and digital solutions that help businesses look credible,
                get discovered through SEO, and grow with focused digital marketing.
              </TypewriterText>

              <div className="hero-actions">
                <a className="primary-btn" href="#contact">Start Your Project</a>
                <a className="secondary-btn" href="#services">Explore Services</a>
              </div>

              <div className="hero-stats" aria-label="ATITECH experience and support">
                <div className="hero-stat">
                  <AnimatedMetric value={3} suffix="+" />
                  <span>Years of experience</span>
                </div>
                <div className="hero-stat">
                  <AnimatedMetric value={30} suffix="+" />
                  <span>Projects delivered</span>
                </div>
                <div className="hero-stat">
                  <strong>24/7</strong>
                  <span>Client support</span>
                </div>
              </div>
            </div>

            <div className="hero-visual reveal-on-scroll" aria-label="Illustration of digital performance tools">
              <svg className="hero-orbit" viewBox="0 0 560 560" aria-hidden="true">
                <defs>
                  <linearGradient id="orbit-gradient" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#67d2ee" />
                    <stop offset="100%" stopColor="#1aa6d6" />
                  </linearGradient>
                </defs>
                <circle cx="280" cy="280" r="226" fill="none" stroke="url(#orbit-gradient)" strokeWidth="1.5" strokeDasharray="5 10" />
                <circle cx="280" cy="280" r="184" fill="none" stroke="#1aa6d6" strokeOpacity=".13" strokeWidth="1" />
                <path d="M86 351c72-112 123-27 182-92s102-109 206-123" fill="none" stroke="url(#orbit-gradient)" strokeWidth="3" strokeLinecap="round" />
                <circle cx="86" cy="351" r="6" fill="#67d2ee" />
                <circle cx="268" cy="259" r="6" fill="#1aa6d6" />
                <circle cx="474" cy="136" r="6" fill="#153f52" />
              </svg>
              <div className="visual-float-card search-float" aria-hidden="true">
                <span className="float-icon"><i className="fa-solid fa-magnifying-glass-chart" /></span>
                <span className="float-copy"><strong>Search visibility</strong><small>SEO • Content • Local</small></span>
                <i className="fa-solid fa-arrow-trend-up float-trend" />
              </div>
              <div className="dashboard-card">
                <div className="card-top">
                  <div className="window-dots">
                    <span className="dot red" />
                    <span className="dot yellow" />
                    <span className="dot green" />
                  </div>
                  <span className="chip chip-success">Strategy to launch</span>
                </div>

                <div className="dashboard-header">
                  <div>
                    <p className="mini-label">A clear path from idea to launch</p>
                    <h3>Your digital project roadmap</h3>
                  </div>
                </div>

                <div className="stat-grid">
                  <div className="stat-box">
                    <span>01 / Plan</span>
                    <strong>Goals &amp; scope</strong>
                  </div>
                  <div className="stat-box">
                    <span>02 / Design</span>
                    <strong>User-first UX</strong>
                  </div>
                  <div className="stat-box">
                    <span>03 / Build</span>
                    <strong>Modern web</strong>
                  </div>
                  <div className="stat-box">
                    <span>04 / Grow</span>
                    <strong>Ongoing care</strong>
                  </div>
                </div>

                <div className="chart-panel workflow-panel">
                  <span>One connected workflow</span>
                  <div className="workflow-line" aria-hidden="true">
                    <i /><i /><i /><i />
                  </div>
                </div>
              </div>
              <div className="visual-float-card campaign-float" aria-hidden="true">
                <span className="campaign-mark"><i className="fa-solid fa-bullhorn" /></span>
                <span className="float-copy"><strong>Digital campaigns</strong><small>Plan · Reach · Measure</small></span>
                <span className="campaign-bars"><i /><i /><i /><i /></span>
              </div>
            </div>
          </div>
        </section>

        <section className="trusted-strip reveal-on-scroll">
          <div className="container trusted-inner">
            <p>Helping businesses turn digital ideas into dependable growth.</p>
            <div className="brand-chips">
              <span>Web Development</span>
              <span>MERN Stack</span>
              <span>UI/UX</span>
              <span>Digital Solutions</span>
              <span>Maintenance</span>
            </div>
          </div>
        </section>

        <section className="section about-section reveal-on-scroll" id="about">
          <div className="container about-grid">
            <div className="about-content reveal-on-scroll">
              <p className="eyebrow dark">About us</p>
              <TypewriterText>
                ATITECH INNOVATION builds premium digital systems for brands that want to grow with clarity.
              </TypewriterText>
              <p>
                ATITECH INNOVATION helps growing businesses bring their digital presence up to date. We plan and create responsive
                websites, custom MERN applications, and intuitive user experiences, then support that work with practical SEO and
                focused digital marketing. Every engagement starts with understanding your audience and what matters to your business.
              </p>
              <p>
                From early planning through launch and ongoing improvements, you get a connected team focused on clear communication,
                thoughtful design, reliable development, and support that continues beyond launch.
              </p>

              <div className="about-pillars">
                {aboutPillars.map((pillar, index) => (
                  <article key={pillar.title}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <h3>{pillar.title}</h3>
                      <p>{pillar.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section services-section" id="services">
          <div className="container">
            <div className="services-intro">
              <div>
                <p className="eyebrow dark">Our services</p>
                <TypewriterText>
                  Everything your brand needs to make its next digital move.
                </TypewriterText>
              </div>
              <p className="services-intro-copy">
                From the first design decision to launch and ongoing growth, bring your digital work together with one collaborative team.
              </p>
            </div>

            <div className="feature-grid services-grid">
              {services.map((service, index) => (
                <article
                  className="feature-card service-card reveal-on-scroll"
                  id={`service-${index + 1}`}
                  key={service.title}
                  style={{ transitionDelay: `${index * 70}ms` }}
                >
                  <div className="service-card-top">
                    <div className={`icon-box ${service.accent}`}>
                      <i className={service.icon} />
                    </div>
                    <span className="service-index">{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <a className="service-link" href="#contact" aria-label={`Discuss ${service.title}`}>
                    Discuss this service <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section technologies-section" id="technologies">
          <div className="container">
            <div className="section-head center">
              <p className="eyebrow dark">Technologies</p>
              <TypewriterText>
                Modern tools and systems that support speed, flexibility, and long-term growth.
              </TypewriterText>
            </div>

            <div className="tech-grid">
              {technologies.map((tech, index) => (
                <div
                  className={`tech-card reveal-on-scroll tech-card-${(index % 6) + 1}`}
                  key={tech}
                  style={{ transitionDelay: `${index * 40}ms` }}
                >
                  <span>{tech}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section clients-section" id="clients">
          <div className="container">
            <div className="section-head center">
              <p className="eyebrow dark">Our clients</p>
              <TypewriterText>Good work starts with good partnerships.</TypewriterText>
              <p>We’re proud to support these brands with thoughtful digital work.</p>
            </div>

            <div className="client-logo-grid">
              {clientLogos.map((client, index) => (
                <div
                  className="client-logo-card reveal-on-scroll"
                  key={client.serial}
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  <img src={client.image} alt={`Client ${client.serial} logo`} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section reasons-section" id="why-us">
          <div className="container">
            <div className="section-head center">
              <p className="eyebrow dark">Why choose us</p>
              <TypewriterText>
                We combine professional execution with practical business understanding.
              </TypewriterText>
            </div>

            <div className="reasons-grid">
              {reasons.map((reason, index) => (
                <article className="reason-card reveal-on-scroll" key={reason.title} style={{ transitionDelay: `${index * 70}ms` }}>
                  <div className="reason-icon">
                    <i className={reason.icon} />
                  </div>
                  <h3>{reason.title}</h3>
                  <p>{reason.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section process-section" id="process">
          <div className="container">
            <div className="section-head center">
              <p className="eyebrow dark">Our process</p>
              <TypewriterText as="h2">
                A clear, collaborative delivery process from planning to ongoing support.
              </TypewriterText>
            </div>

            <div className="process-grid">
              {processSteps.map((step, index) => (
                <article className="process-card reveal-on-scroll" key={step.number} style={{ transitionDelay: `${index * 80}ms` }}>
                  <span className="step-number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section faq-section" id="faq">
          <div className="container">
            <div className="section-head center narrow reveal-on-scroll">
              <p className="eyebrow dark">FAQ</p>
              <TypewriterText>Common questions about our services and process.</TypewriterText>
            </div>

            <div className="faq-list">
              {faqs.map((item, index) => (
                <div className={`faq ${openFaq === index ? 'active' : ''}`} key={item.question}>
                  <button
                    className="faq-question"
                    type="button"
                    onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  >
                    <span>{item.question}</span>
                    <i className="fa-solid fa-plus" />
                  </button>
                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="container contact-grid">
            <div className="contact-copy reveal-on-scroll">
              <p className="eyebrow dark">Let's talk</p>
              <TypewriterText>Tell us about your next digital project.</TypewriterText>
              <p>
                Whether you need a premium website, a custom MERN stack platform, or ongoing digital support, ATITECH is ready to help you build with confidence.
              </p>

              <div className="contact-points">
                <div>
                  <i className="fa-solid fa-phone" />
                  <a href="tel:+916395804360">+91 6395804360</a>
                </div>
                <div>
                  <i className="fa-solid fa-envelope" />
                  <a href="mailto:info@atitechinnovation.com">info@atitechinnovation.com</a>
                </div>
                <div>
                  <i className="fa-solid fa-location-dot" />
                  <span>Gurugram, Haryana (Head Office)</span>
                </div>
                <div>
                  <i className="fa-solid fa-location-dot" />
                  <span>Sarsol, Sootmil Chauraha, Aligarh</span>
                </div>
              </div>

              <a
                className="primary-btn whatsapp-btn"
                href={`https://wa.me/916395804360?text=${encodeURIComponent(`Hello Sir/Ma’am, I’m looking to get a professional website developed for my business. Could you please share your packages, pricing, and development process? Thank you.`)}`}
                target="_blank"
                rel="noreferrer"
              >
                <i className="fa-brands fa-whatsapp" />
                WhatsApp Now
              </a>
            </div>

            <form className="contact-form reveal-on-scroll" onSubmit={handleSubmit}>
              <div className="form-row">
                <label>
                  <span>Name</span>
                  <input type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder="Your full name" required />
                </label>
              </div>

              <div className="form-row two-col">
                <label>
                  <span>Email</span>
                  <input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="Your email" required />
                </label>
                <label>
                  <span>Phone</span>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="Optional" />
                </label>
              </div>

              <div className="form-row">
                <label>
                  <span>Company</span>
                  <input type="text" name="company" value={formData.company} onChange={handleInputChange} placeholder="Company name" />
                </label>
              </div>

              <div className="form-row">
                <label>
                  <span>Project details</span>
                  <textarea name="message" rows="5" value={formData.message} onChange={handleInputChange} placeholder="Tell us about your goals, timeline, and requirements" required />
                </label>
              </div>

              <button
                type="submit"
                className="primary-btn full-width"
                disabled={submitState === 'sending' || submitState === 'success'}
              >
                {submitState === 'sending'
                  ? 'Sending...'
                  : submitState === 'success'
                    ? 'Inquiry Sent'
                    : 'Send Inquiry'}
              </button>

              {submitMessage && (
                <p
                  className={`form-status ${submitState === 'error' ? 'error' : 'success'}`}
                  role={submitState === 'error' ? 'alert' : 'status'}
                  aria-live={submitState === 'error' ? 'assertive' : 'polite'}
                >
                  {submitMessage}
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-content">
          <div className="footer-brand">
            <img src="/assets/logo.jpg" alt="ATITECH logo" className="footer-logo" />
            <span>ATITECH INNOVATION</span>
          </div>

          <div className="footer-services">
            <h2>Our Services</h2>
            <nav className="footer-service-list" aria-label="Our services">
              {services.map((service, index) => (
                <a href={`#service-${index + 1}`} key={service.title}>{service.title}</a>
              ))}
            </nav>
          </div>

          <div className="social-icons" aria-label="Social media profiles">
            <div className="social-icon instagram" aria-label="Instagram logo" role="img">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="white" strokeWidth="1.8"/>
                <circle cx="12" cy="12" r="4" fill="none" stroke="white" strokeWidth="1.8"/>
                <circle cx="17.4" cy="6.8" r="1.1" fill="white"/>
              </svg>
            </div>

            <div className="social-icon facebook" aria-label="Facebook logo" role="img">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M13.7 20v-7h2.4l.4-2.9h-2.8V8.2c0-.8.3-1.4 1.5-1.4h1.5V4.2a19 19 0 0 0-2.2-.1c-2.3 0-3.9 1.4-3.9 4v2h-2.6V13h2.6v7h3.1Z" fill="white"/>
              </svg>
            </div>

            <div className="social-icon linkedin" aria-label="LinkedIn logo" role="img">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6.5 9.3h2.8V18H6.5V9.3Zm1.4-4.1a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2Zm3.2 4.1h2.7v1.2h.1c.4-.8 1.3-1.5 2.8-1.5 3 0 3.6 2 3.6 4.5V18h-2.8v-4c0-1.1 0-2.5-1.5-2.5s-1.8 1.2-1.8 2.5V18h-2.9V9.3Z" fill="white"/>
              </svg>
            </div>
          </div>

          <p>© {currentYear} ATITECH INNOVATION. All rights reserved.</p>

          <div className="footer-links">
            <a href="#services">Services</a>
            <a href="#clients">Our Clients</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
