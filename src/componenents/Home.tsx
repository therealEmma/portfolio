import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { FiGrid, FiMail } from "react-icons/fi";
import Landscape from "./Landscape";
import { projects } from "../utils/helpers";
import StackCarousel from "./StackCarousel";
import Project from "./Project";

export default function Home() {
  return <>
    <Helmet><title>Ozegbe Emmanuel | Backend Software Engineer</title></Helmet>
    <section className="hero shell">
      <div className="hero-copy"><p className="eyebrow"><span className="rule"/>Backend software engineer</p>
        <h1>Ozegbe<br/><em>Emmanuel<span>.</span></em></h1>
        <p className="intro">I build the systems behind the scenes. My work spans real-time APIs, payment infrastructure, and the databases that hold it all together.</p>
        <div className="actions"><Link className="button primary" to="/work"><FiGrid/>View my work</Link><Link className="button secondary" to="/contact"><FiMail/>Get in touch</Link></div>
      </div>
      <Landscape/>
    </section>
    <StackCarousel/>
    <section className="shell work-section"><div className="section-heading"><h2>Selected <em>work.</em></h2><Link className="text-link" to="/work">All projects ({projects.length})</Link></div>
      <div className="project-grid">{projects.slice(0, 2).map(project => <Project key={project.id} project={project}/>)}</div>
    </section>
  </>;
}
