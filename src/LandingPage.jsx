import React, { useState } from 'react';
import { ArrowRight, Terminal, Rocket, Award, Code2, Server, Cpu, Cloud, Database, Zap } from 'lucide-react';
import AudienceToggle from './AudienceToggle';

const LandingPage = ({ activeTrack = 'school', onTrackChange }) => {
  // Use props instead of internal state
  const activeAudience = activeTrack;
  const setActiveAudience = onTrackChange;

  // Content configuration for each audience
  const content = {
    school: {
      subheadline: "Skip the blackboards. Master true computer literacy, logical reasoning, and hands-on IoT robotics mapped to CBSE/ICSE excellence.",
      trustBadge: "No sales pitch. No obligations. Just an honest conversation about your child's tech education.",
      techStack: [
        { icon: Cpu, label: 'Hardware & Logic', color: 'text-[#00D9FF]' },
        { icon: Code2, label: 'Python Mastery', color: 'text-[#00D9FF]' },
        { icon: Award, label: 'Board Prep', color: 'text-[#00D9FF]' },
        { icon: Zap, label: 'IoT Robotics (NodeMCU)', color: 'text-[#00D9FF]' }
      ],
      ctaPrimary: 'Book Free Tech Audit',
      ctaSecondary: 'See Student Projects',
      accentColor: '#00D9FF',
      gradientFrom: '#00D9FF',
      gradientTo: '#00B4D8'
    },
    college: {
      subheadline: "Bridge the gap between college theory and enterprise production. Master advanced software engineering, Cloud computing, and DevOps.",
      trustBadge: "Industry-grade curriculum designed by professionals who've shipped production systems.",
      techStack: [
        { icon: Server, label: 'Docker & K8s', color: 'text-[#10B981]' },
        { icon: Terminal, label: 'Advanced Python / AI', color: 'text-[#10B981]' },
        { icon: Cloud, label: 'AWS & RedHat Cloud', color: 'text-[#10B981]' },
        { icon: Database, label: 'Production Architecture', color: 'text-[#10B981]' }
      ],
      ctaPrimary: 'Start Your Journey',
      ctaSecondary: 'View Curriculum',
      accentColor: '#10B981',
      gradientFrom: '#10B981',
      gradientTo: '#059669'
    }
  };

  const activeContent = content[activeAudience];

  return (
    <div className="bg-[#0A0E27] text-white min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,22,46,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(18,22,46,0.5)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000,transparent)]"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 sm:pt-32 sm:pb-40">
          <div className="text-center">
            {/* Logo/Brand */}
            <div className="flex items-center justify-center gap-2 mb-8">
              <Terminal className={`w-10 h-10 transition-colors duration-300 ${
                activeAudience === 'school' ? 'text-[#00D9FF]' : 'text-[#10B981]'
              }`} />
              <h1 className="text-4xl font-black tracking-tight">
                DEV<span className={`transition-colors duration-300 ${
                  activeAudience === 'school' ? 'text-[#00D9FF]' : 'text-[#10B981]'
                }`}>KNOX</span>
              </h1>
            </div>

            {/* Audience Toggle */}
            <AudienceToggle activeAudience={activeAudience} onToggle={setActiveAudience} />

            {/* Main Headline */}
            <h2 className="text-5xl sm:text-7xl font-black tracking-tight leading-none mb-6">
              Build Real Tech.
              <br />
              <span className={`bg-gradient-to-r bg-clip-text text-transparent transition-all duration-300 ${
                activeAudience === 'school'
                  ? 'from-[#00D9FF] to-[#A78BFA]'
                  : 'from-[#10B981] to-[#34D399]'
              }`}>
                Not Just Theory.
              </span>
            </h2>

            {/* Dynamic Sub-headline with fade transition */}
            <div
              key={activeAudience}
              className="max-w-3xl mx-auto mb-12 animate-fadeIn"
            >
              <p className="text-lg sm:text-xl text-[#8B92A8] leading-relaxed">
                {activeContent.subheadline}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                className={`group relative px-8 py-4 rounded-lg font-bold text-lg text-[#0A0E27] transition-all duration-300 w-full sm:w-auto`}
                style={{
                  background: `linear-gradient(to right, ${activeContent.gradientFrom}, ${activeContent.gradientTo})`,
                  boxShadow: `0 0 40px ${activeContent.accentColor}66`
                }}
              >
                <span className="flex items-center justify-center gap-2">
                  {activeContent.ctaPrimary}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>

              <button
                className={`px-8 py-4 border-2 rounded-lg font-bold text-lg transition-all duration-300 w-full sm:w-auto`}
                style={{
                  borderColor: activeContent.accentColor,
                  color: activeContent.accentColor
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = activeContent.accentColor;
                  e.currentTarget.style.color = '#0A0E27';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = activeContent.accentColor;
                }}
              >
                {activeContent.ctaSecondary}
              </button>
            </div>

            {/* Trust Badge */}
            <p
              key={`badge-${activeAudience}`}
              className="mt-8 text-sm text-[#8B92A8] animate-fadeIn"
            >
              {activeContent.trustBadge}
            </p>
          </div>

          {/* Dynamic Tech Stack Visual */}
          <div
            key={`stack-${activeAudience}`}
            className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto animate-fadeIn"
          >
            {activeContent.techStack.map((tech, idx) => (
              <div
                key={idx}
                className={`bg-[#12162E] border rounded-lg p-6 transition-all duration-300 group hover:shadow-lg`}
                style={{
                  borderColor: '#1E2447',
                  '--hover-border': activeContent.accentColor,
                  '--hover-shadow': `${activeContent.accentColor}26`
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = activeContent.accentColor;
                  e.currentTarget.style.boxShadow = `0 0 60px ${activeContent.accentColor}26`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#1E2447';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <tech.icon
                  className={`w-8 h-8 mx-auto mb-2 group-hover:scale-110 transition-transform ${tech.color}`}
                />
                <p className="text-center font-mono text-sm text-[#8B92A8] group-hover:text-white transition-colors">
                  {tech.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Course Pathways Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="max-w-7xl mx-auto mb-16 text-center">
          <h2 className="text-4xl sm:text-5xl font-black mb-4">
            Choose Your <span className={`transition-colors duration-300 ${
              activeAudience === 'school' ? 'text-[#00D9FF]' : 'text-[#10B981]'
            }`}>Path</span>
          </h2>
          <p className="text-xl text-[#8B92A8] max-w-2xl mx-auto">
            From foundational logic to production-grade systems. Every track builds real projects.
          </p>
        </div>

        {/* Course Cards */}
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {/* Track 1: Foundation */}
          <div className="group relative bg-[#12162E] border border-[#1E2447] rounded-2xl p-8 hover:border-[#00D9FF] transition-all duration-300 hover:shadow-[0_0_60px_rgba(0,217,255,0.15)]">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#00D9FF]/10 border border-[#00D9FF] rounded-full text-[#00D9FF] text-sm font-bold mb-6">
              <Terminal className="w-4 h-4" />
              CLASS 8-10
            </div>

            <h3 className="text-2xl font-black mb-3">The Foundation</h3>
            <p className="text-[#8B92A8] mb-6 leading-relaxed">
              For middle schoolers ready to go beyond Scratch
            </p>

            {/* What They'll Build */}
            <div className="mb-6">
              <h4 className="text-sm font-bold text-[#00D9FF] uppercase tracking-wider mb-3">
                What They'll Build
              </h4>
              <ul className="space-y-2 text-sm text-[#8B92A8]">
                <li className="flex items-start gap-2">
                  <span className="text-[#10B981] mt-1">✓</span>
                  <span>IoT weather stations that log data to the cloud</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#10B981] mt-1">✓</span>
                  <span>Home automation systems (control lights via WiFi)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#10B981] mt-1">✓</span>
                  <span>Telegram bots that respond to commands</span>
                </li>
              </ul>
            </div>

            {/* What They'll Learn */}
            <div className="mb-6">
              <h4 className="text-sm font-bold text-[#A78BFA] uppercase tracking-wider mb-3">
                What They'll Actually Learn
              </h4>
              <ul className="space-y-2 text-sm text-[#8B92A8]">
                <li className="flex items-start gap-2">
                  <span className="text-[#A78BFA]">→</span>
                  <span>Linux command line fluency</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#A78BFA]">→</span>
                  <span>Python (actual algorithmic thinking)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#A78BFA]">→</span>
                  <span>How computers, networks, and servers work</span>
                </li>
              </ul>
            </div>

            {/* Meta Info */}
            <div className="pt-6 border-t border-[#1E2447] flex justify-between items-center">
              <div>
                <p className="text-xs text-[#8B92A8]">Duration</p>
                <p className="font-bold text-white">12 months</p>
              </div>
              <ArrowRight className="w-5 h-5 text-[#00D9FF] group-hover:translate-x-2 transition-transform" />
            </div>
          </div>

          {/* Track 2: Board & Portfolio Mastery */}
          <div className="group relative bg-gradient-to-br from-[#00D9FF]/10 to-[#A78BFA]/10 border-2 border-[#00D9FF] rounded-2xl p-8 hover:shadow-[0_0_80px_rgba(0,217,255,0.3)] transition-all duration-300 transform hover:-translate-y-2">
            {/* Popular Badge */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-[#00D9FF] to-[#A78BFA] rounded-full text-[#0A0E27] text-xs font-black uppercase">
              Most Popular
            </div>

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#A78BFA]/10 border border-[#A78BFA] rounded-full text-[#A78BFA] text-sm font-bold mb-6">
              <Award className="w-4 h-4" />
              CLASS 11-12
            </div>

            <h3 className="text-2xl font-black mb-3">Board & Portfolio Mastery</h3>
            <p className="text-[#8B92A8] mb-6 leading-relaxed">
              CBSE/ICSE students who need board exam scores <span className="text-white font-bold">and</span> real-world skills
            </p>

            {/* What They'll Build */}
            <div className="mb-6">
              <h4 className="text-sm font-bold text-[#00D9FF] uppercase tracking-wider mb-3">
                What They'll Build
              </h4>
              <ul className="space-y-2 text-sm text-[#8B92A8]">
                <li className="flex items-start gap-2">
                  <span className="text-[#10B981] mt-1">✓</span>
                  <span>Full-stack web apps (deployed, not just localhost)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#10B981] mt-1">✓</span>
                  <span>Machine Learning models (trained, validated, explained)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#10B981] mt-1">✓</span>
                  <span>CS project submissions that actually work</span>
                </li>
              </ul>
            </div>

            {/* What They'll Learn */}
            <div className="mb-6">
              <h4 className="text-sm font-bold text-[#A78BFA] uppercase tracking-wider mb-3">
                What They'll Actually Learn
              </h4>
              <ul className="space-y-2 text-sm text-[#8B92A8]">
                <li className="flex items-start gap-2">
                  <span className="text-[#A78BFA]">→</span>
                  <span>Board exam Python/C++/SQL (mastered, not memorized)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#A78BFA]">→</span>
                  <span>Git, Docker, APIs, databases</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#A78BFA]">→</span>
                  <span>Technical documentation and presentation</span>
                </li>
              </ul>
            </div>

            {/* Meta Info */}
            <div className="pt-6 border-t border-[#1E2447] flex justify-between items-center">
              <div>
                <p className="text-xs text-[#8B92A8]">Duration</p>
                <p className="font-bold text-white">18 months</p>
              </div>
              <ArrowRight className="w-5 h-5 text-[#00D9FF] group-hover:translate-x-2 transition-transform" />
            </div>

            {/* Outcome Highlight */}
            <div className="mt-6 p-4 bg-[#0A0E27]/50 rounded-lg border border-[#00D9FF]/30">
              <p className="text-xs text-[#8B92A8] mb-1">Outcome</p>
              <p className="text-sm font-bold text-white">
                95%+ in CS boards + portfolio that sets them apart
              </p>
            </div>
          </div>

          {/* Track 3: The Architect */}
          <div className="group relative bg-[#12162E] border border-[#1E2447] rounded-2xl p-8 hover:border-[#A78BFA] transition-all duration-300 hover:shadow-[0_0_60px_rgba(167,139,250,0.15)]">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#A78BFA]/10 border border-[#A78BFA] rounded-full text-[#A78BFA] text-sm font-bold mb-6">
              <Rocket className="w-4 h-4" />
              COLLEGE/JOB SEEKERS
            </div>

            <h3 className="text-2xl font-black mb-3">The Architect</h3>
            <p className="text-[#8B92A8] mb-6 leading-relaxed">
              Engineering students or career switchers who need industry-grade skills
            </p>

            {/* What They'll Build */}
            <div className="mb-6">
              <h4 className="text-sm font-bold text-[#00D9FF] uppercase tracking-wider mb-3">
                What They'll Build
              </h4>
              <ul className="space-y-2 text-sm text-[#8B92A8]">
                <li className="flex items-start gap-2">
                  <span className="text-[#10B981] mt-1">✓</span>
                  <span>Microservices architectures on Kubernetes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#10B981] mt-1">✓</span>
                  <span>CI/CD pipelines (GitHub Actions, Jenkins)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#10B981] mt-1">✓</span>
                  <span>AI/ML systems deployed at scale</span>
                </li>
              </ul>
            </div>

            {/* What They'll Learn */}
            <div className="mb-6">
              <h4 className="text-sm font-bold text-[#A78BFA] uppercase tracking-wider mb-3">
                What They'll Actually Learn
              </h4>
              <ul className="space-y-2 text-sm text-[#8B92A8]">
                <li className="flex items-start gap-2">
                  <span className="text-[#A78BFA]">→</span>
                  <span>DevOps (Docker, K8s, cloud platforms)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#A78BFA]">→</span>
                  <span>System design and architecture</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#A78BFA]">→</span>
                  <span>Shipping production-ready code</span>
                </li>
              </ul>
            </div>

            {/* Meta Info */}
            <div className="pt-6 border-t border-[#1E2447] flex justify-between items-center">
              <div>
                <p className="text-xs text-[#8B92A8]">Duration</p>
                <p className="font-bold text-white">6-12 months</p>
              </div>
              <ArrowRight className="w-5 h-5 text-[#A78BFA] group-hover:translate-x-2 transition-transform" />
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="max-w-4xl mx-auto mt-16 text-center">
          <p className="text-[#8B92A8] mb-6">
            Not sure which track fits? Book a free tech audit and we'll recommend the right path.
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-[#00D9FF] to-[#A78BFA] rounded-lg font-bold text-lg text-[#0A0E27] hover:shadow-[0_0_40px_rgba(0,217,255,0.5)] transition-all duration-300">
            Get Personalized Recommendation →
          </button>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
