import { Link } from 'react-router-dom';
import { CONFIG } from '../config';
import { PROJECTS } from '../data/projects';
import { TESTIMONIALS } from '../data/testimonials';

export const PageHead = ({ title, text }) => (
  <section className="soft"><div className="wrap"><h1 className="h1-sm">{title}</h1><p className="muted big">{text}</p></div></section>
);
export const Cta = ({ title = 'Have an idea? Let’s build it together.', text = `Share a few details and we’ll reply ${CONFIG.reply}.` }) => (
  <section><div className="wrap"><div className="cta"><h2>{title}</h2><p>{text}</p>
    <div className="row center"><Link className="btn" to="/quote">Start a project</Link><Link className="btn alt" to="/contact">Contact us</Link></div></div></div></section>
);
export const ServiceCard = ({ s }) => (
  <div className="card"><h3>{s.title}</h3><p className="muted">{s.desc}</p><Link to={s.to}>Learn more</Link></div>
);
export const ProjectGrid = () => PROJECTS.length ? (
  <div className="grid">{PROJECTS.map((p) => (
    <article className="card" key={p.title}><h3>{p.title}</h3><p className="muted">{p.category}</p><p>{p.problem}</p><p>{p.solution}</p><p className="muted">{p.tech.join(', ')}</p>
      {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer">View project</a>}</article>))}</div>
) : (
  <div className="empty"><h3>Case studies are on the way</h3><p>We only show real projects with real results. Our first case studies will appear here once they are ready to demo.</p><Link className="btn alt" to="/quote">Be our next project</Link></div>
);
export const Testimonials = () => TESTIMONIALS.length ? (
  <section className="soft"><div className="wrap"><h2>What customers say</h2><div className="grid">{TESTIMONIALS.map((t) => (
    <blockquote className="card" key={t.name}><p>{t.quote}</p><footer>{t.name}, {t.role}</footer></blockquote>))}</div></div></section>
) : null;
