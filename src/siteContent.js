const siteContent = {
  // ==========================================
  // COURSES SECTION
  // ==========================================
  courses: {
    school: [
      {
        id: 'class8-10',
        title: 'The Logic Builder',
        badge: 'CLASS 8-10',
        description: 'Build real circuits before you build code. Master OS fundamentals, digital hygiene, and Python logic through hands-on hardware projects that make computer science tangible.',
        coreSkills: [
          'Operating System Basics',
          'Digital Safety & Hygiene',
          'Visual Programming (Scratch)',
          'Python Foundations',
          'LED Circuit Design',
          'Hardware-Software Integration'
        ],
        duration: '12 months',
        level: 'Beginner',
        hardware: 'LED Breadboards & Basic Electronics'
      },
      {
        id: 'class11',
        title: 'The Architecture Prep',
        badge: 'CLASS 11',
        description: 'Learn what colleges actually expect. Master terminal commands, version control, and IoT architecture while building a production-grade smart device that impresses in interviews.',
        coreSkills: [
          'Linux Terminal Mastery',
          'Git Version Control',
          'Core Python Programming',
          'SQL Database Fundamentals',
          'NodeMCU IoT Development',
          'Sensor Integration & Logic'
        ],
        duration: '12 months',
        level: 'Intermediate',
        hardware: 'Smart Dustbin (NodeMCU & Sensors)',
        featured: true
      },
      {
        id: 'class12',
        title: 'Board & Portfolio Master',
        badge: 'CLASS 12',
        description: '100/100 in CBSE boards is just the baseline. Build a GitHub portfolio with real data analysis projects that get you into top engineering colleges while acing your practicals.',
        coreSkills: [
          'Advanced Python (OOP, File Handling)',
          'MySQL Database Connectivity',
          'Pandas for Data Analysis',
          'Matplotlib Visualizations',
          'CBSE Practical Perfection',
          'Portfolio-Ready Projects'
        ],
        duration: '18 months',
        level: 'Advanced',
        goal: '100/100 Board Marks + College-Ready Portfolio'
      }
    ],
    college: [
      {
        id: 'level1',
        title: 'The OS Gatekeeper',
        badge: 'LEVEL 1',
        description: 'Linux is the language of production. Master the operating system that powers every cloud, every container, every enterprise system you\'ll ever touch in your career.',
        coreSkills: [
          'Linux System Architecture',
          'Command Line Mastery',
          'Bash Scripting & Automation',
          'Process & Memory Management',
          'Network Fundamentals',
          'SSH & Remote Administration'
        ],
        duration: '8 weeks',
        level: 'Foundation'
      },
      {
        id: 'level2',
        title: 'The Infrastructure Builder',
        badge: 'LEVEL 2',
        description: 'Build what Netflix, Uber, and Airbnb run on. Containerize applications, deploy on AWS, and understand the infrastructure patterns that power billion-dollar companies.',
        coreSkills: [
          'Docker Containerization',
          'AWS EC2, S3, VPC',
          'Container Orchestration Basics',
          'SQL vs NoSQL Databases',
          'Cloud Cost Optimization',
          'Infrastructure as Code Concepts'
        ],
        duration: '12 weeks',
        level: 'Intermediate',
        featured: true
      },
      {
        id: 'level3',
        title: 'The Production Architect',
        badge: 'LEVEL 3',
        description: 'Deploy AI at scale. Master Kubernetes, prepare for RedHat/AWS certifications, and build the production-grade ML pipelines that separate senior engineers from juniors.',
        coreSkills: [
          'Kubernetes (K8s) Architecture',
          'Helm Charts & Deployments',
          'CI/CD Pipeline Design',
          'ML Model Deployment',
          'RedHat OpenShift',
          'AWS/RedHat Certification Prep'
        ],
        duration: '16 weeks',
        level: 'Advanced',
        goal: 'AWS/RedHat Certification Ready'
      }
    ]
  },

  // ==========================================
  // PROJECTS SECTION
  // ==========================================
  projects: {
    school: [
      {
        id: 'smart-security',
        title: 'IoT Smart Home Security System',
        description: 'Build a NodeMCU-powered motion detection system with real-time alerts, integrating ultrasonic sensors, LED indicators, and WiFi connectivity.',
        impact: 'Students present this as their Class 11 project, demonstrating IoT architecture understanding that 99% of peers lack.',
        tech: ['NodeMCU ESP8266', 'Ultrasonic Sensors', 'Python', 'WiFi Protocols'],
        image: 'nodemcu-security.jpg'
      },
      {
        id: 'data-visualizer',
        title: 'Live COVID Data Analyzer',
        description: 'Scrape live pandemic data from public APIs, analyze trends using Pandas, and visualize insights with Matplotlib—perfect for CBSE Class 12 practicals.',
        impact: 'Guaranteed 100/100 in board practicals. Reusable for college admissions portfolio and first-year projects.',
        tech: ['Python', 'Pandas', 'Matplotlib', 'MySQL', 'API Integration'],
        image: 'data-analysis.jpg'
      },
      {
        id: 'cli-game',
        title: 'Terminal-Based Adventure Game',
        description: 'Design a text-based RPG entirely in Python, mastering logic, file I/O, and state management while creating something genuinely fun.',
        impact: 'Teaches core programming concepts through game design—students actually want to debug their own code.',
        tech: ['Python', 'File Handling', 'OOP', 'Git Version Control'],
        image: 'terminal-game.jpg'
      }
    ],
    college: [
      {
        id: 'k8s-deployment',
        title: 'Fault-Tolerant Microservices on Kubernetes',
        description: 'Deploy a multi-tier web application on K8s with auto-scaling, health checks, and rolling updates—exactly what enterprise teams do daily.',
        impact: 'This single project demonstrates more production readiness than most CS graduates show in 4 years. Hiring managers pay attention.',
        tech: ['Kubernetes', 'Docker', 'Helm', 'Ingress Controllers', 'Prometheus'],
        image: 'k8s-cluster.jpg'
      },
      {
        id: 'cicd-pipeline',
        title: 'Fully Automated CI/CD Pipeline',
        description: 'Build a Jenkins pipeline that auto-tests, builds Docker images, scans for vulnerabilities, and deploys to AWS—zero human intervention.',
        impact: 'DevOps teams spend millions automating this. You\'ll build it in weeks. Instant credibility in interviews.',
        tech: ['Jenkins', 'Docker', 'AWS EC2/S3', 'GitHub Actions', 'Terraform'],
        image: 'cicd-pipeline.jpg'
      },
      {
        id: 'ml-deployment',
        title: 'Scalable ML Model Serving',
        description: 'Train a machine learning model, containerize it, and deploy as a production API with load balancing and monitoring on AWS.',
        impact: 'Bridge the gap between data science and production. Most ML engineers can\'t do this—you will.',
        tech: ['Python Flask', 'TensorFlow/PyTorch', 'Docker', 'AWS ECS', 'API Design'],
        image: 'ml-serving.jpg'
      }
    ]
  },

  // ==========================================
  // FAQ SECTION
  // ==========================================
  faqs: {
    school: [
      {
        question: 'Will this distract my child from board exam preparation?',
        answer: 'No—it supercharges it. Our Class 12 curriculum is laser-focused on scoring 100/100 in CBSE/ICSE Computer Science practicals. Every project we build is board-aligned and portfolio-ready. Students learn deeply, not through rote memorization, which means better retention and better marks. We don\'t add pressure; we make the mandatory syllabus actually useful.'
      },
      {
        question: 'Why teach hardware and IoT instead of trendy AI/ML for kids?',
        answer: 'Because hardware teaches cause-and-effect at a physical level. When a 14-year-old connects a wire incorrectly and the LED doesn\'t light up, they learn debugging in the real world—not just fixing syntax errors. IoT projects with NodeMCU bridge the gap between code and reality, building intuition that makes them better programmers later. AI without fundamentals is just copy-pasting from tutorials.'
      },
      {
        question: 'Does my child need prior coding experience?',
        answer: 'Not at all. Our Class 8-10 track starts from absolute zero—operating system basics, digital hygiene, visual programming with Scratch before moving to Python. We build from first principles. If your child can use a computer and is curious about how things work, they\'re ready. The only prerequisite is a willingness to build, break, and rebuild.'
      },
      {
        question: 'How is this different from school computer labs?',
        answer: 'School labs teach theory and memorization for exams. We teach by building real systems. Your child won\'t just learn "what is a loop"—they\'ll use loops to control sensors in a smart dustbin. They won\'t memorize SQL syntax—they\'ll build a database-driven analysis tool. The difference is applied learning with actual outcomes, not textbook regurgitation.'
      }
    ],
    college: [
      {
        question: 'Will this actually make me job-ready, or is it just another certificate course?',
        answer: 'This is the opposite of a certificate mill. You\'ll build production-grade infrastructure that senior engineers at FAANG companies deploy daily—Kubernetes clusters, CI/CD pipelines, fault-tolerant AWS architectures. Your GitHub will show real systems, not tutorial clones. Certificates are secondary; hirability is the metric. If you can\'t deploy it, you didn\'t learn it.'
      },
      {
        question: 'Should I focus on DSA/LeetCode or learn DevOps/Cloud?',
        answer: 'If you want to be a software engineer at Google/Amazon, grind LeetCode. If you want to be a DevOps/Cloud/SRE engineer, infrastructure engineer, or build the systems that run software at scale—this is your path. DSA gets you through interviews; infrastructure skills get you promoted. Both are valid careers, but mixing them delays mastery in either. Choose your lane.'
      },
      {
        question: 'I know basic Python and Git. Is that enough to start?',
        answer: 'Yes, for Level 1 (The OS Gatekeeper). You\'ll learn Linux from scratch. By Level 2, you\'ll need stronger scripting skills, which we build in Level 1. If you can navigate a terminal and understand basic programming logic, you\'re ready. If you\'ve never touched a command line, start with a Linux basics tutorial first, then join us.'
      },
      {
        question: 'Do I need a Mac or high-end laptop for cloud/DevOps work?',
        answer: 'No. A 4GB RAM Windows laptop is fine—you\'ll SSH into remote Linux servers for 90% of the work anyway. We\'ll teach you to spin up AWS EC2 instances (free tier) and work in real cloud environments, not waste resources running VMs locally. Production engineers work remotely; your laptop is just the access point.'
      }
    ]
  },

  // ==========================================
  // TECH AUDIT SECTION (Replaces Contact)
  // ==========================================
  audit: {
    school: {
      heading: 'Book a Free Tech Audit for Your Child',
      bodyText: 'Curious if your child is ready for serious computer science? Book a **free 20-minute 1-on-1 evaluation** where we assess their logical foundation, current curriculum gaps, and build a custom roadmap aligned to their CBSE/ICSE board syllabus. Walk away with a clear plan—whether they join DevKnox or not.',
      benefits: [
        'Personalized skill assessment (no sales pitch)',
        'CBSE/ICSE board exam strategy',
        'Custom learning roadmap (Class 8-12)',
        'Hardware project recommendations',
        'College admission portfolio guidance'
      ],
      ctaButton: 'Book Free Tech Audit',
      duration: '20 minutes',
      format: '1-on-1 Video Call'
    },
    college: {
      heading: 'Book a Free Portfolio Teardown',
      bodyText: 'Tired of applications going into the void? Book a **free 20-minute 1-on-1 session** where I audit your GitHub, resume, and skill gaps as a Red Hat engineer would. You\'ll get brutally honest feedback and a custom roadmap to make you highly hirable—whether you join DevKnox or not.',
      benefits: [
        'GitHub portfolio review (what recruiters actually see)',
        'Resume red-flag identification',
        'Personalized cloud/DevOps roadmap',
        'AWS/RedHat certification guidance',
        'Real talk on job market positioning'
      ],
      ctaButton: 'Book Free Portfolio Teardown',
      duration: '20 minutes',
      format: '1-on-1 Video Call'
    }
  },

  // ==========================================
  // ABOUT SECTION (Universal)
  // ==========================================
  about: {
    heading: 'Built by Engineers. For Engineers.',
    manifesto: `DevKnox was born out of frustration.

I'm a **Red Hat Certified Architect (RHCA)**—one of the toughest certifications in enterprise tech—and I spend my days engineering **OpenShift Data Foundation (ODF) and Ceph storage** at Red Hat, the company that defines enterprise open-source infrastructure.

I've deployed petabyte-scale storage clusters. I've debugged Kubernetes at 3 AM. I've written Ansible playbooks that automate what used to take teams weeks.

And then I looked at tech education in India.

**What I saw was broken:**
- Students memorizing SQL syntax without ever connecting to a real database
- "Full-stack bootcamps" teaching React without understanding how a server works
- Kids force-fed AI/ML frameworks they can't troubleshoot
- Board exam practicals graded on handwriting, not execution
- Colleges teaching Java AWT in 2026 while the industry runs on Kubernetes

**So I built DevKnox.**

Not another EdTech platform selling certificates. Not another coding bootcamp cloning YouTube tutorials.

**A tech academy that teaches the way production systems are actually built.**

For **school students (Class 8-12):** We make CBSE/ICSE computer science actually useful—IoT projects with real hardware, Python that connects to databases, Git workflows that matter in college and beyond. Your child won't just score marks; they'll build a GitHub portfolio before their peers touch a terminal.

For **college students and job seekers:** We teach the infrastructure that runs the modern internet—Linux mastery, Docker containerization, Kubernetes orchestration, AWS/RedHat certification paths. Not theory. Not slides. You deploy production-grade systems, the same ones I work with at Red Hat.

**The DevKnox Standard:**
- If it doesn't run in production, we don't teach it
- If you can't deploy it yourself, you didn't learn it
- No rote learning. No shortcut certificates. Just ruthlessly practical engineering.

**This is tech education from someone who actually ships enterprise systems for a living.**

The question isn't whether you'll learn.

The question is: **Are you ready to build like an engineer?**`,
    credentials: {
      title: 'Red Hat Certified Architect (RHCA)',
      role: 'Senior Software Engineer, Red Hat',
      focus: 'OpenShift Data Foundation (ODF) & Ceph Storage',
      experience: 'Enterprise-scale storage orchestration, Kubernetes operators, production infrastructure automation'
    },
    philosophy: [
      'Real production systems over theoretical concepts',
      'Build, break, debug, rebuild—the only way to learn deeply',
      'Open-source tools, enterprise-grade standards',
      'Certifications validate skills, not replace them',
      'If it works in tutorials but not in production, it doesn\'t work'
    ]
  },

  // ==========================================
  // TESTIMONIALS SECTION (Placeholder Structure)
  // ==========================================
  testimonials: {
    school: [
      {
        name: 'Mrs. Priya Sharma',
        relation: 'Parent, Class 11 Student',
        text: 'My son went from struggling with CBSE Python practicals to building a smart home device with NodeMCU. His confidence skyrocketed, and he scored 98/100 in boards. DevKnox made computer science actually interesting.',
        course: 'The Architecture Prep'
      },
      {
        name: 'Arjun Mehta',
        grade: 'Class 12, CBSE',
        text: 'Every other student memorized theory. I showed up to college interviews with a GitHub full of real projects. Got into BITS Pilani CS. DevKnox was the difference.',
        course: 'Board & Portfolio Master'
      }
    ],
    college: [
      {
        name: 'Rohan Desai',
        background: 'BCA Graduate, Now DevOps Engineer',
        text: 'I spent 3 years in college learning outdated Java. Spent 4 months at DevKnox learning Docker, K8s, and AWS. Got hired as a DevOps Engineer at a funded startup. Wish I found this earlier.',
        course: 'The Infrastructure Builder'
      },
      {
        name: 'Sneha Iyer',
        background: 'CS Graduate, Placed at Service-Based Company',
        text: 'I was stuck in a mass-hiring role with no real engineering work. Cleared AWS SAA and learned Kubernetes at DevKnox. Switched to a product company with 80% hike. Real skills = real leverage.',
        course: 'The Production Architect'
      }
    ]
  },

  // ==========================================
  // STATS SECTION
  // ==========================================
  stats: {
    students: '500+',
    studentsLabel: 'Students Trained',
    satisfaction: '98%',
    satisfactionLabel: 'Parent Satisfaction',
    placement: '100%',
    placementLabel: 'Project Completion',
    experience: '5+',
    experienceLabel: 'Years Teaching'
  },

  // ==========================================
  // CTA SECTIONS
  // ==========================================
  cta: {
    primary: 'Start Building Today',
    secondary: 'Book Free Consultation',
    whatsapp: 'Chat on WhatsApp'
  }
};

export default siteContent;
