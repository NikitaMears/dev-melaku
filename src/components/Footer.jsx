import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer({ personalInfo }) {
  return (
    <footer id="contact" className="footer">
      <div className="container center-text">
        <h2>Let's Build Something Scalable</h2>
        <p className="footer-text">
          Currently open to new opportunities as a Tech Lead or Architect. Let's discuss how my experience with backend microservices can help your team.
        </p>
        <div className="contact-links">
          <a href={`mailto:${personalInfo.email}`} className="contact-item">
            <Mail /> {personalInfo.email}
          </a>
          <a href={`tel:${personalInfo.phone}`} className="contact-item">
            <Phone /> {personalInfo.phone}
          </a>
          <div className="contact-item">
            <MapPin /> {personalInfo.location}
          </div>
        </div>
        <div className="copyright">© {new Date().getFullYear()} Melaku Minas Kasaye.</div>
      </div>
    </footer>
  );
}

