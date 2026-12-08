# Duong Nhat Tinh — Site Content (EN)

> Source of truth for the text on the resume site (`index.html`, English version).
> Use it as the content base for new pages. Section labels in *italics* are the
> retro-game names the current page shows; the plain heading is the neutral name.
>
> **Rule:** every commit that changes site text must also update this file and add
> an entry to the [Changelog](#changelog) at the bottom.

---

## Meta

- **Page title:** Duong Nhat Tinh — Team Lead | Solution Architect
- **Description:** Duong Nhat Tinh — Team Lead, Solution Architect and Full Stack Engineer based in Ho Chi Minh City.
- **OG image:** `assets/avatar.jpg`
- **Languages on site:** EN (markup), JA, VI

## Navigation

About · Quests · Missions · Wins · Skills · Creds · Contact

---

## Hero

- **Prompt:** `C:\> WHOAMI_`
- **Name:** DUONG NHAT TINH
- **Roles:** TEAM LEAD · SOLUTION ARCHITECT · FULL STACK ENGINEER
- **Lead:** 9+ years in software engineering, including 5+ years leading cross-functional teams that deliver enterprise-grade solutions for Japanese customers.
- **Email:** duongnhattinh95@gmail.com
- **Phone:** +84 919 837 096
- **Location:** Ho Chi Minh City, Vietnam
- **LinkedIn:** link in the contact row *(placeholder, no URL yet, click does nothing)*
- **Buttons:** CONTACT ME · VIEW QUESTS · DOWNLOAD CV (PDF) *(placeholder, no file linked yet, click does nothing)*
- **Avatar:** pixel portrait (`assets/avatar-pixel.png`), real photo on hover (`assets/avatar.jpg`)
- **Speech bubble:** HELLO, WORLD!
- **Stamp:** AWS CERTIFIED SA
- **Hint:** [ HOVER TO SEE THE REAL ME ]
- **Scroll hint:** ▼ SCROLL TO START ▼

### Marquee — *NOW PLAYING*

TEAM LEAD @ CARE CONNECT VIETNAM ✦ TEAM OF 15 (11 DEV + 4 QA) ✦ CARE PLATFORM AWS COST -87% ✦ DATA PIPELINE 1H → 5MIN ✦ 400 CORPORATE CUSTOMERS ✦ AWS CERTIFIED SOLUTIONS ARCHITECT (ASSOCIATE) ✦ JAPANESE N3

---

## 01 · About — *ABOUT ME*

Team lead with over **9 years of experience** in software engineering, including **5+ years leading cross-functional development teams** delivering enterprise-grade solutions for Japanese customers.

Currently leading a team of **15 professionals (11 Developers and 4 QA/Testers)**. Since **2024** I have held full authority over my projects, from planning and task allocation to delivery, and I am the main owner of the output of most of the company's web products.

**Responsible for — Delivery & people:**
Team Leadership · Stakeholder Management · Requirement Analysis · Quality Assurance · Technical Governance

**Responsible for — Technical design:**
Solution Architecture · Database Design · Infrastructure Planning · UI/UX Design

**Strong background in:**
Scalable System Design · Performance Optimization · Cloud Cost Optimization · Enterprise Software Delivery

### Stat sheet — *player.sav* (CLASS: TEAM LEAD)

| Stat | Detail | Value |
|---|---|---|
| Experience | software engineering | 9+ yrs |
| Party size | 11 Dev + 4 QA | 15 |
| AWS cost | M-01 · $800 → $100 / month | -87% |
| Pipeline speed | 1 hour → 5 minutes | 12× |
| Users served | 400 corporate customers | 7,000+ |

---

## 02 · Experience — *QUEST LOG*

### Stage 05 — Team Lead
**Care Connect Vietnam · Ho Chi Minh City** · Jan 2024 → Present

Responsibilities:
- Lead team of 15 engineers (11 Dev + 4 QA)
- Full project authority since 2024: planning, task allocation and delivery
- Main owner of the output of most of the company's web products
- Own technical architecture and engineering strategy
- Design infrastructure & deployment architecture
- Conduct architecture & code reviews
- Collaborate directly with Japanese stakeholders
- Mentor engineering teams

Key achievements:
- Cut processing time from **1h to 5min** by migrating local data processing to a cloud-based data pipeline
- Designed systems for **400 corporate customers & 7,000+ users**
- Optimized system performance & reduced the monthly AWS infrastructure cost of the real-time care platform (M-01) by **over 87% ($800 → $100/month)**
- Delivered **3 enterprise & 2 internal systems**

### Stage 04 — Business Design / Solution Designer
**Care Connect Japan · Japan (full-time employee, 10 months)** · Mar 2023 → Jan 2024

Achievements:
- Bridged Japanese stakeholders and engineering teams
- Improved requirement quality
- Accelerated communication efficiency
- Reduced development rework

### Stage 03 — Senior Full Stack Developer
**Care Connect Vietnam · Ho Chi Minh City** · Mar 2020 → Mar 2023

Achievements:
- Sub-lead from late 2021
- Led critical business feature development
- Participated in WinForms to Web migration
- Improved database performance
- Modernized legacy systems

### Stage 02 — Full Stack Developer
**FPT Information System · Ho Chi Minh City** · Sep 2018 → Feb 2020

Achievements:
- Developed enterprise payment modules
- Supported production deployments
- Reduced production incidents

### Stage 01 — Frontend Developer
**Freelancer · Macau Customer** · Jun 2017 → Jul 2018

Achievements:
- Delivered websites and landing pages
- Built API integrations
- Developed automation solutions

---

## 03 · Missions (case studies) — *MISSIONS COMPLETE*

Intro: Four projects, one owner: I led each of them from a blank page to go-live.

### M-01 — Real-time care platform for nursing homes
*Flagship · Healthcare* · Status: **In progress**

Role: MY ROLE: led from 0 → go-live, still leading monthly releases

Results:
- **-87%** — monthly cloud cost · $800 → $100
- **150k → 500k** — device capacity built → target

Challenge (*Boss*):
Care staff in Japanese nursing homes needed residents' health information and daily schedules to show up on every device as soon as they change. The old setup was costly to run and could not keep up as more facilities joined. The platform reaches only a small share of the Japan side's customers so far, so it has to be ready to grow.

Approach (*Strategy*):
- Worked with the Japanese client to turn "real-time" into clear, measurable goals: how fast updates must arrive, how many facilities to support, and the budget limit.
- Had the team compare three technical options, then chose the one with the best balance of delivery time and running cost.
- Agreed a design where only facilities that are in use receive updates, so idle facilities cost nothing.
- Planned the rollout in stages and held design reviews: the architecture is built for 150k devices, with 500k as the target.
- Still in active development: new features are planned with the client and released every month.

Tags: Requirement Analysis · Stakeholder Management · Cost Optimization · Scalability Planning · Release Planning

How it works (*how-it-works.map*):
1. **Care records** — residents' health data & schedules
   ▼ synced to the cloud, only for facilities in use
2. **Cloud data store** — always holds the latest copy
   ▼ a short "new data" signal to each facility
3. **Live connection** — knows which facilities are online
   ▼ devices pull the latest data
4. **Staff devices · built for 150k** — target 500k

### M-02 — Moving data processing to the cloud
*Operations · Data* · Status: **Clear**

Role: MY ROLE: led from 0 → go-live

Results:
- **1h → 5min** — processing time
- **Millions** — records per run

Challenge: Office and billing data was processed on local machines. Each run took an hour, and the volume kept growing from tens of thousands to millions of records.

Approach:
- Defined the scope for moving the processing to the cloud.
- Agreed speed targets with the client and planned the switch so monthly billing was never interrupted.
- Results now appear on dashboards the client can check at any time.

Tags: Scope Planning · Cloud Migration · Risk Management

### M-03 — Online classes with Google Workspace
*Education* · Status: **Clear**

Role: MY ROLE: led from 0 → go-live

Results:
- **300+** — users

Challenge: A college still took attendance by calling out names and handled class recordings by hand.

Approach:
- Proposed connecting the college's platform to Google Workspace and Google Meet, and led it from requirements to delivery.
- Attendance is now taken semi-automatically instead of by roll-call.
- Class recordings are saved and stored automatically.

Tags: Solution Proposal · Requirement Analysis · Process Automation

### M-04 — Workspace booking platform
*New Product* · Status: **Clear**

Role: MY ROLE: led from 0 → go-live

Results:
- **7** — team members
- **Day 1** — AI-assisted workflow

Challenge: A new booking product for shared workspaces, starting from zero: no team, no infrastructure and no process yet.

Approach:
- Built a team of 4 developers, 2 testers and 1 designer under a dev lead.
- Owned the roadmap, estimates and specification reviews with the client through to launch.
- Set up the infrastructure and an AI-assisted way of working from day one, so the team could move fast with fewer manual steps.

Tags: Team Building · Roadmap Planning · Agile Project Delivery

> **Save file note:** Client work for Japanese customers, so no screenshots. I led all four missions from zero to go-live. Delivered 3 enterprise and 2 internal systems serving 400 corporate customers and 7,000+ users. Client names and internal tool names stay private.

---

## 04 · Highlights — *KEY ACHIEVEMENTS*

- **Solution Architecture** — Designed cloud-native AWS architectures, led technology stack selection, and designed scalable enterprise systems.
- **Database Architecture** — Designed healthcare data models, optimized large-scale databases handling millions of records, and specialized in query performance tuning and execution time optimization.
- **Engineering Standards** — Established coding standards, defined review processes, and improved software quality governance.
- **Production Excellence** — Root-cause analysis leadership, production incident management, and reliability and monitoring strategies.

---

## 05 · Skills — *SKILL TREE*

**Leadership:** Technical Leadership · Engineering Team Management · Agile Project Delivery · Stakeholder Management · Technical Mentoring · Resource Planning · Software Quality Governance · Risk Management

**Architecture:** Solution Architecture · System Architecture · Database Design · Cloud Architecture · UI/UX Design · Scalability Planning · System Integration Design · Performance Engineering

**Expertise:** C# · .NET Framework · .NET Core · Node.js · TypeScript · JavaScript · SQL Server · MySQL · Oracle · AWS & GCP Services · Firebase Realtime Database · Google Workspace
*(highlighted: C#, .NET Framework, .NET Core, AWS & GCP Services)*

### Technical skills — *inventory.txt*

| Area | Skills |
|---|---|
| Languages | C#, TypeScript, JavaScript |
| Backend | .NET Framework, .NET Core, Node.js |
| Frontend | HTML, CSS, JavaScript, TypeScript |
| Database | SQL Server, MySQL, Oracle |
| Cloud | AWS, GCP, Infra Design, System Design, Monitoring |

---

## 06 · Credentials — *BADGES & ITEMS*

**Certifications**
- AWS Certified Solutions Architect — Associate
- AWS Certified Cloud Practitioner

**Education**
- **HUTECH** — Ho Chi Minh City University of Technology
  BSc Information Technology · Major: Information Systems · Graduated 2017

**Languages**

| Language | Level | Meter (of 5) |
|---|---|---|
| Vietnamese | Native | 5 |
| English | Intermediate | 3 |
| Japanese | N3 Level | 3 |

---

## 07 · Contact

**LET'S BUILD SOMETHING TOGETHER**

Have a project or a role in mind? Send me a message.

- duongnhattinh95@gmail.com
- +84 919 837 096
- LinkedIn *(placeholder, no URL yet)*
- DOWNLOAD CV (PDF) *(placeholder, no file linked yet)*

THANKS FOR VISITING!

## Footer

© {year} DUONG NHAT TINH · MADE WITH PIXELS IN HO CHI MINH CITY

## Other UI text

- Boot screen: `DNT-OS v1.0 (C) 2017-{year}` · `> LOADING RESUME.EXE ...` · CLICK TO SKIP
- Back-to-top button: "Back to top" (pixel coin block)
- CV file in repo (not linked on the page yet): `DNT_CV.pdf`

---

## Changelog

Newest first. One entry per commit that changes site content.
Format: `YYYY-MM-DD · <commit subject>` followed by what changed in the content.

- **2026-12-08 · Correct M-01 scale and revise Japanese copy, phone and certificate level** — English: the phone number is shown in international form (+84 919 837 096), the ticker reads "AWS CERTIFIED SOLUTIONS ARCHITECT (ASSOCIATE)", and the expertise chip "Realtime Database" is now "Firebase Realtime Database". Stage 04's location line reads "Care Connect Japan · Japan (full-time employee, 10 months)". Japanese only (not tracked in this file): wording fixed after a native-style review, job titles unified to エンジニア, the mission labels read 課題 / 取り組み / 担当フェーズ instead of the game terms, and Stage 04 notes the 10 months worked in Japan as a full-time employee. M-01 had the two figures the wrong way round. The result tile now reads "150k → 500k · device capacity built → target" (was "150k → 500k+ · client's device target → designed capacity"), the rollout bullet says the architecture is built for 150k devices with 500k as the target (was "can grow to 500k+ devices without being rebuilt"), and the last flow node reads "Staff devices · built for 150k · target 500k".
- **2026-12-08 · Update ownership, timeline, M-01 figures and CV / LinkedIn placeholders** — About and Stage 05 now state full project authority since 2024 (planning, task allocation, delivery) and main ownership of the output of most of the company's web products. Leading time reads "5+ years" as part of the 9+ years (was "4+ years"), and Stage 03 gains "Sub-lead from late 2021". The nine "Responsible for" items are split into two groups, "Delivery & people" and "Technical design" (same items). New DOWNLOAD CV (PDF) button and LinkedIn link in the hero and the Contact section; both are placeholders with no target yet, so a click does nothing. Experience is now "9+ years" (hero, About, stat sheet; was 5+). Dates: FPT is Sep 2018 → Feb 2020, Freelancer is Jun 2017 → Jul 2018. Education shows "Graduated 2017". The -87% AWS cost is labelled as the M-01 care platform in the marquee, stat sheet and Stage 05 achievement. M-01: 150k is the client's device target (not today's count) with 500k+ as designed capacity; the challenge now notes that the platform reaches only a small share of the Japan side's customers so far. Missions section: new intro line under the heading ("Four projects, one owner: I led each of them from a blank page to go-live."), a "MY ROLE" line under the title of each mission card (M-01: "led from 0 → go-live, still leading monthly releases"; M-02 to M-04: "led from 0 → go-live"), and a new second sentence in the save file note ("I led all four missions from zero to go-live.").
- **2026-12-07 · Add squash-and-spring letter hover to nav links** — No text change. Navigation labels now animate letter by letter on hover or keyboard focus.
- **2026-12-04 · Add CONTENT.md** — Initial extraction of all English content from `index.html` (state as of commit `64200f6`).
