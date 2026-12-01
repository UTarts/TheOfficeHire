import { useState, useEffect, type FormEvent } from 'react';
import { Check, X, ArrowRight, ChevronDown, Loader2, AlertCircle } from 'lucide-react';
import SEO from '@/components/SEO';
import PageLayout from '@/components/PageLayout';
import SectionLabel from '@/components/SectionLabel';
import Reveal from '@/components/Reveal';
import ImageBlock from '@/components/ImageBlock';
import CTASection from '@/components/CTASection';
import { useReveal } from '@/hooks/useReveal';
import { IMAGES } from '@/data/images';

interface CareerPackage {
  id: string;
  num: string;
  name: string;
  price: string;
  badge?: string;
  recommended?: boolean;
  subtitle: string;
  supportDuration: string;
  opportunities: string;
  mockInterviews: string;
  includesHeading: string;
  highlights: string[];
  includes: string[];
}

const CAREER_PACKAGES: CareerPackage[] = [
  {
    id: 'career-starter',
    num: '01',
    name: 'Career Starter',
    price: '₹2,999',
    subtitle:
      'A practical starting point for freshers and job seekers who need direction.',
    supportDuration: '15 Days Support',
    opportunities: '10 Curated Roles',
    mockInterviews: '1 Mock Interview',
    includesHeading: 'Included',
    highlights: [
      '1 career counselling session & personal roadmap',
      'Resume creation or refresh + LinkedIn guidance',
      '10 curated job opportunities',
      '1 mock interview & 15 days of support',
    ],
    includes: [
      '1 career counselling session',
      'Personal career roadmap',
      'Resume creation or refresh',
      'LinkedIn profile guidance',
      '10 curated job opportunities',
      '1 mock interview',
      '15 days of support',
    ],
  },
  {
    id: 'career-accelerator',
    num: '02',
    name: 'Career Accelerator',
    price: '₹5,999',
    badge: 'Recommended',
    recommended: true,
    subtitle:
      'A structured job-search programme for candidates actively pursuing a new role.',
    supportDuration: '30 Days Support',
    opportunities: '25 Curated Roles',
    mockInterviews: '3 Mock Interviews',
    includesHeading: 'Everything in Starter, plus',
    highlights: [
      'Detailed career-fit assessment & ATS-aware optimisation',
      '25 curated job opportunities + application assistance',
      '3 mock interviews & salary discussion guidance',
      'Weekly progress review & 30 days of support',
    ],
    includes: [
      'Everything in Career Starter',
      'Detailed career-fit assessment',
      'ATS-aware resume and LinkedIn optimisation',
      '25 curated job opportunities',
      'Application assistance',
      '3 mock interviews',
      'HR and role-specific interview preparation',
      'Salary discussion guidance',
      'Weekly progress review',
      '30 days of support',
    ],
  },
  {
    id: 'executive-career-partner',
    num: '03',
    name: 'Executive Career Partner',
    price: '₹9,999',
    badge: 'Hands-On',
    subtitle:
      'More hands-on support for experienced professionals and career movers.',
    supportDuration: '45 Days + 30-Day Post-Joining',
    opportunities: '40 Curated Roles',
    mockInterviews: '5 Mock Interviews',
    includesHeading: 'Everything in Accelerator, plus',
    highlights: [
      'Dedicated consultant & twice-weekly progress reviews',
      '40 curated opportunities + personalised company mapping',
      '5 personalised mock interviews & negotiation coaching',
      '45 days support + 30-day post-joining guidance',
    ],
    includes: [
      'Everything in Career Accelerator',
      'Advanced career strategy session',
      'Personalised company and role mapping',
      '40 curated job opportunities',
      'Priority application support',
      '5 personalised mock interviews',
      'Advanced interview and negotiation coaching',
      'Dedicated consultant',
      'Twice-weekly progress reviews',
      'Offer evaluation guidance',
      '45 days of support',
      '30-day post-joining guidance',
    ],
  },
];

