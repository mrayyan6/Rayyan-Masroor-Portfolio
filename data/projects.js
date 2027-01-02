// make all of the descriptions below in simple english, add the details and those things in commenst

export const projects = [
  {
    // Main project, shown first and full width (featured). Details (checked against the public repo, 2026-12-31): React and TypeScript on Vite, installable PWA, IndexedDB through Dexie with sync to Supabase, row-level security that also needs a second login factor, Vercel server functions for the AI (Groq and Gemini, own keys), Kotlin Android app with a widget, reminders and Samsung Health. AGPL-3.0, v1.0.0 on 2026-12-27. The live link is a demo with sample data. Barcode scanner still being tested.
    id: 9,
    title: "Gymnivore",
    description:
      "An open source gym log and calorie tracker in one app. It works out the next weight for every set, estimates calories from a photo of your food, and keeps working without signal in the gym. An AI coach can suggest changes to your plan, but nothing changes until you approve it. You can try the demo without an account.",
    stack: ["React", "TypeScript", "Supabase", "PostgreSQL", "Kotlin", "PWA", "Vite", "Tailwind CSS"],
    type: "Open Source",
    status: "Early release",
    link: "https://gymnivore.vercel.app",
    github: "https://github.com/mrayyan6/gymnivore",
    image: "/projects/gymnivore.png",
    fit: "contain", // wide image with text and two phones: show it whole
    featured: true,
  },
  {
    // Details: Supabase Auth, PostgreSQL with row-level security, Supabase Storage for product images, CI/CD from GitHub (the old text said 'deployed on google', check before adding it back).
    id: 1,
    title: "KHUD",
    description:
      "A clothing store I built from scratch. Customers can browse, filter and add things to a cart, and there is an admin side for managing products, stock and categories. Login and the database run on Supabase, and the site updates by itself whenever I push to GitHub. The brand is getting a new name.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
    type: "Web App",
    status: "Completed",
    link: "https://khud-clothing-eight.vercel.app",
    github: "https://github.com/khudclothes-spec/Khud-Clothing",
    image: "/projects/charmeem.png",
  },
  {
    // Details: Node.js import pipeline into Supabase Storage, RLS policies, admin and customer roles, dynamic category routes.
    id: 2,
    title: "Anchor Associates & Builders",
    description:
      "A website for a building contractor in Islamabad, so the firm can manage its own project gallery. I wrote a script that moved their 36 project folders and 386 photos into the site in one go. Visitors browse the work by category, and the admin logs in to manage it.",
    stack: ["Next.js", "React", "Supabase", "PostgreSQL", "Tailwind CSS", "Node.js"],
    type: "Web App",
    status: "Completed",
    link: "https://www.anchorassociatesandbuilders.com/",
    github: "https://github.com/anchorassociatesbuilder-ai/anchor-builders",
    image: "/projects/anchor.jpg",
  },
  {
    // Details (checked against the project's GUIDE.md, 2026-12-13): maps scraper is Node.js + Playwright, website reading is Python + ScrapeGraph-ai with local Ollama, n8n runs it and writes straight into Supabase. Google Sheets was removed on 2026-08-10. Nothing in the project uses OpenRouter or Claude Haiku, so the old text was wrong. CRM is Next.js, emails go out over SMTP (Brevo).
    id: 3,
    title: "AI Lead Research Pipeline",
    description:
      "A system I built to find local businesses and help me write to them. It searches Google Maps, reads each business's website for contact details, and drafts a short personal email that I review before anything is sent. The leads go into a database, and I send and track the emails from a small CRM I built myself. The AI part runs on my own computer.",
    stack: ["n8n", "Next.js", "Supabase", "Playwright", "Python", "Ollama"],
    type: "AI Automation",
    status: "Completed",
    link: "https://leads-website-alpha.vercel.app/",
    github: "https://github.com/automationsquadteam-ux/leads-website",
    image: "/projects/lead-gen.jpeg",
    fit: "contain", // dashboard screenshot: show it whole instead of cropping
  },
  {
    // Details: Next.js SSR, Supabase catalog, role-based auth, custom Swiper.js carousel, audit covered client-side gating, missing middleware, session handling.
    id: 4,
    title: "Lumberwiz",
    description:
    "An online store for timber. The pages are built on the server so search engines can read them, the products come from a Supabase database, and admins and customers have separate logins. I added star ratings and reviews and my own image carousel. Afterwards I did a security check and fixed what I found: pages that were only hidden in the browser, a missing middleware layer, and how logins were remembered.",
    stack: ["Next.js", "React", "Supabase", "PostgreSQL", "Tailwind CSS", "Swiper.js"],
    type: "Web App",
    status: "Completed",
    link: "https://lumberwiz-2-0.vercel.app/",
    github: "https://github.com/mrayyan6/lumberwiz-2.0",
    image: "/projects/lumberwiz.png",
  },
  {
    // Details: XGBoost and scikit-learn models, pandas for the data, front end on Vercel.
    id: 5,
    title: "Match Outcome Predictor",
    description:
      "A hobby project that guesses the results of Premier League and La Liga matches. It looks at recent form, Elo ratings, home advantage and how the two teams did against each other before.",
    stack: ["Python", "XGBoost", "scikit-learn", "pandas", "JavaScript", "Vercel"],
    type: "Machine Learning",
    status: "Completed",
    link: "https://match-outcome-predictor.vercel.app/",
    github: "https://github.com/mrayyan6/match-outcome-predictor",
    image: "/projects/match-outcome-predictor.png",
  },
  {
    // Details: scikit-learn similarity on per-player stats, pandas and NumPy, front end on Vercel.
    id: 6,
    title: "Player Similarity Scout",
    description:
      "Pick a Premier League or La Liga player and it shows you the players whose stats look most like theirs.",
    stack: ["Python", "scikit-learn", "pandas", "NumPy", "JavaScript", "Vercel"],
    type: "Machine Learning",
    status: "Completed",
    link: "https://player-similarity-scout.vercel.app/",
    github: "https://github.com/mrayyan6/player-similarity-scout",
    image: "/projects/player-similarity-scout.png",
  },
  {
    // Details: scikit-learn model on season stats, pandas, RapidFuzz is in the stack (the old text never said what it does, so it is not described), front end on Vercel.
    id: 7,
    title: "Transfer Value Predictor",
    description:
      "Estimates what Premier League and La Liga players should be worth based on their season stats, then points out who the market seems to over or undervalue.",
    stack: ["Python", "scikit-learn", "pandas", "RapidFuzz", "JavaScript", "Vercel"],
    type: "Machine Learning",
    status: "Completed",
    link: "https://transfer-value-predictor.vercel.app/",
    github: "https://github.com/mrayyan6/transfer-value-predictor",
    image: "/projects/transfer-value-predictor.png",
  },
  {
    // Details: installable PWA, Transformers.js and ONNX Runtime run the models on the device, hosted on Cloudflare Pages. Status is Field Testing.
    id: 8,
    title: "Offline Voice Translator",
    description:
      "A voice translator between English and Russian that works completely on your phone, with no internet needed. You install it like an app on iOS or Android. It is still in testing.",
    stack: ["TypeScript", "React", "Vite", "Transformers.js", "ONNX Runtime", "PWA", "Cloudflare Pages"],
    type: "On-Device AI",
    status: "Field Testing",
    link: "https://ru-translator.pages.dev/",
    github: "https://github.com/mrayyan6/ru-translator",
    image: "/projects/translator.png",
  },
  {
    // Details: C#, WPF, .NET 10. A second small process restores the Windows taskbar if the bar ends. Idle 0.18% CPU, 213 MB (measured 2026-12-30). Public repo since 2027-01-02: source only, without the personal parts.
    id: 10,
    title: "Glass Bar",
    description:
      "My own taskbar for Windows 11, which takes the place of the normal one while it runs. It is made of floating glass sections for apps, battery, wifi and sound, and live rings for CPU, memory and disk. Click a ring to see what is using the most.",
    stack: ["C#", "WPF", ".NET 10"],
    type: "Desktop App",
    status: "In daily use",
    github: "https://github.com/mrayyan6/GlassBar",
    image: "/projects/glass-bar.png",
    video: "/projects/glass-bar.mp4",
    fit: "contain",
  },
];
