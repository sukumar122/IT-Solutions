import { Link, useParams } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';
import { SERVICES, PROCESS } from '../data/services';
import { PageHead, Cta } from '../components/Common';

export function Services() {
  usePageMeta('Services', 'Web development, software, AI and automation, cloud and DevOps, and student project guidance.');
  return (<>
    <PageHead title="Services" text="Five areas, one team. Pick what fits, or tell us the goal and we’ll suggest it." />
    <section><div className="wrap"><div className="grid">{SERVICES.map((s) => (
      <div className="card" key={s.id}><h3>{s.title}</h3><p className="muted">{s.desc}</p><ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul><p className="top-sm"><Link to={s.to}>Learn more</Link></p></div>))}</div></div></section>
    <Cta title="Not sure which service you need?" text="Describe the problem and we’ll recommend a path." />
  </>);
}

export function ServiceDetail() {
  const { id } = useParams();
  const s = SERVICES.find((x) => x.id === id);
  usePageMeta(s?.title || 'Service', s?.desc);
  if (!s) return <PageHead title="Service not found" text="Try the services page." />;
  return (<>
    <PageHead title={s.title} text={s.desc} />
    <section><div className="wrap"><div className="grid">
      <div className="card"><h3>What we build</h3><ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul></div>
      <div className="card"><h3>Our process</h3><ol className="steps">{PROCESS.slice(0, 6).map((p) => <li key={p}>{p}</li>)}</ol></div>
    </div><p className="top"><Link className="btn" to="/quote">Request a quote</Link></p></div></section>
    <Cta title={`Have a ${s.title.toLowerCase()} project?`} />
  </>);
}
