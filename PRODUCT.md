# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary audience:** Technical recruiters and AI/ML engineering hiring managers evaluating Srimad Snehashis for internships, research-adjacent roles, and full-time AI/ML, Generative AI, or Data Science positions.
- **Evaluation job:** Rapidly verify real engineering depth—model fine-tuning, retrieval pipelines, on-device SLM inference, predictive modeling, and full-stack product delivery—backed by verifiable code, authentic project scopes, and transparent metrics.

## Product Purpose

A personal portfolio website for Srimad Snehashis (B.Tech Computer Science (Hons) student at XIM University, Class of 2028) designed to present technical skills, internship experience, five core AI/ML and data science builds, academic background, achievements, and certifications in a clear, scannable, recruiter-friendly experience that converts interest into direct contact.

## Positioning

Unlike generic CS student portfolios that list surface-level tutorials or static claims, Srimad's portfolio showcases **end-to-end applied AI systems**—combining local/private Small Language Models (Gemma 3 1B via `llama.cpp`), grounded multi-version RAG pipelines (`NexaDesk-RAG`), browser-based LLM privacy analysis (`Otto`), retail predictive analytics (`NeuralRetail AI`), and constrained quantitative optimization (`Hybrid Portfolio Optimizer`)—each paired with real product-style demonstrations and clear architectural transparency.

## Operating Context

- **Evaluation flow:** Visitors scan the hero identity and technical focus, review internship experience and interactive/visual previews of five featured projects, filter projects by domain (`Generative AI`, `AI/ML`, `Data Science`, `Full Stack`), inspect the categorized technical toolkit and credentials, and initiate contact via email, phone, GitHub, or LinkedIn.
- **Data architecture:** Centralized typed configuration in [profile.ts](src/data/profile.ts), [projects.ts](src/data/projects.ts), [experience.ts](src/data/experience.ts), and [skills.ts](src/data/skills.ts) so projects, URLs, and credentials can be maintained without modifying UI components.
- **Local runtime:** Built with Vite + React + TypeScript (`npm run dev` / `npm run build`), supporting persistent light/dark theme switching via `localStorage` (`portfolio-theme`).

## Capabilities and Constraints

- **Confirmed features:** Sticky section-aware navigation with mobile menu; persistent light/dark theme toggle; hero with technical neural topology visual; About section; vertical experience timeline; five featured projects with domain filtering and visual product previews; categorized skills without fabricated proficiency percentages; education timeline; IEEE Day Ideathon 2025 finalist achievement; certifications; contact section with copy-to-clipboard email action; and dynamic-year footer.
- **Strict honesty & non-fabrication rule:** Never invent experience, achievements, certificate verification IDs, live demo URLs, repository URLs, or project statistics.
- **Pending real assets (kept strictly as editable placeholders until provided):**
  - LinkedIn profile URL (`linkedinUrl` in [profile.ts](src/data/profile.ts))
  - Profile portrait photograph (`profileImageUrl` in [profile.ts](src/data/profile.ts))
  - Specific GitHub repository URL and live demo URL for `NeuralRetail AI` ([projects.ts](src/data/projects.ts))
  - Specific GitHub repository URL for `Hybrid Portfolio Optimizer` ([projects.ts](src/data/projects.ts))
  - Certificate verification URLs for Oracle Cloud Infrastructure 2025 certifications and CodeWithHarry Data Science Course ([experience.ts](src/data/experience.ts))
- **Financial disclaimer constraint:** `Hybrid Portfolio Optimizer` metrics (`22.42%` out-of-sample CAGR, `1.48` Sharpe ratio, `199/199` passing tests, `2021–2026` backtesting period) must always be presented strictly as historical backtesting results, never as guaranteed future returns.

## Brand Commitments

- **Identity:** `SRIMAD.` / Srimad Snehashis — `AI/ML Engineer | Generative AI | Data Science`.
- **Voice:** Direct, technical, grounded, and recruiter-friendly—clear hierarchy without hype or generic filler.
- **Binding visual constraint:** Strictly black, white, grey, charcoal, and subtle blue accents (`#FFFFFF`, `#F7F7F7`, `#171717`, `#737373`, `#E5E5E5`, `#3B82F6` in light theme; `#0A0A0A`, `#141414`, `#F5F5F5`, `#A3A3A3`, `#262626`, `#60A5FA` in dark theme). Purple, violet, fuchsia pink, magenta, neon pink, and purple/pink gradients are explicitly forbidden anywhere on the site.

## Evidence on Hand

- **Internships:**
  - `EMESYS SOFTWARE SOLUTIONS` — AI Intern (September 2026 – November 2026)
  - `AMDOX TECHNOLOGIES` — Data Science Intern (June 2026 – August 2026)
- **Verified GitHub repositories:**
  - `NexaDesk-RAG`: `https://github.com/srimad1111/RAG-Based-Enquiry-System`
  - `Otto`: `https://github.com/srimad1111/otto`
  - `Personal Finance SLM`: `https://github.com/srimad1111/Personal-Finance-SLM`
  - GitHub profile: `https://github.com/srimad1111`
- **Verified backtest & test figures (`Hybrid Portfolio Optimizer`, 2021–2026):** `22.42%` out-of-sample CAGR, `1.48` Sharpe ratio, `199/199` passing unit and integration tests.
- **Education, recognition & credentials:** XIM University (B.Tech CS Hons, 2024–2028), Kendriya Vidyalaya Bhubaneswar (2017–2023), Finalist – IEEE Day Ideathon 2025, OCI 2025 Certified Generative AI Professional, OCI 2025 Certified Data Science Professional, Data Science Course by CodeWithHarry.
- **Direct contact:** `srimadsnehashis@gmail.com`, `+91 9855387275`.

## Product Principles

1. **Proof over hype:** Lead with concrete system architectures, real repositories, and interactive product snapshots rather than abstract buzzwords or fake skill percentages.
2. **Recruiter scannability first:** Keep role timelines, tech stacks, and project capabilities structured so an engineer or hiring manager can evaluate depth in seconds.
3. **Strict factual integrity:** Represent unprovided links, portraits, and credentials transparently as editable placeholders and frame quantitative results with accurate scope and disclaimers.
4. **Restrained craft across both themes:** Maintain identical clarity, contrast, and calm visual hierarchy across light and dark modes while honoring the strict monochrome-and-blue boundary.
