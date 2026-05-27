import React from 'react';
import { BookOpen, Cpu, Award, Rocket, Terminal, Cloud, Database, Shield } from 'lucide-react';
import siteContent from './siteContent';

/**
 * Dynamic Curriculum Section Component
 * Renders different course cards based on activeTrack (school vs college)
 * Features glassmorphism, dynamic colors, and hover effects
 */
const DynamicCurriculumSection = ({ activeTrack = 'school' }) => {
  // Course data for School Track
  const schoolCourses = [
    {
      id: 'class8-10',
      badge: 'CLASS 8-10',
      title: 'The Logic Builder',
      icon: Cpu,
      focus: ['OS Basics', 'Digital Hygiene', 'Scratch', 'Intro to Python'],
      hardware: 'LED Breadboards',
      description: 'Build foundational computer literacy and logical reasoning through hands-on hardware projects.',
      duration: '12 months',
      level: 'Beginner'
    },
    {
      id: 'class11',
      badge: 'CLASS 11',
      title: 'The Architecture Prep',
      icon: Terminal,
      focus: ['Terminal', 'Git', 'Core Python', 'Basic SQL'],
      hardware: 'Smart Dustbin (NodeMCU & Sensors)',
      description: 'Master command-line tools and version control while building IoT projects that impress.',
      duration: '12 months',
      level: 'Intermediate',
      featured: true
    },
    {
      id: 'class12',
      badge: 'CLASS 12',
      title: 'Board & Portfolio Master',
      icon: Award,
      focus: ['Advanced Python', 'MySQL Connectivity', 'Pandas', 'Matplotlib'],
      hardware: null,
      description: '100/100 Board Marks + College Portfolio. Real projects that get you into top engineering colleges.',
      duration: '18 months',
      level: 'Advanced',
      goal: '100/100 Board Marks + College Portfolio'
    }
  ];

  // Course data for College Track
  const collegeCourses = [
    {
      id: 'level1',
      badge: 'LEVEL 1',
      title: 'The OS Gatekeeper',
      icon: Terminal,
      focus: ['Linux Architecture', 'Command Line Mastery', 'Bash Scripting', 'Basic Networking'],
      hardware: null,
      description: 'Master the foundation of all cloud infrastructure. Linux is the language of production servers.',
      duration: '8 weeks',
      level: 'Foundation'
    },
    {
      id: 'level2',
      badge: 'LEVEL 2',
      title: 'The Infrastructure Builder',
      icon: Cloud,
      focus: ['Docker Containerization', 'AWS EC2, S3', 'SQL vs NoSQL'],
      hardware: null,
      description: 'Build and deploy containerized applications on AWS. Understand how real tech companies scale.',
      duration: '12 weeks',
      level: 'Intermediate',
      featured: true
    },
    {
      id: 'level3',
      badge: 'LEVEL 3',
      title: 'The Production Architect',
      icon: Rocket,
      focus: ['Kubernetes (K8s)', 'RedHat/AWS Certification Prep', 'AI/ML Pipeline Deployment'],
      hardware: null,
      description: 'Deploy production-grade ML systems at scale. Build the infrastructure that powers modern AI.',
      duration: '16 weeks',
      level: 'Advanced',
      goal: 'AWS/RedHat Certification Ready'
    }
  ];

  const courses = activeTrack === 'school' ? schoolCourses : collegeCourses;

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Mesh Gradient Background */}
      <div className="absolute inset-0 mesh-gradient pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 glass-card rounded-full mb-6">
            <BookOpen className="w-5 h-5 text-primary" />
            <span className="text-sm font-mono text-[#8B92A8] uppercase tracking-wider">
              {activeTrack === 'school' ? 'CBSE/ICSE Aligned Curriculum' : 'Industry-Grade Modules'}
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-black mb-4">
            {activeTrack === 'school' ? (
              <>Your <span className="text-primary">Learning</span> Journey</>
            ) : (
              <>Master <span className="text-primary">Production</span> Systems</>
            )}
          </h2>

          <p className="text-xl text-[#8B92A8] max-w-3xl mx-auto">
            {activeTrack === 'school'
              ? 'From computer literacy to board exam mastery. Every class builds on rigorous fundamentals.'
              : 'From Linux basics to Kubernetes orchestration. Learn what tech companies actually use in production.'}
          </p>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, idx) => (
            <div
              key={course.id}
              className={`relative glass-card glass-card-hover rounded-2xl p-8 ${
                course.featured ? 'lg:scale-105 border-primary' : ''
              }`}
              style={{
                animationDelay: `${idx * 100}ms`
              }}
            >
              {/* Featured Badge */}
              {course.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 gradient-primary rounded-full text-[#0B0F19] text-xs font-black uppercase shadow-primary">
                  Most Popular
                </div>
              )}

              {/* Course Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 glass-card rounded-full text-primary text-sm font-bold mb-4 border-primary">
                <course.icon className="w-4 h-4" />
                {course.badge}
              </div>

              {/* Course Title */}
              <h3 className="text-2xl font-black mb-3 text-white">{course.title}</h3>

              {/* Description */}
              <p className="text-[#8B92A8] mb-6 leading-relaxed text-sm">
                {course.description}
              </p>

              {/* Focus Areas */}
              <div className="mb-6">
                <h4 className="text-xs font-bold text-primary uppercase tracking-wider mb-3">
                  What You'll Master
                </h4>
                <div className="flex flex-wrap gap-2">
                  {course.focus.map((item, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 bg-[#0B0F19] border border-[#1E2447] rounded-lg text-xs text-[#8B92A8] hover:text-white hover:border-primary transition-all"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hardware (School Track Only) */}
              {course.hardware && (
                <div className="mb-6 p-4 bg-[#0B0F19]/50 border border-[#1E2447] rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Cpu className="w-4 h-4 text-primary" />
                    <span className="text-xs font-bold text-primary uppercase tracking-wider">Hardware Project</span>
                  </div>
                  <p className="text-sm text-white font-semibold">{course.hardware}</p>
                </div>
              )}

              {/* Goal (if specified) */}
              {course.goal && (
                <div className="mb-6 p-4 bg-gradient-to-r from-[var(--color-primary)]/10 to-transparent border-l-4 border-primary rounded-r-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <Shield className="w-4 h-4 text-primary" />
                    <span className="text-xs font-bold text-primary uppercase tracking-wider">Outcome</span>
                  </div>
                  <p className="text-sm text-white font-semibold">{course.goal}</p>
                </div>
              )}

              {/* Meta Info */}
              <div className="pt-6 border-t border-[#1E2447] flex justify-between items-center">
                <div>
                  <p className="text-xs text-[#8B92A8]">Duration</p>
                  <p className="font-bold text-white text-sm">{course.duration}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-[#8B92A8]">Level</p>
                  <p className="font-bold text-white text-sm">{course.level}</p>
                </div>
              </div>

              {/* Hover Glow Effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[var(--color-primary)]/0 to-[var(--color-primary)]/0 group-hover:from-[var(--color-primary)]/5 group-hover:to-transparent transition-all duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="glass-card rounded-2xl p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-black mb-4">
              {activeTrack === 'school' ? (
                <>Ready to <span className="text-primary">Excel</span> in Tech?</>
              ) : (
                <>Ready to Level <span className="text-primary">Up</span>?</>
              )}
            </h3>
            <p className="text-[#8B92A8] mb-6">
              {siteContent.audit[activeTrack].bodyText.split('**')[0]}
            </p>
            <button className="group px-8 py-4 gradient-primary rounded-lg font-bold text-lg text-[#0B0F19] shadow-primary hover:shadow-[0_0_60px_rgba(var(--color-primary-rgb),0.6)] transition-all duration-300">
              <span className="flex items-center justify-center gap-2">
                {siteContent.audit[activeTrack].ctaButton}
                <Rocket className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DynamicCurriculumSection;
