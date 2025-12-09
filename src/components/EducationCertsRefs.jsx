import { GraduationCap, Code, Users, Mail, Phone } from "lucide-react";

export default function EducationCertsRefs({ education, certifications, references }) {
  return (
    <section className="section bg-light">
      <div className="container">
        <div className="grid-2">
          <div>
            <div className="section-header-small">
              <GraduationCap size={28} />
              <h3>Education</h3>
            </div>
            <div className="card education-card">
              <h4 className="font-bold text-lg">{education.degree}</h4>
              <p className="highlight-text">{education.school}</p>
              <div className="card-footer">
                <span>{education.year}</span>
                <span>{education.gpa}</span>
              </div>
            </div>
            <div className="section-header-small" style={{ marginTop: "40px" }}>
              <Code size={28} />
              <h3>Certifications</h3>
            </div>
            <div className="card">
              <div className="skill-tags">
                {certifications.map((cert, idx) => (
                  <span key={idx} className="tag green-tag">
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div>
            <div className="section-header-small">
              <Users size={28} />
              <h3>References</h3>
            </div>
            {references.map((ref, idx) => (
              <div key={idx} className="card reference-card">
                <h4 className="font-bold text-lg">{ref.name}</h4>
                <p className="highlight-text">{ref.role}</p>
                <div className="reference-contact-group">
                  <a href={`mailto:${ref.contact.split(" | ")[0]}`} className="contact-link">
                    <Mail size={16} /> {ref.contact.split(" | ")[0]}
                  </a>
                  <a href={`tel:${ref.contact.split(" | ")[1]}`} className="contact-link">
                    <Phone size={16} /> {ref.contact.split(" | ")[1]}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
