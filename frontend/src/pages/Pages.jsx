import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';
import { CONFIG, waLink } from '../config';
import { PageHead, Cta, ProjectGrid } from '../components/Common';
import EnquiryForm from '../components/EnquiryForm';

export function About() {
  usePageMeta('About', 'A founder-led IT studio focused on practical technology for students, businesses and startups.');
  return (<>
    <PageHead title="About us" text="A founder-led studio focused on practical technology." />
    <section><div className="wrap">
      <div className="grid">
        <div className="card"><h3>Who we are</h3><p>{CONFIG.brand} is a small, founder-led studio. You work directly with the person building your project.</p></div>
        <div className="card"><h3>Our mission</h3><p>Make good technology affordable and understandable for students, small businesses and startups.</p></div>
        <div className="card"><h3>Our approach</h3><p>Listen first, build in small steps, show progress often, and explain decisions in plain language.</p></div>
      </div>
      <h2 className="top">Our commitment</h2><p>We only promise what we can deliver, we never invent reviews or results, and we explain costs before work begins.</p>
      <h2 className="top">Technologies we work with</h2><p>React, Vite, Tailwind CSS, Python (Flask, FastAPI), MySQL, REST APIs, AWS, Docker, GitHub Actions and AI APIs.</p>
    </div></section>
    <Cta title="Want to know more?" text="Ask us anything about how we work." />
  </>);
}
export function Portfolio() {
  usePageMeta('Our work', 'Projects, the problems they solved and the technologies behind them.');
  return (<><PageHead title="Our work" text="Projects, problems solved and the tools behind them." /><section><div className="wrap"><ProjectGrid /></div></section><Cta title="Want to see yours here?" text="Start a project with us." /></>);
}
export function Contact() {
  usePageMeta('Contact', 'Contact us by form, WhatsApp or email.');
  return (<>
    <PageHead title="Contact us" text={`Reach us by form, WhatsApp or email. We reply ${CONFIG.reply}.`} />
    <section><div className="wrap">
      <div className="row bottom"><a className="btn" href={waLink('Hello, I visited your website.')} target="_blank" rel="noopener noreferrer">WhatsApp us</a><a className="btn alt" href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a></div>
      <EnquiryForm formKey="contact" />
    </div></section>
  </>);
}
export function GetQuote() {
  usePageMeta('Get a quote', 'Describe your project and request a quotation.');
  return (<><PageHead title="Get a quote" text="Describe your project. We’ll review it and get back with a quotation. We never promise a price before understanding the requirements." /><section><div className="wrap"><EnquiryForm formKey="quote" /></div></section></>);
}
export function PrivacyPolicy() {
  usePageMeta('Privacy policy');
  return (<><PageHead title="Privacy policy" text="Template: have it reviewed before launch." /><section><div className="wrap"><p>We collect only what you enter in our forms (such as name, email and project details) to respond to your enquiry. We do not sell your information. Contact <a href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a> to ask about or delete your data.</p></div></section></>);
}
export function Terms() {
  usePageMeta('Terms and conditions');
  return (<><PageHead title="Terms and conditions" text="Template: have it reviewed before launch." /><section><div className="wrap"><p>Quotations are estimates until requirements are confirmed in writing. Academic guidance is limited to mentoring and explanation; students remain responsible for their own submissions. Project scope, payment terms and timelines are agreed before work starts.</p></div></section></>);
}
export function NotFound() {
  usePageMeta('Page not found');
  return (<><PageHead title="Page not found" text="That page doesn’t exist." /><section><div className="wrap"><Link className="btn" to="/">Back to home</Link></div></section></>);
}
