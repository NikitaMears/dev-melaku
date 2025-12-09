import { useState } from "react";
import SectionTitle from "./SectionTitle";
import SkillCard from "./SkillCard";
import { Code, Layers, Server, Database, HardDrive, Terminal, Briefcase } from "lucide-react";

export default function SkillsSection({ skills }) {
  const [filter, setFilter] = useState("all");
  const [view, setView] = useState("tiles");

  const core = [
    { title: "Languages", skills: skills.languages, icon: Code },
    { title: "Frontend", skills: skills.frontend, icon: Layers },
    { title: "Backend", skills: skills.backend, icon: Server },
    { title: "Database", skills: skills.database, icon: Database },
  ];

  const ops = [
    { title: "Cloud & Servers", skills: [...skills.cloud, ...skills.servers], icon: HardDrive },
    { title: "DevOps & OS", skills: [...skills.devops, ...skills.os], icon: Terminal },
  ];

  const other = [
    { title: "Leadership", skills: ["Team Leadership", "Client Communication", "Agile Practices"], icon: Briefcase },
  ];

  const visibleGroups = (
    filter === "core" ? core : filter === "ops" ? ops : [...core, ...ops, ...other]
  );

  const renderTiles = () => (
    <div className="grid-3">
      {visibleGroups.map((g, idx) => (
        <SkillCard key={idx} title={g.title} skills={g.skills} icon={g.icon} />
      ))}
    </div>
  );

  const renderTags = () => (
    <div className="skills-tags-panel">
      {filter !== "ops" && (
        <div className="skills-tag-group">
          <div className="group-title">Core Stack</div>
          <div className="skill-tags">
            {[...skills.languages, ...skills.frontend, ...skills.backend, ...skills.database].map((s, i) => (
              <span key={`core-${i}`} className="tag tag-accent">{s}</span>
            ))}
          </div>
        </div>
      )}
      {filter !== "core" && (
        <div className="skills-tag-group">
          <div className="group-title">Ops & Infra</div>
          <div className="skill-tags">
            {[...skills.cloud, ...skills.servers, ...skills.devops, ...skills.os].map((s, i) => (
              <span key={`ops-${i}`} className="tag tag-secondary">{s}</span>
            ))}
          </div>
        </div>
      )}
      {filter === "all" && (
        <div className="skills-tag-group">
          <div className="group-title">Leadership & Practices</div>
          <div className="skill-tags">
            {["Team Leadership", "Client Communication", "Agile Practices"].map((s, i) => (
              <span key={`lead-${i}`} className="tag">{s}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <section id="skills" className="section bg-light">
      <div className="container">
        <SectionTitle>Technical Arsenal</SectionTitle>
        <div className="skills-toolbar">
          <div className="tabs">
            <button className={`tab ${filter === "all" ? "active" : ""}`} onClick={() => setFilter("all")}>All</button>
            <button className={`tab ${filter === "core" ? "active" : ""}`} onClick={() => setFilter("core")}>Core Stack</button>
            <button className={`tab ${filter === "ops" ? "active" : ""}`} onClick={() => setFilter("ops")}>Ops & Infra</button>
          </div>
          <div className="view-toggle">
            <button className={`view-btn ${view === "tiles" ? "active" : ""}`} onClick={() => setView("tiles")}>Tiles</button>
            <button className={`view-btn ${view === "tags" ? "active" : ""}`} onClick={() => setView("tags")}>Tags</button>
          </div>
        </div>
        {view === "tiles" ? renderTiles() : renderTags()}
      </div>
    </section>
  );
}
