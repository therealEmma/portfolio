import { Helmet } from "react-helmet";
import { useForm, ValidationError } from "@formspree/react";
import { FiMail } from "react-icons/fi";

export default function Contact() {
  const [state, handleSubmit] = useForm("xvgpypgp");
  return <section className="shell page-section contact">
    <Helmet><title>Contact | Ozegbe Emmanuel</title></Helmet>
    <div><p className="eyebrow"><span className="rule"/>Contact</p><h1 className="page-title">Get in <em>touch.</em></h1>
      <p className="lede">Have a project in mind or a role you’d like to discuss? Tell me a little about it.</p>
      <a className="email-link" href="mailto:eozegbe68@gmail.com"><FiMail/>eozegbe68@gmail.com</a></div>
    {state.succeeded ? <div className="contact-form" role="status"><h2>Message received.</h2><p>Thanks for getting in touch.</p></div> :
      <form className="contact-form" onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label><input id="name" name="name" autoComplete="name" required/>
        <label htmlFor="email">Email</label><input id="email" name="email" type="email" autoComplete="email" required/><ValidationError prefix="Email" field="email" errors={state.errors}/>
        <label htmlFor="message">Message</label><textarea id="message" name="message" rows={5} required/><ValidationError prefix="Message" field="message" errors={state.errors}/>
        {state.errors && <p role="alert">Your message couldn’t be sent. Please try again or use the email link.</p>}
        <button className="button primary" disabled={state.submitting}><FiMail/>{state.submitting ? "Sending…" : "Send message"}</button>
      </form>}
  </section>;
}