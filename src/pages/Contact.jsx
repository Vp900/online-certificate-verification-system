import { useState } from 'react';
import toast from 'react-hot-toast';
import { Clock, Mail, MessageSquare, Send, ShieldCheck } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import { submitContactMessage } from '../services/contactService.js';

const initial = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initial);
  const [submitting, setSubmitting] = useState(false);

  function update(field) {
    return (event) => setForm((prev) => ({ ...prev, [field]: event.target.value }));
  }

  function validate() {
    if (form.name.trim().length < 2) return 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return 'Enter a valid email address.';
    if (form.subject.trim().length < 3) return 'Subject must be at least 3 characters.';
    if (form.message.trim().length < 10) return 'Message must be at least 10 characters.';
    return null;
  }

  async function onSubmit(event) {
    event.preventDefault();
    const error = validate();
    if (error) {
      toast.error(error);
      return;
    }
    setSubmitting(true);
    try {
      await submitContactMessage(form);
      toast.success('Message sent. An administrator will review it shortly.');
      setForm(initial);
    } catch (err) {
      toast.error(err.message || 'Unable to send message.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-grid-pattern py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-brand-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
              Contact Us
            </span>
            <h1 className="mt-3 text-4xl font-extrabold text-slate-900 sm:text-5xl">
              Talk to the CertiVerify team
            </h1>
            <p className="mt-3 text-slate-500">
              Have questions about certificate verification, institutional onboarding, or support?
              Send us a message below.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <Reveal delay={80} className="space-y-4 lg:col-span-5">
            {[
              {
                icon: MessageSquare,
                title: 'Direct Admin Inbox',
                text: 'Every inquiry goes straight to the administrator dashboard for prompt review.',
              },
              {
                icon: Clock,
                title: 'Fast Response',
                text: 'Verification disputes and partnership requests are typically reviewed within 24 hours.',
              },
              {
                icon: ShieldCheck,
                title: 'Private & Secure',
                text: 'Contact submissions are visible only to authorized administrators.',
              },
            ].map((item) => (
              <div key={item.title} className="card-hover flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-bold text-slate-900">{item.title}</h2>
                  <p className="mt-1 text-sm text-slate-500">{item.text}</p>
                </div>
              </div>
            ))}
          </Reveal>

          <Reveal delay={140} className="lg:col-span-7">
            <form onSubmit={onSubmit} className="card space-y-5">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
                <Mail className="h-5 w-5 text-brand-600" />
                <h2 className="text-lg font-bold text-slate-900">Send a message</h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label" htmlFor="name">
                    Full name
                  </label>
                  <input
                    id="name"
                    className="input"
                    placeholder="Your name"
                    value={form.name}
                    onChange={update('name')}
                    required
                  />
                </div>
                <div>
                  <label className="label" htmlFor="email">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    className="input"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={update('email')}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="label" htmlFor="subject">
                  Subject
                </label>
                <input
                  id="subject"
                  className="input"
                  placeholder="How can we help?"
                  value={form.subject}
                  onChange={update('subject')}
                  required
                />
              </div>

              <div>
                <label className="label" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  className="input min-h-36"
                  placeholder="Write your message here..."
                  value={form.message}
                  onChange={update('message')}
                  required
                />
              </div>

              <button type="submit" className="btn-primary w-full sm:w-auto" disabled={submitting}>
                <Send className="h-4 w-4" />
                {submitting ? 'Sending…' : 'Send Message'}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