const SERVICE_MODULES = [
  {
    num: '01',
    title: 'Career Discovery & Counselling',
    items: [
      'One-to-one discussion about education, experience, interests and career goals.',
      'Review of strengths, transferable skills and role preferences.',
      'Identification of suitable job families, industries and realistic next steps.',
      'Discussion of location, work style, salary expectations and career priorities.',
      'A personalised career roadmap.',
    ],
  },
  {
    num: '02',
    title: 'Profile Building & Enhancement',
    items: [
      'Resume creation or professional revamp, tailored to target roles.',
      'LinkedIn profile review and optimisation guidance.',
      'Professional summary and personal-branding support.',
      'Identification of skill gaps and suggested learning priorities.',
      'ATS-aware formatting and relevant keyword alignment.',
    ],
  },
  {
    num: '03',
    title: 'Smart Job Shortlisting',
    items: [
      "Research and shortlist vacancies aligned with the candidate's profile.",
      'Match roles against skills, experience, location and stated preferences.',
      'Share job details, company information and application links.',
      'Prioritise suitable opportunities and maintain an application tracker.',
      'Provide guidance on tailoring applications to selected roles.',
    ],
  },
  {
    num: '04',
    title: 'Interview Preparation & Grooming',
    items: [
      'Mock interviews with actionable feedback.',
      'HR, behavioural and role-specific interview preparation.',
      'Practice questions and structured answer-building guidance.',
      'Communication, confidence and professional etiquette coaching.',
      'Guidance on discussing compensation and evaluating an offer.',
    ],
  },
  {
    num: '05',
    title: 'Application & Placement Support',
    items: [
      'Support with applications to agreed shortlisted opportunities.',
      'Guidance on recruiter outreach and professional follow-ups.',
      'Interview scheduling coordination where the employer permits it.',
      'Application and interview-stage tracking.',
      'Support in comparing offers and understanding role expectations.',
    ],
  },
  {
    num: '06',
    title: 'Post-Placement Support',
    items: [
      'Guidance on joining documentation and employment terms.',
      'A first-30-days workplace transition plan (where included in the tier).',
      'Advice on workplace communication and early professional goals.',
    ],
  },
];

const CANDIDATE_JOURNEY = [
  {
    num: '01',
    title: 'Register',
    desc: 'Share resume, background and preferences.',
  },
  {
    num: '02',
    title: 'Assess',
    desc: 'Discuss goals and identify suitable roles.',
  },
  {
    num: '03',
    title: 'Prepare',
    desc: 'Improve profile and interview readiness.',
  },
  {
    num: '04',
    title: 'Match',
    desc: 'Review curated job opportunities.',
  },
  {
    num: '05',
    title: 'Progress',
    desc: 'Apply, interview and assess offers.',
  },
];

const SIGNATURE_FEATURES = [
  {
    num: '01',
    title: 'Career Compatibility Review',
    desc: "A structured review of how a candidate's skills, experience, interests and preferences align with target roles.",
  },
  {
    num: '02',
    title: 'Employability Review',
    desc: 'A practical assessment of resume strength, profile presentation, communication and interview readiness, followed by an improvement plan.',
  },
  {
    num: '03',
    title: 'Dedicated Career Contact',
    desc: 'One named consultant or coordinator for updates, questions and progress tracking during the package period.',
  },
  {
    num: '04',
    title: 'Opportunity Network',
    desc: 'Where available, introduce relevant openings sourced through recruiter relationships, referrals and employer career pages.',
  },
  {
    num: '05',
    title: 'First 30 Days Roadmap',
    desc: 'A simple transition plan to help a candidate prepare for workplace expectations after accepting a role.',
  },
];

const ADDON_SERVICES = [
  {
    service: 'Resume makeover',
    price: '₹999',
    scope: 'Focused resume rewrite or refresh',
  },
  {
    service: 'LinkedIn optimisation',
    price: '₹799',
    scope: 'Headline, summary and profile guidance',
  },
  {
    service: 'One mock interview',
    price: '₹499',
    scope: 'Practice session with feedback',
  },
  {
    service: 'Career counselling session',
    price: '₹799',
    scope: 'One-to-one career discussion',
  },
  {
    service: 'Salary negotiation coaching',
    price: '₹699',
    scope: 'Preparation for compensation discussions',
  },
  {
    service: 'Career switch consultation',
    price: '₹1,499',
    scope: 'Role-transition strategy and next steps',
  },
  {
    service: 'Advanced interview preparation',
    price: '₹1,999',
    scope: 'Focused preparation for a target role',
  },
];

const SERVICE_GUIDELINES = [
  {
    title: 'Defined deliverables',
    text: 'Each package includes a stated number of curated opportunities, sessions and support days. Additional work can be quoted separately.',
  },
  {
    title: 'Candidate participation',
    text: "Outcomes depend on the candidate's responsiveness, accurate information, preparation and timely applications.",
  },
  {
    title: 'Opportunity availability',
    text: 'Job listings, recruiter responses and interview invitations depend on employers and live vacancies.',
  },
  {
    title: 'No guaranteed employment',
    text: 'The service provides career guidance and job-search support; it does not guarantee interviews, selection, a job offer or a particular salary.',
  },
  {
    title: 'Privacy',
    text: "Candidate resumes and personal information are used only for the agreed service and shared with prospective employers only with the candidate's consent.",
  },
];

