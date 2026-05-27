import React, { useState } from 'react';
import { Lightbulb, Target, BookOpen, CheckCircle2, Cpu, Database, GitBranch, Cloud, Code2, Zap, TrendingUp, Award, Rocket, ArrowRight } from 'lucide-react';

const DetailedCoursesSection = () => {
  const [activeClass, setActiveClass] = useState('class8');

  const courses = {
    class8: {
      title: "Class 8: The Literacy & Logic Builder",
      tagline: "From iPad Kids to Computer Operators",
      description: "They might know how to use an iPad or a smartphone, but they often struggle with a proper keyboard, mouse, and file system.",
      hook: {
        title: "The Hook (Week 1)",
        content: "A \"Magic\" IoT Demo. Let them play with a pre-wired NodeMCU that controls an LED via a smartphone. Tell them, \"By the end of this year, you will build this yourself, but first, you need to learn the language.\""
      },
      coreFocus: "Pure computer literacy and structural thinking.",
      duration: "12 months",
      intensity: "Beginner-Friendly",
      sampleProjects: [
        "LED Traffic Light System (block-based)",
        "Personal Calculator in Python Turtle",
        "Animated Story with Scratch",
        "Basic File Organizer Script"
      ],
      beforeAfter: {
        before: "Struggles with keyboard shortcuts, doesn't understand file systems",
        after: "Confidently navigates OS, understands how computers execute instructions"
      },
      successMetrics: [
        { label: "Typing Speed", value: "40+ WPM" },
        { label: "Logic Understanding", value: "95%" },
        { label: "File Management", value: "Expert" }
      ],
      curriculum: [
        {
          topic: "OS & Hardware Basics",
          teaches: "How a CPU, RAM, and Storage work together; navigating Windows/Linux file directories; typing practice.",
          outcome: "Comfortably navigating a computer without relying on a touchscreen.",
          icon: Cpu
        },
        {
          topic: "Digital Hygiene",
          teaches: "Email etiquette, what a browser actually is, how the internet works (IP addresses).",
          outcome: "Basic web literacy.",
          icon: Zap
        },
        {
          topic: "Visual Logic",
          teaches: "Block-based coding (Scratch) or extremely basic Python turtles to understand sequence and loops.",
          outcome: "Understanding that computers only do exactly what they are told.",
          icon: Code2
        }
      ]
    },
    class9: {
      title: "Class 9: The First Code",
      tagline: "From Drag-and-Drop to Real Syntax",
      description: "By 9th grade, they are ready to leave drag-and-drop coding behind and start typing actual syntax.",
      hook: {
        title: "The Hook",
        content: "Start with basic hardware wiring (breadboards and LEDs) to physically demonstrate electrical logic (ON/OFF, 1/0)."
      },
      coreFocus: "Foundational Python/C++ and problem-solving.",
      duration: "12 months",
      intensity: "Intermediate",
      sampleProjects: [
        "Temperature Sensor with NodeMCU",
        "Automated Quiz Program (Python)",
        "LED Pattern Controller (C++)",
        "Personal Expense Tracker"
      ],
      beforeAfter: {
        before: "Copy-pastes code from tutorials without understanding",
        after: "Writes functions from scratch, debugs syntax errors independently"
      },
      successMetrics: [
        { label: "Code Fluency", value: "Intermediate" },
        { label: "Problem Solving", value: "80%" },
        { label: "Hardware Integration", value: "Proficient" }
      ],
      curriculum: [
        {
          topic: "Syntax & Variables",
          teaches: "Data types (Strings, Integers), basic I/O operations in Python.",
          outcome: "Writing simple text-based calculators and quizzes.",
          icon: Code2
        },
        {
          topic: "Control Flow",
          teaches: "`if/else` statements, `for` and `while` loops.",
          outcome: "Automating repetitive tasks.",
          icon: Zap
        },
        {
          topic: "The IoT Integration",
          teaches: "Blinking an LED or reading a temperature sensor using micro-Python or C++.",
          outcome: "Connecting their typed code to the physical world.",
          icon: Cpu
        }
      ]
    },
    class11: {
      title: "Class 11: The Architecture & Board Foundation",
      tagline: "Industry Standards Meet Board Exam Excellence",
      description: "Students are choosing their streams, and many take Computer Science without knowing what it entails. IoT is the perfect ice breaker to prove that CS is not just memorizing textbook definitions.",
      hook: {
        title: "The Hook (Weeks 1-2)",
        content: "A hands-on IoT bootcamp (e.g., building a smart dustbin). It acts as an intense, fun crash course in hardware and software integration before their school syllabus bogs them down."
      },
      coreFocus: "Aligning with the Class 11 CBSE/ISC Python and SQL syllabus, but teaching it with industry standards.",
      duration: "12 months",
      intensity: "Advanced",
      sampleProjects: [
        "Smart Dustbin (IoT Bootcamp)",
        "Library Management System (SQL + Python)",
        "GitHub Portfolio Setup",
        "Real-time Data Logger"
      ],
      beforeAfter: {
        before: "Memorizes definitions without understanding real-world application",
        after: "Pushes code to GitHub, queries databases, scores 95%+ in school tests"
      },
      successMetrics: [
        { label: "Board Exam Prep", value: "95%+" },
        { label: "Git Proficiency", value: "Industry-Ready" },
        { label: "Database Skills", value: "Advanced" }
      ],
      curriculum: [
        {
          topic: "Terminal & Git",
          teaches: "Command line basics, creating a GitHub account, pushing code.",
          outcome: "Industry-standard version control habits.",
          icon: GitBranch
        },
        {
          topic: "Core Python (School Aligned)",
          teaches: "Lists, Dictionaries, Tuples, String manipulation.",
          outcome: "Securing top marks in school unit tests.",
          icon: Code2
        },
        {
          topic: "Intro to Databases",
          teaches: "What is a relational database? Basic SQL queries (SELECT, INSERT, UPDATE).",
          outcome: "Understanding data storage beyond Excel.",
          icon: Database
        }
      ]
    },
    class12: {
      title: "Class 12: The Portfolio & Project Master",
      tagline: "100/100 in Boards + College Admission Edge",
      description: "Class 12 students do not have time for games. They need to clear their board exams with top marks and build something impressive for college admissions.",
      hook: {
        title: "The Hook",
        content: "Pitch this as a \"College Profile Booster + Board Exam Mastery\" course."
      },
      coreFocus: "Advanced CBSE/ISC syllabus, Data Handling, and their final year project.",
      duration: "12 months",
      intensity: "Exam-Focused + Portfolio",
      sampleProjects: [
        "ML Admission Predictor (Pandas + Matplotlib)",
        "COVID-19 Data Analyzer (CBSE Project)",
        "E-Commerce Backend (MySQL + Python)",
        "Containerized App Deployment (Docker)"
      ],
      beforeAfter: {
        before: "Overwhelmed by board exam pressure, no standout project",
        after: "100/100 CS boards + deployable project for college admissions"
      },
      successMetrics: [
        { label: "Board Exam Score", value: "100/100" },
        { label: "Portfolio Quality", value: "College-Ready" },
        { label: "Cloud Deployment", value: "Completed" }
      ],
      curriculum: [
        {
          topic: "Advanced Python & SQL",
          teaches: "Python-MySQL connectivity, Pandas, Matplotlib (strictly mapped to CBSE).",
          outcome: "100/100 board exam readiness.",
          icon: Code2
        },
        {
          topic: "The \"Real\" Project",
          teaches: "Scraping real-world data, building a basic ML prediction model, or advanced IoT integration.",
          outcome: "A live, working project they can show to university admissions officers.",
          icon: Cpu
        },
        {
          topic: "The Cloud Teaser",
          teaches: "How to deploy their final Python project on a basic cloud service or container (intro to Docker).",
          outcome: "Bridging the gap between school and engineering college.",
          icon: Cloud
        }
      ]
    }
  };

  const classOptions = [
    { id: 'class8', label: 'Class 8', badge: 'Foundation' },
    { id: 'class9', label: 'Class 9', badge: 'First Code' },
    { id: 'class11', label: 'Class 11', badge: 'Board Ready' },
    { id: 'class12', label: 'Class 12', badge: 'Portfolio' }
  ];

  const activeCourse = courses[activeClass];

  return (
    <section className="py-24 px-4 bg-gradient-to-b from-[#0A0E27] via-[#12162E] to-[#0A0E27]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-black mb-4">
            Class-Wise <span className="text-[#00D9FF]">Curriculum</span>
          </h2>
          <p className="text-xl text-[#8B92A8] max-w-3xl mx-auto">
            Each age group needs different foundations. We meet students exactly where they are—and take them exactly where they need to go.
          </p>
        </div>

        {/* Class Selector */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {classOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => setActiveClass(option.id)}
              className={`group relative px-6 py-3 rounded-lg font-bold transition-all duration-300 ${
                activeClass === option.id
                  ? 'bg-gradient-to-r from-[#00D9FF] to-[#A78BFA] text-[#0A0E27] shadow-glow-cyan'
                  : 'bg-[#12162E] border border-[#1E2447] text-[#8B92A8] hover:border-[#00D9FF] hover:text-white'
              }`}
            >
              <span className="flex flex-col items-center gap-1">
                <span className="text-lg">{option.label}</span>
                <span className="text-xs opacity-75">{option.badge}</span>
              </span>
            </button>
          ))}
        </div>

        {/* Course Details */}
        <div className="bg-[#12162E] border border-[#1E2447] rounded-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#00D9FF]/10 to-[#A78BFA]/10 border-b border-[#1E2447] p-8">
            <h3 className="text-3xl font-black mb-2">{activeCourse.title}</h3>
            <p className="text-xl text-[#00D9FF] mb-4">{activeCourse.tagline}</p>
            <p className="text-[#8B92A8] leading-relaxed mb-6">{activeCourse.description}</p>

            {/* Meta Info */}
            <div className="flex flex-wrap gap-4">
              <div className="px-4 py-2 bg-[#0A0E27] border border-[#1E2447] rounded-lg">
                <span className="text-xs text-[#8B92A8]">Duration</span>
                <p className="font-bold text-white">{activeCourse.duration}</p>
              </div>
              <div className="px-4 py-2 bg-[#0A0E27] border border-[#1E2447] rounded-lg">
                <span className="text-xs text-[#8B92A8]">Intensity</span>
                <p className="font-bold text-white">{activeCourse.intensity}</p>
              </div>
            </div>
          </div>

          <div className="p-8">
            {/* The Hook */}
            <div className="mb-8 p-6 bg-[#F59E0B]/10 border border-[#F59E0B] rounded-xl">
              <div className="flex items-start gap-3 mb-3">
                <Lightbulb className="w-6 h-6 text-[#F59E0B] flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-lg font-black text-[#F59E0B] mb-2">{activeCourse.hook.title}</h4>
                  <p className="text-[#8B92A8] leading-relaxed italic">"{activeCourse.hook.content}"</p>
                </div>
              </div>
            </div>

            {/* Core Focus */}
            <div className="mb-8 p-6 bg-[#00D9FF]/10 border border-[#00D9FF] rounded-xl">
              <div className="flex items-start gap-3">
                <Target className="w-6 h-6 text-[#00D9FF] flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-lg font-black text-[#00D9FF] mb-2">Core Focus</h4>
                  <p className="text-white font-semibold">{activeCourse.coreFocus}</p>
                </div>
              </div>
            </div>

            {/* Before/After Transformation */}
            <div className="mb-8 grid md:grid-cols-2 gap-4">
              <div className="p-4 bg-[#F59E0B]/10 border border-[#F59E0B] rounded-lg">
                <p className="text-xs text-[#F59E0B] font-bold uppercase tracking-wider mb-2">Before Devknox</p>
                <p className="text-[#8B92A8]">{activeCourse.beforeAfter.before}</p>
              </div>
              <div className="p-4 bg-[#10B981]/10 border border-[#10B981] rounded-lg">
                <p className="text-xs text-[#10B981] font-bold uppercase tracking-wider mb-2">After Devknox</p>
                <p className="text-white font-semibold">{activeCourse.beforeAfter.after}</p>
              </div>
            </div>

            {/* Success Metrics */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-[#00D9FF]" />
                <h4 className="text-lg font-black text-white">Success Metrics</h4>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {activeCourse.successMetrics.map((metric, idx) => (
                  <div key={idx} className="p-4 bg-[#0A0E27] border border-[#1E2447] rounded-lg text-center hover:border-[#00D9FF] transition-all">
                    <p className="text-xs text-[#8B92A8] mb-1">{metric.label}</p>
                    <p className="text-xl font-black bg-gradient-to-r from-[#00D9FF] to-[#A78BFA] bg-clip-text text-transparent">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Sample Projects */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <Rocket className="w-5 h-5 text-[#A78BFA]" />
                <h4 className="text-lg font-black text-white">Sample Projects Students Build</h4>
              </div>
              <div className="grid md:grid-cols-2 gap-3">
                {activeCourse.sampleProjects.map((project, idx) => (
                  <div key={idx} className="flex items-center gap-2 p-3 bg-[#0A0E27] border border-[#1E2447] rounded-lg hover:border-[#A78BFA] transition-all group">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981] flex-shrink-0" />
                    <span className="text-sm text-[#8B92A8] group-hover:text-white transition-colors">{project}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Curriculum Engine */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <BookOpen className="w-6 h-6 text-[#A78BFA]" />
                <h4 className="text-2xl font-black text-[#A78BFA]">The Curriculum Engine</h4>
              </div>

              <div className="space-y-6">
                {activeCourse.curriculum.map((item, idx) => (
                  <div
                    key={idx}
                    className="group bg-[#0A0E27] border border-[#1E2447] rounded-xl p-6 hover:border-[#A78BFA] transition-all duration-300"
                  >
                    <div className="flex items-start gap-4">
                      {/* Icon */}
                      <div className="w-12 h-12 bg-[#A78BFA]/10 border border-[#A78BFA] rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-[#A78BFA]/20 transition-all">
                        <item.icon className="w-6 h-6 text-[#A78BFA]" />
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <h5 className="text-xl font-black text-white mb-3">{item.topic}</h5>

                        {/* What You Actually Teach */}
                        <div className="mb-4">
                          <p className="text-xs text-[#8B92A8] uppercase tracking-wider mb-2">What You Actually Teach</p>
                          <p className="text-[#8B92A8] leading-relaxed">{item.teaches}</p>
                        </div>

                        {/* Outcome */}
                        <div className="flex items-start gap-2 p-3 bg-[#10B981]/10 border border-[#10B981] rounded-lg">
                          <CheckCircle2 className="w-5 h-5 text-[#10B981] flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-xs text-[#10B981] font-bold uppercase tracking-wider mb-1">Outcome</p>
                            <p className="text-white font-semibold">{item.outcome}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Learning Journey Timeline */}
        <div className="mt-12 bg-[#12162E] border border-[#1E2447] rounded-2xl p-8">
          <h4 className="text-2xl font-black mb-6 text-center">
            Your Child's <span className="text-[#00D9FF]">Learning Journey</span>
          </h4>
          <div className="relative">
            {/* Timeline */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-[#00D9FF] via-[#A78BFA] to-[#10B981]"></div>

            <div className="space-y-12">
              {[
                { week: "Week 1-2", title: "The Hook Phase", desc: "Hands-on IoT demo that gets them excited" },
                { week: "Week 3-8", title: "Foundation Building", desc: "Core concepts with real-world applications" },
                { week: "Week 9-20", title: "Project Development", desc: "Building actual working projects" },
                { week: "Week 21-40", title: "Advanced Integration", desc: "Connecting multiple concepts together" },
                { week: "Week 41-48", title: "Portfolio Completion", desc: "Polished projects ready to showcase" }
              ].map((phase, idx) => (
                <div key={idx} className={`flex items-center gap-6 ${idx % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`flex-1 ${idx % 2 === 0 ? 'text-right' : 'text-left'}`}>
                    <div className="inline-block p-4 bg-[#0A0E27] border border-[#1E2447] rounded-xl hover:border-[#00D9FF] transition-all">
                      <p className="text-xs text-[#00D9FF] font-bold uppercase tracking-wider mb-1">{phase.week}</p>
                      <h5 className="font-black text-white mb-1">{phase.title}</h5>
                      <p className="text-sm text-[#8B92A8]">{phase.desc}</p>
                    </div>
                  </div>
                  <div className="w-4 h-4 bg-[#00D9FF] rounded-full border-4 border-[#0A0E27] z-10 flex-shrink-0"></div>
                  <div className="flex-1"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="text-[#8B92A8] mb-6 text-lg">
            Not sure which class is right for your child?
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-[#00D9FF] to-[#A78BFA] rounded-lg font-bold text-lg text-[#0A0E27] hover:shadow-glow-cyan transition-all duration-300">
            Book Free Assessment →
          </button>
        </div>

        {/* Philosophy Statement */}
        <div className="mt-16 p-8 bg-gradient-to-r from-[#00D9FF]/5 to-[#A78BFA]/5 border border-[#00D9FF]/30 rounded-2xl">
          <div className="max-w-4xl mx-auto text-center">
            <h4 className="text-2xl font-black mb-4 text-white">The Devknox Method</h4>
            <p className="text-lg text-[#8B92A8] leading-relaxed">
              We use <span className="text-[#00D9FF] font-bold">IoT as the hook</span> to get students excited,
              then deliver <span className="text-[#A78BFA] font-bold">rigorous fundamentals</span> they actually need.
              Every class is structured to match cognitive maturity and school priorities—ensuring students master
              computer literacy, ace their board exams, and build portfolios that stand out.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DetailedCoursesSection;
