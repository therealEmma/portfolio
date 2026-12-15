import { Helmet } from "react-helmet";
import { FiDownload } from "react-icons/fi";
import resume from "../assets/Ozegbe_Emmanuel_CV.pdf";
import { resumeObj } from "../utils/helpers";

export default function Resume() {
  return <section className="shell page-section resume">
    <Helmet><title>Résumé | Ozegbe Emmanuel</title></Helmet>
    <p className="eyebrow"><span className="rule"/>Résumé</p>
    <div className="resume-heading"><div><h1 className="page-title">Ozegbe <em>Emmanuel.</em></h1><p className="lede">Backend software engineer working across APIs, payment infrastructure, and real-time systems.</p></div><img src="/profilepic.jpg" alt="Ozegbe Emmanuel"/></div>
    <div className="actions"><a className="button primary" href={resume} download><FiDownload/>Download CV</a><a className="button secondary" href="https://www.linkedin.com/in/emmanuel-ozegbe-11a7bb25b/">LinkedIn</a></div>
    <div className="resume-block"><h2>Experience</h2><div>{resumeObj.experience.map(job=><article className="job" key={job.id}><p className="micro">{job.startDate} – {job.endDate || "Present"}</p><h3>{job.company}</h3><strong>{job.position}</strong><p>{job.description}</p><details><summary>Achievements <span>+</span></summary><ul>{job.achievements.map(item=><li key={item}>{item}</li>)}</ul></details></article>)}</div></div>
    <div className="resume-block"><h2>Technologies</h2><div>{[["Core technologies",resumeObj.coreTechnologies],["Familiar with",resumeObj.familiarWith]].map(([label,items])=><div className="skill-group" key={String(label)}><h3>{label}</h3><ul className="chips">{Array.isArray(items) && items.map(item=><li key={item}>{item}</li>)}</ul></div>)}</div></div>
    <div className="resume-block"><h2>Education</h2><div>{resumeObj.education.map(school=><article key={school.id}><p className="micro">{school.startDate} – {school.endDate}</p><h3>{school.school}</h3><p>{school.degree}</p></article>)}</div></div>
    <div className="resume-block"><h2>Interests</h2><p>{resumeObj.hobbies.join(" · ")}</p></div>
  </section>;
}