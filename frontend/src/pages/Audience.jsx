import usePageMeta from '../hooks/usePageMeta';
import { PageHead } from '../components/Common';
import EnquiryForm from '../components/EnquiryForm';

export function StudentSolutions() {
  usePageMeta('Student solutions', 'Final-year project guidance, AI/ML mentoring, documentation and deployment help for college students.');
  return (<>
    <PageHead title="Student solutions" text="Guidance to help you plan, build, debug and present your project, and understand every part of it." />
    <section><div className="wrap">
      <div className="grid">
        <div className="card"><h3>What we help with</h3><ul>{['Final-year project guidance', 'Web development projects', 'AI and ML project mentoring', 'Software architecture and database design', 'Documentation guidance', 'Deployment guidance'].map((i) => <li key={i}>{i}</li>)}</ul></div>
        <div className="card"><h3>What we don’t do</h3><p>We mentor, explain and debug. You write and submit your own work, and you should be able to explain it to your examiners.</p></div>
      </div>
      <div className="top"><EnquiryForm formKey="student" /></div>
      <h2 className="top">Questions students ask</h2>
      <details><summary>Will you write my project for me?</summary><p>No. We guide you, review your work and help you fix problems so you understand what you submit.</p></details>
      <details><summary>Can you help if my deadline is close?</summary><p>Add your deadline in the form and we’ll tell you honestly what is possible.</p></details>
      <details><summary>Can you help me deploy my project?</summary><p>Yes, we can guide you through putting it online.</p></details>
    </div></section>
  </>);
}

export function BusinessSolutions() {
  usePageMeta('Business solutions', 'Business websites, product catalogues, WhatsApp integration and booking systems for shops and small businesses.');
  return (<>
    <PageHead title="Business solutions" text="Online tools for shops, vendors and small businesses." />
    <section><div className="wrap">
      <div className="grid">
        <div className="card"><h3>Popular for businesses</h3><ul>{['Business website', 'Product and service catalogue', 'Online enquiry system', 'WhatsApp integration', 'Booking and appointments', 'Business automation', 'Website maintenance'].map((i) => <li key={i}>{i}</li>)}</ul></div>
        <div className="card"><h3>What to expect</h3><p>Tell us about your business. We review it, then contact you with a clear plan and quotation. No fixed prices before we understand the work.</p></div>
      </div>
      <div className="top"><EnquiryForm formKey="business" /></div>
    </div></section>
  </>);
}
