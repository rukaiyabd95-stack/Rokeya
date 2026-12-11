import { useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  AlertCircle,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface FormState {
  name: string;
  email: string;
  organization: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  organization: '',
  subject: '',
  message: '',
};

export default function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback if clipboard API is restricted
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    if (form.name.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setErrorMsg('Please enter a valid work or personal email address.');
      return;
    }
    if (form.message.trim().length < 10) {
      setErrorMsg('Please write a brief message (at least 10 characters).');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json();
      if (!response.ok) {
        setErrorMsg(data.error || 'Unable to submit inquiry. Please try again.');
        return;
      }

      setConfirmation({
        referenceId: data.referenceId,
        message: data.message,
      });
      setForm(INITIAL_FORM);
    } catch {
      setErrorMsg(
        'Network error while sending your message. Please reach out directly via email or WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-slate-50/70 py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#8C6A28]">
              Contact Me
            </p>
            <h2 className="mt-2 font-serif text-3xl md:text-4xl font-semibold text-[#0F213E] tracking-tight">
              Connect for HR &amp; Administration Opportunities
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Available for interviews and discussions regarding HR Executive, Senior Executive HR, People Operations Executive, and HR &amp; Admin roles in Dhaka.
            </p>

            <div className="mt-8 space-y-4">
              {/* Email */}
              <div className="rounded-xl border border-slate-200 bg-white p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#0F213E] text-[#C9A355] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500">Email</p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-semibold text-[#0F213E] hover:underline truncate block"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="rounded-xl border border-slate-200 bg-white p-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#0F213E] text-[#C9A355] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Phone</p>
                  <a
                    href={`tel:${PROFILE.phone}`}
                    className="text-sm font-semibold text-[#0F213E] hover:underline tabular-nums"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="rounded-xl border border-slate-200 bg-white p-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#0F213E] text-[#C9A355] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Location</p>
                  <p className="text-sm font-semibold text-[#0F213E]">{PROFILE.location}</p>
                </div>
              </div>

              {/* LinkedIn Placeholder */}
              <div className="rounded-xl border border-slate-200 bg-white p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-slate-100 text-[#0F213E] flex items-center justify-center shrink-0">
                    <Linkedin className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500">LinkedIn Profile</p>
                    <p className="text-sm font-medium text-slate-700 truncate">
                      {PROFILE.linkedinPlaceholder}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp Direct CTA */}
            <div className="mt-6">
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white bg-[#0F213E] hover:bg-[#162D50] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68D40]"
              >
                <MessageCircle className="w-4 h-4 text-[#C9A355]" aria-hidden="true" />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column: Validated Backend Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-white p-6 md:p-8">
              <h3 className="font-serif text-2xl font-semibold text-[#0F213E]">
                Send a Professional Inquiry
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Recruiters, HR leaders, and hiring managers can leave interview details or role inquiries below.
              </p>

              {confirmation && (
                <div
                  role="status"
                  className="mt-6 rounded-lg border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-emerald-950"
                >
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold">Inquiry Submitted Successfully</p>
                      <p className="mt-1 text-emerald-900">{confirmation.message}</p>
                      <p className="mt-1.5 text-xs font-medium text-emerald-800 tabular-nums">
                        Reference ID: {confirmation.referenceId}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="mt-6 rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900 flex items-start gap-3"
                >
                  <AlertCircle className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Full Name <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g., Tanvir Ahmed"
                      className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F213E] focus:outline-none focus:ring-1 focus:ring-[#0F213E]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Email Address <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@company.com"
                      className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F213E] focus:outline-none focus:ring-1 focus:ring-[#0F213E]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-org"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Organization / Company
                    </label>
                    <input
                      id="contact-org"
                      name="organization"
                      type="text"
                      value={form.organization}
                      onChange={(e) => setForm({ ...form, organization: e.target.value })}
                      placeholder="Company name"
                      className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F213E] focus:outline-none focus:ring-1 focus:ring-[#0F213E]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Subject / Role Inquiry
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="e.g., Senior Executive – HR"
                      className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F213E] focus:outline-none focus:ring-1 focus:ring-[#0F213E]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Message <span className="text-rose-600">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share details about the opportunity, interview schedule, or inquiry..."
                    className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F213E] focus:outline-none focus:ring-1 focus:ring-[#0F213E] resize-y"
                  />
                </div>

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-slate-500">
                    Or email directly at{' '}
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="font-medium text-[#0F213E] underline decoration-slate-300 underline-offset-2"
                    >
                      {PROFILE.email}
                    </a>
                  </p>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0F213E] hover:bg-[#162D50] disabled:opacity-60 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68D40]"
                  >
                    <Send className="w-4 h-4 text-[#C9A355]" aria-hidden="true" />
                    <span>{submitting ? 'Sending Message...' : 'Send Message'}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
