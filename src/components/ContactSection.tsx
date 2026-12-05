import { FormEvent, useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Copy, Mail, MapPin, Phone } from 'lucide-react';

export type InquiryType =
  | 'Software & Product Build'
  | 'AI & Workflow Automation'
  | 'Academy & Team Training'
  | 'Partnership & Outreach';

interface ContactSectionProps {
  preselectedType?: InquiryType;
  preselectedTopic?: string;
}

interface FormState {
  name: string;
  email: string;
  organization: string;
  inquiryType: InquiryType;
  timeline: string;
  details: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  details?: string;
}

const CONTACT_EMAIL = 'heartcodetechnologies@gmail.com';

const INQUIRY_TYPES: InquiryType[] = [
  'Software & Product Build',
  'AI & Workflow Automation',
  'Academy & Team Training',
  'Partnership & Outreach',
];

const TIMELINES = [
  'Immediate (2–4 weeks)',
  '1–3 Months',
  'Quarterly Roadmap',
  'Flexible / Exploring',
];

export function ContactSection({ preselectedType, preselectedTopic }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    organization: '',
    inquiryType: preselectedType || 'Software & Product Build',
    timeline: '1–3 Months',
    details: preselectedTopic ? `Interested in: ${preselectedTopic}\n\n` : '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedType || preselectedTopic) {
      setForm((prev) => ({
        ...prev,
        inquiryType: preselectedType || prev.inquiryType,
        details: preselectedTopic ? `Interested in: ${preselectedTopic}\n\n` : prev.details,
      }));
      setSubmittedRef(null);
    }
  }, [preselectedType, preselectedTopic]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid work or personal email address.';
    }
    if (!form.details.trim() || form.details.trim().length < 15) {
      nextErrors.details =
        'Please share a brief overview of your goal or requirement (at least 15 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const code = `HC-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(code);
  };

  const handleCopySummary = async () => {
    const text = [
      `Heartcode Technologies Brief (${submittedRef || 'Draft'})`,
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.organization ? `Organization: ${form.organization}` : null,
      `Category: ${form.inquiryType}`,
      `Timeline: ${form.timeline}`,
      `Details: ${form.details}`,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#070D1F]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Contact & Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-sm font-semibold text-[#FF4DA6] mb-3">05. Start a Conversation</p>
              <h2
                className="font-display font-bold text-white tracking-tight leading-[1.12] mb-4"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.65rem)', textWrap: 'balance' }}
              >
                Tell us what you are building or trying to solve.
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                Clear goals lead to productive engineering calls. Share your scope, training
                objective, or partnership idea and we will respond within one business day.
              </p>
            </div>

            <div className="hc-brand-card rounded-2xl p-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#0052FF] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="text-xs font-semibold text-slate-400">Phone & WhatsApp</div>
                  <a
                    href="tel:+2348140473040"
                    className="text-sm font-semibold text-white hover:text-[#FF4DA6] tabular-nums"
                  >
                    +234 814 047 3040
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#FF4DA6] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="text-xs font-semibold text-slate-400">Direct Email</div>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-sm font-semibold text-white hover:text-[#FF4DA6] break-all"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#0052FF] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="text-xs font-semibold text-slate-400">Studio & Operations</div>
                  <div className="text-sm text-white font-medium">
                    Eket, Uyo, Imo State & Remote
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <a
                  href="https://wa.me/2348140473040"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 text-sm font-semibold text-[#FF4DA6] bg-[#E6007A]/10 hover:bg-[#E6007A]/20 border border-[#E6007A]/30 rounded-lg transition-colors"
                >
                  Message Directly on WhatsApp
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Project & Training Brief Form */}
          <div className="lg:col-span-7 hc-brand-card rounded-2xl overflow-hidden shadow-[0_24px_50px_-20px_rgba(0,0,0,0.6)]">
            <div className="h-1 w-full bg-gradient-to-r from-[#0052FF] via-[#A855F7] to-[#E6007A]" />

            <div className="p-7 md:p-9">
              {submittedRef ? (
                <div className="py-6 space-y-6">
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2
                      className="w-7 h-7 text-[#FF4DA6] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-mono text-xs font-semibold text-[#FF4DA6] tabular-nums">
                        Brief Reference: {submittedRef}
                      </p>
                      <h3 className="font-display font-bold text-2xl text-white mt-1">
                        Inquiry prepared for {form.name}
                      </h3>
                      <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                        Thank you for reaching out regarding{' '}
                        <span className="font-semibold text-white">{form.inquiryType}</span>.
                        Our team responds to all scoped briefs within 24 business hours. You can
                        send this summary directly to{' '}
                        <span className="font-medium text-white">{CONTACT_EMAIL}</span> below.
                      </p>
                    </div>
                  </div>

                  <div className="bg-[#101629] border border-white/10 rounded-xl p-5 space-y-2 text-sm">
                    <div className="flex justify-between gap-4">
                      <span className="text-slate-400">Category</span>
                      <span className="font-medium text-white">{form.inquiryType}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-slate-400">Target Timeline</span>
                      <span className="font-medium text-white">{form.timeline}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-slate-400">Reply Email</span>
                      <span className="font-medium text-white">{form.email}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                        `[${submittedRef}] ${form.inquiryType} — ${form.name}`
                      )}&body=${encodeURIComponent(
                        `Name: ${form.name}\nOrganization: ${form.organization || 'N/A'}\nTimeline: ${form.timeline}\n\n${form.details}`
                      )}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#0052FF] to-[#E6007A] hover:opacity-95 rounded-lg transition-opacity"
                    >
                      Open in Email Client
                      <ArrowUpRight className="w-4 h-4" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-200 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors cursor-pointer"
                    >
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      {copied ? 'Copied Summary' : 'Copy Brief Summary'}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRef(null);
                        setForm({
                          name: '',
                          email: '',
                          organization: '',
                          inquiryType: 'Software & Product Build',
                          timeline: '1–3 Months',
                          details: '',
                        });
                      }}
                      className="text-sm font-medium text-slate-400 hover:text-white px-3 py-2 cursor-pointer"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <label className="block text-xs font-semibold text-slate-200 mb-2.5">
                      What can we help you with?
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {INQUIRY_TYPES.map((type) => {
                        const active = form.inquiryType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setForm((prev) => ({ ...prev, inquiryType: type }))}
                            className={`text-left px-4 py-2.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                              active
                                ? 'bg-gradient-to-r from-[#0052FF] to-[#E6007A] text-white border-transparent'
                                : 'bg-[#101629] text-slate-300 border-white/10 hover:border-white/20'
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-slate-200 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Adaeze Okafor"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-[#101629] text-white placeholder:text-slate-500 ${
                          errors.name ? 'border-red-500' : 'border-white/10 focus:border-[#E6007A]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-400 font-medium">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-slate-200 mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="name@company.com"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-[#101629] text-white placeholder:text-slate-500 ${
                          errors.email ? 'border-red-500' : 'border-white/10 focus:border-[#E6007A]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-400 font-medium">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-org"
                        className="block text-xs font-semibold text-slate-200 mb-1.5"
                      >
                        Organization or Role
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        value={form.organization}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, organization: e.target.value }))
                        }
                        placeholder="Company, school, or individual learner"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-white/10 focus:border-[#E6007A] bg-[#101629] text-white placeholder:text-slate-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-timeline"
                        className="block text-xs font-semibold text-slate-200 mb-1.5"
                      >
                        Target Timeline
                      </label>
                      <select
                        id="contact-timeline"
                        value={form.timeline}
                        onChange={(e) => setForm((prev) => ({ ...prev, timeline: e.target.value }))}
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-white/10 focus:border-[#E6007A] bg-[#101629] text-white"
                      >
                        {TIMELINES.map((t) => (
                          <option key={t} value={t} className="bg-[#101629] text-white">
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-details"
                      className="block text-xs font-semibold text-slate-200 mb-1.5"
                    >
                      Project Scope or Learning Objective *
                    </label>
                    <textarea
                      id="contact-details"
                      rows={4}
                      value={form.details}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, details: e.target.value }));
                        if (errors.details) setErrors((prev) => ({ ...prev, details: undefined }));
                      }}
                      placeholder="Briefly describe the product you want to build, the workflow you want to automate, or the training track you are exploring."
                      className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-[#101629] text-white placeholder:text-slate-500 ${
                        errors.details ? 'border-red-500' : 'border-white/10 focus:border-[#E6007A]'
                      }`}
                    />
                    {errors.details && (
                      <p className="mt-1.5 text-xs text-red-400 font-medium">{errors.details}</p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-slate-400">
                      Direct engineering or academy response within 24 hours.
                    </span>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#0052FF] to-[#E6007A] hover:opacity-95 rounded-lg transition-opacity whitespace-nowrap shrink-0 cursor-pointer shadow-[0_10px_25px_-5px_rgba(230,0,122,0.4)]"
                    >
                      Submit Project Brief
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
