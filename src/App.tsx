/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Video, 
  BookOpen, 
  Library, 
  ChevronRight, 
  ChevronDown,
  CirclePlay, 
  CircleCheck, 
  Play,
  Pause,
  Users, 
  ArrowRight,
  ArrowLeft,
  Menu,
  X,
  Accessibility,
  MonitorPlay,
  FileText,
  GraduationCap,
  Target,
  Rocket,
  Globe,
  Briefcase,
  FileCheck,
  ShieldCheck
} from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const navigationGroups = [
    {
      label: "Products",
      to: "/#products",
      items: [
        { label: "Video Production", to: "/video-content-creation" },
        { label: "Web Development", to: "/website-development" },
        { label: "Digital Marketing", to: "/digital-marketing" },
        { label: "Human Resources", to: "/human-resources" },
      ],
    },
    {
      label: "Solutions",
      to: "/solutions",
      items: [
        { label: "EdTech Companies", to: "/solutions#edtech-companies" },
        { label: "Institutions", to: "/solutions#institutions" },
        { label: "NGOs", to: "/solutions#ngos" },
        { label: "Enterprise & Startups", to: "/solutions#enterprise-startups" },
        { label: "Other Organizations", to: "/solutions#other-organizations" },
      ],
    },
    {
      label: "Resources",
      to: "/blog",
      items: [
        { label: "Blog", to: "/blog" },
        { label: "Vacancies", to: "/vacancies" },
        { label: "Forum", to: "/forum" },
      ],
    },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" aria-label="Novaelp home" className="flex shrink-0 items-center">
            <img
              src="/novaelp.png"
              alt="Novaelp"
              className="h-10 w-auto object-contain"
            />
          </Link>

          <div className="hidden lg:flex items-center gap-5 xl:gap-7">
            <Link to="/" className="text-sm font-medium text-slate-600 transition-colors hover:text-brand-600">
              Home
            </Link>
            <Link to="/about" className="text-sm font-medium text-slate-600 transition-colors hover:text-brand-600">
              About Us
            </Link>
            {navigationGroups.map((group) => (
              <div key={group.label} className="group relative">
                <Link
                  to={group.to}
                  aria-haspopup="true"
                  className="inline-flex items-center gap-1 text-sm font-medium text-slate-600 transition-colors hover:text-brand-600"
                >
                  {group.label}
                  <ChevronDown
                    size={14}
                    className="transition-transform group-hover:rotate-180 group-focus-within:rotate-180"
                  />
                </Link>
                <div className="invisible absolute left-0 top-full z-50 pt-3 opacity-0 transition duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="min-w-60 rounded-2xl border border-slate-100 bg-white p-2 shadow-xl">
                    {group.items.map((item) => (
                      <Link
                        key={item.label}
                        to={item.to}
                        className="block rounded-xl px-4 py-3 text-sm text-slate-600 transition-colors hover:bg-brand-50 hover:text-brand-700"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            <Link
              to="/get-a-demo"
              className="rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-brand-700 hover:shadow-lg active:scale-95"
            >
              Book a Demo
            </Link>
            <Link
              to="/get-a-demo#contact"
              className="text-sm font-medium text-slate-600 transition-colors hover:text-brand-600"
            >
              Contact Us
            </Link>
          </div>

          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-h-[calc(100vh-5rem)] overflow-y-auto border-b border-slate-100 bg-white px-4 pb-6 pt-2 lg:hidden"
        >
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="block py-3 text-base font-medium text-slate-700"
          >
            Home
          </Link>
          <Link
            to="/about"
            onClick={() => setIsOpen(false)}
            className="block py-3 text-base font-medium text-slate-700"
          >
            About Us
          </Link>
          {navigationGroups.map((group) => (
            <div key={group.label} className="border-t border-slate-100 py-3">
              <Link
                to={group.to}
                onClick={() => setIsOpen(false)}
                className="block pb-2 text-base font-semibold text-slate-800"
              >
                {group.label}
              </Link>
              <div className="grid gap-1 pl-3">
                {group.items.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={() => setIsOpen(false)}
                    className="block rounded-lg py-2 text-sm text-slate-600"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <Link
            to="/get-a-demo"
            onClick={() => setIsOpen(false)}
            className="mt-3 block w-full rounded-xl bg-brand-600 px-6 py-3 text-center text-base font-semibold text-white"
          >
            Book a Demo
          </Link>
          <Link
            to="/get-a-demo#contact"
            onClick={() => setIsOpen(false)}
            className="block py-3 text-center text-base font-medium text-slate-700"
          >
            Contact Us
          </Link>
        </motion.div>
      )}
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 mb-16 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <Link to="/" aria-label="Novaelp home" className="mb-6 inline-flex">
              <img
                src="/novaelp.png"
                alt="Novaelp"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="max-w-xs text-slate-500">
              Empowering businesses through technology, creativity, and digital solutions.
            </p>
          </div>

          <div>
            <h4 className="mb-6 text-xs font-bold uppercase tracking-widest text-slate-900">Products</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><Link to="/video-content-creation" className="transition-colors hover:text-brand-600">Video Production</Link></li>
              <li><Link to="/website-development" className="transition-colors hover:text-brand-600">Web Development</Link></li>
              <li><Link to="/digital-marketing" className="transition-colors hover:text-brand-600">Digital Marketing</Link></li>
              <li><Link to="/human-resources" className="transition-colors hover:text-brand-600">Human Resources</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-xs font-bold uppercase tracking-widest text-slate-900">Resources</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><Link to="/blog" className="transition-colors hover:text-brand-600">Blog</Link></li>
              <li><Link to="/vacancies" className="transition-colors hover:text-brand-600">Vacancies</Link></li>
              <li><Link to="/forum" className="transition-colors hover:text-brand-600">Forum</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-xs font-bold uppercase tracking-widest text-slate-900">Contact</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><Link to="/get-a-demo" className="transition-colors hover:text-brand-600">Book a Demo</Link></li>
              <li><Link to="/get-a-demo#contact" className="transition-colors hover:text-brand-600">Contact Us</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col items-center justify-between border-t border-slate-100 pt-8 text-xs text-slate-400 md:flex-row">
          <p>© 2026 Novaelp. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

const FeatureCard = ({ icon: Icon, title, description, delay }: { icon: any, title: string, description: string, delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all group"
  >
    <div className="w-14 h-14 bg-brand-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-600 transition-colors">
      <Icon className="text-brand-600 group-hover:text-white transition-colors" size={28} />
    </div>
    <h3 className="text-2xl font-bold text-slate-900 mb-4">{title}</h3>
    <p className="text-slate-600 leading-relaxed mb-6">
      {description}
    </p>
    <Link to="/get-a-demo" className="inline-flex items-center text-brand-600 font-bold hover:underline">
      Learn more <ArrowRight size={16} className="ml-2" />
    </Link>
  </motion.div>
);

const heroImages = [
  "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1440&q=35",
  "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1440&q=35",
  "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1440&q=35",
];

const Home = () => {
  const [activeHeroImage, setActiveHeroImage] = React.useState(0);
  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const interval = window.setInterval(() => {
      setActiveHeroImage((current) => (current + 1) % heroImages.length);
    }, 6500);

    return () => window.clearInterval(interval);
  }, []);

  const services = [
    {
      id: "web-development",
      href: "/website-development",
      icon: Globe,
      title: "Website Development",
      description:
        "We design and develop modern, responsive websites that help businesses establish a strong digital presence and grow online.",
    },
    {
      id: "digital-marketing",
      href: "/digital-marketing",
      icon: Target,
      title: "Digital Marketing",
      description:
        "We help brands reach the right audience, strengthen their online visibility and turn digital attention into business opportunities.",
    },
    {
      id: "human-resources",
      href: "/human-resources",
      icon: Briefcase,
      title: "Human Resources",
      description:
        "We support businesses with practical HR solutions, talent management and the people-focused processes needed to grow.",
    },
    {
      id: "video-production",
      href: "/video-content-creation",
      icon: Video,
      title: "Digital Video & Content Creation",
      description:
        "From professional video editing to AI-powered video creation, we help brands produce compelling content that communicates and connects.",
    },
  ];

  return (
    <>
      <section className="relative pt-36 pb-24 lg:pt-48 lg:pb-32 overflow-hidden bg-white">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative isolate">
            <div className="absolute left-1/2 -top-36 bottom-0 -z-10 w-screen -translate-x-1/2 overflow-hidden pointer-events-none lg:-top-48" aria-hidden="true">
              {heroImages.map((image, index) => (
                <div
                  key={image}
                  className={`absolute inset-0 scale-[1.03] bg-cover bg-center blur-[2px] transition-opacity duration-[1800ms] ${
                    index === activeHeroImage ? "opacity-100" : "opacity-0"
                  }`}
                  style={{ backgroundImage: `url("${image}")` }}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-r from-white/75 via-white/65 to-white/45" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/20 to-white" />
              <div className="absolute -top-40 -right-40 w-[550px] h-[550px] rounded-full bg-blue-100/60 blur-3xl" />
              <div className="absolute bottom-0 -left-40 w-[450px] h-[450px] rounded-full bg-orange-100/40 blur-3xl" />
            </div>

            <div className="relative max-w-4xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 mb-8">
                  <span className="w-2 h-2 rounded-full bg-orange-500" />
                  Technology. Creativity. Innovation.
                </span>

                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.08] text-slate-950 mb-8">
                  Empowering Businesses Through{" "}
                  <span className="text-blue-700">Technology,</span>{" "}
                  <span className="text-orange-500">Creativity</span> and
                  Innovation.
                </h1>

                <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl mb-10">
                  Your vision. Our digital expertise. We combine technology,
                  creative thinking and practical business solutions to help
                  ambitious brands build, connect and grow.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/get-a-demo"
                    className="inline-flex items-center justify-center gap-3 bg-blue-700 text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-800 transition-all shadow-lg shadow-blue-700/20"
                  >
                    Let's Work Together
                    <ArrowRight size={19} />
                  </Link>

                  <Link
                    to="/solutions"
                    className="inline-flex items-center justify-center gap-3 border border-slate-300 text-slate-800 px-8 py-4 rounded-full font-semibold hover:border-blue-600 hover:text-blue-700 transition-all"
                  >
                    Explore What We Do
                    <ChevronRight size={19} />
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20 pt-10 border-t border-slate-200">
            {[
              {
                title: "Digital Expertise",
                image: "photo-1516321318423-f06f85e504b3",
                alt: "Professional using digital tools on a laptop",
              },
              {
                title: "Creative Thinking",
                image: "photo-1523726491678-bf852e717f6a",
                alt: "Creative working session around a desk",
              },
              {
                title: "Business Solutions",
                image: "photo-1521737711867-e3b97375f902",
                alt: "Colleagues collaborating on a business project",
              },
              {
                title: "Global Ambition",
                image: "photo-1486406146926-c627a92ad1ab",
                alt: "Modern city buildings representing global business",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="group min-w-0 rounded-2xl transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-orange-500" />
                  <span className="text-sm font-semibold text-slate-700 sm:text-base">
                    {item.title}
                  </span>
                </div>
                <div className="aspect-[16/9] overflow-hidden rounded-2xl bg-slate-100 shadow-sm transition-shadow duration-300 group-hover:shadow-lg">
                  <img
                    src={`https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=720&q=35`}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="products" className="scroll-mt-24 py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
              What We Do
            </span>

            <h2 className="text-4xl md:text-5xl font-bold text-slate-950 mt-4 mb-6">
              The expertise to move your business forward.
            </h2>

            <p className="text-lg text-slate-600 leading-relaxed">
              We bring together digital capabilities and creative services
              to help businesses solve problems, build stronger brands and
              pursue new opportunities.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service, index) => {
              return (
                <motion.div
                  key={service.title}
                  id={service.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white p-8 md:p-10 rounded-3xl border border-slate-200 hover:border-blue-200 hover:shadow-xl transition-all group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center mb-7 group-hover:bg-blue-700 transition-colors">
                    <service.icon
                      size={27}
                      className="text-blue-700 group-hover:text-white transition-colors"
                    />
                  </div>

                  <h3 className="text-2xl font-bold text-slate-950 mb-4">
                    <Link
                      to={service.href}
                      className="transition-colors hover:text-blue-700"
                    >
                      {service.title}
                    </Link>
                  </h3>

                  <p className="text-slate-600 leading-relaxed mb-7">
                    {service.description}
                  </p>

                  <Link
                    to={service.href}
                    className="inline-flex items-center gap-2 text-blue-700 font-semibold hover:text-orange-600 transition-colors"
                  >
                    Explore service
                    <ArrowRight size={17} />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-950 rounded-[2rem] p-10 md:p-16 lg:p-20 relative overflow-hidden">
            <div className="absolute -top-32 -right-20 w-96 h-96 rounded-full bg-blue-700/30 blur-3xl" />
            <div className="absolute -bottom-40 -left-20 w-96 h-96 rounded-full bg-orange-500/20 blur-3xl" />

            <div className="relative max-w-3xl">
              <span className="text-orange-400 text-sm font-bold uppercase tracking-[0.2em]">
                Your Next Chapter Starts Here
              </span>

              <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mt-5 mb-7">
                Have a vision? Let's turn it into something remarkable.
              </h2>

              <p className="text-lg text-slate-300 leading-relaxed mb-10">
                Whether you're building a brand, improving your digital
                presence or looking for creative and business support,
                Novaelp is ready to work with you.
              </p>

              <Link
                to="/get-a-demo"
                className="inline-flex items-center gap-3 bg-orange-500 text-white px-8 py-4 rounded-full font-semibold hover:bg-orange-600 transition-all"
              >
                Start a Conversation
                <ArrowRight size={19} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

const websiteSolutions = [
  {
    title: "Websites for Schools",
    description:
      "Give schools a clear, welcoming online home for families, learners, staff, and the wider community.",
    image: "photo-1509062522246-3755977927d7",
    alt: "Teacher leading a lesson in a bright classroom",
  },
  {
    title: "Websites for NGOs",
    description:
      "Explain your mission, share your impact, and make it easier for supporters and communities to connect with your work.",
    image: "photo-1559027615-cd4628902d4a",
    alt: "Volunteers working together on a community project",
  },
  {
    title: "Websites for Startups",
    description:
      "Build a confident digital foundation for your idea, with room for your brand and business to grow.",
    image: "photo-1521737711867-e3b97375f902",
    alt: "Startup team collaborating around a laptop",
  },
  {
    title: "eCommerce Websites",
    description:
      "Showcase products, guide customers through your catalogue, and create a smooth online shopping experience.",
    image: "photo-1556742049-0cfed4f6a45d",
    alt: "Customer making an online retail payment",
  },
  {
    title: "Website Rebranding",
    description:
      "Refresh an outdated website so its visual identity, content, and user experience better reflect your organization today.",
    image: "photo-1558655146-d09347e92766",
    alt: "Designer reviewing a collection of brand identity materials",
  },
  {
    title: "Personal Portfolio Websites",
    description:
      "Bring your work, experience, and story together in a polished portfolio built to support your next opportunity.",
    image: "photo-1500648767791-00dcc994a43e",
    alt: "Creative professional portrait for a personal portfolio",
  },
  {
    title: "Websites for Teachers",
    description:
      "Create a dedicated space for your teaching profile, learning resources, classes, and professional work.",
    image: "photo-1580894732444-8ecded7900cd",
    alt: "Educator preparing digital learning materials",
  },
  {
    title: "Enterprise Websites",
    description:
      "Organize complex services and information in a professional web experience for customers, teams, and partners.",
    image: "photo-1497366811353-6870744d04b2",
    alt: "Modern office space for a growing enterprise",
  },
  {
    title: "White-Label Websites",
    description:
      "Offer website solutions under your own brand, with Novaelp supporting the design and development behind the scenes.",
    image: "photo-1553877522-43269d4ea984",
    alt: "Digital team planning a website project together",
  },
];

const WebsiteDevelopment = () => (
  <div className="pt-20">
    <section className="relative isolate overflow-hidden bg-slate-950 py-24 text-white md:py-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-700/40 via-slate-950 to-slate-950" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
            Website Development
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            A website built for what comes next.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 md:text-xl">
            From a first online presence to a full digital storefront, we design
            and develop thoughtful websites around your goals, your audience,
            and the way your organization works.
          </p>
          <Link
            to="/get-a-demo"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-blue-600 px-7 py-4 font-semibold text-white transition-colors hover:bg-blue-500"
          >
            Discuss a Website Project
            <ArrowRight size={19} />
          </Link>
        </div>
      </div>
    </section>

    <section className="bg-slate-50 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-3xl md:mb-16">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
            Website Solutions
          </span>
          <h2 className="mt-4 text-3xl font-bold text-slate-950 sm:text-4xl">
            The right website for the work you do.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            Every organization has a different story to tell. Explore the
            website solutions we can shape around yours.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {websiteSolutions.map((solution, index) => (
            <motion.article
              key={solution.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (index % 3) * 0.08 }}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="aspect-[16/10] overflow-hidden bg-slate-200">
                <img
                  src={`https://images.unsplash.com/${solution.image}?auto=format&fit=crop&w=900&q=60`}
                  alt={solution.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-7">
                <h3 className="text-xl font-bold text-slate-950">
                  {solution.title}
                </h3>
                <p className="mt-3 leading-relaxed text-slate-600">
                  {solution.description}
                </p>
                <Link
                  to="/get-a-demo"
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-700 transition-colors hover:text-orange-600"
                >
                  Discuss your project
                  <ArrowRight size={17} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>

    <section className="bg-white py-20">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-950 sm:text-4xl">
          Have a website in mind?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">
          Tell us what you want to build or improve. We’ll help you find a
          practical place to start.
        </p>
        <Link
          to="/get-a-demo"
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-blue-700 px-8 py-4 font-semibold text-white shadow-lg shadow-blue-700/20 transition-colors hover:bg-blue-800"
        >
          Start a Conversation
          <ArrowRight size={19} />
        </Link>
      </div>
    </section>
  </div>
);

const digitalMarketingSolutions = [
  {
    title: "Social Media Management",
    description:
      "Keep your brand active and consistent with planned content, regular publishing, community engagement, and performance reviews.",
    image: "photo-1611162617474-5b21e879e113",
    alt: "Social media apps displayed on a smartphone",
  },
  {
    title: "Digital Advertising",
    description:
      "Plan and manage paid campaigns that put relevant offers in front of defined audiences, with clear goals and measurable results.",
    image: "photo-1533750349088-cd871a92f312",
    alt: "Digital advertising campaign concepts displayed on a screen",
  },
  {
    title: "Visibility & Branding",
    description:
      "Build a more recognizable and discoverable presence by aligning your brand identity, messaging, and digital channels.",
    image: "photo-1558655146-d09347e92766",
    alt: "Brand identity materials arranged for a design project",
  },
  {
    title: "Digital Content Creation for Marketing",
    description:
      "Create useful, platform-ready campaign content—from visuals and copy to short-form promotional video—that gives your marketing a consistent voice.",
    image: "photo-1542744094-3a31f272c490",
    alt: "Creative team collaborating on marketing content",
  },
];

const DigitalMarketing = () => (
  <div className="pt-20">
    <section className="relative isolate overflow-hidden bg-slate-950 py-24 text-white md:py-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-700/40 via-slate-950 to-slate-950" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
            Digital Marketing
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            Make your brand easier to find and remember.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 md:text-xl">
            We bring strategy, campaigns, and creative content together to help
            your organization connect with the right people and build a
            consistent digital presence.
          </p>
          <Link
            to="/get-a-demo"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-blue-600 px-7 py-4 font-semibold text-white transition-colors hover:bg-blue-500"
          >
            Discuss a Marketing Project
            <ArrowRight size={19} />
          </Link>
        </div>
      </div>
    </section>

    <section className="bg-slate-50 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-3xl md:mb-16">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
            Marketing Solutions
          </span>
          <h2 className="mt-4 text-3xl font-bold text-slate-950 sm:text-4xl">
            Practical support for every part of your digital presence.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            From day-to-day social channels to paid campaigns and brand
            content, choose the support that fits your goals.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {digitalMarketingSolutions.map((solution, index) => (
            <motion.article
              key={solution.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (index % 2) * 0.08 }}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="aspect-[16/10] overflow-hidden bg-slate-200">
                <img
                  src={`https://images.unsplash.com/${solution.image}?auto=format&fit=crop&w=900&q=60`}
                  alt={solution.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-7">
                <h3 className="text-xl font-bold text-slate-950">
                  {solution.title}
                </h3>
                <p className="mt-3 leading-relaxed text-slate-600">
                  {solution.description}
                </p>
                <Link
                  to="/get-a-demo"
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-700 transition-colors hover:text-orange-600"
                >
                  Discuss your project
                  <ArrowRight size={17} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>

    <section className="bg-white py-20">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-950 sm:text-4xl">
          Ready to strengthen your digital presence?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">
          Tell us what you want to achieve and we’ll help you explore a
          marketing approach that fits.
        </p>
        <Link
          to="/get-a-demo"
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-blue-700 px-8 py-4 font-semibold text-white shadow-lg shadow-blue-700/20 transition-colors hover:bg-blue-800"
        >
          Start a Conversation
          <ArrowRight size={19} />
        </Link>
      </div>
    </section>
  </div>
);

const humanResourcesSolutions = [
  {
    title: "Recruitment of Staff",
    description:
      "Get support defining roles, finding suitable candidates, and coordinating a thoughtful recruitment process for your team.",
    image: "photo-1521737711867-e3b97375f902",
    alt: "Colleagues meeting and collaborating in an office",
  },
  {
    title: "Staff Training",
    description:
      "Equip your people with practical learning and development that strengthens the skills they use in their roles.",
    image: "photo-1524178232363-1fb2b075b655",
    alt: "Facilitator leading a staff training session",
  },
  {
    title: "Data Entry",
    description:
      "Keep records organized with dependable data entry support for business information, documents, and day-to-day operations.",
    image: "photo-1454165804606-c3d57bc86b40",
    alt: "Professional organizing business records at a desk",
  },
  {
    title: "Data Analytics",
    description:
      "Make business information easier to understand through structured analysis, clear reporting, and useful insights.",
    image: "photo-1551288049-bebda4e38f71",
    alt: "Business analytics dashboard with charts and metrics",
  },
];

const HumanResources = () => (
  <div className="pt-20">
    <section className="relative isolate overflow-hidden bg-slate-950 py-24 text-white md:py-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-700/40 via-slate-950 to-slate-950" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
            Human Resources
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            Support your people. Strengthen your operations.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 md:text-xl">
            From finding and developing talent to organizing information and
            making sense of business data, get practical support for the work
            that helps your organization move forward.
          </p>
          <Link
            to="/get-a-demo"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-blue-600 px-7 py-4 font-semibold text-white transition-colors hover:bg-blue-500"
          >
            Discuss Your Team's Needs
            <ArrowRight size={19} />
          </Link>
        </div>
      </div>
    </section>

    <section className="bg-slate-50 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-3xl md:mb-16">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
            People & Data Services
          </span>
          <h2 className="mt-4 text-3xl font-bold text-slate-950 sm:text-4xl">
            Practical support for the people and information behind your work.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            Explore focused services for building capable teams, maintaining
            organized records, and using data to guide decisions.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {humanResourcesSolutions.map((solution, index) => (
            <motion.article
              key={solution.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (index % 2) * 0.08 }}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="aspect-[16/10] overflow-hidden bg-slate-200">
                <img
                  src={`https://images.unsplash.com/${solution.image}?auto=format&fit=crop&w=900&q=60`}
                  alt={solution.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-7">
                <h3 className="text-xl font-bold text-slate-950">
                  {solution.title}
                </h3>
                <p className="mt-3 leading-relaxed text-slate-600">
                  {solution.description}
                </p>
                <Link
                  to="/get-a-demo"
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-700 transition-colors hover:text-orange-600"
                >
                  Discuss your needs
                  <ArrowRight size={17} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>

    <section className="bg-white py-20">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-950 sm:text-4xl">
          Looking for practical team or data support?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">
          Tell us what your organization needs, and we’ll help you explore the
          right next step.
        </p>
        <Link
          to="/get-a-demo"
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-blue-700 px-8 py-4 font-semibold text-white shadow-lg shadow-blue-700/20 transition-colors hover:bg-blue-800"
        >
          Start a Conversation
          <ArrowRight size={19} />
        </Link>
      </div>
    </section>
  </div>
);

const videoContentSolutions = [
  {
    title: "School & Curriculum Videos",
    description:
      "Make lessons easier to follow with clear, engaging videos shaped around curriculum goals and the needs of learners.",
    video:
      "https://videos.pexels.com/video-files/8342931/8342931-uhd_2160_3840_25fps.mp4",
    poster:
      "https://images.pexels.com/videos/8342931/pexels-photo-8342931.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=800",
  },
  {
    title: "Advertisement Videos",
    description:
      "Introduce products and services with concise promotional videos designed for digital campaigns and social platforms.",
    video:
      "https://videos.pexels.com/video-files/7423509/7423509-uhd_2160_3840_30fps.mp4",
    poster:
      "https://images.pexels.com/videos/7423509/beautiful-business-contemporary-corporate-7423509.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=800",
  },
  {
    title: "Story-led Video Production",
    description:
      "Bring people, communities, and ideas to the screen through thoughtful stories with a strong sense of place.",
    video:
      "https://videos.pexels.com/video-files/6193112/6193112-hd_1080_1920_30fps.mp4",
    poster:
      "https://images.pexels.com/videos/6193112/pexels-photo-6193112.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=800",
  },
  {
    title: "AI-Powered Video & Motion Graphics",
    description:
      "Use AI-assisted visuals and motion design to explain ideas, add energy to campaigns, and create polished digital content.",
    video:
      "https://videos.pexels.com/video-files/36382300/15429436_1920_1080_30fps.mp4",
    poster:
      "https://images.pexels.com/videos/36382300/pexels-photo-36382300.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=800",
  },
  {
    title: "Nature & Documentary Videos",
    description:
      "Capture landscapes, wildlife, and environmental stories for documentaries, educational content, and campaigns.",
    video:
      "https://videos.pexels.com/video-files/5214219/5214219-sd_640_360_25fps.mp4",
    poster:
      "https://images.pexels.com/videos/5214219/africa-african-wildlife-animals-in-the-wild-giraffe-5214219.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=800",
  },
];

const VideoPreview = ({
  solution,
}: {
  solution: (typeof videoContentSolutions)[number];
}) => {
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [playbackError, setPlaybackError] = React.useState("");

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (!video.paused) {
      video.pause();
      return;
    }

    video.currentTime = 0;
    setProgress(0);
    setPlaybackError("");
    void video.play().catch(() => {
      setPlaybackError("This preview could not be played. Please try again.");
    });
  };

  return (
    <div className="relative aspect-video overflow-hidden bg-slate-200">
      <video
        ref={videoRef}
        aria-hidden="true"
        className="h-full w-full object-cover"
        muted
        playsInline
        preload="none"
        poster={solution.poster}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={(event) => {
          const video = event.currentTarget;
          if (video.currentTime >= 3) {
            video.pause();
            video.currentTime = 0;
            setProgress(0);
          } else {
            setProgress((video.currentTime / 3) * 100);
          }
        }}
        onEnded={() => setIsPlaying(false)}
        onError={() => setPlaybackError("This preview could not be loaded. Please try again.")}
      >
        <source src={solution.video} type="video/mp4" />
      </video>
      <button
        type="button"
        aria-label={`${isPlaying ? "Pause" : "Play"} 3-second ${solution.title} preview`}
        aria-pressed={isPlaying}
        onClick={togglePlayback}
        className="absolute inset-0 flex items-center justify-center bg-slate-950/10 text-white transition-colors hover:bg-slate-950/25 focus-visible:outline focus-visible:outline-4 focus-visible:outline-blue-500"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-blue-700 shadow-lg">
          {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
        </span>
      </button>
      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-slate-950/75 px-3 py-1 text-xs font-semibold text-white">
        3-second preview
      </span>
      <div className="pointer-events-none absolute bottom-0 left-0 h-1 w-full bg-white/30">
        <div
          className="h-full bg-blue-600 transition-[width]"
          style={{ width: `${progress}%` }}
        />
      </div>
      {playbackError && (
        <p role="status" className="absolute inset-x-3 bottom-4 rounded-lg bg-slate-950/85 px-3 py-2 text-sm text-white">
          {playbackError}
        </p>
      )}
    </div>
  );
};

const VideoContentCreation = () => (
  <div className="pt-20">
    <section className="relative isolate overflow-hidden bg-slate-950 py-24 text-white md:py-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-700/40 via-slate-950 to-slate-950" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
            Digital Video & Content Creation
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            Stories, campaigns, and ideas — brought to life.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 md:text-xl">
            From learning and advertising to documentary storytelling, we help
            organizations create video content that informs, connects, and
            moves people.
          </p>
          <Link
            to="/get-a-demo"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-blue-600 px-7 py-4 font-semibold text-white transition-colors hover:bg-blue-500"
          >
            Discuss a Video Project
            <ArrowRight size={19} />
          </Link>
        </div>
      </div>
    </section>

    <section className="bg-slate-50 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-3xl md:mb-16">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
            Video & Content Solutions
          </span>
          <h2 className="mt-4 text-3xl font-bold text-slate-950 sm:text-4xl">
            The right format for every story.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            Explore examples of the video formats we can create for learning,
            marketing, and meaningful storytelling.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {videoContentSolutions.map((solution, index) => (
            <motion.article
              key={solution.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (index % 3) * 0.08 }}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <VideoPreview solution={solution} />
              <div className="p-7">
                <h3 className="text-xl font-bold text-slate-950">
                  {solution.title}
                </h3>
                <p className="mt-3 leading-relaxed text-slate-600">
                  {solution.description}
                </p>
                <Link
                  to="/get-a-demo"
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-700 transition-colors hover:text-orange-600"
                >
                  Discuss your needs
                  <ArrowRight size={17} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
        <p className="mt-8 text-sm text-slate-500">
          Sample footage via{" "}
          <a
            href="https://www.pexels.com/license/"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-blue-700 underline underline-offset-2 hover:text-orange-600"
          >
            Pexels
          </a>
          . These clips are illustrative examples, not Novaelp client work.
        </p>
      </div>
    </section>
  </div>
);

const Solutions = () => {
  const offerings = [
    {
      icon: Video,
      title: "Video Content",
      description: "High-quality, curriculum-aligned video content designed to engage students and simplify complex educational topics. Our production team ensures every frame serves a pedagogical purpose.",
      features: ["4K Resolution", "Curriculum Aligned", "Expert Presenters", "Interactive Overlays"]
    },
    {
      icon: FileText,
      title: "Digital Materials",
      description: "Comprehensive digital resources including interactive worksheets, e-books, and assessments that provide immediate feedback to students and data to teachers.",
      features: ["Interactive PDF/Web", "Auto-grading", "Cross-platform", "LMS Compatible"]
    },
    {
      icon: GraduationCap,
      title: "Library Educational Materials",
      description: "A vast repository of reference materials, research guides, and supplementary resources that turn any school library into a modern digital research hub.",
      features: ["Searchable Database", "Citation Tools", "Multi-language Support", "Offline Access"]
    },
    {
      icon: Accessibility,
      title: "Digital Products for Special Needs",
      description: "Specially designed digital tools and content that cater to diverse learning requirements, ensuring every student has equal access to high-quality education.",
      features: ["Screen Reader Ready", "High Contrast Modes", "Simplified UI", "Alternative Inputs"]
    },
    {
      icon: MonitorPlay,
      title: "Pre-Recorded Video Lessons",
      description: "Ready-to-use video lessons covering core subjects. Perfect for flipped classrooms, substitute teaching, or student self-paced learning.",
      features: ["Subject Mastery", "Step-by-step Guides", "Downloadable Notes", "Quiz Integration"]
    }
  ];
  const audiences = [
    {
      id: "edtech-companies",
      title: "EdTech Companies",
      description:
        "Digital products, video content, web development, and marketing support for education technology businesses.",
    },
    {
      id: "institutions",
      title: "Institutions",
      description:
        "Digital learning resources and technology that help schools and institutions engage learners and support staff.",
    },
    {
      id: "ngos",
      title: "NGOs",
      description:
        "Digital content and platforms that help organizations extend educational programs to more communities.",
    },
    {
      id: "enterprise-startups",
      title: "Enterprise & Startups",
      description:
        "Web development, digital marketing, and people-focused support to help businesses operate and grow.",
    },
    {
      id: "other-organizations",
      title: "Other Organizations",
      description:
        "Flexible digital and business services tailored to organizations with needs beyond these sectors.",
    },
  ];

  return (
    <div className="pt-32 pb-20">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center max-w-3xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold text-slate-900 mb-6"
          >
            Our <span className="text-brand-600">Solutions</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-600"
          >
            Empowering educators with world-class digital tools and content designed for the modern classroom.
          </motion.p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {offerings.map((item, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}
          >
            <div className="flex-1">
              <div className="w-16 h-16 bg-brand-100 rounded-2xl flex items-center justify-center mb-6">
                <item.icon className="text-brand-600" size={32} />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">{item.title}</h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                {item.description}
              </p>
              <div className="grid grid-cols-2 gap-4">
                {item.features.map((feature, fIndex) => (
                  <div key={fIndex} className="flex items-center space-x-2">
                    <CircleCheck className="text-brand-500" size={18} />
                    <span className="text-sm font-medium text-slate-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 w-full">
              <div className="aspect-video bg-slate-100 rounded-[2rem] overflow-hidden shadow-xl border border-slate-200 relative group">
                <img 
                  src={`https://picsum.photos/seed/${item.title.replace(/\s/g, '')}/800/450`} 
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-900/10 group-hover:bg-transparent transition-colors" />
              </div>
            </div>
          </motion.div>
        ))}
      </section>

      <section
        id="solution-audiences"
        className="scroll-mt-24 py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-3xl">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-brand-600">
              Who We Serve
            </span>
            <h2 className="mt-4 text-4xl font-bold text-slate-900">
              Solutions for your organization
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {audiences.map((audience) => (
              <article
                id={audience.id}
                key={audience.id}
                className="scroll-mt-28 rounded-3xl border border-slate-100 bg-white p-8 shadow-sm"
              >
                <h3 className="mb-4 text-2xl font-bold text-slate-900">
                  {audience.title}
                </h3>
                <p className="mb-6 leading-relaxed text-slate-600">
                  {audience.description}
                </p>
                <Link
                  to="/get-a-demo"
                  className="inline-flex items-center font-bold text-brand-600 hover:underline"
                >
                  Discuss your needs <ArrowRight size={16} className="ml-2" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Centered Get A Demo Button */}
      <section className="py-24 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <Link to="/get-a-demo" className="bg-brand-600 text-white px-12 py-6 rounded-full text-xl font-bold hover:bg-brand-700 transition-all shadow-2xl hover:shadow-brand-200 active:scale-95 inline-block">
            Get A Demo
          </Link>
          <p className="mt-6 text-slate-500 font-medium">Experience the Novaelp difference today.</p>
        </motion.div>
      </section>
    </div>
  );
};

const About = () => {
  const services = [
    {
      icon: Video,
      title: "Video Production",
      description: "Professional cinematic content for educational and corporate needs."
    },
    {
      icon: BookOpen,
      title: "Digital Products",
      description: "Interactive learning materials and curriculum-aligned digital resources."
    },
    {
      icon: Globe,
      title: "Website Development",
      description: "Custom, high-performance web solutions tailored for schools and businesses."
    },
    {
      icon: Briefcase,
      title: "Human Resources",
      description: "Strategic HR management and talent acquisition for the educational sector."
    },
    {
      icon: FileCheck,
      title: "Business Registration",
      description: "Streamlined legal and administrative support for new educational ventures."
    }
  ];

  return (
    <div className="pt-32 pb-20">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-5xl font-bold text-slate-900 mb-8">
              Innovating Education, <span className="text-brand-600">Empowering</span> Futures.
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed mb-8">
              Novaelp is a multifaceted educational technology and business solutions firm. We started with a simple goal: to make high-quality education accessible through digital innovation. Today, we've grown into a comprehensive partner for schools and businesses alike.
            </p>
            <div className="flex items-center space-x-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img 
                    key={i}
                    className="w-12 h-12 rounded-full border-4 border-white object-cover"
                    src={`https://i.pravatar.cc/150?u=${i}`}
                    alt="Team member"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <p className="text-sm font-semibold text-slate-700">Join our community of 500+ partners</p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="rounded-[3rem] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1200" 
                alt="Novaelp Team"
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-3xl shadow-xl border border-slate-100 hidden md:block">
              <p className="text-3xl font-bold text-brand-600 mb-1">10+</p>
              <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">Years of Excellence</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-slate-50 py-24 mb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-12 rounded-[2.5rem] shadow-sm border border-slate-100"
            >
              <div className="w-16 h-16 bg-brand-50 rounded-2xl flex items-center justify-center mb-8">
                <Target className="text-brand-600" size={32} />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Vision</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                To be the global leader in educational transformation, where every student has access to immersive, high-quality digital learning experiences that prepare them for the challenges of the 21st century.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-brand-600 p-12 rounded-[2.5rem] shadow-xl text-white"
            >
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-8">
                <Rocket className="text-white" size={32} />
              </div>
              <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
              <p className="text-lg text-brand-50 leading-relaxed">
                To empower schools and businesses by providing innovative digital content, professional development, and strategic business solutions that drive growth, efficiency, and excellence in education.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Expanded Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">Beyond Digital Content</h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Novaelp provides a holistic ecosystem of services to support your institution's growth and operational success.
          </p>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all text-center group"
            >
              <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-600 transition-colors">
                <service.icon className="text-brand-600 group-hover:text-white transition-colors" size={24} />
              </div>
              <h3 className="font-bold text-slate-900 mb-2">{service.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Values Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-900 rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-8">Why Choose Novaelp?</h2>
              <div className="space-y-6">
                {[
                  { title: "Pedagogical Excellence", desc: "Every product is vetted by educational experts." },
                  { title: "End-to-End Support", desc: "From registration to daily digital operations." },
                  { title: "Cutting-edge Tech", desc: "We use the latest tools to keep you ahead." }
                ].map((value, i) => (
                  <div key={i} className="flex items-start space-x-4">
                    <div className="bg-brand-500/20 p-2 rounded-lg mt-1">
                      <ShieldCheck className="text-brand-300" size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">{value.title}</h4>
                      <p className="text-brand-200 text-sm">{value.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-white/5 rounded-full absolute inset-0 animate-pulse" />
              <img 
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800" 
                alt="Collaboration"
                className="rounded-3xl relative z-10 shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const Blog = () => {
  const [newsletterStatus, setNewsletterStatus] = React.useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleNewsletterSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (newsletterStatus === "submitting") return;
    setNewsletterStatus("submitting");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const email = String(formData.get("email") ?? "");

    try {
      const response = await fetch("/api/newsletter-subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setNewsletterStatus("success");
      form.reset();
    } catch (error) {
      console.error("Failed to subscribe to newsletter:", error);
      setNewsletterStatus("error");
    }
  };
  const posts = [
    {
      title: "Digital Education Taking Over: Why Schools Must Adapt Now",
      excerpt: "The landscape of education is shifting rapidly. Discover why digital-first strategies are no longer optional for modern institutions.",
      date: "May 15, 2026",
      category: "Trends",
      image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=800",
      content: `
        Digital education is no longer a futuristic concept; it is the current reality. As technology continues to evolve, the traditional classroom model is being augmented—and in some cases, replaced—by digital-first strategies. 

        ### Why the Shift?
        The primary driver behind this takeover is accessibility. Digital platforms allow students to learn at their own pace, revisit complex topics through video instruction, and access a world of resources that were previously gated by geography or cost.

        ### Benefits for Schools
        For institutions, adopting digital education tools like those provided by Novaelp means:
        - **Scalability**: Reach more students without increasing physical infrastructure.
        - **Data-Driven Insights**: Track student progress in real-time through interactive materials.
        - **Engagement**: Multimedia content resonates more deeply with Gen Z and Gen Alpha learners.

        The transition might seem daunting, but with the right partners, schools can navigate this change seamlessly, ensuring they remain relevant and effective in a digital-first world.
      `
    },
    {
      title: "You Too Can Start an Online School: A Step-by-Step Guide",
      excerpt: "From business registration to content creation, learn how Novaelp can help you launch your own digital academy.",
      date: "May 22, 2026",
      category: "Entrepreneurship",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800",
      content: `
        The barriers to entry for starting an educational institution have never been lower. With the rise of e-learning, anyone with expertise and a passion for teaching can launch an online school.

        ### 1. Define Your Niche
        Success starts with specialization. Whether it's K-12 tutoring, professional certification, or creative arts, identifying a specific need is crucial.

        ### 2. Legal and Administrative Setup
        This is where many stumble. Novaelp offers **Business Registration** and **Human Resources** support to ensure your academy is built on a solid legal foundation from day one.

        ### 3. Content is King
        To stand out, you need premium content. Our **Video Production** and **Digital Materials** teams can help you create a curriculum that rivals established universities.

        ### 4. Choose Your Platform
        A custom website or a specialized LMS? Novaelp's **Website Development** team can build a high-performance platform tailored to your brand.

        Starting an online school is a journey of innovation. With Novaelp as your partner, you have access to the tools and expertise needed to turn your vision into a thriving digital reality.
      `
    }
  ];

  return (
    <div className="pt-32 pb-20">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold text-slate-900 mb-6"
        >
          Novaelp <span className="text-brand-600">Blog</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl text-slate-600 max-w-2xl mx-auto"
        >
          Insights, trends, and guides for the future of digital education.
        </motion.p>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12">
          {posts.map((post, index) => (
            <motion.article 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all flex flex-col"
            >
              <div className="aspect-video relative overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6">
                  <span className="bg-brand-600 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                    {post.category}
                  </span>
                </div>
              </div>
              <div className="p-10 flex-1 flex flex-col">
                <div className="flex items-center text-slate-400 text-sm mb-4">
                  <span>{post.date}</span>
                  <span className="mx-2">•</span>
                  <span>5 min read</span>
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-6 leading-tight">
                  {post.title}
                </h2>
                <p className="text-slate-600 mb-8 leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="mt-auto">
                  <Link 
                    to={post.title.includes("Digital Education") ? "/blog/digital-education-taking-over" : post.title.includes("Online School") ? "/blog/start-an-online-school" : "#"} 
                    className="text-brand-600 font-bold flex items-center hover:underline group"
                  >
                    Read Full Article
                    <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Get Novaelp Insights in Your Inbox</h2>
            <p className="text-brand-200 mb-10 max-w-xl mx-auto">
              Subscribe for practical tips on instructional videos, digital learning materials, and custom educational content.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={handleNewsletterSubmit}>
              <input 
                type="email" 
                name="email"
                required
                placeholder="Enter your work email" 
                className="flex-1 bg-white/10 border border-white/20 rounded-full px-6 py-4 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
              <button
                type="submit"
                disabled={newsletterStatus === "submitting"}
                className="bg-brand-600 text-white px-8 py-4 rounded-full font-bold hover:bg-brand-700 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {newsletterStatus === "submitting" ? "Subscribing..." : "Subscribe"}
              </button>
            </form>
            {newsletterStatus === "success" && (
              <p className="mt-4 text-sm text-emerald-300">
                You&apos;re subscribed. We&apos;ll send occasional updates, not spam.
              </p>
            )}
            {newsletterStatus === "error" && (
              <p className="mt-4 text-sm text-red-300">
                Something went wrong. Please try again in a moment.
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

const BlogPost = () => {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/blog" className="inline-flex items-center text-brand-600 font-bold mb-12 hover:underline group">
          <ArrowLeft size={18} className="mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Blog
        </Link>

        <article className="prose prose-slate lg:prose-xl max-w-none">
          <header className="mb-16">
            <div className="flex items-center space-x-4 mb-6">
              <span className="bg-brand-600 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                Trends
              </span>
              <span className="text-slate-400 text-sm">May 15, 2026 • 12 min read</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight mb-8">
              Digital Education Taking Over: Why Schools Must Adapt Now
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed italic">
              The landscape of education is shifting rapidly. Discover why digital-first strategies are no longer optional for modern institutions.
            </p>
          </header>

          <img 
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=1200" 
            alt="Digital Classroom" 
            className="w-full h-auto rounded-[3rem] shadow-2xl mb-16"
            referrerPolicy="no-referrer"
          />

          <div className="space-y-8 text-slate-700 leading-relaxed text-lg">
            <h2 className="text-3xl font-bold text-slate-900">The Unstoppable Rise of the Digital Classroom</h2>
            <p>
              For decades, the traditional classroom remained largely unchanged. A teacher at the front, rows of desks, and physical textbooks were the hallmarks of education. However, the last few years have accelerated a transformation that was already underway. Digital education is no longer a supplementary tool; it is becoming the backbone of modern learning.
            </p>
            <p>
              The integration of technology into education—often referred to as EdTech—has moved beyond simple computer labs. Today, it encompasses everything from AI-driven personalized learning platforms to immersive virtual reality experiences that bring history and science to life.
            </p>

            <h3 className="text-2xl font-bold text-slate-900">1. Breaking the Barriers of Accessibility</h3>
            <p>
              One of the most significant advantages of digital education is its ability to democratize learning. In the past, high-quality educational resources were often restricted to elite institutions or specific geographic locations. Digital platforms have shattered these walls.
            </p>
            <p>
              With a stable internet connection, a student in a rural village can access the same world-class lectures and materials as a student in a major metropolitan hub. This shift is not just about convenience; it's about equity. By providing digital materials and pre-recorded video lessons, schools can ensure that every student has the resources they need to succeed, regardless of their circumstances.
            </p>

            <h4 className="text-xl font-bold text-slate-900">The Power of Asynchronous Learning</h4>
            <p>
              Asynchronous learning—where students engage with content at their own pace—is a game-changer. Digital education allows for the "flipped classroom" model, where students watch instructional videos at home and use classroom time for active discussion and problem-solving. This approach respects individual learning speeds and reduces the pressure on students who may need more time to grasp complex concepts.
            </p>

            <img 
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1200" 
              alt="Student using tablet" 
              className="w-full h-auto rounded-[3rem] shadow-xl my-16"
              referrerPolicy="no-referrer"
            />

            <h2 className="text-3xl font-bold text-slate-900">2. Enhancing Engagement Through Multimedia</h2>
            <p>
              Today's students are digital natives. They have grown up in a world of instant information and high-quality multimedia content. Expecting them to remain engaged with static textbooks for hours on end is increasingly unrealistic.
            </p>
            <p>
              Digital education leverages the power of video, animation, and interactivity to capture and hold student attention. Professional video content, like that produced by Novaelp, simplifies complex educational topics through visual storytelling. When a student can see a biological process in 3D animation or watch a historical event reconstructed through cinematic video, their retention and understanding improve significantly.
            </p>

            <h3 className="text-2xl font-bold text-slate-900">3. Data-Driven Insights for Educators</h3>
            <p>
              In a traditional setting, a teacher might only realize a student is struggling after a failed exam. Digital platforms provide real-time data that allows for immediate intervention.
            </p>
            <p>
              Interactive worksheets and digital assessments can track exactly where a student is spending their time, which questions they are getting wrong, and where their strengths lie. This data empowers teachers to become facilitators of learning, providing targeted support where it's needed most.
            </p>

            <h2 className="text-3xl font-bold text-slate-900">4. Preparing Students for a Digital Workforce</h2>
            <p>
              The ultimate goal of education is to prepare students for life beyond the classroom. The modern workforce is almost entirely digital. By integrating digital tools into the curriculum now, schools are teaching students essential skills like digital literacy, online collaboration, and technical problem-solving.
            </p>
            <p>
              Adaptability is the most valuable skill in the 21st century. Schools that fail to adapt to digital education are, in effect, failing to prepare their students for the reality of the modern world.
            </p>

            <h2 className="text-3xl font-bold text-slate-900">Conclusion: The Path Forward</h2>
            <p>
              The takeover of digital education is not a threat to teachers; it is an evolution of their role. Technology is a powerful ally that can handle the repetitive tasks of information delivery, freeing up educators to focus on mentorship, critical thinking, and emotional support.
            </p>
            <p>
              At Novaelp, we believe that the future of education is a blend of human expertise and digital innovation. Schools that embrace this change today will be the leaders of tomorrow. The question is no longer *if* schools should adapt, but how quickly they can do so to ensure no student is left behind in the digital age.
            </p>

            <div className="bg-brand-50 p-12 rounded-[3rem] mt-16 border border-brand-100">
              <h3 className="text-2xl font-bold text-brand-900 mb-4">Ready to Start Your Digital Transformation?</h3>
              <p className="text-brand-700 mb-8">
                Novaelp provides the professional video content, digital materials, and technical expertise you need to modernize your institution.
              </p>
              <Link to="/get-a-demo" className="bg-brand-600 text-white px-8 py-4 rounded-full font-bold hover:bg-brand-700 transition-all inline-block">
                Request a Demo Today
              </Link>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};

const BlogPostEntrepreneurship = () => {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/blog" className="inline-flex items-center text-brand-600 font-bold mb-12 hover:underline group">
          <ArrowLeft size={18} className="mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Blog
        </Link>

        <article className="prose prose-slate lg:prose-xl max-w-none">
          <header className="mb-16">
            <div className="flex items-center space-x-4 mb-6">
              <span className="bg-brand-600 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                Entrepreneurship
              </span>
              <span className="text-slate-400 text-sm">May 22, 2026 • 15 min read</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight mb-8">
              You Too Can Start an Online School: A Step-by-Step Guide
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed italic">
              From business registration to content creation, learn how Novaelp can help you launch your own digital academy.
            </p>
          </header>

          <img 
            src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&q=80&w=1200" 
            alt="Person working on laptop" 
            className="w-full h-auto rounded-[3rem] shadow-2xl mb-16"
            referrerPolicy="no-referrer"
          />

          <div className="space-y-8 text-slate-700 leading-relaxed text-lg">
            <h2 className="text-3xl font-bold text-slate-900">The Era of the Digital Academy</h2>
            <p>
              The landscape of education has undergone a seismic shift. No longer is the privilege of starting a school reserved for multi-million dollar corporations or government entities. Today, the "Digital Academy" is a viable, profitable, and highly impactful business model for anyone with expertise to share.
            </p>
            <p>
              Whether you're an expert in mathematics, a professional coder, a creative artist, or a corporate trainer, the tools to reach a global audience are at your fingertips. But where do you start? This guide breaks down the journey from concept to a thriving online institution.
            </p>

            <h2 className="text-3xl font-bold text-slate-900">Step 1: Identify Your Niche and Audience</h2>
            <p>
              The most successful online schools don't try to teach everything to everyone. They specialize. Before you register a business name, you must identify your "Unique Value Proposition" (UVP).
            </p>
            <h3 className="text-2xl font-bold text-slate-900">Finding Your "Sweet Spot"</h3>
            <p>
              Ask yourself: What do I know that others are willing to pay to learn? Is it K-12 supplementary tutoring? Is it high-end corporate leadership training? Or perhaps it's a vocational skill like digital marketing or sustainable farming.
            </p>
            <p>
              Once you have your niche, define your target persona. Are they parents looking for better math scores for their children? Or are they mid-career professionals looking to pivot into tech? Understanding your audience dictates your tone, your pricing, and your marketing strategy.
            </p>

            <h2 className="text-3xl font-bold text-slate-900">Step 2: Legal Foundation and Business Registration</h2>
            <p>
              An online school is a business, and it needs a solid legal foundation. This is often the part that intimidates aspiring educational entrepreneurs the most.
            </p>
            <p>
              You need to decide on a business structure (LLC, Corporation, etc.), register your brand name, and ensure you comply with educational regulations in your jurisdiction. <strong>Novaelp's Business Registration services</strong> are specifically designed to handle this administrative heavy lifting, allowing you to focus on what you do best: teaching.
            </p>

            <h2 className="text-3xl font-bold text-slate-900">Step 3: Curriculum Design and Content Creation</h2>
            <p>
              In the digital world, <strong>Content is King</strong>. Your curriculum is your product. It must be structured, engaging, and, most importantly, effective.
            </p>
            <h3 className="text-2xl font-bold text-slate-900">The Power of Professional Video</h3>
            <p>
              While you can start with a webcam and a microphone, premium schools require premium content. High-quality instructional videos significantly increase student retention and perceived value.
            </p>
            <p>
              At Novaelp, we specialize in <strong>Professional Video Production</strong> for educators. We help you script, film, and edit cinematic lessons that make complex topics easy to digest. Pair these with interactive digital materials—worksheets, quizzes, and e-books—to create a holistic learning experience.
            </p>

            <img 
              src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=1200" 
              alt="Classroom setting" 
              className="w-full h-auto rounded-[3rem] shadow-xl my-16"
              referrerPolicy="no-referrer"
            />

            <h2 className="text-3xl font-bold text-slate-900">Step 4: Choosing and Building Your Platform</h2>
            <p>
              Where will your students learn? You have two main options:
            </p>
            <ul className="list-disc pl-8 space-y-4">
              <li><strong>Third-Party Marketplaces:</strong> Platforms like Udemy or Coursera offer an existing audience but take a large cut of your revenue and limit your branding.</li>
              <li><strong>Custom Learning Management Systems (LMS):</strong> Building your own platform gives you 100% control over the user experience, pricing, and data.</li>
            </ul>
            <p>
              Novaelp's <strong>Website Development team</strong> can build a custom, high-performance LMS tailored to your brand, ensuring a seamless experience from landing page to lesson completion.
            </p>

            <h2 className="text-3xl font-bold text-slate-900">Step 5: Marketing and Scaling Your Academy</h2>
            <p>
              Once your school is live, you need students. Digital marketing is a multi-faceted discipline involving SEO, social media, and email marketing.
            </p>
            <h4 className="text-xl font-bold text-slate-900">Building a Community</h4>
            <p>
              The most successful online schools are communities, not just content repositories. Use webinars, live Q&A sessions, and student forums to foster engagement. As your student base grows, you may need to scale your operations. This is where <strong>Novaelp's Human Resources support</strong> comes in, helping you find and manage the right teaching and administrative talent.
            </p>

            <h2 className="text-3xl font-bold text-slate-900">Conclusion: Your Vision, Our Expertise</h2>
            <p>
              Starting an online school is an ambitious journey, but you don't have to walk it alone. From the first legal document to the final video edit, Novaelp is your end-to-end partner in educational innovation.
            </p>
            <p>
              The world is waiting for what you have to teach. Are you ready to build your legacy?
            </p>

            <div className="bg-brand-900 text-white p-12 rounded-[3rem] mt-16 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-600 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl opacity-20" />
              <div className="relative z-10">
                <h3 className="text-3xl font-bold mb-4">Launch Your Academy with Novaelp</h3>
                <p className="text-brand-200 mb-8 text-lg">
                  Get the legal, technical, and creative support you need to turn your expertise into a world-class online school.
                </p>
                <Link to="/get-a-demo" className="bg-white text-brand-900 px-10 py-4 rounded-full font-bold hover:bg-brand-50 transition-all inline-block">
                  Talk to a Launch Expert
                </Link>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};

const GetADemo = () => {
  const [status, setStatus] = React.useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/send-demo-request", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setStatus("success");
      form.reset();
    } catch (error) {
      console.error("Failed to submit demo request:", error);
      setStatus("error");
    }
  };

  return (
    <div className="pt-32 pb-20">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center max-w-3xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold text-slate-900 mb-6"
          >
            Let's <span className="text-brand-600">Talk</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-600"
          >
            Tell us about your organization and what you’re looking to achieve. We’ll connect you with the right Novaelp team.
          </motion.p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-16">
          {/* Form Column */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 bg-white rounded-[3rem] p-8 md:p-12 shadow-xl border border-slate-100"
          >
            {status === "success" ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-20"
              >
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-8">
                  <CircleCheck size={40} />
                </div>
                <h3 className="text-3xl font-bold text-slate-900 mb-4">Request Received!</h3>
                <p className="text-xl text-slate-600 max-w-md">
                  Thank you for reaching out. Your message is with our team, and we’ll follow up using the contact details you provided.
                </p>
                <button 
                  onClick={() => setStatus("idle")}
                  className="mt-10 text-brand-600 font-bold hover:underline"
                >
                  Send another request
                </button>
              </motion.div>
            ) : (
              <form 
                className="space-y-8" 
                onSubmit={handleSubmit}
              >
                <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">First Name *</label>
                  <input type="text" name="firstName" required className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all" placeholder="Jane" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Last Name *</label>
                  <input type="text" name="lastName" required className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all" placeholder="Doe" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Email Address *</label>
                  <input type="email" name="email" required className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all" placeholder="you@example.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Job Title *</label>
                  <input type="text" name="jobTitle" required className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all" placeholder="Founder, Marketing Lead, HR Manager..." />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Organization / Business</label>
                  <input type="text" name="organization" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all" placeholder="If applicable" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Phone Number</label>
                  <input type="tel" name="phone" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all" placeholder="+234 800 000 0000 (optional)" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Organization Type *</label>
                  <select name="organizationType" required className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all appearance-none">
                    <option value="">Select organization type</option>
                    <option value="Business or startup">Business or startup</option>
                    <option value="School or educational institution">School or educational institution</option>
                    <option value="EdTech company">EdTech company</option>
                    <option value="NGO or nonprofit">NGO or nonprofit</option>
                    <option value="Creator or consultant">Creator or consultant</option>
                    <option value="Public sector">Public sector</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Service of Interest *</label>
                  <select name="serviceInterest" required className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all appearance-none">
                    <option value="">Choose a service</option>
                    <option value="Website development">Website development</option>
                    <option value="Digital marketing">Digital marketing</option>
                    <option value="Human resources">Human resources</option>
                    <option value="Digital video and content creation">Digital video and content creation</option>
                    <option value="Educational digital products and learning content">Educational digital products and learning content</option>
                    <option value="Business registration">Business registration</option>
                    <option value="More than one service">More than one service</option>
                    <option value="Not sure yet">Not sure yet</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Country / Region *</label>
                <input type="text" name="country" required autoComplete="country-name" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all" placeholder="Your country or region" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Tell us about your goals *</label>
                <textarea name="message" required rows={4} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all" placeholder="What are you looking to build, improve, or create?"></textarea>
              </div>

              <div className="flex items-start space-x-3">
                <input type="checkbox" name="consent" id="consent" className="mt-1 w-5 h-5 rounded border-slate-300 text-brand-600 focus:ring-brand-500" />
                <label htmlFor="consent" className="text-sm text-slate-500 leading-relaxed">
                  I agree to receive communications from Novaelp regarding products and services. I can unsubscribe at any time. View our <a href="#" className="text-brand-600 underline">Privacy Policy</a>.
                </label>
              </div>

              <button 
                type="submit"
                disabled={status === "submitting"}
                className="w-full bg-brand-600 text-white px-10 py-5 rounded-full text-xl font-bold hover:bg-brand-700 transition-all shadow-xl hover:shadow-brand-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === "submitting" ? "Sending..." : "Send Inquiry"}
              </button>
              {status === "error" && (
                <p className="text-red-500 text-center font-medium">
                  Something went wrong. Please try again or contact us directly.
                </p>
              )}
            </form>
            )}
          </motion.div>

          {/* Info Column */}
          <motion.div 
            id="contact"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="scroll-mt-28 space-y-12"
          >
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Contact Us</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-brand-50 p-3 rounded-xl">
                    <Globe className="text-brand-600" size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Global Headquarters</p>
                    <p className="text-slate-500 text-sm">123 Education Way, Suite 500<br />San Francisco, CA 94105</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-brand-50 p-3 rounded-xl">
                    <Users className="text-brand-600" size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Support Team</p>
                    <p className="text-slate-500 text-sm">support@novaelp.com<br />+1 (800) 123-4567</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white">
              <h3 className="text-xl font-bold mb-6">Global Presence</h3>
              <p className="text-brand-200 text-sm leading-relaxed mb-8">
                From digital experiences and content to practical business support, we work with organizations to find the right way forward.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="border-l-2 border-brand-500 pl-4">
                  <p className="font-bold">North America</p>
                  <p className="text-xs text-brand-300">New York, SF, Toronto</p>
                </div>
                <div className="border-l-2 border-brand-500 pl-4">
                  <p className="font-bold">Europe</p>
                  <p className="text-xs text-brand-300">London, Berlin, Paris</p>
                </div>
                <div className="border-l-2 border-brand-500 pl-4 mt-4">
                  <p className="font-bold">Asia Pacific</p>
                  <p className="text-xs text-brand-300">Singapore, Sydney</p>
                </div>
                <div className="border-l-2 border-brand-500 pl-4 mt-4">
                  <p className="font-bold">Africa</p>
                  <p className="text-xs text-brand-300">Lagos, Johannesburg</p>
                </div>
              </div>
            </div>

            <div className="p-8 border border-slate-100 rounded-[2.5rem] bg-white">
              <p className="font-bold text-slate-900 mb-3">A partner for your next step</p>
              <p className="text-sm leading-relaxed text-slate-500">
                Share what you’re working toward, and we’ll help you find the right expertise across technology, creativity, and business support.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

const Vacancies = () => (
  <div className="pt-32 pb-20">
    <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <span className="text-sm font-bold uppercase tracking-[0.2em] text-brand-600">
        Careers
      </span>
      <h1 className="mb-6 mt-4 text-5xl font-bold text-slate-900">
        Vacancies at Novaelp
      </h1>
      <p className="mb-8 text-xl leading-relaxed text-slate-600">
        Interested in contributing to technology, creativity, and digital
        innovation? Contact our team to learn about current opportunities.
      </p>
      <Link
        to="/get-a-demo#contact"
        className="inline-flex items-center rounded-full bg-brand-600 px-8 py-4 font-semibold text-white transition-colors hover:bg-brand-700"
      >
        Contact our team <ArrowRight size={18} className="ml-2" />
      </Link>
    </section>
  </div>
);

const Forum = () => (
  <div className="pt-32 pb-20">
    <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <span className="text-sm font-bold uppercase tracking-[0.2em] text-brand-600">
        Community
      </span>
      <h1 className="mb-6 mt-4 text-5xl font-bold text-slate-900">
        Novaelp Forum
      </h1>
      <p className="mb-8 text-xl leading-relaxed text-slate-600">
        A space for conversations about digital learning, technology, and
        business growth. Contact us for information about community discussions
        and ways to participate.
      </p>
      <Link
        to="/get-a-demo#contact"
        className="inline-flex items-center rounded-full bg-brand-600 px-8 py-4 font-semibold text-white transition-colors hover:bg-brand-700"
      >
        Contact our team <ArrowRight size={18} className="ml-2" />
      </Link>
    </section>
  </div>
);

const HashScrollManager = () => {
  const { pathname, hash } = useLocation();

  React.useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (hash) {
        const targetId = decodeURIComponent(hash.slice(1));
        document.getElementById(targetId)?.scrollIntoView({ block: "start" });
        return;
      }

      window.scrollTo(0, 0);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
};

export default function App() {
  return (
    <Router>
      <HashScrollManager />
      <div className="min-h-screen selection:bg-brand-100 selection:text-brand-900">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/website-development" element={<WebsiteDevelopment />} />
            <Route path="/digital-marketing" element={<DigitalMarketing />} />
            <Route path="/human-resources" element={<HumanResources />} />
            <Route path="/video-content-creation" element={<VideoContentCreation />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/about" element={<About />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/digital-education-taking-over" element={<BlogPost />} />
            <Route path="/blog/start-an-online-school" element={<BlogPostEntrepreneurship />} />
            <Route path="/get-a-demo" element={<GetADemo />} />
            <Route path="/vacancies" element={<Vacancies />} />
            <Route path="/forum" element={<Forum />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
