# Devknox - Premium Tech Coaching Institute Website

![Devknox](https://img.shields.io/badge/Devknox-Premium%20Tech%20Academy-00D9FF?style=for-the-badge)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![Tailwind](https://img.shields.io/badge/Tailwind-3.0-38B2AC?style=for-the-badge&logo=tailwind-css)

## 🚀 About Devknox

Devknox is a premium tech coaching institute in India that bridges the gap between school theory and industry-grade skills. We use hands-on IoT and hardware as an exciting hook while teaching rigorous fundamentals: Linux, Python, Docker, Kubernetes, and DevOps.

**The Devknox Method:** Fun projects that demand rigorous fundamentals. No shortcuts.

---

## 🎨 Design System

### Color Palette
- **Deep Space Black:** `#0A0E27` (background)
- **Electric Cyan:** `#00D9FF` (primary CTA, accents)
- **Neon Purple:** `#A78BFA` (secondary accents)
- **Soft Gray:** `#8B92A8` (body text)
- **Success Green:** `#10B981` (checkmarks)

### Typography
- **Headlines:** Inter Black / Poppins Bold
- **Body:** Inter Regular
- **Code/Tech:** JetBrains Mono

### Visual Style
- Dark-mode hacker/developer aesthetic
- Glassmorphism cards
- Gradient accents (cyan-to-purple)
- Minimalist, geometric icons

---

## 📦 Installation

### Prerequisites
- Node.js 16+ and npm/yarn
- Git

### Setup

```bash
# Clone the repository
git clone https://github.com/AbhixGupta/website-Devknox.git
cd website-Devknox

# Install dependencies
npm install

# Install required packages
npm install lucide-react

# Install Tailwind CSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Start development server
npm start
```

---

## 🏗️ Project Structure

```
website-Devknox/
├── src/
│   ├── components/
│   │   ├── LandingPage.jsx          # Main landing page (Hero + Courses)
│   │   ├── AdditionalComponents.jsx # Navbar, Footer, Testimonials, etc.
│   │   └── ...
│   ├── App.jsx
│   ├── index.css
│   └── index.js
├── public/
│   └── index.html
├── tailwind.config.js               # Tailwind configuration
├── IMPLEMENTATION_GUIDE.md          # Complete implementation guide
└── README.md
```

---

## 🎯 Key Features

### Landing Page Sections
1. ✅ **Hero Section** - Punchy headline, value prop, dual CTAs
2. ✅ **Problem/Reality Check** - Exposes the gap in current education
3. ✅ **Course Pathways** - Three distinct tracks (Class 8-10, 11-12, College/Job Seekers)
4. ✅ **Project Showcase** - Real student projects with GitHub/demo links
5. ✅ **Testimonials** - Before/after transformations
6. ✅ **Parent Assurance** - Board exam mastery + portfolio building
7. ✅ **FAQ Section** - Address common objections
8. ✅ **Final CTA** - Free tech audit offer

### Components
- **Navbar** - Responsive navigation with mobile menu
- **Footer** - Links, contact info, social media
- **Testimonial Cards** - Student/parent testimonials with before/after
- **Project Cards** - Student project showcase with tech stack
- **Stats Section** - Key metrics and achievements
- **Floating WhatsApp Button** - Quick contact for Indian market

---

## 🎨 Customization

### Update Contact Information

In `AdditionalComponents.jsx`, replace:
```jsx
// WhatsApp number
href="https://wa.me/91XXXXXXXXXX"

// Email
href="mailto:hello@devknox.in"
```

### Update Founder Information

In `IMPLEMENTATION_GUIDE.md`, replace:
```markdown
I'm [Your Name], and I've spent [X years] building production systems
```

### Add Real Testimonials

Edit the `testimonials` array in `AdditionalComponents.jsx`:
```jsx
const testimonials = [
  {
    quote: "Your testimonial here...",
    author: "Student/Parent Name",
    role: "Class/Role",
    beforeAfter: {
      before: "Before state",
      after: "After state"
    }
  }
];
```

### Add Real Projects

Edit the `projects` array in `AdditionalComponents.jsx`:
```jsx
const projects = [
  {
    title: "Project Name",
    description: "Project description",
    techStack: ["Tech1", "Tech2"],
    githubUrl: "https://github.com/...",
    demoUrl: "https://...",
    studentName: "Student Name",
    studentClass: "Class X"
  }
];
```

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Netlify

```bash
# Build the project
npm run build

# Drag & drop the build folder to Netlify
```

### Deploy to GitHub Pages

```bash
# Install gh-pages
npm install -D gh-pages

# Add to package.json
"homepage": "https://abhixgupta.github.io/website-Devknox",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}

# Deploy
npm run deploy
```

---

## 📱 Indian Market Optimizations

### WhatsApp Integration
- Floating WhatsApp button (bottom-right)
- Pre-filled message template
- Mobile-optimized for easy tapping

### Pricing Display
- Upfront pricing in INR (₹)
- EMI options
- Early bird discounts

### SEO Keywords
- "computer coaching [city]"
- "python classes for kids [city]"
- "CBSE computer science coaching"
- "DevOps training India"

---

## 📊 Analytics Setup

### Google Analytics

Add to `public/index.html`:
```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

Track events:
- CTA button clicks
- Course card interactions
- WhatsApp button clicks
- Form submissions

---

## 🎓 Course Tracks

### Track 1: The Foundation (Class 8-10)
**Duration:** 12 months  
**Outcome:** GitHub portfolio with 5+ IoT/Python projects

**What They'll Build:**
- IoT weather stations
- Home automation systems
- Telegram bots

**What They'll Learn:**
- Linux command line
- Python (algorithmic thinking)
- Computer architecture & networking

---

### Track 2: Board & Portfolio Mastery (Class 11-12)
**Duration:** 18 months  
**Outcome:** 95%+ in CS boards + college-ready portfolio

**What They'll Build:**
- Full-stack web apps (deployed)
- Machine Learning models
- CBSE project submissions that work

**What They'll Learn:**
- CBSE Python/C++/SQL mastery
- Git, Docker, APIs, databases
- Technical documentation

---

### Track 3: The Architect (College/Job Seekers)
**Duration:** 6-12 months  
**Outcome:** Job-ready DevOps/ML skills

**What They'll Build:**
- Microservices on Kubernetes
- CI/CD pipelines
- Production-scale ML systems

**What They'll Learn:**
- Docker, Kubernetes, cloud platforms
- System design
- Production-ready code practices

---

## 🛠️ Tech Stack

**Frontend:**
- React 18
- Tailwind CSS 3
- Lucide React (icons)

**Build Tools:**
- Create React App / Vite
- PostCSS
- Autoprefixer

**Deployment:**
- Vercel / Netlify / GitHub Pages

---

## 📧 Support

- **Email:** hello@devknox.in
- **WhatsApp:** +91-XXXXX-XXXXX
- **GitHub:** [@AbhixGupta](https://github.com/AbhixGupta)

---

## 📄 License

This project is proprietary software for Devknox Tech Academy.

---

## 🙏 Acknowledgments

Built with passion to transform tech education in India. From blackboard AI to production servers. 🚀

---

**Ready to build real tech?** → [Book Free Tech Audit](https://devknox.in)
