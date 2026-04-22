import React, { useState } from 'react';
import './Projects.css';

const projects = [
  {
    id: 1,
    title: 'Hybrid Regression–Classification Model for Credit Default Risk',
    description:
      'Developed a hybrid machine learning model combining logistic regression and regression trees to predict credit default risk. Performed data preprocessing, feature engineering, and evaluated models using accuracy, precision-recall, and AUC metrics.',
    tech: ['Python', 'scikit-learn', 'Pandas', 'Machine Learning'],
    github: 'https://github.com/jswetha197-ai/Logistic_Regression',
    status: 'Completed',
    year: '2024',
    highlights: ['Logistic Regression + Decision Trees', 'AUC & Precision-Recall evaluation', 'Feature engineering pipeline'],
  },
  {
    id: 2,
    title: 'Stock Market Trend Prediction Using NLP',
    description:
      'Built an NLP system to predict stock market trends from financial news data. Applied tokenization, stop-word removal, stemming, and sentiment analysis combined with machine learning classifiers for trend forecasting.',
    tech: ['Python', 'NLP', 'NLTK', 'scikit-learn'],
    github: 'https://github.com/jswetha197-ai/NLP_Project',
    status: 'Completed',
    year: '2024',
    highlights: ['Sentiment analysis pipeline', 'Text preprocessing (tokenization, stemming)', 'ML-based trend classification'],
  },
  {
    id: 3,
    title: 'Data Visualization Dashboard',
    description:
      'Designed an interactive dashboard to visualize datasets using dynamic charts and graphs. Developed a fully responsive UI using HTML, CSS, and JavaScript to transform raw data into actionable business insights.',
    tech: ['HTML/CSS', 'JavaScript', 'Charts', 'Responsive UI'],
    github: 'https://github.com/jswetha197-ai/housing-prices',
    status: 'Completed',
    year: '2025',
    highlights: ['Interactive charts & graphs', 'Responsive design', 'Raw data → visual insights'],
  },
  {
    id: 4,
    title: 'Automated Performance Analysis Tool',
    description:
      'Developed a tool that automatically collects, processes, and generates comprehensive performance reports for deployed sensor networks. Analyzes key metrics such as packet delivery ratio, latency, energy consumption, and network lifetime — with automated PDF report generation and interactive visualizations.',
    tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Plotly', 'ReportLab', 'SQL', 'REST API'],
    github: 'https://github.com/jswetha197-ai/sensor-network-analyzer',
    status: 'Completed',
    year: '2025',
    highlights: ['Sensor network metrics analysis', 'Automated PDF report generation (ReportLab)', 'Interactive Plotly & Matplotlib dashboards', 'SQL database + RESTful API integration'],
  },
];

const allTags = ['All', 'Python', 'Machine Learning', 'NLP', 'JavaScript', 'SQL', 'REST API'];

function Projects() {
  const [filter, setFilter] = useState('All');

  const filtered = filter === 'All'
    ? projects
    : projects.filter(p => p.tech.some(t => t.toLowerCase().includes(filter.toLowerCase())));

  return (
    <div className="projects-page">
      <div className="projects-header">
        <div className="projects-header-inner">
          <div className="section-label">My Work</div>
          <h1 className="projects-title">Projects</h1>
          <p className="projects-subtitle">
            ML models, NLP systems, data dashboards, and performance tools — things I've built during my AI journey at Mahindra University.
          </p>
        </div>
      </div>

      <div className="projects-body">
        <div className="filter-bar">
          {allTags.map(tag => (
            <button
              key={tag}
              className={`filter-btn ${filter === tag ? 'active' : ''}`}
              onClick={() => setFilter(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filtered.map((project) => (
            <div className="project-card" key={project.id}>
              <div className="project-card-top">
                <div className="project-meta">
                  <span className={`project-status ${project.status === 'In Progress' ? 'in-progress' : 'done'}`}>
                    {project.status}
                  </span>
                  <span className="project-year">{project.year}</span>
                </div>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="github-icon"
                  title="View on GitHub"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                </a>
              </div>

              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>

              <ul className="project-highlights">
                {project.highlights.map((h, i) => (
                  <li key={i}><span className="highlight-dot">▸</span>{h}</li>
                ))}
              </ul>

              <div className="project-footer">
                <div className="tech-tags">
                  {project.tech.map((t, i) => (
                    <span className="tech-tag" key={i}>{t}</span>
                  ))}
                </div>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="view-btn"
                >
                  View Code ↗
                </a>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="no-results">
            <p>No projects found for "{filter}"</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Projects;
