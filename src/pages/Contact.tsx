import { useState, type FormEvent } from 'react';
import SEO from '@/components/SEO';
import PageLayout from '@/components/PageLayout';
import SectionLabel from '@/components/SectionLabel';
import Reveal from '@/components/Reveal';
import { Check, Loader2, AlertCircle } from 'lucide-react';

const SERVICE_CATALOG = {
  'Employers / Hiring': [
    'HYT — Hire Your Team (2–50+ Hires)',
    'Hire Us As Your HR (Dedicated HR Partner)',
    'Hire The "One" (Single Role — Starts at ₹3,000)',
    'Custom Recruitment Requirement',
  ],
  'PR & Communications': [
    'PR Starter — ₹15,000/month',
    'PR Growth — ₹30,000/month',
    'PR Authority — ₹60,000/month',
    'PR Signature (Custom Enterprise) — ₹1,00,000+/month',
    'Custom PR / Campaign Requirement',
  ],
  'Social Media Management': [
    'Social Media Starter — ₹15,000/month',
    'Social Media Growth — ₹25,000/month',
    'Social Media Professional — ₹40,000/month',
    'Social Media Premium — ₹60,000+/month',
    'Custom Social Media Requirement',
  ],
  'Job Seekers / Career Services': [
    'Career Starter — ₹2,999',
    'Career Accelerator — ₹5,999 (Recommended)',
    'Executive Career Partner — ₹9,999',
    'Add-On: Resume Makeover — ₹999',
    'Add-On: LinkedIn Optimisation — ₹799',
    'Add-On: One Mock Interview — ₹499',
    'Add-On: Career Counselling Session — ₹799',
    'Add-On: Salary Negotiation Coaching — ₹699',
    'Add-On: Career Switch Consultation — ₹1,499',
    'Add-On: Advanced Interview Preparation — ₹1,999',
    'General Job / Profile Enquiry',
  ],
  'General Enquiry': [
    'Partnership / Collaboration',
    'Media / Press Enquiry',
    'Other / General Question',
  ],
} as const;

type EnquiryCategory = keyof typeof SERVICE_CATALOG;

const ENQUIRY_CATEGORIES = Object.keys(SERVICE_CATALOG) as EnquiryCategory[];

