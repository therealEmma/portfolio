import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
export default function NotFound() {
  return <section className="shell page-section"><Helmet><title>Page not found | Ozegbe Emmanuel</title></Helmet><p className="eyebrow">404</p><h1 className="page-title">Page not <em>found.</em></h1><Link className="button primary" to="/">Back to home</Link></section>;
}