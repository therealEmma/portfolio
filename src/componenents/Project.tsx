import { FiActivity, FiBox, FiChevronDown, FiCode, FiCompass, FiCreditCard, FiCpu, FiGlobe, FiLayers, FiTerminal } from "react-icons/fi";
import type { IconType } from "react-icons";
import { projects } from "../utils/helpers";

const artwork: Record<string, { category: string; icon: IconType; color: string }> = {
  Artilance: {category: "Service marketplace", icon: FiLayers, color: "clay"},
  Hykers: {category: "Travel technology", icon: FiCompass, color: "moss"},
  ChowEazy: {category: "Food delivery", icon: FiBox, color: "ochre"},
  XnorPay: {category: "Escrow payments", icon: FiCreditCard, color: "slate"},
  BachsProof: {category: "Developer tools", icon: FiTerminal, color: "moss"},
  Norma: {category: "Financial technology", icon: FiActivity, color: "clay"},
  Lendsqr: {category: "Payments and APIs", icon: FiActivity, color: "ochre"},
  "Ticketer Africa": {category: "Digital ticketing", icon: FiLayers, color: "slate"},
  "Cartesian Genetic Programming": {category: "AI research", icon: FiCpu, color: "moss"},
  GameHub: {category: "Game discovery", icon: FiCompass, color: "clay"},
  "Personal Portfolio": {category: "Web development", icon: FiCode, color: "slate"},
};

export default function Project({project}: {project: (typeof projects)[number]}) {
  const name = project.title.split(" — ")[0];
  const { category, icon: Icon, color } = artwork[name] ?? {category:"Software engineering", icon:FiCode, color:"moss"};
  const firstSentence = project.description.indexOf(". ");
  const summary = firstSentence < 0 ? project.description : project.description.slice(0,firstSentence+1);
  const detail = firstSentence < 0 ? "" : project.description.slice(firstSentence+2);
  return <article className="project-card">
    <div className={`project-art ${color}`} aria-hidden="true">
      <div className="art-title"><Icon/><span>{name}</span></div>
      {name === "Hykers" ? <div className="contours">{Array.from({length:16},(_,i)=><i key={i} style={{width:70+i*19,height:39+i*14}}/>)}<span className="map-pin"/></div>
        : <div className="tile-stack"><i/><i/><i/><i/></div>}
    </div>
    <div className="project-body"><p className="micro">{category}</p><h3>{project.title}</h3><p>{summary}</p>
      <details><summary>Project details <FiChevronDown/></summary>
        {detail && <p>{detail}</p>}
        <ul className="chips" aria-label="Technologies">{project.stack.split(" + ").map(skill => <li key={skill}>{skill}</li>)}</ul>
        {(project.liveLink || (!project.isPrivate && project.github)) && <div className="project-links">
          {project.liveLink && <a href={project.liveLink} target="_blank" rel="noreferrer"><FiGlobe/>Live site</a>}
          {!project.isPrivate && project.github && <a href={project.github} target="_blank" rel="noreferrer"><FiCode/>Source code</a>}
        </div>}
      </details>
    </div>
  </article>;
}
