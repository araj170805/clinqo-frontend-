export interface ProblemItem {
  number: string;
  id: string;
  title: string;
  bullets: string[];
  iconKey:
    | "no-shows"
    | "waiting"
    | "missed-calls"
    | "people-dependent"
    | "follow-ups"
    | "manual-booking"
    | "fragmentation";
}

export interface CoverageBenefit {
  id: string;
  title: string;
  description: string;
}

export interface AudienceSetting {
  id: string;
  label: string;
  subtitle: string;
  tag: string;
  highlights: string[];
}

export interface HowItWorksStep {
  stepNumber: string;
  title: string;
  description: string;
  primaryButton?: { label: string; href: string };
  secondaryButton?: { label: string; href: string };
  link?: { label: string; href: string };
  visualType:
    | "onboarding"
    | "whatsapp-booking"
    | "check-in"
    | "priority-flows"
    | "live-updates"
    | "doctors-portal";
}

export interface ProductItem {
  id: string;
  category: string;
  title: string;
  subheading: string;
  description: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface ImpactMetric {
  id: string;
  numericValue: number;
  suffix: string;
  displayValue: string;
  label: string;
}

export interface TestimonialItem {
  id: string;
  perspective: string;
  quote: string;
  authorName: string;
  designation: string;
  organization: string;
  location?: string;
  /** Optional verified portrait path (e.g. "/images/testimonials/doctor.jpg"). Omit while unverified. */
  portraitSrc?: string;
  portraitAlt?: string;
  /** Optional verified clinic logo path. Omit while unverified. */
  clinicLogoSrc?: string;
  /** Set to false once replaced with a verified customer testimonial. */
  isPlaceholder: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/#about" },
  { label: "Problems We Solve", href: "/#problems" },
  { label: "How it Works", href: "/how-it-works" },
  { label: "Products", href: "/products" },
  { label: "Contact Us", href: "/contact-us" },
];

export const HERO_CONTENT = {
  eyebrow: "Clinical workflow is hard",
  headlineLine1: "Simplify your Appointments",
  headlineLine2: "with CLINQO",
  primaryCta: { label: "Get Started", href: "/contact-us" },
  secondaryCta: { label: "Learn More", href: "/how-it-works" },
};

export const ABOUT_OVERVIEW_CONTENT = {
  heading:
    "CLINQO brings your clinic's front-office operations into a single, intelligent workflow",
  paragraph: "So that you create smoother workflows and happier patients",
  primaryCta: { label: "Watch Demo", href: "/how-it-works" },
  secondaryCta: { label: "Get 20% more revenue now", href: "/contact-us" },
  metrics: [
    {
      id: "no-shows",
      numericValue: 30,
      suffix: "%",
      displayValue: "30%",
      label: "Reduction in No-Shows",
    },
    {
      id: "onboarding",
      numericValue: 5,
      suffix: "x",
      displayValue: "5x",
      label: "Faster Onboarding",
    },
    {
      id: "saved-hours",
      numericValue: 10,
      suffix: "hr",
      displayValue: "10hr",
      label: "Saved Per Week",
    },
  ] as ImpactMetric[],
};

export const PROBLEMS_CONTENT = {
  eyebrow: "Most revenue leakage happens in operations, not treatment.",
  heading: '"Where Clinics Lose Patients — Before the Doctor Even Starts"',
  items: [
    {
      number: "01",
      id: "appointments-no-shows",
      title: "Appointments & No-Shows",
      bullets: [
        "Up to 30% of bookings never convert.",
        "Irregular OPD loads waste time.",
        "Missed consults destroy future procedure revenue.",
      ],
      iconKey: "no-shows",
    },
    {
      number: "02",
      id: "waiting-experience",
      title: "Waiting Experience",
      bullets: [
        "5-10% of patients abandon lines due to long waits.",
        "Zero visibility ruins clinical trust.",
      ],
      iconKey: "waiting",
    },
    {
      number: "03",
      id: "missed-calls",
      title: "Missed Calls",
      bullets: [
        "10-15% of inbound enquiries vanish.",
        "WhatsApp replies are forgotten during busy OPD hours.",
      ],
      iconKey: "missed-calls",
    },
    {
      number: "04",
      id: "people-dependent-structure",
      title: "People-Dependent Structure",
      bullets: [
        "When ops rely on just one person, scaling stops dead.",
        "Errors multiply rapidly with every small staff change.",
      ],
      iconKey: "people-dependent",
    },
    {
      number: "05",
      id: "lost-follow-ups",
      title: "Lost Follow-ups",
      bullets: [
        "15-25% of patients never return due to missing reminders.",
        "Long-term subscription revenue quietly leaks.",
      ],
      iconKey: "follow-ups",
    },
    {
      number: "06",
      id: "manual-booking",
      title: "Manual Booking",
      bullets: [
        "Phone-based booking guarantees overlapping slots.",
        "Double bookings and severe staff fatigue.",
      ],
      iconKey: "manual-booking",
    },
    {
      number: "07",
      id: "data-fragmentation",
      title: "Data Fragmentation",
      bullets: [
        "Patient history is heavily scattered.",
        "Billing metrics and records become isolated.",
      ],
      iconKey: "fragmentation",
    },
  ] as ProblemItem[],
};

export const COVERS_CONTENT = {
  eyebrow: "Visibility Creates Volume. Go from Visibility to volume",
  heading: "What CLINQO Covers ?",
  benefits: [
    {
      id: "fewer-no-shows",
      title: "25-35% fewer no-shows",
      description: "When every enquiry is captured, volume becomes predictable.",
    },
    {
      id: "opd-utilisation",
      title: "10-20% better OPD utilisation",
      description: "When follow-ups are automatic, repeat visits increase.",
    },
    {
      id: "front-desk-software",
      title: "Front desk salary replaced by software",
      description: "One system handles intake, check-in, reminders, and records.",
    },
  ] as CoverageBenefit[],
  settings: [
    {
      id: "clinics",
      label: "For Clinics",
      subtitle: "CLINICAL SERVICES",
      tag: "Single & Multi-Doctor",
      highlights: ["24/7 WhatsApp Booking", "Automated Recall", "Instant Check-in"],
    },
    {
      id: "opd",
      label: "For OPD settings",
      subtitle: "OUTPATIENT DEPARTMENT",
      tag: "High-Throughput OPD",
      highlights: ["Live Token Queue", "Signage Display", "Priority Flows"],
    },
    {
      id: "hospitals",
      label: "For Hospital Chains",
      subtitle: "INPATIENT & MULTI-DESK SERVICES",
      tag: "Multi-Location Scale",
      highlights: ["Centralized Analytics", "Doctor Portals", "Unified Records"],
    },
  ] as AudienceSetting[],
};

export const EMPOWERMENT_CONTENT = {
  headingLine1: "Made to empower medicos. It's CLINQO",
  headingLine2: "Power to every Medico!",
  line1: "Most clinics don't lose patients.",
  line2: "They lose intent.",
};

/**
 * Editable Testimonial Content.
 * IMPORTANT: No verified customer testimonials are present in the live CLINQO source site yet.
 * Replace each placeholder item below with verified customer quotes, names, clinics, and portraits,
 * and set `isPlaceholder: false` before publishing live endorsements.
 */
export const TESTIMONIALS_CONTENT = {
  eyebrow: "REAL EXPERIENCES",
  heading: "Trusted by the People Behind Better Healthcare",
  description:
    "Real experiences from the people working to make everyday clinic operations simpler.",
  placeholderNotice:
    "Editable development placeholders — replace with verified customer quotes, clinics, and portraits before publishing.",
  items: [
    {
      id: "voice-01",
      perspective: "Consulting Physician",
      quote:
        "[Editable Placeholder — Doctor Quote] Replace this with a verified doctor's quotation describing how clearer OPD queue visibility and pre-visit preparation support daily consultations.",
      authorName: "[Verified Doctor Name]",
      designation: "[Medical Specialty / Designation]",
      organization: "[Verified Clinic or Hospital Name]",
      location: "[City]",
      portraitSrc: undefined,
      portraitAlt: "Verified doctor portrait slot",
      clinicLogoSrc: undefined,
      isPlaceholder: true,
    },
    {
      id: "voice-02",
      perspective: "Clinic Director",
      quote:
        "[Editable Placeholder — Clinic Owner Quote] Replace this with verified owner feedback on bringing enquiries, bookings, and clinic coordination together into one calm workflow.",
      authorName: "[Verified Clinic Owner Name]",
      designation: "[Founder / Medical Director]",
      organization: "[Verified Clinic Name]",
      location: "[City]",
      portraitSrc: undefined,
      portraitAlt: "Verified clinic owner portrait slot",
      clinicLogoSrc: undefined,
      isPlaceholder: true,
    },
    {
      id: "voice-03",
      perspective: "Front-Office Lead",
      quote:
        "[Editable Placeholder — Reception Quote] Replace this with verified front-desk staff feedback on managing patient calls, walk-in check-ins, and updates during busy OPD hours.",
      authorName: "[Verified Coordinator Name]",
      designation: "[Front-Office Lead / Practice Manager]",
      organization: "[Verified Practice Name]",
      location: "[City]",
      portraitSrc: undefined,
      portraitAlt: "Verified coordinator portrait slot",
      clinicLogoSrc: undefined,
      isPlaceholder: true,
    },
    {
      id: "voice-04",
      perspective: "Specialty Practice",
      quote:
        "[Editable Placeholder — Multi-Doctor Quote] Replace this with verified team feedback on coordinating doctor schedules and reducing handoff gaps across consultation rooms.",
      authorName: "[Verified Specialist Name]",
      designation: "[Lead Consultant]",
      organization: "[Verified Specialty Center]",
      location: "[City]",
      portraitSrc: undefined,
      portraitAlt: "Verified specialist portrait slot",
      clinicLogoSrc: undefined,
      isPlaceholder: true,
    },
    {
      id: "voice-05",
      perspective: "Patient Care Desk",
      quote:
        "[Editable Placeholder — Follow-Up Quote] Replace this with verified clinic feedback on keeping appointment confirmations and scheduled follow-ups consistent for returning patients.",
      authorName: "[Verified Operations Lead]",
      designation: "[Clinic Operations Manager]",
      organization: "[Verified Care Clinic]",
      location: "[City]",
      portraitSrc: undefined,
      portraitAlt: "Verified operations manager portrait slot",
      clinicLogoSrc: undefined,
      isPlaceholder: true,
    },
  ] as TestimonialItem[],
};

export const FAQ_CONTENT = {
  eyebrow: "Frequently Asked Questions",
  heading: "Got Questions ? We've Got Answers.",
  items: [
    {
      id: "ehr-rx",
      question: "Is it an EHR ? Does it force to write Computerised Rx.",
      answer:
        "No, Clinqo is your front-desk manager and a simple queue predictor that integrates to both E-rx modules and your existing solutions as well as pen and paper flow.",
    },
    {
      id: "how-help",
      question: "How will it help me?",
      answer:
        "As a doctor you enter the clinic seeing patients waiting outside. No more setting up calls with front-desk guy from morning. Patients can book 24/7 at their convenience and query you their concerns. You see what is important.",
    },
    {
      id: "marketing-company",
      question: "Are we a marketing company ?",
      answer:
        "No, we help medicos organize their clinics and not do fake ads. We optimise your profile on our Whatsapp and make sure customers reach out to you 24-7 even when you are not able to reply. We are your cheerleaders.",
    },
  ] as FaqItem[],
  bottomHeading: "Got more interesting questions ?",
  bottomCta: { label: "Clinq Us to know more", href: "/contact-us" },
};

export const HOW_IT_WORKS_PAGE = {
  eyebrow: "Step by step",
  heading: "How it Works",
  subtitle:
    "Everything from onboarding to the doctor's portal — built to run without friction.",
  steps: [
    {
      stepNumber: "01",
      title: "Get Onboarded",
      description:
        "Sign up with your details on the Clinqo platform and Be a Clinqer.",
      primaryButton: { label: "Be a Clinqer", href: "/sign-in" },
      secondaryButton: { label: "Sign In", href: "/sign-in" },
      visualType: "onboarding",
    },
    {
      stepNumber: "02",
      title: "Patients book your appointment via Whatsapp.",
      description:
        "Start getting appointments. View all appointment flow over your single dashboard.",
      link: { label: "See how →", href: "/products" },
      visualType: "whatsapp-booking",
    },
    {
      stepNumber: "03",
      title: "Patients Check-in when arrive.",
      description:
        "Patients get a real-time token number when they come and check in at the doorstep.",
      link: { label: "Learn more →", href: "/products" },
      visualType: "check-in",
    },
    {
      stepNumber: "04",
      title: "Set priority appointment flows",
      description:
        "Emergency and other queues can be prioritized in settings. Use manual onboarding in case of patient walk-ins.",
      link: { label: "Explore →", href: "/products" },
      visualType: "priority-flows",
    },
    {
      stepNumber: "05",
      title: "Patient gets live queue updates",
      description:
        "Live patient queue updates over Whatsapp and clinic signage board.",
      link: { label: "Learn more →", href: "/products" },
      visualType: "live-updates",
    },
    {
      stepNumber: "06",
      title: "Doctor can see the queue and check patients accordingly.",
      description:
        "Doctor's portal login and view appointments, complete appointments. Enabled with both e-rx and paper rx modules.",
      link: { label: "Get started →", href: "/sign-in" },
      visualType: "doctors-portal",
    },
  ] as HowItWorksStep[],
  bottomBanner: {
    heading: "See Clinqo in action",
    ctaLabel: "Watch on YouTube",
    ctaHref: "https://youtube.com/@clinqo",
  },
};

export const PRODUCTS_PAGE = {
  eyebrow: "Built for modern clinics",
  heading: "Our Products",
  subtitle:
    "A full stack of tools to run your clinic front-office — from appointments to prescriptions, all under one roof.",
  items: [
    {
      id: "smart-queue-manager",
      category: "CORE",
      title: "Smart Queue Manager",
      subheading: "ZERO CHAOS, FULL VISIBILITY.",
      description:
        "Real-time patient token system with live queue display. Patients know their turn before they even sit down.",
      features: [
        "Live token allocation",
        "Priority queue controls",
        "Walk-in manual onboarding",
      ],
      ctaLabel: "Get early access",
      ctaHref: "/contact-us",
    },
    {
      id: "whatsapp-booking",
      category: "BOOKINGS",
      title: "WhatsApp Booking",
      subheading: "APPOINTMENTS VIA THE APP THEY ALREADY USE.",
      description:
        "Patients book directly on WhatsApp. No app downloads, no portals, no friction.",
      features: [
        "Auto-confirmation",
        "Rescheduling flows",
        "Single dashboard view",
      ],
      ctaLabel: "Get early access",
      ctaHref: "/contact-us",
    },
    {
      id: "doctors-portal",
      category: "DOCTOR",
      title: "Doctor's Portal",
      subheading: "YOUR QUEUE, YOUR WAY.",
      description:
        "Login, see your patient list, complete consultations, and write prescriptions — all from one screen.",
      features: [
        "e-Rx module",
        "Paper Rx support",
        "Patient history at a glance",
      ],
      ctaLabel: "Get early access",
      ctaHref: "/contact-us",
    },
    {
      id: "e-prescription-module",
      category: "PRESCRIPTIONS",
      title: "e-Prescription Module",
      subheading: "DIGITAL OR PAPER, YOUR CHOICE.",
      description:
        "Write, save, and share prescriptions digitally. Designed for doctors who want flexibility without complexity.",
      features: [
        "Drug database",
        "Shareable via WhatsApp",
        "Offline-ready",
      ],
      ctaLabel: "Get early access",
      ctaHref: "/contact-us",
    },
    {
      id: "clinic-signage-board",
      category: "DISPLAY",
      title: "Clinic Signage Board",
      subheading: "THE WAITING ROOM, REIMAGINED.",
      description:
        "Display live queue updates on a TV or screen at your clinic entrance. Patients self-regulate without staff intervention.",
      features: [
        "Live token display",
        "Custom branding",
        "Plug-and-play setup",
      ],
      ctaLabel: "Get early access",
      ctaHref: "/contact-us",
    },
    {
      id: "auto-reminders",
      category: "FOLLOW-UPS",
      title: "Auto Reminders",
      subheading: "NO-SHOWS ARE A THING OF THE PAST.",
      description:
        "Automated appointment reminders via WhatsApp keep patients punctual and reduce empty slots.",
      features: [
        "WhatsApp reminders",
        "Custom timing",
        "Follow-up nudges",
      ],
      ctaLabel: "Get early access",
      ctaHref: "/contact-us",
    },
    {
      id: "clinic-analytics",
      category: "INSIGHTS",
      title: "Clinic Analytics",
      subheading: "KNOW YOUR NUMBERS.",
      description:
        "Track footfall, no-shows, OPD utilisation, and peak hours from a clean, intuitive dashboard.",
      features: [
        "Daily & weekly reports",
        "No-show tracking",
        "Revenue insights",
      ],
      ctaLabel: "Get early access",
      ctaHref: "/contact-us",
    },
  ] as ProductItem[],
  bottomBanner: {
    heading: "Not sure which plan fits you?",
    ctaLabel: "Talk to us",
    ctaHref: "/contact-us",
  },
};

export const CONTACT_PAGE = {
  eyebrow: "CONTACT US",
  heading: "Let's talk.",
  description:
    "Whether you're a clinic owner, a hospital admin, or just curious — we're happy to walk you through everything.",
  details: {
    email: "hello@clinqo.com",
    phone: "+91 98765 43210",
    phoneHref: "tel:+919876543210",
    office: "Bengaluru, Karnataka, India",
  },
  socials: [
    { label: "Instagram", href: "https://instagram.com/clinqo" },
    { label: "Twitter", href: "https://twitter.com/clinqo" },
    { label: "LinkedIn", href: "https://linkedin.com/company/clinqo" },
    { label: "WhatsApp", href: "https://wa.me/919876543210" },
  ],
  form: {
    nameLabel: "YOUR NAME",
    namePlaceholder: "Dr. Ramesh Kumar",
    emailLabel: "EMAIL ADDRESS",
    emailPlaceholder: "you@yourclinic.com",
    subjectLabel: "SUBJECT",
    subjectPlaceholder: "How can we help?",
    messageLabel: "MESSAGE",
    messagePlaceholder: "Tell us what you need...",
    submitLabel: "Send Message →",
  },
};

export const SIGN_IN_PAGE = {
  backLabel: "Back to Home",
  heading: "Sign in",
  subtitle: "Use your account credentials to open the correct dashboard.",
  emailLabel: "Email",
  emailPlaceholder: "name@clinic.com",
  passwordLabel: "Password",
  passwordPlaceholder: "Enter your password",
  submitLabel: "Sign in",
  infoBox:
    "After sign-in you will be redirected to the dashboard that matches your role.",
};

export const FOOTER_CONTENT = {
  copyright: "CLINQO COPYRIGHTS © 2026",
  taglineLine1: "HEALING LIVES, RESTORING SMILES:",
  taglineLine2: "YOUR WELLNESS BEGINS WITH US",
  resources: [
    { label: "Blog", href: "/#about" },
    { label: "Events", href: "/how-it-works" },
    { label: "Help Centre", href: "/#faq" },
    { label: "Support", href: "/contact-us" },
  ],
  legal: [
    { label: "Terms", href: "/contact-us" },
    { label: "Privacy", href: "/contact-us" },
    { label: "Cookies", href: "/contact-us" },
    { label: "Settings", href: "/sign-in" },
  ],
  email: "hello@clinqo.com",
  socials: [
    { label: "Instagram", href: "https://instagram.com/clinqo" },
    { label: "Twitter", href: "https://twitter.com/clinqo" },
    { label: "LinkedIn", href: "https://linkedin.com/company/clinqo" },
  ],
  displayWordmark: "CLINQO",
};