const PROGRAM_OPTIONS = [
  'General Profile Submission (Free)',
  'Career Starter — ₹2,999',
  'Career Accelerator — ₹5,999 (Recommended)',
  'Executive Career Partner — ₹9,999',
  'Add-On: Resume makeover — ₹999',
  'Add-On: LinkedIn optimisation — ₹799',
  'Add-On: One mock interview — ₹499',
  'Add-On: Career counselling session — ₹799',
  'Add-On: Salary negotiation coaching — ₹699',
  'Add-On: Career switch consultation — ₹1,499',
  'Add-On: Advanced interview preparation — ₹1,999',
];

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  location: '',
  currentRole: '',
  yearsExperience: '',
  preferredRole: '',
  selectedProgram: PROGRAM_OPTIONS[0],
  message: '',
};

function CareerPackageCard({
  pkg,
  onSelect,
}: {
  pkg: CareerPackage;
  onSelect: (pkg: CareerPackage) => void;
}) {
  const { ref, visible } = useReveal();

  return (
    <div
      ref={ref}
      onClick={() => onSelect(pkg)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(pkg);
        }
      }}
      className={`group flex flex-col justify-between bg-white p-6 sm:p-8 transition-all duration-500 ease-smooth hover:-translate-y-1 cursor-pointer ${
        pkg.recommended
          ? 'border-2 border-black shadow-lg'
          : 'border border-black/15 hover:border-black'
      } ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
    >
      <div>
        {/* Top Tag */}
        <div className="flex items-center justify-between gap-3 mb-6">
          <span className="text-label uppercase tracking-[0.16em] text-grey font-medium">
            Tier {pkg.num}
          </span>
          {pkg.badge && (
            <span
              className={`px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] font-medium ${
                pkg.recommended
                  ? 'bg-black text-white'
                  : 'border border-black/25 text-black'
              }`}
            >
              {pkg.badge}
            </span>
          )}
        </div>

        {/* Title & Price */}
        <div className="pb-6 border-b border-black/10">
          <h3 className="text-2xl font-bold tracking-tight text-black">
            {pkg.name}
          </h3>
          <div className="mt-3 flex items-baseline gap-1.5">
            <span className="text-3xl font-bold tracking-tight text-black">
              {pkg.price}
            </span>
            <span className="text-xs uppercase tracking-[0.12em] text-grey">
              One-Time
            </span>
          </div>
          <p className="text-sm text-grey-dark mt-3 leading-relaxed">
            {pkg.subtitle}
          </p>
        </div>

        {/* Mini Spec Strip */}
        <div className="grid grid-cols-2 gap-3 py-4 border-b border-black/10 text-xs">
          <div>
            <span className="uppercase tracking-[0.12em] text-grey block text-[10px]">
              Opportunities
            </span>
            <span className="font-semibold text-black mt-0.5 block">
              {pkg.opportunities}
            </span>
          </div>
          <div>
            <span className="uppercase tracking-[0.12em] text-grey block text-[10px]">
              Duration
            </span>
            <span className="font-semibold text-black mt-0.5 block">
              {pkg.supportDuration}
            </span>
          </div>
        </div>

        {/* Highlights */}
        <ul className="py-6 space-y-2.5">
          {pkg.highlights.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-sm text-grey-dark"
            >
              <Check
                size={15}
                className="mt-0.5 shrink-0 text-black"
                strokeWidth={2}
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom Action */}
      <div className="pt-5 border-t border-black/10 flex items-center justify-between">
        <span className="text-label uppercase tracking-[0.12em] font-medium text-black">
          View Full Details
        </span>
        <span className="inline-flex items-center justify-center w-9 h-9 border border-black/20 group-hover:bg-black group-hover:text-white group-hover:border-black transition-all duration-300">
          <ArrowRight size={15} />
        </span>
      </div>
    </div>
  );
}

function CareerPackageModal({
  pkg,
  onClose,
  onChoose,
}: {
  pkg: CareerPackage;
  onClose: () => void;
  onChoose: (pkg: CareerPackage) => void;
}) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="career-package-modal-title"
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] flex flex-col bg-white border border-black shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-black text-white px-5 sm:px-8 py-6 flex items-start justify-between gap-4 shrink-0">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-[11px] uppercase tracking-[0.16em] text-white/60">
                Career Success Program — Tier {pkg.num}
              </span>
              {pkg.badge && (
                <span className="px-2 py-0.5 border border-white/30 text-[10px] uppercase tracking-[0.12em] text-white">
                  {pkg.badge}
                </span>
              )}
            </div>
            <h2
              id="career-package-modal-title"
              className="text-2xl sm:text-3xl font-bold tracking-tight"
            >
              {pkg.name}{' '}
              <span className="font-normal text-white/80 ml-1">
                — {pkg.price}
              </span>
            </h2>
            <p className="text-sm text-white/75 mt-2">{pkg.subtitle}</p>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-white/70 hover:text-white border border-white/20 hover:border-white transition-colors shrink-0"
            aria-label="Close package details"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-5 sm:px-8 py-6 space-y-6">
          {/* Quick Specs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 border border-black/15 divide-y sm:divide-y-0 sm:divide-x divide-black/15 bg-black/[0.02]">
            <div className="p-4">
              <p className="text-[10px] uppercase tracking-[0.16em] text-grey">
                Curated Roles
              </p>
              <p className="text-sm font-bold text-black mt-1">
                {pkg.opportunities}
              </p>
            </div>
            <div className="p-4">
              <p className="text-[10px] uppercase tracking-[0.16em] text-grey">
                Interview Prep
              </p>
              <p className="text-sm font-bold text-black mt-1">
                {pkg.mockInterviews}
              </p>
            </div>
            <div className="p-4">
              <p className="text-[10px] uppercase tracking-[0.16em] text-grey">
                Support Window
              </p>
              <p className="text-sm font-bold text-black mt-1">
                {pkg.supportDuration}
              </p>
            </div>
          </div>

          {/* Checklist */}
          <div>
            <h3 className="text-label uppercase tracking-[0.14em] font-semibold text-black mb-4">
              {pkg.includesHeading}
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
              {pkg.includes.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-grey-dark"
                >
                  <Check
                    size={15}
                    className="mt-0.5 shrink-0 text-black"
                    strokeWidth={2}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-xs text-grey border-t border-black/10 pt-4">
            One-time package price in INR. Submitting a profile or enrolling provides structured career guidance and job-search support without guaranteeing employment.
          </p>
        </div>

        {/* Footer */}
        <div className="border-t border-black/10 px-5 sm:px-8 py-4 bg-white flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shrink-0">
          <div className="hidden sm:block">
            <span className="text-[11px] uppercase tracking-[0.14em] text-grey block">
              Selected Package
            </span>
            <span className="text-sm font-bold text-black">
              {pkg.name} ({pkg.price})
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="flex-1 sm:flex-none px-5 py-2.5 border border-black/20 text-black text-label uppercase tracking-[0.12em] font-medium hover:border-black transition-colors"
            >
              Close
            </button>
            <button
              onClick={() => onChoose(pkg)}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-black text-white text-label uppercase tracking-[0.12em] font-medium border border-black hover:bg-white hover:text-black transition-all duration-300"
            >
              Apply for This Package
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function JobSeekers() {
  const [form, setForm] = useState(initialForm);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [selectedPkg, setSelectedPkg] = useState<CareerPackage | null>(null);
  const [openModules, setOpenModules] = useState<string[]>(['01', '02']);

  const toggleModule = (num: string) => {
    setOpenModules((prev) =>
      prev.includes(num) ? prev.filter((item) => item !== num) : [...prev, num]
    );
  };

  const allModulesOpen = openModules.length === SERVICE_MODULES.length;

  const toggleAllModules = () => {
    if (allModulesOpen) {
      setOpenModules([]);
    } else {
      setOpenModules(SERVICE_MODULES.map((m) => m.num));
    }
  };

  const scrollToFormWithSelection = (programLabel: string, note?: string) => {
    setSubmitted(false);
    setForm((prev) => ({
      ...prev,
      selectedProgram: programLabel,
      message: note ? note : prev.message,
    }));
    const formEl = document.getElementById('resume-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleChoosePackage = (pkg: CareerPackage) => {
    const matchedOption =
      PROGRAM_OPTIONS.find((opt) => opt.startsWith(pkg.name)) ||
      PROGRAM_OPTIONS[0];
    setSelectedPkg(null);
    scrollToFormWithSelection(matchedOption);
  };

  const handleSelectAddon = (addon: (typeof ADDON_SERVICES)[0]) => {
    const exactOption = `Add-On: ${addon.service} — ${addon.price}`;
    scrollToFormWithSelection(
      PROGRAM_OPTIONS.includes(exactOption) ? exactOption : PROGRAM_OPTIONS[0],
      `Interested in Add-On Service: ${addon.service} (${addon.price}).`
    );
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.fullName.trim()) e.fullName = 'Please enter your full name';
    if (!form.email.trim()) e.email = 'Please enter your email';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = 'Please enter a valid email';
    if (!form.phone.trim()) e.phone = 'Please enter your phone number';
    if (!form.preferredRole.trim())
      e.preferredRole = 'Please enter your preferred role';
    return e;
  };

  const handleSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    setSubmitError('');
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('Program / Service', form.selectedProgram);
      formData.append('Full Name', form.fullName);
      formData.append('Email', form.email);
      formData.append('Phone', form.phone);
      formData.append('Location', form.location || 'Not provided');
      formData.append('Current Role', form.currentRole || 'Not provided');
      formData.append('Years of Experience', form.yearsExperience || 'Not provided');
      formData.append('Preferred Role', form.preferredRole);
      formData.append('Message', form.message || 'Not provided');
      formData.append('_replyto', form.email);
      formData.append('_subject', `New Candidate Profile: ${form.fullName} — ${form.selectedProgram}`);
      formData.append('_template', 'table');
      formData.append('_captcha', 'false');
      if (resumeFile) {
        formData.append('attachment', resumeFile);
      }

      const response = await fetch(
        'https://formsubmit.co/ajax/contact@theofficehire.com',
        {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: formData,
        }
      );

      if (!response.ok) throw new Error('Submission failed');
      setSubmitted(true);
    } catch {
      setSubmitError(
        'Could not submit your profile right now. Please try again or email your resume directly to contact@theofficehire.com.'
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
      errors[field] ? 'border-grey-dark' : 'border-black/20 focus:border-black'
    }`;

  return (
    <>
      <SEO
        title="Career Success Program for Job Seekers | The Office Hire"
        description="Career counselling, targeted job search, profile optimisation, and interview preparation brought together in one guided service."
      />
      <PageLayout>
        {/* HERO */}
        <section className="bg-white px-5 sm:px-8 lg:px-12 pt-12 pb-16 lg:pt-20 lg:pb-24">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-7">
                <Reveal>
                  <SectionLabel>For Job Seekers — Career Services</SectionLabel>
                </Reveal>
                <Reveal delay={1}>
                  <h1 className="text-hero font-bold tracking-tight leading-[0.92] mt-5 mb-6">
                    CAREER
                    <br />
                    SUCCESS
                    <br />
                    PROGRAM.
                  </h1>
                </Reveal>
                <Reveal delay={2}>
                  <p className="text-subhead font-medium text-black max-w-xl mb-5 leading-snug">
                    Career counselling, targeted job search and interview preparation — brought together in one guided service.
                  </p>
                </Reveal>
                <Reveal delay={3}>
                  <p className="text-body-lg text-grey-dark max-w-lg mb-8">
                    From career clarity to a confident next step. We help job seekers understand where they fit, present their experience professionally, identify relevant opportunities and prepare for the hiring process.
                  </p>
                </Reveal>
                <Reveal delay={4}>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href="#packages"
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-black text-white text-label uppercase tracking-[0.14em] font-medium border border-black hover:bg-white hover:text-black transition-all duration-300"
                    >
                      View Packages
                      <ArrowRight size={14} />
                    </a>
                    <a
                      href="#resume-form"
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-transparent text-black text-label uppercase tracking-[0.14em] font-medium border border-black/25 hover:border-black transition-all duration-300"
                    >
                      Submit Your Profile
                    </a>
                  </div>
                </Reveal>
              </div>
              <div className="lg:col-span-5 lg:pt-8">
                <ImageBlock
                  src={IMAGES.interview3}
                  alt="Professional in a friendly career consultation meeting"
                  ratio="portrait"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* CHOOSE YOUR LEVEL OF SUPPORT (3 PACKAGES) */}
        <section
          id="packages"
          className="bg-white px-5 sm:px-8 lg:px-12 py-20 lg:py-32 border-t border-black/10"
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
              <div>
                <Reveal>
                  <SectionLabel>Career Success Program</SectionLabel>
                </Reveal>
                <Reveal delay={1}>
                  <h2 className="text-display font-bold tracking-tight mt-4">
                    Choose Your Level
                    <br />
                    of Support
                  </h2>
                </Reveal>
              </div>
              <Reveal delay={2}>
                <p className="text-sm sm:text-base text-grey-dark max-w-md lg:text-right">
                  Recommended flagship:{' '}
                  <span className="text-black font-semibold">
                    Career Accelerator
                  </span>
                  —balancing meaningful personal support with a clearly defined scope and delivery period.
                </p>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
              {CAREER_PACKAGES.map((pkg) => (
                <CareerPackageCard
                  key={pkg.id}
                  pkg={pkg}
                  onSelect={setSelectedPkg}
                />
              ))}
            </div>

            <p className="text-xs text-grey mt-8">
              All prices are one-time package prices in INR. Click any tier to inspect the complete list of deliverables.
            </p>
          </div>
        </section>

        {/* WHAT THE SERVICE COVERS (6 MODULES) */}
        <section className="bg-black text-white px-5 sm:px-8 lg:px-12 py-20 lg:py-32">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 lg:mb-16">
              <div>
                <Reveal>
                  <SectionLabel variant="light">
                    What The Service Covers
                  </SectionLabel>
                </Reveal>
                <Reveal delay={1}>
                  <h2 className="text-display font-bold tracking-tight mt-4">
                    Practical Deliverables
                    <br />
                    at Every Stage.
                  </h2>
                </Reveal>
              </div>
              <Reveal delay={2}>
                <button
                  type="button"
                  onClick={toggleAllModules}
                  className="px-4 py-2.5 border border-white/25 text-white text-label uppercase tracking-[0.14em] font-medium hover:bg-white hover:text-black transition-all duration-300 self-start sm:self-auto"
                >
                  {allModulesOpen ? 'Collapse All' : 'Expand All Stages'}
                </button>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
              {SERVICE_MODULES.map((mod) => {
                const isOpen = openModules.includes(mod.num);
                return (
                  <div
                    key={mod.num}
                    className={`border transition-colors duration-300 ${
                      isOpen
                        ? 'border-white/40 bg-white/[0.04]'
                        : 'border-white/15 hover:border-white/30'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleModule(mod.num)}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-baseline gap-3.5">
                        <span className="text-xs uppercase tracking-[0.16em] text-white/50 font-semibold">
                          {mod.num}
                        </span>
                        <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white">
                          {mod.title}
                        </h3>
                      </div>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 text-white/70 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-6 pt-1 border-t border-white/10">
                        <ul className="space-y-2.5 mt-4">
                          {mod.items.map((item, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 text-sm text-white/75 leading-relaxed"
                            >
                              <Check
                                size={14}
                                className="mt-1 shrink-0 text-white"
                                strokeWidth={2}
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* THE CANDIDATE JOURNEY (5 STEPS) */}
        <section className="bg-white-light px-5 sm:px-8 lg:px-12 py-20 lg:py-28 border-b border-black/10">
          <div className="max-w-7xl mx-auto">
            <Reveal>
              <SectionLabel>The Candidate Journey</SectionLabel>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="text-display font-bold tracking-tight mt-4 mb-12">
                Five Clear Steps
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-black/15 divide-y sm:divide-y-0 sm:divide-x divide-black/15 bg-white">
              {CANDIDATE_JOURNEY.map((step) => (
                <div key={step.num} className="p-6 flex flex-col justify-between">
                  <div>
                    <span className="inline-block px-2 py-0.5 bg-black text-white text-[10px] uppercase tracking-[0.14em] font-medium mb-4">
                      Step {step.num}
                    </span>
                    <h3 className="text-xl font-bold tracking-tight text-black">
                      {step.title}
                    </h3>
                    <p className="text-sm text-grey-dark mt-2 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SIGNATURE FEATURES + OPTIONAL ADD-ONS */}
        <section className="bg-white px-5 sm:px-8 lg:px-12 py-20 lg:py-32">
          <div className="max-w-7xl mx-auto space-y-20 lg:space-y-28">
            {/* Signature Features */}
            <div>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
                <div>
                  <Reveal>
                    <SectionLabel>Signature Features</SectionLabel>
                  </Reveal>
                  <Reveal delay={1}>
                    <h2 className="text-display font-bold tracking-tight mt-4">
                      A More Personal
                      <br />
                      Career Service.
                    </h2>
                  </Reveal>
                </div>
                <Reveal delay={2}>
                  <p className="text-sm sm:text-base text-grey-dark max-w-md lg:text-right">
                    Features that help The Office Hire stand apart from a conventional job-listing or placement service.
                  </p>
                </Reveal>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SIGNATURE_FEATURES.map((feat) => (
                  <div
                    key={feat.num}
                    className="border border-black/15 p-6 sm:p-7 hover:border-black transition-colors duration-300"
                  >
                    <span className="text-xs uppercase tracking-[0.16em] text-grey font-semibold">
                      {feat.num}
                    </span>
                    <h3 className="text-lg font-bold tracking-tight text-black mt-2 mb-2.5">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-grey-dark leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Optional Add-On Services */}
            <div className="border-t border-black/10 pt-16 lg:pt-24">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
                <div>
                  <Reveal>
                    <SectionLabel>À La Carte Support</SectionLabel>
                  </Reveal>
                  <Reveal delay={1}>
                    <h2 className="text-display font-bold tracking-tight mt-4">
                      Optional Add-On
                      <br />
                      Services
                    </h2>
                  </Reveal>
                </div>
                <Reveal delay={2}>
                  <p className="text-sm sm:text-base text-grey-dark max-w-md lg:text-right">
                    Need focused help on just one step? Book any standalone session or add it to your package.
                  </p>
                </Reveal>
              </div>

              <div className="border-t border-b border-black/15 divide-y divide-black/10">
                {ADDON_SERVICES.map((addon) => (
                  <div
                    key={addon.service}
                    className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-black/[0.02] px-2 transition-colors"
                  >
                    <div className="sm:w-5/12">
                      <h3 className="text-base sm:text-lg font-bold tracking-tight text-black">
                        {addon.service}
                      </h3>
                    </div>
                    <div className="sm:w-4/12">
                      <p className="text-sm text-grey-dark">{addon.scope}</p>
                    </div>
                    <div className="sm:w-3/12 flex items-center justify-between sm:justify-end gap-5">
                      <span className="text-lg font-bold text-black">
                        {addon.price}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleSelectAddon(addon)}
                        className="px-3.5 py-1.5 border border-black/25 text-[11px] uppercase tracking-[0.12em] font-medium text-black hover:bg-black hover:text-white hover:border-black transition-all duration-200"
                      >
                        Select
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* RESUME & ENROLMENT FORM */}
        <section
          id="resume-form"
          className="bg-white-light px-5 sm:px-8 lg:px-12 py-20 lg:py-32 border-t border-black/10"
        >
          <div className="max-w-3xl mx-auto">
            <Reveal>
              <SectionLabel>Get Started</SectionLabel>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="text-headline font-bold tracking-tight mt-4 mb-4">
                Submit Your Profile
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="text-body text-grey-dark mb-10">
                Share your resume and select whether you are submitting your profile generally or enrolling in a Career Success Program tier.
              </p>
            </Reveal>

            {submitted ? (
              <div className="bg-white border border-black/15 p-8 lg:p-12 animate-fade-up">
                <div className="w-12 h-12 bg-black flex items-center justify-center mb-6">
                  <Check size={24} strokeWidth={1.5} className="text-white" />
                </div>
                <h3 className="text-subhead font-bold tracking-tight mb-3">
                  Profile Received.
                </h3>
                <p className="text-body text-grey-dark mb-2">
                  Thank you, {form.fullName.split(' ')[0]}. We&apos;ve received your details for{' '}
                  <span className="text-black font-medium">
                    {form.selectedProgram}
                  </span>
                  .
                </p>
                <p className="text-sm text-grey mb-6">
                  Our career team will review your profile and get in touch with next steps.
                </p>
                <button
                  onClick={() => {
                    setForm(initialForm);
                    setSubmitted(false);
                  }}
                  className="text-label uppercase tracking-[0.15em] font-medium text-black border-b border-black pb-1 hover:gap-2 transition-all"
                >
                  Submit Another Profile
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white border border-black/15 p-6 sm:p-10 space-y-6"
              >
                {/* Program / Service Selection */}
                <div>
                  <label
                    htmlFor="selectedProgram"
                    className="block text-label uppercase tracking-[0.15em] font-medium text-grey mb-1"
                  >
                    Program / Service Interest
                  </label>
                  <select
                    id="selectedProgram"
                    value={form.selectedProgram}
                    onChange={(e) =>
                      handleChange('selectedProgram', e.target.value)
                    }
                    className="w-full bg-transparent border-b border-black/20 focus:border-black px-0 py-3.5 text-body text-black focus:outline-none cursor-pointer"
                  >
                    {PROGRAM_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-label uppercase tracking-[0.15em] font-medium text-grey mb-1"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      className={fieldClass('fullName')}
                      placeholder="Your full name"
                    />
                    {errors.fullName && (
                      <p className="text-sm text-grey-dark mt-2">
                        {errors.fullName}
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
                      <p className="text-sm text-grey-dark mt-2">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
                      <p className="text-sm text-grey-dark mt-2">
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
                      Location
                    </label>
                    <input
                      id="location"
                      type="text"
                      value={form.location}
                      onChange={(e) => handleChange('location', e.target.value)}
                      className={fieldClass('location')}
                      placeholder="City, Country"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Current Role */}
                  <div>
                    <label
                      htmlFor="currentRole"
                      className="block text-label uppercase tracking-[0.15em] font-medium text-grey mb-1"
                    >
                      Current Role
                    </label>
                    <input
                      id="currentRole"
                      type="text"
                      value={form.currentRole}
                      onChange={(e) =>
                        handleChange('currentRole', e.target.value)
                      }
                      className={fieldClass('currentRole')}
                      placeholder="Your current position"
                    />
                  </div>

                  {/* Years of Experience */}
                  <div>
                    <label
                      htmlFor="yearsExperience"
                      className="block text-label uppercase tracking-[0.15em] font-medium text-grey mb-1"
                    >
                      Years of Experience
                    </label>
                    <input
                      id="yearsExperience"
                      type="text"
                      value={form.yearsExperience}
                      onChange={(e) =>
                        handleChange('yearsExperience', e.target.value)
                      }
                      className={fieldClass('yearsExperience')}
                      placeholder="e.g. Fresher or 3–5"
                    />
                  </div>
                </div>

                {/* Preferred Role */}
                <div>
                  <label
                    htmlFor="preferredRole"
                    className="block text-label uppercase tracking-[0.15em] font-medium text-grey mb-1"
                  >
                    Preferred Role *
                  </label>
                  <input
                    id="preferredRole"
                    type="text"
                    value={form.preferredRole}
                    onChange={(e) =>
                      handleChange('preferredRole', e.target.value)
                    }
                    className={fieldClass('preferredRole')}
                    placeholder="The role you're looking for"
                  />
                  {errors.preferredRole && (
                    <p className="text-sm text-grey-dark mt-2">
                      {errors.preferredRole}
                    </p>
                  )}
                </div>

                {/* Resume Upload */}
                <div>
                  <label
                    htmlFor="resume"
                    className="block text-label uppercase tracking-[0.15em] font-medium text-grey mb-1"
                  >
                    Resume Upload
                  </label>
                  <div className="border-b border-black/20 py-3.5">
                    <input
                      id="resume"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                      className="text-body text-grey file:mr-4 file:py-2.5 file:px-4 file:bg-black file:text-white file:border-0 file:text-label file:uppercase file:tracking-[0.12em] file:font-medium file:cursor-pointer file:transition-all file:duration-300 hover:file:bg-white hover:file:text-black hover:file:border hover:file:border-black"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-label uppercase tracking-[0.15em] font-medium text-grey mb-1"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    className={fieldClass('message') + ' resize-none'}
                    placeholder="Tell us about the kind of role or career support you're looking for"
                  />
                </div>

                {submitError && (
                  <div className="flex items-start gap-2.5 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    <AlertCircle size={16} className="mt-0.5 shrink-0" />
                    <span>{submitError}</span>
                  </div>
                )}

                {/* Submit */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-black text-white text-label uppercase tracking-[0.15em] font-medium transition-all duration-300 ease-smooth hover:bg-white hover:text-black border border-black w-full sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {submitting ? (
                      <>
                        <Loader2 size={15} className="animate-spin" />
                        Submitting Profile...
                      </>
                    ) : (
                      <>
                        Submit Profile
                        <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                          →
                        </span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}

            {/* Service Guidelines */}
            <div className="mt-10 border border-black/15 bg-white p-6 sm:p-8">
              <h3 className="text-label uppercase tracking-[0.16em] font-semibold text-black mb-4">
                Service Guidelines
              </h3>
              <ul className="space-y-3">
                {SERVICE_GUIDELINES.map((item) => (
                  <li
                    key={item.title}
                    className="text-xs sm:text-sm text-grey-dark leading-relaxed"
                  >
                    <span className="font-semibold text-black">
                      {item.title}:
                    </span>{' '}
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* CTA */}
        <CTASection
          headline={
            <>
              YOUR CAREER DESERVES
              <br />A STRATEGY.
            </>
          }
          buttonText="Let's Build Yours"
          buttonTo="/contact"
          variant="black"
        />
      </PageLayout>

      {/* Package Detail Modal */}
      {selectedPkg && (
        <CareerPackageModal
          pkg={selectedPkg}
          onClose={() => setSelectedPkg(null)}
          onChoose={handleChoosePackage}
        />
      )}
    </>
  );
}