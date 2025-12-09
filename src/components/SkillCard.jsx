export default function SkillCard({ title, skills, icon: Icon }) {
  return (
    <div className="skill-card">
      <div className="skill-header">
        <div className="icon-box">
          <Icon size={24} />
        </div>
        <h3>{title}</h3>
      </div>
      <div className="skill-tags">
        {skills.map((skill, idx) => (
          <span key={idx} className="tag">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

