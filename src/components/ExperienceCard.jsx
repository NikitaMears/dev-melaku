export default function ExperienceCard({ job }) {
  return (
    <div className="timeline-item">
      <div className="timeline-dot"></div>
      <div className="experience-card">
        <div className="experience-header">
          <div>
            <h3>{job.role}</h3>
            <p className="company-name">{job.company}</p>
            <p className="location-text text-sm text-gray-500">{job.location}</p>
          </div>
          <div className="period-badge">{job.period}</div>
        </div>
        {job.projects && (
          <div className="projects-section">
            <span className="label">Projects: </span>
            <span className="value">{job.projects.join(", ")}</span>
          </div>
        )}
        <ul className="details-list">
          {job.details.map((detail, idx) => (
            <li key={idx}>{detail}</li>
          ))}
        </ul>
        {job.stack && (
          <div className="tech-stack">
            {job.stack.split(",").map((tech, idx) => (
              <span key={idx} className="tech-pill">
                {tech.trim()}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

