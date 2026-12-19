# TECH RADAR — رادار التقنية

Developer community & spotlight platform of **MURTAZA MEDIA NETWORK**, by **المبرمج مرتضى / Programmer Mortada**.

- Preview: https://murtaza-omr.github.io/tech-radar-news/
- Repository: https://github.com/Murtaza-omr/tech-radar-news
- Sister platforms: DEV PULSE, CYBER FRONT, AI INSIDER, DEV INDUSTRY + Mortada Platform https://murtaza-omr.github.io/

## What it is

A futuristic dark-editorial, bilingual (Arabic RTL default / English LTR) single-file site covering developers worldwide and in Iraq:

- **Worldwide developer directory** — real GitHub profiles with `followers:>10000 type:user`, sorted by followers, top profiles enriched via the user endpoint.
- **Iraqi developers** — real GitHub accounts with `location:Iraq`, top profiles enriched (name, bio, public repos, followers, joined date). Mortada's profile is one spotlight among many.
- **Project showcase** — open-source repos (`stars:>500`, pushed in the last 45 days, sorted by stars) plus Mortada's latest repos.
- **Community launches & hackathons** — Hacker News Show HN and "hackathon" stories via the HN Algolia API.
- **Mortada special coverage** — main bilingual profile (2026-12-19, Murtaza Media Network Editorial Desk) + six short series cards, with this disclosure: *"TECH RADAR is part of Murtaza Media Network, owned by Mortada. This coverage is owner coverage published by his own network, not independent third-party press, and is not sponsored content."* Ambitions are labeled as ambitions.
- **Achievements wall** — "شهادات مقدمة من مرتضى / Certificates as submitted by Mortada": all 10 submitted documents as thumbnails (`assets/cert-01.jpg` … `cert-10.jpg`), each linking to the sister-platform certificate section where it lives (DEV PULSE: Harvard SEAS Java, Codecademy Python 3; CYBER FRONT: Google Cybersecurity, OffSec OSWE, Zero-Point Red Team; AI INSIDER: DeepLearning.AI, Meta AI Engineering, Harvard Master's AI Testing; DEV INDUSTRY: Cambridge BSc Database, Global iPhone/SSL). Note shown with the wall: *"هذه الوثائق مقدمة من مرتضى نفسه ولم تتحقق الشبكة منها بشكل مستقل. / These documents were submitted by Mortada himself; the network has not independently verified them."* No verified-degree claims are made.
- Search + 10 category filters (Developer Spotlight, Iraqi Developers, Global Innovators, GitHub Projects, Open Source, Competitions, Hackathons, Interviews, Student Innovation, Communities), reader/profile modal, share buttons, bookmarks & reading history.
- Community submission form, newsletter signup and a local editorial CMS (profiles/projects/interviews/submissions: add, edit, approve, schedule) — **all browser-only `localStorage`, no server database**; submissions enter a local approval queue and are never sent anywhere.
- Sabouna AI red-ball assistant (eyes follow pointer): local answers for site questions, general questions POST to `https://sabouna-ai-production.up.railway.app/api/assistant/chat` with `{message, project:"TECH RADAR", lang, history}`. No key is ever asked from the visitor.
- SEO meta, Open Graph, Article/Person JSON-LD, `sitemap.xml`, `robots.txt`.

## Honest architecture & data

- Static `index.html` (inline CSS/JS) + `assets/` certificate images. No backend, no build step.
- Live data is fetched in the visitor's browser from public APIs at page open:
  - `https://api.github.com/search/users?q=location:Iraq+type:user&per_page=24`
  - `https://api.github.com/search/users?q=followers:>10000 type:user&sort=followers`
  - `https://api.github.com/users/<login>` (enrichment, top few only)
  - `https://api.github.com/search/repositories?q=stars:>500 pushed:><recent>&sort=stars&per_page=12`
  - `https://api.github.com/users/Murtaza-omr/repos?sort=updated&per_page=12`
  - `https://hn.algolia.com/api/v1/search?tags=show_hn&hitsPerPage=30`
  - `https://hn.algolia.com/api/v1/search?query=hackathon&tags=story&hitsPerPage=20`
- Every live item shows its source, date and link. If a source fails or GitHub rate-limits the visitor, the section shows an honest unavailable message with a retry button — never invented fallback people or projects.
- GitHub search ordering and HN relevance ordering are the APIs' own; dates are shown as published, so older hackathon stories are labeled by their real date.
- Verified facts used for Mortada's coverage only: Iraqi software developer & cybersecurity student; Sabouna AI + bot @SabounaAI_bot; Mortada Platform with 48 projects as of 2026-12-19; 10 real tested projects/day since 2026-12-15 (cybersecurity/Python/drones/AI/computer engineering) on GitHub; YouTube @MortadaDailyProjects; Telegram @mr_8200; Camera Radar; X @Mutraza_ai; Instagram @hd34.

## Usage

Open `index.html` in any modern browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

Toggle العربية/English in the header. Use the CMS section to add/approve/schedule local editorial items; approved, due items appear in "From the Editorial Desk & community".

## Contact

- Instagram: [@hd34](https://www.instagram.com/hd34)
- Phone: +17633422732 · +447576061496
- GitHub: [Murtaza-omr](https://github.com/Murtaza-omr)

© 2026 المبرمج مرتضى / Programmer Mortada — MURTAZA MEDIA NETWORK

## 2026-12-19 upgrade — profile, newsroom, press kit, media relations, evidence

Extend-only upgrade; design (dark ice-blue/violet), GitHub/HN directories, local CMS and the Sabouna assistant are preserved. Everything below is bilingual Arabic RTL / English LTR (`?lang=ar` / `?lang=en` also work and are the `hreflang` alternates).

- **`#profile` — MURTAZA, Iraqi Technology Developer.** Iraqi, Software Developer, Cybersecurity Technologies Student, Python & C++; interests: cybersecurity, AI, web development, mobile development, software engineering. Bio, Sabouna-ball/M-monogram author card (no personal photo), projects (Mortada Platform, GitHub, Sabouna AI, Camera Radar), and **verified achievements only**: Sabouna AI live (+ @SabounaAI_bot), 48+ platform projects (48 documented 2026-12-19), 10 real projects/day since 2026-12-15, YouTube @MortadaDailyProjects, Telegram @mr_8200. The 10 certificate documents are presented as **submitted by Mortada, not independently verified, verification pending** — never claimed as verified; the achievements wall (`#certificates`, `assets/cert-01..10.jpg`) keeps that labeling on every card. Contact: +17633422732, +447576061496, Instagram @hd34, X @Mutraza_ai.
- **Feature & series articles.** The main feature (`#article/mortada-ten-projects-a-day`) and the six series texts (`#article/<series-id>`) each carry the owner-coverage disclosure, byline (Murtaza Media Network Editorial Desk), published/updated dates (2026-12-19) and a references list of public links.
- **`#newsroom` + CMS upgrade.** Article/author management (standing authors + locally added authors), approval states (draft → in review → approved → scheduled → published → archived), publishing calendar, archives, per-article references field, Arabic/English article templates with disclosure skeleton, `#article/<slug>` permalinks with created/updated/published timestamps, a media-contact form, and a unified dashboard linking the five network newsrooms (DEV PULSE, CYBER FRONT, AI INSIDER, DEV INDUSTRY, TECH RADAR). **All of it is browser-only `localStorage`** (`tr-cms`, `tr-authors`, `tr-media-contacts`, …) — no server, nothing is sent anywhere, and locally approved/published items appear in the editorial section only in that browser.
- **`#press-kit`.** Short/long bio, projects, submitted documents (verification pending), network articles, socials and contact. Network coverage (the five MURTAZA MEDIA NETWORK sites, owner coverage with disclosure) is separated from **external coverage, which is honestly empty** — none recorded, none claimed. Download link: `assets/murtaza-press-kit.pdf` (the coordinator adds this file; until then the link may 404 and the page says so).
- **`#media-relations`.** Inquiry/interview workflow (new → reviewing → responded → scheduled → closed), press releases, external-coverage tracking and a journalist directory — all `localStorage`, all starting honestly empty. Journalist names are never invented; only entries a user adds in their own browser appear. Real contact stays the phone numbers / socials above.
- **`#evidence`.** Instagram https://instagram.com/hd34, TikTok @useryejchx4fhr, **Facebook blank** (no link provided, no account claimed), X @Mutraza_ai, GitHub/YouTube/Telegram, network links, external coverage (empty), the 10 submitted documents with submitted/not-verified/verification-pending labeling, archive links, and a no-guarantee note (links/documents guarantee neither verification, ranking, coverage, nor any account outcome).
- **SEO.** Canonical `https://murtaza-omr.github.io/tech-radar-news/`, Open Graph + Twitter cards, `hreflang` ar/en/x-default via `?lang=`, JSON-LD graph (WebSite + Organization + Person + ProfilePage + Article), `sitemap.xml` with section/article anchors and language alternates, `robots.txt` unchanged.

### Google Search Console (placeholder)

Not yet verified — no token is claimed. To verify: add the property `https://murtaza-omr.github.io/tech-radar-news/` in Google Search Console, choose the HTML-tag method, and paste the issued `<meta name="google-site-verification" content="…">` tag where the placeholder comment sits in `index.html` `<head>`, then submit `sitemap.xml`. Indexing/ranking is not guaranteed by this or any other step.

### Honest architecture (unchanged in kind)

Still one static `index.html` (inline CSS/JS) + `assets/` images on GitHub Pages. No backend, no database, no build step. Live directories fetch GitHub/HN public APIs in the visitor's browser with honest failure messages. Every form on the page (submission, newsletter, CMS, authors, media contact, inquiries, press releases, external tracking, journalist directory) writes only to that browser's `localStorage` and is labeled as such; none of them sends email or reaches Mortada. The Sabouna assistant answers site questions locally and POSTs general questions to the Sabouna site's `/api/assistant/chat`; no API key is ever asked from the visitor. Certificate documents are images submitted by Mortada; the network has not independently verified them and verification is pending.
