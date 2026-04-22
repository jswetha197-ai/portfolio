import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import profilePic from '../assets/profile.jpeg';
const skills = [
  'Python', 'C', 'JavaScript', 'HTML/CSS', 'MongoDB',
  'Git/GitHub', 'MS Excel', 'Canva', 'PowerPoint',
  'Data Analytics', 'Machine Learning', 'NLP'
];

const researchInterests = [
  { icon: '🤖', title: 'Artificial Intelligence', desc: 'Exploring AI-driven solutions, neural networks, and intelligent systems for real-world applications.' },
  { icon: '📊', title: 'Data Analytics', desc: 'Transforming raw datasets into meaningful insights through visualization, statistics, and ML models.' },
  { icon: '🔐', title: 'Cybersecurity', desc: 'Understanding threat identification, risk assessment, and secure systems design fundamentals.' },
];

const certifications = [
  {
    title: 'Deloitte Data Analytics Job Simulation',
    issuer: 'Deloitte × Forage',
    desc: 'Data analysis, visualization, and business problem solving tasks.',
    color: 'deloitte',
    link: 'https://www.linkedin.com/posts/janula-swetha-093686304_im-happy-to-share-that-ive-obtained-a-new-share-7367531800761368576-2iU9?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAE2yuO8Bsh_RxTiOptpl4Ous4TXG8VeamXg',
    icon: '📊',
  },
  {
    title: 'Deloitte Cyber Job Simulation',
    issuer: 'Deloitte × Forage',
    desc: 'Cybersecurity concepts, threat identification, and risk assessment.',
    color: 'deloitte',
    link: 'https://www.linkedin.com/posts/janula-swetha-093686304_im-happy-to-share-that-ive-obtained-a-new-share-7366842658515730432-fZH5?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAE2yuO8Bsh_RxTiOptpl4Ous4TXG8VeamXg',
    icon: '🔐',
  },
  {
    title: 'Google Cloud Skills Boost',
    issuer: 'Google Cloud',
    desc: 'Cloud functions deployment and ML API data preparation.',
    color: 'google',
    link: 'https://www.linkedin.com/posts/janula-swetha-093686304_prepare-data-for-ml-apis-on-google-cloud-activity-7410629185255428096-MLLk?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAE2yuO8Bsh_RxTiOptpl4Ous4TXG8VeamXg',
    icon: '☁️',
  },
  {
    title: 'LaunchED Global Training',
    issuer: 'LaunchED Global',
    desc: 'Professional and technical skill development program.',
    color: 'launched',
    link: 'https://www.linkedin.com/posts/janula-swetha-093686304_im-happy-to-share-that-ive-obtained-a-new-share-7394986088555118592-8OXR?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAE2yuO8Bsh_RxTiOptpl4Ous4TXG8VeamXg',
    icon: '🚀',
  },
];

