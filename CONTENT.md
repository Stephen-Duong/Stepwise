# Duong Nhat Tinh — Site Content (EN)

> Source of truth for the text on the resume site (`index.html`, English version).
> Use it as the content base for new pages. Labels in *italics* are the titles the
> page shows; the plain heading is the neutral name.
>
> **Rule:** every commit that changes site text must also update this file and add
> an entry to the [Changelog](#changelog) at the bottom.

---

## Meta

- **Page title:** Duong Nhat Tinh — Team Lead | Solution Architect
- **Description:** Team Lead and Solution Architect in Ho Chi Minh City. 9+ years in software engineering, 4+ years leading teams that deliver enterprise systems for Japanese customers.
- **Link preview:** same title and description; image `assets/og-image.png` (1200 × 630: pixel portrait, name, TEAM LEAD · SOLUTION ARCHITECT, "Enterprise systems for Japanese customers", "> stepduong.pages.dev")
- **Icons:** `favicon.ico`, `assets/favicon.svg`, `assets/favicon-48.png`, `assets/apple-touch-icon.png` (the pixel computer from the nav logo)
- **Languages on site:** EN (markup), JA, VI

## Navigation

About · Experience · Projects · Highlights · Skills · Certifications · Contact

---

## Hero

- **Prompt:** `C:\> WHOAMI_`
- **Name:** DUONG NHAT TINH
- **Roles:** TEAM LEAD · SOLUTION ARCHITECT
- **Lead:** 9+ years in software engineering, including 4+ years leading cross-functional teams that deliver enterprise-grade solutions for Japanese customers.
- **Email:** duongnhattinh95@gmail.com
- **Phone:** +84 919 837 096
- **Location:** Ho Chi Minh City, Vietnam
- **LinkedIn:** link in the contact row → https://www.linkedin.com/in/stepduong/ (opens in a new tab)
- **Buttons:** CONTACT ME · VIEW EXPERIENCE · DOWNLOAD CV (PDF) *(downloads `cv/Duong_Nhat_Tinh_CV.pdf`)*
- **Avatar:** pixel portrait (`assets/avatar-pixel.png`), real photo on hover (`assets/avatar.jpg`)
- **Speech bubble:** HELLO, WORLD!
- **Stamp:** AWS CERTIFIED SA
- **Hint:** [ HOVER FOR PHOTO ]
- **Scroll hint:** ▼ SCROLL DOWN ▼

### Marquee — *AT A GLANCE*

TEAM LEAD @ CARE CONNECT VIETNAM ✦ TEAM OF 15 (11 DEV + 4 QA) ✦ CARE PLATFORM AWS COST -87% ✦ DATA PIPELINE 1H → 5MIN ✦ 400 CORPORATE CUSTOMERS ✦ AWS CERTIFIED SOLUTIONS ARCHITECT (ASSOCIATE) ✦ JAPANESE N3

---

## 01 · About — *ABOUT ME*

Team lead with over **9 years of experience** in software engineering, including **4+ years leading cross-functional development teams** (sub-lead and team lead) delivering enterprise-grade solutions for Japanese customers.

Currently leading a team of **15 professionals (11 Developers and 4 QA/Testers)**. Since **2024** I have held full authority over my projects, from planning and task allocation to delivery, and I am the main owner of the output of most of the company's web products.

**Responsible for — Delivery & people:**
Team Leadership · Stakeholder Management · Requirement Analysis · Quality Assurance · Technical Governance

**Responsible for — Technical design:**
Solution Architecture · Database Design · Infrastructure Planning · UI/UX Design

**Strong background in:**
Scalable System Design · Performance Optimization · Cloud Cost Optimization · Enterprise Software Delivery

### Stat sheet — *profile.txt* (ROLE: TEAM LEAD)

| Stat | Detail | Value |
|---|---|---|
| Experience | software engineering | 9+ yrs |
| Team size | 11 Dev + 4 QA | 15 |
| AWS cost | M-01 · $800 → $100 / month | -87% |
| Pipeline speed | 1 hour → 5 minutes | 12× |
| Users served | 400 corporate customers | 7,000+ |

---

## 02 · Experience — *EXPERIENCE*

### 05 — Team Lead
**Care Connect Vietnam · Ho Chi Minh City** · Jan 2024 → Present

Responsibilities:
- Lead a team of 15 engineers (11 Dev + 4 QA)
- Own planning, task allocation and delivery for most of the company's web products, with a release every month
- Own the technical architecture: design the infrastructure and run architecture and code reviews
- Work directly with Japanese stakeholders and mentor the engineers

Key achievements:
- Cut processing time from **1h to 5min** by migrating local data processing to a cloud-based data pipeline
- Designed systems for **400 corporate customers & 7,000+ users**
- Optimized system performance & reduced the monthly AWS infrastructure cost of the real-time care platform (M-01) by **over 87% ($800 → $100/month)**
- Delivered **3 enterprise & 2 internal systems**

### 04 — Business Design / Solution Designer
**Care Connect Japan · Japan (full-time employee, 10 months)** · Mar 2023 → Jan 2024

Key work:
- Worked in Japan as the link between the business side and the engineering team in Vietnam
- Turned business requests into specifications the engineers could build from
- Main product: moving data processing to the cloud (M-02), where I defined the scope and agreed the speed targets with the client

### 03 — Senior Full Stack Developer
**Care Connect Vietnam · Ho Chi Minh City** · Mar 2020 → Mar 2023

Key work:
- Sub-lead from late 2021
- Led the development of core business features
- Took part in moving a WinForms system to the web
- Tuned database queries for better performance

### 02 — Full Stack Developer
**FPT Information System · Ho Chi Minh City** · Sep 2018 → Feb 2020

Key work:
- Built the payment module and the farmer web portal of a milk payment system for a multinational dairy company (M-05)
- Built a web app for viewing and approving payment requests at a steel manufacturer, from the SQL layer to the web pages (M-06)
- Worked on solution proposals for enterprise clients

### 01 — Frontend Developer
**Freelancer · Macau Customer** · Jun 2017 → Jul 2018

Key work:
- Delivered websites and landing pages
- Built API integrations
- Developed automation solutions

---

## 03 · Projects (case studies) — *KEY PROJECTS*

Intro: Four projects I led from a blank page to go-live, and two earlier systems I built as a developer.

### M-01 — Real-time care platform for nursing homes
*Real-Time Care* · Status: **Live · ongoing**

Role: MY ROLE: led from 0 → go-live, still leading monthly releases

Results:
- **-87%** — monthly cloud cost · $800 → $100
- **150k** — devices supported today · target 500k

Challenge (*Challenge*):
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
*Data Processing* · Status: **Delivered**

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
*Online Classes* · Status: **Delivered**

Role: MY ROLE: led from 0 → go-live

Results:
- **300+** — users

Challenge: A vocational school still took attendance by calling out names and handled class recordings by hand.

Approach:
- Proposed connecting the school's platform to Google Workspace and Google Meet, and led it from requirements to delivery.
- Attendance is now taken semi-automatically instead of by roll-call.
- Class recordings are saved and stored automatically.

Tags: Solution Proposal · Requirement Analysis · Process Automation

### M-04 — Workspace booking platform
*Booking* · Status: **Delivered**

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

### M-05 — Milk payment system for dairy farmers
*Payments* · Status: **Delivered** · card two columns wide, sharing the last row with M-06

Role: MY ROLE: developer · payment module & farmer portal

Results:
- **2,500+** — dairy farmers
- **50+** — report forms

Challenge: A multinational dairy company buys milk from more than 2,500 farmers. What each farmer is paid depends on the volume delivered and on the measured quality, which sets the price per litre, and the figures behind it are spread over more than 50 report forms.

Approach:
- Built the payment module: it adds up the amounts from those report forms into one total per farmer, for payment cycles of 1, 3 or 6 months.
- Accountants check the totals on screen, then the system exports the transfer orders as a CSV file for the bank.
- Built the web portal where each farmer can view the reports about their own milk.
- Joined once the requirements were signed off, stayed through go-live, and later supported the maintenance team.

Tags: .NET Core · Oracle · DevExtreme

How it works (*how-it-works.map*):
1. **Milk collection** — volume & quality per farmer
   ▼ quality sets the price per litre
2. **50+ report forms** — purchasing & quality figures
   ▼ amounts added up per farmer, per payment cycle
3. **Payment totals** — checked by accountants on screen
   ▼ exported as a CSV transfer order
4. **Bank** — pays 2,500+ farmers

### M-06 — Payment request approval web app
*Approvals* · Status: **Delivered**

Role: MY ROLE: full stack developer · SQL to web pages

Results:
- **20+** — report forms in the system
- **20+** — functions in the system

Challenge: A steel manufacturer ran its approval system as a desktop (WinForms) application covering the warehouse, materials coming in and going out, staff, and spending totals by request type. The office departments needed to see and approve payment requests on the web.

Approach:
- Built the web app where office staff view payment requests, check their status and approve them.
- Wrote the whole stack myself: SQL Server functions, stored procedures and views, a separate web API, and every web page.
- The web app shares its database with the desktop system.
- Also built several data-entry forms in the main desktop system.

Tags: SQL Server · ASP.NET Web API (.NET Framework) · HTML / CSS · WinForms

> **Note:** Client work, mostly for Japanese customers, so no screenshots. I led M-01 to M-04 from zero to go-live; M-05 and M-06 are earlier systems I worked on as a developer. In total I have delivered 5 enterprise and 2 internal systems; those at my current company serve 400 corporate customers and 7,000+ users. Client names and internal tool names stay private.

---

## 04 · Highlights — *KEY ACHIEVEMENTS*

- **Solution Architecture** — Designed cloud-native AWS architectures, led technology stack selection, and designed scalable enterprise systems.
- **Database Architecture** — Designed healthcare data models, optimized large-scale databases handling millions of records, and specialized in query performance tuning and execution time optimization.
- **Engineering Standards** — Established coding standards, defined review processes, and improved software quality governance.
- **Production Excellence** — Root-cause analysis leadership, production incident management, and reliability and monitoring strategies.

---

## 05 · Skills — *SKILLS*

**Leadership:** Technical Leadership · Engineering Team Management · Agile Project Delivery · Stakeholder Management · Technical Mentoring · Release Management

**Architecture:** Solution Architecture · Cloud Architecture (AWS) · Database Design · System Integration Design · Scalability Planning · Performance Tuning

### Technical skills — *skills.txt*

| Area | Skills |
|---|---|
| Languages | C#, TypeScript, JavaScript, SQL / PL/SQL |
| Backend | ASP.NET Core, .NET Framework (Web API), Entity Framework Core, Dapper, Node.js, Google Workspace APIs |
| Frontend | Angular, RxJS, PrimeNG, DevExtreme, HTML, SCSS |
| Database | Oracle, MySQL, SQL Server, DynamoDB, Firebase Realtime Database |
| AWS Architecture | Lambda, API Gateway, ECS Fargate, S3, CloudFront, SQS, Step Functions, CloudWatch |
| CI/CD & IaC | CodePipeline, CDK, CloudFormation, Docker |
| Process | Agile (monthly release), Code Review, Release Branching, Git |

*(highlighted: C#, ASP.NET Core, Angular)*

---

## 06 · Credentials — *CERTIFICATIONS & EDUCATION*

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
- LinkedIn → https://www.linkedin.com/in/stepduong/
- DOWNLOAD CV (PDF) *(downloads `cv/Duong_Nhat_Tinh_CV.pdf`)*

THANKS FOR VISITING!

## Footer

© {year} DUONG NHAT TINH · MADE WITH PIXELS IN HO CHI MINH CITY

## Other UI text

- Boot screen: `DNT-OS v1.0 (C) 2017-{year}` · `> LOADING RESUME.EXE ...` · CLICK TO SKIP
- Back-to-top button: "Back to top" (pixel coin block)
- CV: `cv/Duong_Nhat_Tinh_CV.pdf` (A4, 2 pages, English), printed from `cv/cv.html`, which follows this file: summary, key results, experience, selected projects (M-01 to M-06 without codes), skills, certifications, education, languages. The CV header lists linkedin.com/in/stepduong under the site address.

---

## Changelog

Newest first. One short line per content commit.

- **2026-12-09 · Release v1.0.0** — First complete version: EN / JA / VI site in CV wording, six projects, CV PDF, LinkedIn, link preview and icons.
