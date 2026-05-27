import React from 'react';
import { Search, Users, Code, Trophy, Target, Rocket } from 'lucide-react';

const HowItWorksSection = ({ activeTrack = 'school' }) => {
  const schoolSteps = [
    {
      icon: Search,
      number: '01',
      title: 'Free Tech Audit',
      description: '20-minute 1-on-1 evaluation of your child\'s logical foundation and current skill level. We identify gaps and build a custom roadmap for board success.'
    },
    {
      icon: Users,
      number: '02',
      title: 'Enroll & Begin',
      description: 'Join your class-specific track (8-10, 11, or 12). Small batches, personalized attention, and hands-on projects from day one—no theory-heavy lectures.'
    },
    {
      icon: Code,
      number: '03',
      title: 'Build Real Projects',
      description: 'From LED breadboards to smart IoT devices, build hardware and software projects that actually work. Learn by doing, not memorizing textbooks.'
    },
    {
      icon: Trophy,
      number: '04',
      title: 'Excel & Stand Out',
      description: 'Score 100/100 in CBSE boards with a GitHub portfolio that impresses college interviewers. Enter engineering with skills that set you apart.'
    }
  ];

  const collegeSteps = [
    {
      icon: Target,
      number: '01',
      title: 'Portfolio Teardown',
      description: '20-minute brutal honest audit of your GitHub, resume, and skill gaps. Walk away with a clear roadmap to hirability—whether you join or not.'
    },
    {
      icon: Code,
      number: '02',
      title: 'Master Production Systems',
      description: 'Start with Linux mastery, progress to Docker & AWS, finish with Kubernetes & ML pipelines. Build what tech companies actually deploy in production.'
    },
    {
      icon: Rocket,
      number: '03',
      title: 'Get Hired',
      description: 'Graduate with a GitHub full of production-grade infrastructure, AWS/RedHat certification readiness, and the skills that get you DevOps/Cloud roles.'
    }
  ];

  const steps = activeTrack === 'school' ? schoolSteps : collegeSteps;

  return (
    <section className="py-24 px-4 bg-[#12162E]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 glass-card rounded-full mb-6">
            <Rocket className="w-5 h-5 text-primary" />
            <span className="text-sm font-mono text-[#8B92A8] uppercase tracking-wider">
              {activeTrack === 'school' ? 'The Student Journey' : 'Your Path to Production'}
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-black mb-4">
            How It <span className="text-primary">Works</span>
          </h2>

          <p className="text-xl text-[#8B92A8] max-w-3xl mx-auto">
            {activeTrack === 'school'
              ? 'From tech audit to college admissions—here\'s how we transform students into engineers.'
              : 'From portfolio review to production deployment—here\'s how we make you hire-ready.'}
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-20 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className="glass-card glass-card-hover rounded-2xl p-8 relative"
                style={{
                  animationDelay: `${idx * 100}ms`
                }}
              >
                {/* Step Number Badge */}
                <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full gradient-primary flex items-center justify-center font-black text-[#0B0F19] text-sm shadow-primary">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/20 to-[#A78BFA]/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-black mb-3 text-white">{step.title}</h3>
                <p className="text-sm text-[#8B92A8] leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-[#8B92A8] mb-6">
            {activeTrack === 'school'
              ? 'Ready to see how your child measures up?'
              : 'Ready to see where you stand?'}
          </p>
          <button className="px-8 py-4 gradient-primary rounded-xl font-bold text-lg text-[#0B0F19] shadow-primary hover:shadow-[0_0_60px_rgba(var(--color-primary-rgb),0.6)] transition-all duration-300">
            {activeTrack === 'school' ? 'Book Free Tech Audit' : 'Book Free Portfolio Teardown'}
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