function Home() {
  return (
    <div className="home">

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <p className="hero-greeting">Hello, I'm</p>
            <h1 className="hero-name">Janula Swetha</h1>
            <p className="hero-tagline">
              B.Tech AI Student &amp; Aspiring Data Scientist
            </p>
            <p className="hero-bio">
              Passionate about Artificial Intelligence and Data Analytics, currently pursuing
              my B.Tech at Mahindra University. I love building ML models, exploring NLP,
              and turning data into meaningful insights.
            </p>
            <div className="hero-cta">
              <a href="mailto:jswetha1971@gmail.com" className="btn btn-primary">
                ✉ Get In Touch
              </a>
              <a href="https://github.com/jswetha197-ai" target="_blank" rel="noreferrer" className="btn btn-outline">
                GitHub ↗
              </a>
              <a href="https://linkedin.com/in/janulaswetha" target="_blank" rel="noreferrer" className="btn btn-outline">
                LinkedIn ↗
              </a>
              <Link to="/resume" className="btn btn-resume">
                📄 View Resume
              </Link>
            </div>
          </div>
          <div className="hero-avatar">
            <div className="avatar-ring">
              <div className="avatar-placeholder">
                <img src={profilePic} alt="Profile" className="profile-image" />
              </div>
            </div>
            <div className="avatar-badge">B.Tech AI · MU</div>
          </div>
        </div>
        <div className="hero-scroll-hint">scroll down ↓</div>
      </section>

      {/* ABOUT ME */}
      <section className="section about-section">
        <div className="section-inner">
          <div className="section-label">01 / About Me</div>
          <h2 className="section-title">Who I Am</h2>
          <div className="about-grid">
            <div className="about-text">
              <p>
                I'm a third-year Artificial Intelligence student at Mahindra University, Hyderabad,
                with a strong foundation in machine learning, data analytics, and software development.
                I've completed job simulations with Deloitte (Data Analytics &amp; Cyber) via Forage,
                and trained on Google Cloud Skills Boost.
              </p>
              <p>
                Outside of academics, I enjoy playing badminton, drawing, and constantly learning
                new technologies. I thrive on solving complex problems and building projects
                that bridge data with real-world decision making.
              </p>
            </div>
            <div className="about-right">
              <div className="about-stats">
                <div className="stat-card">
                  <span className="stat-number">4</span>
                  <span className="stat-label">Projects Built</span>
                </div>
                <div className="stat-card">
                  <span className="stat-number">3rd</span>
                  <span className="stat-label">Year Student</span>
                </div>
                <div className="stat-card">
                  <span className="stat-number">4</span>
                  <span className="stat-label">Certifications</span>
                </div>
                <div className="stat-card">
                  <span className="stat-number">10</span>
                  <span className="stat-label">SSC CGPA 🏆</span>
                </div>
              </div>
              <div className="hobbies-card">
                <h3 className="details-card-title">Hobbies</h3>
                <div className="hobby-list">
                  <span className="hobby-tag">🏸 Badminton</span>
                  <span className="hobby-tag">🎨 Drawing</span>
                  <span className="hobby-tag">💻 Learning Tech</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RESEARCH INTERESTS */}
      <section className="section research-section">
        <div className="section-inner">
          <div className="section-label">02 / Research Interests</div>
          <h2 className="section-title">What I Explore</h2>
          <div className="research-grid">
            {researchInterests.map((item, i) => (
              <div className="research-card" key={i}>
                <div className="research-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="coursework-box">
            <h3 className="details-card-title">Relevant Coursework</h3>
            <div className="coursework-tags">
              {['OOP', 'Data Structures & Algorithms', 'Discrete Math', 'Linear Algebra',
                'Calculus', 'Physics', 'Probability & Statistics'].map((c, i) => (
                <span className="course-tag" key={i}>{c}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PERSONAL DETAILS */}
      <section className="section details-section">
        <div className="section-inner">
          <div className="section-label">03 / Personal Details</div>
          <h2 className="section-title">Contact & Skills</h2>
          <div className="details-layout">
            <div className="details-card">
              <h3 className="details-card-title">Contact Information</h3>
              <div className="detail-row">
                <span className="detail-key">Name</span>
                <span className="detail-val">Janula Swetha</span>
              </div>
              <div className="detail-row">
                <span className="detail-key">Phone</span>
                <span className="detail-val">
                  <a href="tel:+919000313845" className="detail-link">+91 9000313845</a>
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-key">Personal Email</span>
                <span className="detail-val">
                  <a href="mailto:jswetha1971@gmail.com" className="detail-link">
                    jswetha1971@gmail.com
                  </a>
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-key">LinkedIn</span>
                <span className="detail-val">
                  <a href="https://linkedin.com/in/janulaswetha" target="_blank" rel="noreferrer" className="detail-link">
                    linkedin.com/in/janulaswetha ↗
                  </a>
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-key">GitHub</span>
                <span className="detail-val">
                  <a href="https://github.com/jswetha197-ai" target="_blank" rel="noreferrer" className="detail-link">
                    github.com/jswetha197-ai ↗
                  </a>
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-key">University</span>
                <span className="detail-val">Mahindra University, Hyderabad</span>
              </div>
            </div>

            <div className="skills-card">
              <h3 className="details-card-title">Languages</h3>
              <div className="skills-grid" style={{marginBottom: '20px'}}>
                {['Python', 'C', 'JavaScript', 'HTML/CSS', 'MongoDB'].map((s, i) => (
                  <span className="skill-tag" key={i}>{s}</span>
                ))}
              </div>
              <h3 className="details-card-title">Tools & Platforms</h3>
              <div className="skills-grid">
                {['Git/GitHub', 'MS Excel', 'Canva', 'PowerPoint', 'Google Cloud',
                  'Pandas', 'NumPy', 'Matplotlib', 'Plotly', 'scikit-learn'].map((s, i) => (
                  <span className="skill-tag skill-tag-alt" key={i}>{s}</span>
                ))}
              </div>
            </div>
          </div>

          {/* CERTIFICATIONS */}
          <div className="experience-section">
            <div className="section-label" style={{marginBottom: '24px'}}>Certifications & Experience</div>
            <div className="exp-grid">
              {certifications.map((cert, i) => (
                <a
                  key={i}
                  href={cert.link}
                  target="_blank"
                  rel="noreferrer"
                  className="exp-card-link"
                >
                  <div className="exp-card">
                    <div className="exp-card-inner">
                      <div className="exp-top-row">
                        <span className="exp-icon">{cert.icon}</span>
                        <span className={`exp-badge ${cert.color}`}>{cert.issuer}</span>
                        <span className="exp-arrow">↗</span>
                      </div>
                      <h4>{cert.title}</h4>
                      <p>{cert.desc}</p>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;
