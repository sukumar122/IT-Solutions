import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';
import { SERVICES, PROCESS } from '../data/services';
import { Cta, ServiceCard, ProjectGrid, Testimonials } from '../components/Common';
export default function Home() {
  usePageMeta('', 'Websites, software and AI for students, small businesses and startups in India.');
  return (<>
    <section className="hero"><div className="wrap">
      <h1>Turning your ideas into digital solutions.</h1>
      <p className="lead">We help students, businesses and startups build websites, software and intelligent tools. Tell us who you are and we’ll point you to the right place.</p>
      <div className="pick">
        <Link to="/students"><b>I’m a student</b><span>Project mentoring and guidance</span></Link>
        <Link to="/business"><b>I own a business</b><span>Websites, catalogues, bookings</span></Link>
        <Link to="/quote"><b>I have a software idea</b><span>MVPs, apps and automation</span></Link>
      </div>
      <div className="row top"><Link className="btn" to="/services">Explore our services</Link><Link className="btn alt" to="/quote">Start your project</Link></div>
    </div></section>
    <section className="soft"><div className="wrap"><h2>What we do</h2><div className="grid">{SERVICES.map((s) => <ServiceCard key={s.id} s={s} />)}</div></div></section>
    <section><div className="wrap"><h2>Why work with us</h2><div className="grid">
      <div className="card"><h3>Straight talk</h3><p>Plain-language answers and no surprise costs. We review your needs before we quote.</p></div>
      <div className="card"><h3>Built to fit</h3><p>Custom work shaped around your goals, budget and timeline.</p></div>
      <div className="card"><h3>Support after launch</h3><p>Deployment, fixes and maintenance, so you aren’t left alone once it’s live.</p></div></div></div></section>
    <section className="soft"><div className="wrap"><h2>How we work</h2><ol className="steps">{PROCESS.map((p) => <li key={p}>{p}</li>)}</ol></div></section>
    <section><div className="wrap"><h2>Featured work</h2><ProjectGrid /></div></section>
    <Testimonials />
    <Cta />
  </>);
}
