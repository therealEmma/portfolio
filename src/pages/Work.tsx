import { Helmet } from "react-helmet";
import Project from "../componenents/Project";
import { projects } from "../utils/helpers";

export default function Work() {
  return <section className="shell page-section">
    <Helmet><title>Work | Ozegbe Emmanuel</title></Helmet>
    <p className="eyebrow"><span className="rule"/>Project portfolio</p>
    <h1 className="page-title">Engineering <em>work.</em></h1>
    <p className="lede">A collection of marketplaces, payment systems, developer tools, and experiments I’ve helped build.</p>
    <div className="project-grid">{projects.map(project => <Project key={project.id} project={project}/>)}</div>
  </section>;
}