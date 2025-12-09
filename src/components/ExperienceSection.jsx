import SectionTitle from "./SectionTitle";
import ExperienceCard from "./ExperienceCard";

export default function ExperienceSection({ experience }) {
  return (
    <section id="experience" className="section bg-light">
      <div className="container max-w-medium">
        <SectionTitle>Professional Journey</SectionTitle>
        <div className="timeline">
          {experience.map((job, idx) => (
            <ExperienceCard key={idx} job={job} />
          ))}
        </div>
      </div>
    </section>
  );
}
