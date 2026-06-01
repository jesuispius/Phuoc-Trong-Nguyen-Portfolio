/* ============================================================
   Portfolio content — single source of truth.
   Edit this file to update copy; components render from it.
   `accent` markers in strings become <span class="accent"> spans.
   ============================================================ */

export const profile = {
  name: "Phuoc Nguyen",
  initials: "PN",
  role: "Software Engineer",
  email: "phuocpius.nguyen8@gmail.com",
  firstName: "Phuoc",
  lastName: "Nguyen",
  greetings: ["Hello.", "Xin chào.", "Bonjour."],
  links: {
    linkedin: "https://www.linkedin.com/in/phuoc-nguyen-trong/",
    github: "https://github.com/jesuispius",
  },
};

export const nav = {
  links: [
    { idx: "01", label: "About", href: "#about" },
    { idx: "02", label: "Experience", href: "#experience" },
    { idx: "03", label: "Work", href: "#work" },
    { idx: "04", label: "Skills", href: "#skills" },
  ],
  cta: { label: "Let's talk", href: "#contact" },
};

export const marquee = [
  "React", "TypeScript", "Python", "Node.js", "AWS CDK", "GCP",
  "Next.js", "Figma", "PostgreSQL", "DynamoDB", "Flask", "Streamlit",
];

/* Paragraphs use a lightweight token syntax:
   [[hl:...]]  -> brush-highlighted phrase
   [[muted:...]] -> muted text
   [[accent:...]] -> accent-colored text   */
export const about = {
  eyebrow: "01 / Profile",
  heading: "Engineer with a [[accent:product mind.]]",
  paragraphs: [
    {
      size: 21,
      delay: 0,
      text: "[[hl:Frontend engineer at heart, full-stack when it counts.]] For the past years, I've built the products startups actually bet on, shipping them from first commit to production and shaping the design along the way.",
    },
    {
      size: 21,
      delay: 1,
      text: "I care most about the part people touch every day: [[hl:fast, polished interfaces that feel effortless.]] And when one needs something solid behind it, I go all the way down to the API, the database, and the cloud to make it real.",
    },
    {
      size: 21,
      delay: 2,
      text: "[[muted:I'm happiest turning a messy problem into software people genuinely enjoy using — always [[hl:willing to learn, build, and repeat]] until it just works.]]",
    },
  ],
};

export const experience = {
  eyebrow: "02 / Experience",
  heading: "Where I've [[accent:shipped.]]",
  jobs: [
    {
      now: true,
      when: "May 2025 — Present",
      place: "DataCaliper LLC",
      role: "Software Engineer",
      at: "@ DataCaliper",
      bullets: [
        "Supported a [[b:post-acquisition product transition]], transferring technical knowledge, business logic, and platform context from Purs.digital.",
        "Developed, debugged, and maintained [[b:full-stack features]] with React, TypeScript, Python (Flask), Firestore, BigQuery, and other GCP services.",
        "Resolved [[b:16+ high-priority API issues]] in the first month — cutting error rates 25% and restoring critical web-portal functionality.",
        "Closed [[b:90+ critical Jira tickets]] in 6 months, raised test coverage to 85%, and advanced the next-gen portal to production-ready status.",
      ],
      tags: ["React", "TypeScript", "Python", "Flask", "Firestore", "BigQuery", "GCP"],
    },
    {
      now: false,
      when: "Oct 2022 — May 2025",
      place: "iCashe Inc. · Portland, OR",
      role: "Software Engineer",
      at: "@ iCashe (Purs.digital)",
      bullets: [
        "Built and launched core products for [[b:Purs.digital]], an early-stage startup — the merchant portal, payment portal, and checkout widget — in React.js.",
        "Designed [[b:end-to-end UX in Figma]] for iOS, Android, and responsive web, shaping merchant onboarding and customer flows.",
        "Implemented backend and infrastructure with [[b:AWS CDK, Lambda, DynamoDB, and S3]], improving reliability and accelerating release cycles.",
        "Created an internal [[b:analytics & monitoring dashboard]] (Streamlit, Python, CloudWatch, Pinpoint) that cut debugging and issue-detection time 2–3×.",
        "Managed sprint planning and cross-functional coordination in ClickUp to prioritize and deliver features rapidly.",
      ],
      tags: ["React.js", "Figma", "AWS CDK", "Lambda", "DynamoDB", "S3", "Streamlit", "Python"],
    },
  ],
};

export const work = {
  eyebrow: "03 / Selected Work",
  heading: "Products I helped [[accent:bring to life.]]",
  cards: [
    {
      no: "01",
      title: "Merchant Portal",
      desc: "The control center for Purs.digital merchants — built from scratch in React.js, establishing the foundation of the company's platform for onboarding, management, and payouts.",
      tags: ["React.js", "AWS", "UX"],
    },
    {
      no: "02",
      title: "Payment Portal & Checkout Widget",
      desc: "Customer-facing payment flows and an embeddable checkout widget powering transactions across the platform — designed for reliability and a frictionless experience.",
      tags: ["React.js", "Lambda", "DynamoDB"],
    },
    {
      no: "03",
      title: "Analytics & Monitoring Dashboard",
      desc: "An internal tool in Streamlit + Python integrating CloudWatch and Amazon Pinpoint, giving the team real-time visibility and cutting issue-detection time by 2–3×.",
      tags: ["Streamlit", "Python", "CloudWatch"],
    },
    {
      no: "04",
      title: "Next-Gen Web Portal",
      desc: "Drove a legacy portal to production-ready status post-acquisition — resolving major defects, adding unit tests to 85% coverage, and stabilizing critical APIs.",
      tags: ["React", "TypeScript", "GCP"],
    },
  ],
};