const initialForm = {
  name: '',
  email: '',
  phone: '',
  location: '',
  enquiryType: 'Employers / Hiring' as EnquiryCategory,
  service: SERVICE_CATALOG['Employers / Hiring'][0] as string,
  company: '',
  message: '',
  honey: '',
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Please enter your name';
    if (!form.email.trim()) e.email = 'Please enter your email';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = 'Please enter a valid email';
    if (!form.phone.trim()) e.phone = 'Please enter your phone number';
    if (!form.message.trim()) e.message = 'Please enter a message';
    return e;
  };

  const handleCategoryChange = (category: EnquiryCategory) => {
    setForm((prev) => ({
      ...prev,
      enquiryType: category,
      service: SERVICE_CATALOG[category][0],
    }));
  };

  const handleSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    setSubmitError('');
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    setSubmitting(true);
    try {
      const response = await fetch(
        'https://formsubmit.co/ajax/contact@theofficehire.com',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            Name: form.name,
            Email: form.email,
            Phone: form.phone,
            Location: form.location || 'Not provided',
            Category: form.enquiryType,
            Service: form.service,
            Company: form.company || 'Not provided',
            Message: form.message,
            _replyto: form.email,
            _subject: `New Enquiry: ${form.enquiryType} — ${form.service}`,
            _template: 'table',
            _captcha: 'false',
            _honey: form.honey,
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setSubmitted(true);
    } catch {
      setSubmitError(
        'Could not send your enquiry right now. Please try again or email us directly at contact@theofficehire.com.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const fieldClass = (field: string) =>
    `w-full bg-transparent border-b px-0 py-3.5 text-body text-black placeholder-grey transition-colors duration-200 focus:outline-none ${
      errors[field] ? 'border-red-600' : 'border-black/20 focus:border-black'
    }`;

  return (
    <>
      <SEO
        title="Contact The Office Hire"
        description="Get in touch for recruitment packages, dedicated HR support, PR & social media management, or career services."
      />
      <PageLayout>
        {/* HERO - Black */}
        <section className="bg-black text-white px-5 sm:px-8 lg:px-12 pt-12 pb-16 lg:pt-20 lg:pb-24">
          <div className="max-w-7xl mx-auto">
            <Reveal>
              <SectionLabel variant="light">Contact</SectionLabel>
            </Reveal>
            <Reveal delay={1}>
              <h1 className="text-hero font-bold tracking-tight leading-[0.92] mt-5 mb-6">
                LET&apos;S
                <br />
                TALK.
              </h1>
            </Reveal>
            <Reveal delay={2}>
              <p className="text-body-lg text-white/60 max-w-lg">
                Tell us what you&apos;re hiring for, the brand presence you want to build, or the career step you&apos;re aiming for.
              </p>
            </Reveal>
          </div>
        </section>

        {/* SPLIT LAYOUT */}
        <section className="bg-white px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              {/* LEFT: Contact info */}
              <div className="lg:col-span-4">
                <Reveal>
                  <SectionLabel>Direct Desk</SectionLabel>
                </Reveal>
                <Reveal delay={1}>
                  <div className="mt-8 space-y-8">
                    <div>
                      <p className="text-label uppercase tracking-[0.15em] text-grey mb-2">
                        Employers &amp; HR
                      </p>
                      <a
                        href="mailto:contact@theofficehire.com"
                        className="text-body-lg text-black hover:text-grey transition-colors duration-200"
                      >
                        contact@theofficehire.com
                      </a>
                    </div>
                    <div>
                      <p className="text-label uppercase tracking-[0.15em] text-grey mb-2">
                        Social Media &amp; PR
                      </p>
                      <a
                        href="mailto:contact@theofficehire.com"
                        className="text-body-lg text-black hover:text-grey transition-colors duration-200"
                      >
                        contact@theofficehire.com
                      </a>
                    </div>
                    <div>
                      <p className="text-label uppercase tracking-[0.15em] text-grey mb-2">
                        Job Seekers &amp; Career Services
                      </p>
                      <a
                        href="mailto:contact@theofficehire.com"
                        className="text-body-lg text-black hover:text-grey transition-colors duration-200"
                      >
                        contact@theofficehire.com
                      </a>
                    </div>
                    <div className="pt-6 border-t border-black/10">
                      <p className="text-label uppercase tracking-[0.15em] text-grey mb-2">
                        Phone &amp; Office
                      </p>
                      <a
                        href="tel:+919211023617"
                        className="block text-body-lg font-medium text-black hover:text-grey transition-colors duration-200"
                      >
                        +91 92110 23617
                      </a>
                      <p className="text-body-lg text-grey-dark mt-1">
                        Greater Noida, UP, India
                      </p>
                      <p className="text-xs uppercase tracking-[0.14em] text-grey mt-2">
                        Serving Delhi NCR &amp; Global Clients
                      </p>
                    </div>
                    <div className="pt-6 border-t border-black/10">
                      <p className="text-label uppercase tracking-[0.15em] text-grey mb-3">
                        Socials
                      </p>
                      <div className="flex flex-wrap gap-3">
                        <a
                          href="https://www.linkedin.com/company/the-office-hire/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 border border-black/20 text-label uppercase tracking-[0.12em] font-medium text-black hover:bg-black hover:text-white hover:border-black transition-all duration-200"
                        >
                          LinkedIn ↗
                        </a>
                        <a
                          href="https://www.instagram.com/theofficehire/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 border border-black/20 text-label uppercase tracking-[0.12em] font-medium text-black hover:bg-black hover:text-white hover:border-black transition-all duration-200"
                        >
                          Instagram ↗
                        </a>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>

              {/* RIGHT: Form */}
              <div className="lg:col-span-7 lg:col-start-6">
                {submitted ? (
                  <div className="border border-black/15 p-8 lg:p-12 animate-fade-up">
                    <div className="w-12 h-12 bg-black flex items-center justify-center mb-6">
                      <Check size={24} strokeWidth={1.5} className="text-white" />
                    </div>
                    <h3 className="text-subhead font-bold tracking-tight mb-3">
                      Enquiry Sent.
                    </h3>
                    <p className="text-body text-grey-dark mb-2">
                      Thank you, {form.name.split(' ')[0]}. We&apos;ve received your enquiry regarding{' '}
                      <span className="text-black font-medium">
                        {form.service}
                      </span>
                      .
                    </p>
                    <p className="text-sm text-grey mb-6">
                      Our team will review your details and get back to you shortly.
                    </p>
                    <button
                      onClick={() => {
                        setForm(initialForm);
                        setSubmitted(false);
                      }}
                      className="text-label uppercase tracking-[0.15em] font-medium text-black border-b border-black pb-1 transition-all"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    {/* Spam Honeypot */}
                    <input
                      type="text"
                      name="_honey"
                      value={form.honey}
                      onChange={(e) => handleChange('honey', e.target.value)}
                      className="hidden"
                      tabIndex={-1}
                      autoComplete="off"
                    />

                    {/* Enquiry Category */}
                    <div className="mb-7">
                      <label className="block text-label uppercase tracking-[0.15em] font-medium text-grey mb-3">
                        What Can We Help You With? *
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {ENQUIRY_CATEGORIES.map((category) => (
                          <button
                            key={category}
                            type="button"
                            onClick={() => handleCategoryChange(category)}
                            className={`px-4 py-2.5 text-[11px] sm:text-label uppercase tracking-[0.12em] font-medium transition-all duration-300 border ${
                              form.enquiryType === category
                                ? 'bg-black text-white border-black'
                                : 'bg-transparent text-black border-black/20 hover:border-black'
                            }`}
                          >
                            {category}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Specific Service / Package */}
                    <div className="mb-6">
                      <label
                        htmlFor="service"
                        className="block text-label uppercase tracking-[0.15em] font-medium text-grey mb-1"
                      >
                        Select Service / Package *
                      </label>
                      <select
                        id="service"
                        value={form.service}
                        onChange={(e) => handleChange('service', e.target.value)}
                        className="w-full bg-transparent border-b border-black/20 focus:border-black px-0 py-3.5 text-body text-black focus:outline-none cursor-pointer"
                      >
                        {SERVICE_CATALOG[form.enquiryType].map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                      {/* Name */}
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-label uppercase tracking-[0.15em] font-medium text-grey mb-1"
                        >
                          Full Name *
                        </label>
                        <input
                          id="name"
                          type="text"
                          value={form.name}
                          onChange={(e) => handleChange('name', e.target.value)}
                          className={fieldClass('name')}
                          placeholder="Your full name"
                        />
                        {errors.name && (
                          <p className="text-xs text-red-600 mt-1.5">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-label uppercase tracking-[0.15em] font-medium text-grey mb-1"
                        >
                          Email *
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={form.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          className={fieldClass('email')}
                          placeholder="you@example.com"
                        />
                        {errors.email && (
                          <p className="text-xs text-red-600 mt-1.5">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                      {/* Phone */}
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-label uppercase tracking-[0.15em] font-medium text-grey mb-1"
                        >
                          Phone *
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => handleChange('phone', e.target.value)}
                          className={fieldClass('phone')}
                          placeholder="+91 XXXXX XXXXX"
                        />
                        {errors.phone && (
                          <p className="text-xs text-red-600 mt-1.5">
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      {/* Location */}
                      <div>
                        <label
                          htmlFor="location"
                          className="block text-label uppercase tracking-[0.15em] font-medium text-grey mb-1"
                        >
                          City / Location
                        </label>
                        <input
                          id="location"
                          type="text"
                          value={form.location}
                          onChange={(e) =>
                            handleChange('location', e.target.value)
                          }
                          className={fieldClass('location')}
                          placeholder="e.g. Delhi NCR, Mumbai"
                        />
                      </div>
                    </div>

                    {/* Company */}
                    <div className="mb-6">
                      <label
                        htmlFor="company"
                        className="block text-label uppercase tracking-[0.15em] font-medium text-grey mb-1"
                      >
                        Company / Organisation
                      </label>
                      <input
                        id="company"
                        type="text"
                        value={form.company}
                        onChange={(e) => handleChange('company', e.target.value)}
                        className={fieldClass('company')}
                        placeholder="Company or brand name (optional)"
                      />
                    </div>

                    {/* Message */}
                    <div className="mb-8">
                      <label
                        htmlFor="message"
                        className="block text-label uppercase tracking-[0.15em] font-medium text-grey mb-1"
                      >
                        Message / Requirements *
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        value={form.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        className={fieldClass('message') + ' resize-none'}
                        placeholder="Share your hiring needs, campaign goals, or career details"
                      />
                      {errors.message && (
                        <p className="text-xs text-red-600 mt-1.5">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {/* Network Error Banner */}
                    {submitError && (
                      <div className="mb-6 flex items-start gap-2.5 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                        <AlertCircle size={16} className="mt-0.5 shrink-0" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={submitting}
                      className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-black text-white text-label uppercase tracking-[0.15em] font-medium transition-all duration-300 ease-smooth hover:bg-white hover:text-black border border-black w-full sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {submitting ? (
                        <>
                          <Loader2 size={15} className="animate-spin" />
                          Sending Enquiry...
                        </>
                      ) : (
                        <>
                          Send Enquiry
                          <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                            →
                          </span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </PageLayout>
    </>
  );
}