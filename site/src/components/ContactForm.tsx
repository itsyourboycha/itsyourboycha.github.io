import { useState, type FormEvent } from 'react';
import { contact, form } from '../content';

type State = 'idle' | 'sending' | 'ok' | 'fail';

// Web3Forms: messages arrive in the Gmail inbox. On failure, show the text to copy instead.
export default function ContactForm() {
  const [state, setState] = useState<State>('idle');
  const [err, setErr] = useState('');
  const [out, setOut] = useState('');
  const [copied, setCopied] = useState('Copy message');

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const n = String(f.get('name') || '').trim(), m = String(f.get('email') || '').trim(), msg = String(f.get('msg') || '').trim(), type = String(f.get('type') || '');
    const bad = !n ? 'Please add your name.' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m) ? 'Please add a valid email address.' : msg.length < 10 ? 'Please tell me a little more about the project.' : '';
    setErr(bad);
    if (bad) return;
    setOut(`To: ${contact.email}\nSubject: ${type} enquiry from ${n}\n\n${msg}\n\n${n}\n${m}`);
    if (f.get('_honey')) { setState('ok'); return; }
    setState('sending');
    const el = e.currentTarget;
    try {
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: form.key, subject: `New portfolio enquiry: ${type} from ${n}`, from_name: 'Charlito Rebuyas Portfolio', name: n, email: m, replyto: m, 'project type': type, message: msg, botcheck: '' }),
      });
      const d = await r.json();
      if (String(d.success) !== 'true') throw new Error(d.message || 'Not sent');
      el.reset();
      setState('ok');
    } catch {
      setState('fail');
    }
  };

  if (state === 'ok')
    return (
      <div className="cf__done" aria-live="polite">
        <h3>Thanks, your message was sent</h3>
        <p>I'll reply to you by email as soon as I can, usually within a day.</p>
        <button className="pill" type="button" onClick={() => setState('idle')}>Send another message</button>
      </div>
    );
  if (state === 'fail')
    return (
      <div className="cf__done" aria-live="polite">
        <h3>Your message couldn't be sent</h3>
        <p>Something went wrong on the way. Copy the text below and send it to {contact.email} or on WhatsApp.</p>
        <pre>{out}</pre>
        <div className="cf__row">
          <button className="pill pill--accent" type="button" onClick={async () => { try { await navigator.clipboard.writeText(out); setCopied('Copied'); } catch { setCopied('Select the text to copy'); } }}>{copied}</button>
          <button className="pill" type="button" onClick={() => { setState('idle'); setCopied('Copy message'); }}>Edit message</button>
        </div>
      </div>
    );

  return (
    <form className="cf" onSubmit={submit} noValidate>
      <div className="cf__row">
        <label>Name<input name="name" autoComplete="name" required /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
      </div>
      <label>Project type
        <select name="type">{form.types.map((t) => <option key={t}>{t}</option>)}</select>
      </label>
      <label>Message<textarea name="msg" required placeholder="What does your business need help with, and by when?" /></label>
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="cf__hp" />
      <p className="cf__err" role="alert">{err}</p>
      <div><button className="pill pill--accent cf__send" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send message'}</button></div>
    </form>
  );
}