export const projects = {
  eyebrow: "04 / Projects",
  heading: "[[white:Built to ]]learn.",
  items: [
    {
      no: "01",
      when: "Jan — Jun 2022",
      context: "Capstone · Portland State University",
      title: "Open-Source Security Camera System",
      desc: "A six-month capstone with a seven-person team: an open-source security-camera prototype that protects images and video with [[b:end-to-end encryption]] and privacy. I researched the Matrix client and the encrypt/decrypt layer, wireframed the UI, and built most of the React web frontend.",
      tags: ["React.js", "Matrix", "Raspberry Pi", "MotionEye", "E2E Encryption"],
    },
    {
      no: "02",
      when: "Jan — Mar 2022",
      context: "CS 445 · Machine Learning",
      title: "Bank Marketing Campaigns Prediction",
      desc: "A five-person final project building [[b:ML models]] to predict whether a client subscribes to a term deposit, using a Portuguese bank's direct-marketing (phone-call) data. I handled data preprocessing, the Naïve Bayes model, and the visualizations.",
      tags: ["Python", "Machine Learning", "Naïve Bayes"],
    },
    {
      no: "03",
      when: "Jan — Mar 2022",
      context: "CS 410 · Computer Vision",
      title: "Real Image → Artistic Picture Transformation",
      desc: "A tool that turns photographs into artistic renders, with [[b:image-processing algorithms implemented from scratch]] — no OpenCV or related libraries. I built the color-space transfer, several filter and blur algorithms, and the user interface.",
      tags: ["Python", "Streamlit", "Computer Vision"],
    },
    {
      no: "04",
      when: "Sep — Dec 2021",
      context: "CS 410P · Frontend Web Dev",
      title: "Stock Tracking Web App",
      desc: "A two-person final project: a [[b:real-time stock website]] pulling quotes and breaking news from the Yahoo Finance API. Built in React, tested with Lighthouse, and deployed to Heroku.",
      tags: ["React", "JavaScript", "SCSS", "Bootstrap", "Heroku"],
    },
  ],
};

export const skills = {
  eyebrow: "05 / Tech and Toolkit",
  heading: "What I [[accent:work with.]]",
  root: "Tech Stack",
  columns: [
    {
      title: "Frontend",
      delay: 0,
      items: [
        "React",
        "TypeScript · JavaScript (ES6+)",
        "Tailwind CSS · Material UI",
        "Mantine · Bootstrap",
        "Streamlit · Data UIs",
        "Responsive UI · Accessibility",
      ],
    },
    {
      title: "Backend & Cloud",
      delay: 1,
      items: [
        "Node.js · Express",
        "Python · Flask",
        "AWS — Lambda · S3 · CDK",
        "GCP — Firestore · BigQuery",
        "REST APIs",
      ],
    },
    {
      title: "Data & Tooling",
      delay: 2,
      items: [
        "PostgreSQL · MySQL",
        "DynamoDB · MongoDB",
        "Figma · Git",
        "Jest · Cypress",
        "Jira · ClickUp",
        "Claude Code · Gemini · GPT",
      ],
    },
  ],
};

export const softSkills = {
  eyebrow: "06 / Soft Skills",
  heading: "Beyond the [[accent:code.]]",
  cards: [
    { no: "01", title: "Organizational planning", desc: "Sprint planning and roadmaps that keep cross-functional teams shipping on time." },
    { no: "02", title: "Cross-functional collaboration", desc: "Working fluidly across design, product, and engineering to move fast together." },
    { no: "03", title: "Analytical thinking", desc: "Breaking messy, ambiguous problems into clear, testable, prioritized steps." },
    { no: "04", title: "Creative problem-solving", desc: "Finding the simplest path through tricky constraints and edge cases." },
    { no: "05", title: "Independent ownership", desc: "Driving features from the first idea all the way through to production." },
  ],
};

export const education = {
  eyebrow: "07 / Education",
  heading: "[[white:Where it all ]][[accent:started.]]",
  schools: [
    {
      when: "Jun 2020 — Jun 2022",
      school: "Portland State University",
      degree: "Bachelor of Computer Science",
      honor: "Summa Cum Laude · International Student Achievement Scholarship · President's List every quarter",
      gpa: "4.0",
    },
    {
      when: "Apr 2018 — Jun 2020",
      school: "Portland Community College",
      degree: "Associate of Science — Transfer Program",
      honor: "",
      gpa: "4.0",
    },
  ],
};

export const contact = {
  eyebrow: "Let's build something",
  cta: "Say hello",
  sub: "Got a spark, a challenge, or a product waiting to exist? Let's turn it into something real.",
  button: "CONTACT ME",
};
