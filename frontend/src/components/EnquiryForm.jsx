import { useState } from 'react';
import { FORMS } from '../data/forms';
import { validate } from '../utils/validate';
import { CONFIG, waLink } from '../config';

export default function EnquiryForm({ formKey }) {
  const def = FORMS[formKey];
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | ready | error
  const set = (n, v) => setValues((o) => ({ ...o, [n]: v }));
  const text = () => `${def.title} – ${CONFIG.brand}\n` + def.fields.filter((f) => values[f.name]).map((f) => `${f.label}: ${values[f.name]}`).join('\n');

  async function onSubmit(e) {
    e.preventDefault();
    const errs = validate(def.fields, values);
    setErrors(errs);
    if (Object.keys(errs).length) { document.getElementById(`${formKey}-${Object.keys(errs)[0]}`)?.focus(); return; }
    if (!CONFIG.formEndpoint) { setStatus('ready'); return; } // no server: offer WhatsApp / email
    setStatus('sending');
    try {
      const res = await fetch(CONFIG.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ form: def.title, ...values }) });
      setStatus(res.ok ? 'sent' : 'error');
    } catch { setStatus('error'); }
  }

  const fallback = (
    <div className="row">
      <a className="btn" href={waLink(text())} target="_blank" rel="noopener noreferrer">Send on WhatsApp</a>
      <a className="btn alt" href={`mailto:${CONFIG.email}?subject=${encodeURIComponent(def.title)}&body=${encodeURIComponent(text())}`}>Send by email</a>
    </div>
  );

  if (status === 'sent') return <div className="ok" role="status"><h3>Thank you, we’ve got your message</h3><p>We’ll reply {CONFIG.reply}.</p></div>;
  if (status === 'ready') return <div className="ok" role="status"><h3>Your message is ready</h3><p>Choose how to send it, and we’ll reply {CONFIG.reply}.</p>{fallback}</div>;

  return (
    <>
      <h2>{def.title}</h2>
      <form onSubmit={onSubmit} noValidate>
        {def.fields.map((f) => {
          const id = `${formKey}-${f.name}`;
          const common = { id, name: f.name, value: values[f.name] || '', onChange: (e) => set(f.name, e.target.value), 'aria-invalid': !!errors[f.name], 'aria-describedby': `${id}-err` };
          return (
            <label key={f.name} htmlFor={id}>{f.label}{f.req && ' *'}
              {f.type === 'textarea' ? <textarea rows="4" {...common} />
                : f.type === 'select' ? <select {...common}><option value="">Choose…</option>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
                : <input type={f.type || 'text'} {...common} />}
              <span className="err" id={`${id}-err`} aria-live="polite">{errors[f.name]}</span>
            </label>
          );
        })}
        <div><button className="btn" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : CONFIG.formEndpoint ? 'Send enquiry' : 'Prepare my message'}</button></div>
      </form>
      {status === 'error' && <div className="ok" role="alert"><h3>That didn’t send</h3><p>Please send it directly instead.</p>{fallback}</div>}
    </>
  );
}
