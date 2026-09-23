import React from 'react';
import './Resume.css';

function Resume() {
  return (
    <div className="resume-page">

      {/* Page Header */}
      <div className="resume-page-header">
        <div className="resume-page-header-inner">
          <div className="section-label">My Resume</div>
          <h1 className="resume-page-title">Curriculum Vitae</h1>
          <p className="resume-page-sub">
            B.Tech Artificial Intelligence · Mahindra University, Hyderabad
          </p>
          <a href="/swetha_resume.pdf" download className="download-btn">
            ⬇ Download PDF Resume
          </a>
        </div>
      </div>

      {/* Resume Card */}
      <div className="resume-wrapper">
        <div className="resume-card">

          {/* ── NAME BLOCK ── */}
          <div className="rv-name-block">
            <h2 className="rv-name">Janula Swetha</h2>
            <p className="rv-title">B.Tech AI Student &amp; Aspiring Data Scientist</p>
            <div className="rv-contacts">
              <a href="tel:+919000313845" className="rv-contact-item">📞 +91 9000313845</a>
              <a href="mailto:jswetha1971@gmail.com" className="rv-contact-item">✉ jswetha1971@gmail.com</a>
              <a href="https://linkedin.com/in/janulaswetha" target="_blank" rel="noreferrer" className="rv-contact-item">🔗 linkedin.com/in/janulaswetha</a>
              <a href="https://github.com/jswetha197-ai" target="_blank" rel="noreferrer" className="rv-contact-item">💻 github.com/jswetha197-ai</a>
            </div>
          </div>

          <div className="rv-divider" />

          {/* ── TWO-COLUMN LAYOUT ── */}
          <div className="rv-body">

            {/* LEFT COLUMN */}
            <div className="rv-left">

              {/* EDUCATION */}
              <section className="rv-section">
                <h3 className="rv-section-title">
                  <span className="rv-section-icon">🎓</span> Education
                </h3>

                <div className="rv-edu-item">
                  <div className="rv-edu-header">
                    <span className="rv-edu-school">Mahindra University</span>
                    <span className="rv-edu-date">Aug 2023 – Present</span>
                  </div>
                  <p className="rv-edu-degree">B.Tech in Artificial Intelligence</p>
                  <p className="rv-edu-detail"> cgpa : 6.41</p>
                </div>

                <div className="rv-edu-item">
                  <div className="rv-edu-header">
                    <span className="rv-edu-school">Narayana Junior College</span>
                    <span className="rv-edu-date">2021 – 2023</span>
                  </div>
                  <p className="rv-edu-degree">Intermediate (MPC)</p>
                  <p className="rv-edu-detail">80.6%</p>
                </div>

                <div className="rv-edu-item">
                  <div className="rv-edu-header">
                    <span className="rv-edu-school">Sri Chaitanya School</span>
                    <span className="rv-edu-date">2021</span>
                  </div>
                  <p className="rv-edu-degree">10th Grade (SSC)</p>
                  <p className="rv-edu-detail">100%</p>
                </div>
              </section>

              {/* SKILLS */}
              <section className="rv-section">
                <h3 className="rv-section-title">
                  <span className="rv-section-icon">⚡</span> Skills
                </h3>
                <div className="rv-skill-group">
                  <p className="rv-skill-label">Languages</p>
                  <div className="rv-skill-tags">
                    {['Python', 'C', 'JavaScript', 'HTML/CSS', 'MongoDB'].map((s,i) => (
                      <span className="rv-tag rv-tag-purple" key={i}>{s}</span>
                    ))}
                  </div>
                </div>
                <div className="rv-skill-group">
                  <p className="rv-skill-label">Tools & Frameworks</p>
                  <div className="rv-skill-tags">
                    {['Git/GitHub', 'MS Excel', 'Canva', 'PowerPoint', 'Pandas', 'NumPy', 'Matplotlib', 'Plotly', 'scikit-learn', 'Google Cloud'].map((s,i) => (
                      <span className="rv-tag rv-tag-teal" key={i}>{s}</span>
                    ))}
                  </div>
                </div>
              </section>

              {/* COURSEWORK */}
              <section className="rv-section">
                <h3 className="rv-section-title">
                  <span className="rv-section-icon">📚</span> Coursework
                </h3>
                <div className="rv-skill-tags">
                  {['OOP', 'Data Structures & Algorithms', 'Discrete Math', 'Linear Algebra', 'Calculus', 'Physics', 'Probability & Statistics'].map((c,i) => (
                    <span className="rv-tag rv-tag-muted" key={i}>{c}</span>
                  ))}
                </div>
              </section>

              {/* HOBBIES */}
              <section className="rv-section">
                <h3 className="rv-section-title">
                  <span className="rv-section-icon">🎯</span> Interests
                </h3>
                <div className="rv-skill-tags">
                  <span className="rv-tag rv-tag-teal">🏸 Badminton</span>
                  <span className="rv-tag rv-tag-teal">🎨 Drawing</span>
                  <span className="rv-tag rv-tag-teal">💻 Learning Tech</span>
                </div>
              </section>

            </div>

            {/* RIGHT COLUMN */}
            <div className="rv-right">

              {/* PROJECTS */}
              <section className="rv-section">
                <h3 className="rv-section-title">
                  <span className="rv-section-icon">🛠</span> Projects
                </h3>

                <div className="rv-project">
                  <div className="rv-project-header">
                    <span className="rv-project-name">Automated Performance Analysis Tool</span>
                    <span className="rv-project-year">2025</span>
                  </div>
                  <ul className="rv-bullets">
                    <li>Developed a tool to automatically collect, process, and generate comprehensive performance reports for deployed sensor networks.</li>
                    <li>Analyzed metrics: packet delivery ratio, latency, energy consumption, and network lifetime.</li>
                    <li>Stack: Python, Pandas, NumPy, Matplotlib, Plotly, ReportLab, SQL, RESTful API.</li>
                  </ul>
                </div>

                <div className="rv-project">
                  <div className="rv-project-header">
                    <span className="rv-project-name">Hybrid Regression–Classification Model for Credit Default Risk</span>
                    <span className="rv-project-year">2024</span>
                  </div>
                  <ul className="rv-bullets">
                    <li>Built hybrid ML model using logistic regression and regression trees for credit default prediction.</li>
                    <li>Performed data preprocessing, feature engineering; evaluated using AUC, precision-recall metrics.</li>
                  </ul>
                </div>

                <div className="rv-project">
                  <div className="rv-project-header">
                    <span className="rv-project-name">Stock Market Trend Prediction Using NLP</span>
                    <span className="rv-project-year">2024</span>
                  </div>
                  <ul className="rv-bullets">
                    <li>Built NLP pipeline to predict stock trends from financial news using tokenization, stemming, and sentiment analysis.</li>
                    <li>Applied ML classifiers for trend forecasting with NLTK and scikit-learn.</li>
                  </ul>
                </div>

                <div className="rv-project">
                  <div className="rv-project-header">
                    <span className="rv-project-name">Data Visualization Dashboard</span>
                    <span className="rv-project-year">2025</span>
                  </div>
                  <ul className="rv-bullets">
                    <li>Designed interactive dashboard with dynamic charts and graphs using HTML, CSS, and JavaScript.</li>
                    <li>Transformed raw datasets into actionable visual insights with fully responsive UI.</li>
                  </ul>
                </div>
              </section>

              {/* EXPERIENCE */}
              <section className="rv-section">
                <h3 className="rv-section-title">
                  <span className="rv-section-icon">💼</span> Experience & Certifications
                </h3>

                <div className="rv-exp-item">
                  <div className="rv-exp-header">
                    <span className="rv-exp-org">Deloitte Australia (Forage)</span>
                    <span className="rv-exp-type deloitte">Certificate</span>
                  </div>
                  <p className="rv-exp-role">Data Analytics Job Simulation</p>
                  <p className="rv-exp-desc">Data analysis, visualization, and business problem solving tasks.</p>
                </div>

                <div className="rv-exp-item">
                  <div className="rv-exp-header">
                    <span className="rv-exp-org">Deloitte Australia (Forage)</span>
                    <span className="rv-exp-type deloitte">Certificate</span>
                  </div>
                  <p className="rv-exp-role">Cyber Job Simulation</p>
                  <p className="rv-exp-desc">Threat identification, risk assessment, and cybersecurity fundamentals.</p>
                </div>

                <div className="rv-exp-item">
                  <div className="rv-exp-header">
                    <span className="rv-exp-org">Google Cloud</span>
                    <span className="rv-exp-type google">Training</span>
                  </div>
                  <p className="rv-exp-role">Cloud Skills Boost</p>
                  <p className="rv-exp-desc">Cloud function deployment and ML API data preparation.</p>
                </div>

                <div className="rv-exp-item">
                  <div className="rv-exp-header">
                    <span className="rv-exp-org">LaunchED Global</span>
                    <span className="rv-exp-type launched">Training</span>
                  </div>
                  <p className="rv-exp-role">Professional Skills Program</p>
                  <p className="rv-exp-desc">Technical and professional development training.</p>
                </div>
              </section>

            </div>
          </div>

          {/* BOTTOM DOWNLOAD */}
          <div className="rv-bottom-cta">
            <p className="rv-bottom-text">Want the full PDF version?</p>
            <a href="/swetha_resume.pdf" download className="download-btn">
              ⬇ Download PDF Resume
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Resume;
