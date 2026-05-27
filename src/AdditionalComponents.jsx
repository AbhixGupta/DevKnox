import React, { useState } from 'react';
import { Menu, X, Terminal, Github, Linkedin, Mail, MessageCircle, ChevronDown } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import { useCountUp } from './hooks/useCountUp';
import siteContent from './siteContent';

// ==========================================
// NAVIGATION BAR
// ==========================================
export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    setIsOpen(false); // Close mobile menu
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // Account for fixed navbar
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0A0E27]/95 backdrop-blur-md border-b border-[#1E2447]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo - Clickable to scroll to top */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
          >
            <Terminal className="w-8 h-8 text-[#00D9FF]" />
            <span className="text-2xl font-black">
              DEV<span className="text-[#00D9FF]">KNOX</span>
            </span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#courses"
              onClick={(e) => handleNavClick(e, 'courses')}
              className="text-[#8B92A8] hover:text-white transition-colors cursor-pointer"
            >
              Courses
            </a>
            <a
              href="#projects"
              onClick={(e) => handleNavClick(e, 'projects')}
              className="text-[#8B92A8] hover:text-white transition-colors cursor-pointer"
            >
              Projects
            </a>
            <a
              href="#about"
              onClick={(e) => handleNavClick(e, 'about')}
              className="text-[#8B92A8] hover:text-white transition-colors cursor-pointer"
            >
              About
            </a>
            <a
              href="#faq"
              onClick={(e) => handleNavClick(e, 'faq')}
              className="text-[#8B92A8] hover:text-white transition-colors cursor-pointer"
            >
              FAQ
            </a>
            <button className="px-6 py-2 bg-gradient-to-r from-[#00D9FF] to-[#A78BFA] rounded-lg font-bold text-sm text-[#0A0E27] hover:shadow-glow-cyan transition-all">
              Book Free Audit
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-4">
            <a
              href="#courses"
              onClick={(e) => handleNavClick(e, 'courses')}
              className="block text-[#8B92A8] hover:text-white transition-colors cursor-pointer"
            >
              Courses
            </a>
            <a
              href="#projects"
              onClick={(e) => handleNavClick(e, 'projects')}
              className="block text-[#8B92A8] hover:text-white transition-colors cursor-pointer"
            >
              Projects
            </a>
            <a
              href="#about"
              onClick={(e) => handleNavClick(e, 'about')}
              className="block text-[#8B92A8] hover:text-white transition-colors cursor-pointer"
            >
              About
            </a>
            <a
              href="#faq"
              onClick={(e) => handleNavClick(e, 'faq')}
              className="block text-[#8B92A8] hover:text-white transition-colors cursor-pointer"
            >
              FAQ
            </a>
            <button className="w-full px-6 py-3 bg-gradient-to-r from-[#00D9FF] to-[#A78BFA] rounded-lg font-bold text-sm text-[#0A0E27]">
              Book Free Audit
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

// ==========================================
// TESTIMONIAL CARD COMPONENT
// ==========================================
export const TestimonialCard = ({ quote, author, role, image, beforeAfter }) => {
  return (
    <div className="bg-[#12162E] border border-[#1E2447] rounded-2xl p-8 hover:border-[#00D9FF] transition-all group">
      {/* Quote */}
      <div className="mb-6">
        <p className="text-lg text-[#8B92A8] leading-relaxed italic">
          "{quote}"
        </p>
      </div>

      {/* Before/After (optional) */}
      {beforeAfter && (
        <div className="mb-6 p-4 bg-[#0A0E27] rounded-lg border border-[#1E2447]">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-[#F59E0B] font-bold mb-2">Before Devknox</p>
              <p className="text-[#8B92A8]">{beforeAfter.before}</p>
            </div>
            <div>
              <p className="text-[#10B981] font-bold mb-2">After Devknox</p>
              <p className="text-[#8B92A8]">{beforeAfter.after}</p>
            </div>
          </div>
        </div>
      )}

      {/* Author */}
      <div className="flex items-center gap-4">
        {image ? (
          <img
            src={image}
            alt={author}
            className="w-12 h-12 rounded-full border-2 border-[#00D9FF]"
          />
        ) : (
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00D9FF] to-[#A78BFA] flex items-center justify-center font-bold text-[#0A0E27]">
            {author.charAt(0)}
          </div>
        )}
        <div>
          <p className="font-bold text-white">{author}</p>
          <p className="text-sm text-[#8B92A8]">{role}</p>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// TESTIMONIALS SECTION
// ==========================================
export const TestimonialsSection = ({ activeTrack = 'school' }) => {
  const testimonials = siteContent.testimonials[activeTrack];

  return (
    <section className="py-24 px-4 bg-[#12162E]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-black mb-4">
            From "What's Terminal?" to{' '}
            <span className="bg-gradient-to-r from-[#00D9FF] to-[#A78BFA] bg-clip-text text-transparent">
              Deploying on AWS
            </span>
          </h2>
          <p className="text-xl text-[#8B92A8] max-w-2xl mx-auto">
            Real transformations. Real students. Real results.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="bg-[#12162E] border border-[#1E2447] rounded-2xl p-8 hover:border-primary transition-all group">
              {/* Quote */}
              <div className="mb-6">
                <p className="text-lg text-[#8B92A8] leading-relaxed italic">
                  "{testimonial.text}"
                </p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-[#A78BFA] flex items-center justify-center font-bold text-[#0A0E27]">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-white">{testimonial.name}</p>
                  <p className="text-sm text-[#8B92A8]">{testimonial.relation || testimonial.background}</p>
                </div>
              </div>

              {/* Course Badge */}
              {testimonial.course && (
                <div className="mt-4 pt-4 border-t border-[#1E2447]">
                  <p className="text-xs text-primary font-mono">{testimonial.course}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==========================================
// PROJECT SHOWCASE CARD
// ==========================================
export const ProjectCard = ({ title, description, techStack, githubUrl, demoUrl, studentName, studentClass, thumbnail }) => {
  return (
    <div className="group bg-[#12162E] border border-[#1E2447] rounded-2xl overflow-hidden hover:border-[#00D9FF] transition-all hover:shadow-card">
      {/* Thumbnail */}
      <div className="aspect-video bg-gradient-to-br from-[#00D9FF]/20 to-[#A78BFA]/20 relative overflow-hidden">
        {thumbnail ? (
          <img
            src={thumbnail}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Terminal className="w-16 h-16 text-[#00D9FF] opacity-50" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-black mb-2">{title}</h3>
        <p className="text-sm text-[#8B92A8] mb-4 leading-relaxed">{description}</p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-4">
          {techStack.map((tech, idx) => (
            <span
              key={idx}
              className="px-2 py-1 bg-[#0A0E27] border border-[#1E2447] rounded text-xs font-mono text-[#00D9FF]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Student Info */}
        <div className="mb-4 pb-4 border-b border-[#1E2447]">
          <p className="text-xs text-[#8B92A8]">Built by</p>
          <p className="text-sm font-bold text-white">
            {studentName} <span className="text-[#8B92A8] font-normal">({studentClass})</span>
          </p>
        </div>

        {/* Links */}
        <div className="flex gap-3">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-[#1E2447] rounded-lg text-sm hover:border-[#00D9FF] hover:text-[#00D9FF] transition-all"
            >
              <Github className="w-4 h-4" />
              Code
            </a>
          )}
          {demoUrl && (
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-[#00D9FF] text-[#0A0E27] rounded-lg text-sm font-bold hover:shadow-glow-cyan transition-all"
            >
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

// ==========================================
// PROJECT SHOWCASE SECTION
// ==========================================
export const ProjectShowcaseSection = ({ activeTrack = 'school' }) => {
  const projects = siteContent.projects[activeTrack];

  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-black mb-4">
            Real <span className="text-[#00D9FF]">Projects</span>. Not Tutorials.
          </h2>
          <p className="text-xl text-[#8B92A8] max-w-3xl mx-auto">
            Every student graduates with a GitHub portfolio that demonstrates actual engineering skills—not copy-pasted code.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div key={project.id} className="group bg-[#12162E] border border-[#1E2447] rounded-2xl overflow-hidden hover:border-primary transition-all hover:shadow-card">
              {/* Thumbnail */}
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-[#A78BFA]/20 relative overflow-hidden">
                <div className="w-full h-full flex items-center justify-center">
                  <Terminal className="w-16 h-16 text-primary opacity-50" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-black mb-2">{project.title}</h3>
                <p className="text-sm text-[#8B92A8] mb-4 leading-relaxed">{project.description}</p>

                {/* Impact */}
                <div className="mb-4 p-3 bg-[#0A0E27] border-l-4 border-primary rounded-r-lg">
                  <p className="text-xs text-primary font-bold uppercase tracking-wider mb-1">Impact</p>
                  <p className="text-sm text-[#8B92A8]">{project.impact}</p>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIdx) => (
                    <span
                      key={techIdx}
                      className="px-2 py-1 bg-[#0A0E27] border border-[#1E2447] rounded text-xs font-mono text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==========================================
// FOOTER
// ==========================================
export const Footer = () => {
  return (
    <footer className="bg-[#12162E] border-t border-[#1E2447] py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Terminal className="w-8 h-8 text-[#00D9FF]" />
              <span className="text-2xl font-black">
                DEV<span className="text-[#00D9FF]">KNOX</span>
              </span>
            </div>
            <p className="text-sm text-[#8B92A8] leading-relaxed">
              Premium tech coaching institute bridging the gap between school theory and industry-grade skills.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-[#8B92A8]">
              <li><a href="#courses" className="hover:text-white transition-colors">Courses</a></li>
              <li><a href="#projects" className="hover:text-white transition-colors">Student Projects</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="font-bold text-white mb-4">Programs</h4>
            <ul className="space-y-2 text-sm text-[#8B92A8]">
              <li><a href="#foundation" className="hover:text-white transition-colors">The Foundation (Class 8-10)</a></li>
              <li><a href="#board-mastery" className="hover:text-white transition-colors">Board & Portfolio Mastery (Class 11-12)</a></li>
              <li><a href="#architect" className="hover:text-white transition-colors">The Architect (College/Job Seekers)</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-4">Get in Touch</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:hello@devknox.in"
                  className="flex items-center gap-2 text-sm text-[#8B92A8] hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  hello@devknox.in
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/91XXXXXXXXXX"
                  className="flex items-center gap-2 text-sm text-[#8B92A8] hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp: +91-XXXXX-XXXXX
                </a>
              </li>
            </ul>

            {/* Social Links */}
            <div className="flex gap-3 mt-4">
              <a
                href="https://linkedin.com/company/devknox"
                className="w-10 h-10 border border-[#1E2447] rounded-lg flex items-center justify-center text-[#8B92A8] hover:border-[#00D9FF] hover:text-[#00D9FF] transition-all"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/devknox"
                className="w-10 h-10 border border-[#1E2447] rounded-lg flex items-center justify-center text-[#8B92A8] hover:border-[#00D9FF] hover:text-[#00D9FF] transition-all"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#1E2447] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[#8B92A8]">
            © 2026 Devknox. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-[#8B92A8]">
            <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#refund" className="hover:text-white transition-colors">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// ==========================================
// FLOATING WHATSAPP BUTTON
// ==========================================
export const FloatingWhatsApp = () => {
  return (
    <a
      href="https://wa.me/91XXXXXXXXXX?text=Hi, I'm interested in Devknox courses"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:scale-110 hover:shadow-[0_6px_30px_rgba(37,211,102,0.6)] transition-all duration-300 z-50 group"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
      <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-[#0A0E27] text-white px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
        Questions? Chat with us!
      </span>
    </a>
  );
};

// ==========================================
// STAT CARD WITH COUNTER ANIMATION
// ==========================================
const StatCard = ({ value, suffix, label, delay = 0 }) => {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const count = useCountUp(inView ? value : 0, 2000);

  return (
    <div
      ref={ref}
      className="text-center"
      style={{ animationDelay: `${delay}ms` }}
    >
      <p className="text-4xl md:text-5xl font-black bg-gradient-to-r from-primary to-[#A78BFA] bg-clip-text text-transparent mb-2">
        {count}{suffix}
      </p>
      <p className="text-sm text-[#8B92A8]">{label}</p>
    </div>
  );
};

// ==========================================
// STATS SECTION
// ==========================================
export const StatsSection = () => {
  const stats = [
    { value: 95, suffix: "%+", label: "Average Board Exam Score" },
    { value: 200, suffix: "+", label: "Students Placed in Top Colleges" },
    { value: 1500, suffix: "+", label: "Projects Deployed to Production" },
    { value: 50, suffix: "+", label: "Industry Tools Taught" }
  ];

  return (
    <section className="py-16 px-4 bg-gradient-to-r from-primary/10 to-[#A78BFA]/10 border-y border-[#1E2447]">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat, idx) => (
          <StatCard
            key={idx}
            value={stat.value}
            suffix={stat.suffix}
            label={stat.label}
            delay={idx * 100}
          />
        ))}
      </div>
    </section>
  );
};

// ==========================================
// ABOUT SECTION
// ==========================================
export const AboutSection = () => {
  const { heading, manifesto, credentials, philosophy } = siteContent.about;

  return (
    <section id="about" className="py-24 px-4 bg-[#0A0E27]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-black mb-4">
            {heading.split('.')[0]}.{' '}
            <span className="text-primary">
              {heading.split('.')[1]}
            </span>
          </h2>
        </div>

        {/* Manifesto */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="prose prose-invert max-w-none">
            {manifesto.split('\n\n').map((paragraph, idx) => (
              <p key={idx} className="text-[#8B92A8] leading-relaxed mb-6 text-lg">
                {paragraph.split('**').map((part, partIdx) => (
                  partIdx % 2 === 1 ? (
                    <strong key={partIdx} className="text-white font-black">{part}</strong>
                  ) : (
                    part
                  )
                ))}
              </p>
            ))}
          </div>
        </div>

        {/* Credentials Card */}
        <div className="max-w-4xl mx-auto mb-12 p-8 bg-gradient-to-r from-primary/10 to-[#A78BFA]/10 border-2 border-primary/30 rounded-2xl">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-[#A78BFA] flex items-center justify-center font-black text-3xl text-[#0A0E27]">
              RHCA
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl font-black text-white mb-2">{credentials.title}</h3>
              <p className="text-primary font-bold mb-1">{credentials.role}</p>
              <p className="text-[#8B92A8] text-sm">{credentials.focus}</p>
              <p className="text-[#8B92A8] text-sm italic mt-2">{credentials.experience}</p>
            </div>
          </div>
        </div>

        {/* Philosophy */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-black text-center mb-8 text-white">
            The <span className="text-primary">DevKnox</span> Standard
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {philosophy.map((principle, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-4 bg-[#12162E] border border-[#1E2447] rounded-xl hover:border-primary transition-all"
              >
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                <p className="text-[#8B92A8] leading-relaxed text-sm">{principle}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// ==========================================
// FAQ SECTION
// ==========================================
export const FAQSection = ({ activeTrack = 'school' }) => {
  const [openIndex, setOpenIndex] = useState(null);
  const faqs = siteContent.faqs[activeTrack];

  return (
    <section id="faq" className="py-24 px-4 bg-[#12162E]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-black mb-4">
            Frequently Asked <span className="text-[#00D9FF]">Questions</span>
          </h2>
          <p className="text-xl text-[#8B92A8]">
            Everything parents and students want to know
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-[#0A0E27] border border-[#1E2447] rounded-xl overflow-hidden hover:border-[#00D9FF] transition-all"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex justify-between items-center p-6 text-left"
              >
                <h3 className="text-lg font-bold text-white pr-4">{faq.question}</h3>
                <ChevronDown
                  className={`w-5 h-5 text-[#00D9FF] flex-shrink-0 transition-transform ${
                    openIndex === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === idx && (
                <div className="px-6 pb-6">
                  <p className="text-[#8B92A8] leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-[#8B92A8] mb-6">
            Still have questions? We're here to help.
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-[#00D9FF] to-[#A78BFA] rounded-lg font-bold text-lg text-[#0A0E27] hover:shadow-glow-cyan transition-all duration-300">
            Schedule a Call
          </button>
        </div>
      </div>
    </section>
  );
};
