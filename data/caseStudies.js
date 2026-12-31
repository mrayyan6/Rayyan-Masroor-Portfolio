// Case study text for each project, keyed by the project id in data/projects.js.
// Every line restates something already in data/projects.js (descriptions and
// the Details comments). Do not add numbers or claims that are not there.

export const caseStudies = {
  9: {
    problem: "Gym apps do not know what you ate, and food apps do not know what you lifted.",
    architecture:
      "A React and TypeScript app built with Vite and installed as a PWA. It saves to IndexedDB on the phone and syncs with Supabase PostgreSQL. Server functions on Vercel call the AI, and a Kotlin Android app adds a home screen widget, reminders and Samsung Health.",
    decisions: [
      "Everything saves on the phone first and syncs later, so bad signal never stops a workout.",
      "Normal code works out weights, sets and targets. The AI only suggests, and nothing changes until you approve it.",
      "Row-level security in PostgreSQL also asks for a second login factor before any data can be read or changed.",
      "Each copy runs on its owner's own accounts and AI keys, and it also works with the AI switched off.",
    ],
    outcome:
      "Version 1.0.0 is public under AGPL-3.0, with a demo that needs no account. The barcode scanner is still being tested.",
  },
  10: {
    problem: "I wanted a taskbar that shows what my laptop is doing and looks the way I like.",
    architecture:
      "A C# and WPF app on .NET 10. It hides the Windows taskbar while it runs and draws its own sections, with a small panel at the top of the screen for time, volume and a timer.",
    decisions: [
      "A second small process brings the Windows taskbar back if the bar ever crashes.",
      "It starts at sign-in through a scheduled task, which is quicker than the usual startup list.",
      "A blurred copy of the wallpaper is used as the glass.",
    ],
    outcome:
      "I use it every day. When idle it took 0.18% CPU and 213 MB of memory on my laptop.",
  },
  1: {
    problem: "A clothing brand needed its own online store, with a way to manage products without touching code.",
    architecture:
      "Next.js, React, TypeScript and Tailwind CSS on the front end. Supabase provides login (Auth), the PostgreSQL database with row-level security, and Storage for product images.",
    decisions: [
      "Used Supabase for login, database and image storage so there is one backend to run.",
      "Row-level security in PostgreSQL controls who can read and change data.",
      "The site redeploys by itself whenever code is pushed to GitHub.",
    ],
    outcome:
      "A live store where customers browse, filter and add items to a cart, plus an admin side for products, stock and categories.",
  },
  2: {
    problem: "A building contractor in Islamabad needed a website where the firm can manage its own project gallery.",
    architecture:
      "Next.js and React with Tailwind CSS. Supabase PostgreSQL and Storage hold the data and photos, and a Node.js script imports the existing folders.",
    decisions: [
      "Wrote an import script instead of uploading photos by hand.",
      "Separate admin and customer roles, with row-level security on the data.",
      "Dynamic category routes so visitors can browse the work by category.",
    ],
    outcome:
      "36 project folders and 386 photos moved into the site in one go. Live at anchorassociatesandbuilders.com, with an admin login for managing the gallery.",
  },
  3: {
    problem: "Finding local businesses and writing to them one by one is slow, repetitive work.",
    architecture:
      "A Node.js and Playwright scraper searches Google Maps. Python with ScrapeGraph-ai and a local Ollama model reads each business's website. n8n runs the steps and writes to Supabase. A Next.js CRM handles review and tracking, and emails go out over SMTP (Brevo).",
    decisions: [
      "The AI part runs locally on Ollama, on my own computer.",
      "Every drafted email is reviewed by me before anything is sent.",
      "Replaced Google Sheets with Supabase on 2026-08-10, so n8n writes straight to the database.",
    ],
    outcome: "More than 1,000 leads collected (1,003 as of August 2026), sent and tracked from my own CRM.",
  },
  4: {
    problem: "A timber business needed an online store with separate logins for admins and customers.",
    architecture:
      "Next.js with server-side rendering, Supabase for the product catalog and role-based login, Tailwind CSS, and a custom carousel built on Swiper.js.",
    decisions: [
      "Pages are rendered on the server so search engines can read them.",
      "Added star ratings and reviews and a custom image carousel.",
      "Ran a security audit afterwards and fixed what it found: pages hidden only in the browser, a missing middleware layer, and how sessions were remembered.",
    ],
    outcome: "A live timber store with admin and customer roles, reviews, and the audit findings fixed.",
  },
  5: {
    problem: "Wanted to see how well match results in the Premier League and La Liga can be predicted from past data.",
    architecture: "Python with pandas for the data, XGBoost and scikit-learn for the models, and a JavaScript front end on Vercel.",
    decisions: [
      "Features are recent form, Elo ratings, home advantage and head-to-head history.",
      "Gradient-boosted trees (XGBoost) for the prediction model.",
    ],
    outcome: "A hobby project with a live demo that predicts Premier League and La Liga match results.",
  },
  6: {
    problem: "Wanted a quick way to find players who play like a given player, using stats instead of reputation.",
    architecture: "Python with pandas, NumPy and scikit-learn, and a JavaScript front end on Vercel.",
    decisions: ["Similarity is computed on per-player stats, so the result depends on the numbers and not on the name."],
    outcome: "A live tool where you pick a Premier League or La Liga player and see the players with the most similar stats.",
  },
  7: {
    problem: "Wanted to see which players the transfer market might be over or undervaluing.",
    architecture: "Python with pandas and scikit-learn for the model, RapidFuzz in the data stack, and a JavaScript front end on Vercel.",
    decisions: ["Estimates value from season stats, then compares the estimate with the market value."],
    outcome: "A live tool that estimates what Premier League and La Liga players should be worth and points out who looks over or undervalued.",
  },
  8: {
    problem: "A voice translator that needs no internet connection.",
    architecture:
      "A TypeScript, React and Vite app installed as a PWA. Transformers.js and ONNX Runtime run the models on the device. Hosted on Cloudflare Pages.",
    decisions: [
      "The models run on the phone, so there is no server and no network call while translating.",
      "Shipped as a PWA so it installs like an app on iOS and Android.",
    ],
    outcome: "An English and Russian voice translator that works fully offline. Status: field testing.",
  },
};
