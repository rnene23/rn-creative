# RN Creative — Website Copy & Implementation Guide

**Version:** 2.0 — Live website audit and revised content\
**Date:** 28 December 2026\
**Brand:** RN Creative — Randy Nene's personal design practice\
**Audience:** Potential clients and employers

## Live audit — 28 December 2026

**Scope:** Reviewed the running site at http://localhost:3000/ in Chrome: Home, Work, About, Contact, and all six linked portfolio detail routes. Also inspected all four steps of the shared project enquiry wizard without sending an email. This is a desktop content/UX review, not an end-to-end functional, mobile, SEO, accessibility or security test.

### Priority findings

| Priority | Page / area | Observed gap | Action |
| --- | --- | --- | --- |
| P0 | Work | Five of six cards display “[Add a one-line summary]”. | Replace with the route-specific copy in Section 4. |
| P0 | All six detail pages | Role, year, tools, challenge, process, solution, outcome and screens contain placeholders; most titles describe collections rather than individual projects. | Remove public placeholders. Use the collection and case-study copy below, with verified metadata only. |
| P0 | About | Five timeline entries display “[Add role]”; Financial Training Australia and Cloud Employee say “now”. | Confirm actual roles, dates and employer/client relationship; hide unconfirmed facts rather than guessing. |
| P0 | Enquiry | Wizard has four steps and opens an email draft (mailto); contact client CTA also uses mailto. | Use accurate email-draft copy, never claim submission or receipt. |
| P1 | Home → Work | Home has eight carousel entries; Work has six cards. Graphics and Logos currently both link to the general Work page. | Add approved graphic/brand collections or route to a real filtered gallery. Keep navigation and counts consistent. |
| P1 | Work | Graphic Design filter returns a Design System entry; the Website card has a development tag. | Classify by actual work performed; don't treat design systems as graphics or imply every website was developed by Randy. |
| P1 | Work | Headline still says “Design that solves real problems”. | Use the recommended headline in Section 4 or approve the current one explicitly. |
| P1 | Contact | Current headline still says “Let's build something that works”. | Use Section 6 copy to address both employers and clients. |
| P1 | Shared CTAs | Most Start a project / Request my résumé links go to the same Contact route, requiring visitors to choose again. | Link to a relevant section/flow or use the existing email destinations, subject to approval. |
| P1 | Footer | Dribbble, Behance and LinkedIn are non-clickable coming-soon icons. Dark-mode control is also disabled. | Hide unavailable controls until real links/features exist; do not imply functionality. |
| P2 | About | Recognition is absent. | Add only when verified; preserve the existing tools list after confirming proficiency. |
| P2 | Home | Main intro and services, process, and footer already use much of the previous guide. The featured identity-verification asset now matches the title. | Retain working copy and imagery; add a descriptive caption to Recova comparison. |
| P2 | Contact | Location, local time, timezone and remote setup are displayed; previous coordinates have been removed. | Keep these. Avoid duplicating location unnecessarily. |

No website source files were changed. This document is the proposed implementation brief. Project-specific copy is based on the visible assets and existing product descriptions; historical details and outcomes remain unverified.

## 1. Instructions for Claude

Use this updated document as the content source of truth for the RN Creative portfolio website. It supersedes the earlier guide. Audit existing components against this document before changing them; retain copy and functionality that already match. Replace placeholder and redundant copy with the corresponding copy below. Preserve the existing visual direction, layout, typography, lime accent (#CAFF02), light/dark themes and responsive behaviour. Do not redesign the site unless requested.

- Use first-person language, concise sentences and plain English.
- Present Randy as a multidisciplinary designer with 7 years of UX/UI experience, not as a full-stack developer or agency team.
- Retain existing functional links, form behaviour and navigation. Only add proposed functionality with approval.
- Keep the text concise enough for cards and responsive layouts. Do not silently truncate essential copy.
- Use sentence case for headings, labels and buttons, except discipline names where shown.
- Do not invent metrics, employers, roles, dates, research findings or project outcomes.
- Render only approved project assets; do not substitute unrelated stock mockups.
- Mark unconfirmed project entries and professional history for Randy's review before publishing.
- Review all pages in desktop and mobile layouts. Check contrast, especially outlined headings, and ensure text remains legible.
- Implement in stages: Home, Work, About, Contact, shared footer and microcopy. Report changes and ask for review before proceeding if required.

## 2. Content strategy

**Positioning:** An experienced, hands-on multidisciplinary designer with strong product and visual design skills, expanding into front-end development to build his own designs.

**Brand tagline:** Design. Build. Deliver.

| Page    | Purpose                                                                    |
| ------- | -------------------------------------------------------------------------- |
| Home    | Introduce Randy, establish expertise and lead visitors to work or contact. |
| Work    | Present actual projects and evidence of design decisions.                  |
| About   | Explain expertise, process, experience and tools.                          |
| Contact | Provide appropriate routes for clients, employers and general enquiries.   |

**Tone:** Human, clear, grounded, professional and approachable. Avoid exaggerated marketing claims, filler, generic AI-style phrases, repeated descriptions and jargon. Speak as an individual using “I” and “my”.

**Primary client CTA:** Start a project\
**Primary employer CTA:** Request my résumé

## 3. Home

### Hero

**Headline:** Designing digital experiences that work.

**Description:** I'm Randy Nene, a multidisciplinary designer with 7 years of UX/UI experience. I design digital products, websites and visual communications, while expanding my skills in front-end development.

**Buttons:** Request my résumé / Start a project

### Selected work

**Heading:** Selected work

**Description:** Explore a selection of my work across digital products, websites and graphic design.

**Interaction hint (only if needed):** Drag to explore more projects.

**CTA:** View all work

**Recova comparison caption (below the hero mockup):** From wireframe to high-fidelity UI — Recova customer dashboard.

**Slider instruction:** Drag to compare the wireframe and final design.

Keep “Compare the low and high fidelity designs of the Recova dashboard” as the accessible slider label; use Low fidelity and High fidelity as short visual labels.

**Carousel labels:** Use the same titles and destinations as the Work listing in Section 4. Pause animation and use accessible Previous project / Next project actions where supported. “Pause projects” / “Play projects” should match the actual state. Do not offer drag as the only way to navigate.

### What I do

**Heading:** What I do

**Description:** I work across different design disciplines, helping businesses and product teams develop and improve their digital experiences.

| Card title            | Description                                                                                        |
| --------------------- | -------------------------------------------------------------------------------------------------- |
| Product Design        | Designing digital products around user needs, business goals and product requirements.             |
| UX/UI Design          | Creating intuitive, visually considered interfaces for websites, mobile apps and web applications. |
| Graphic Design        | Creating brand assets, marketing materials and visual content for digital and print.               |
| Front-end Development | Turning designs into responsive websites while expanding my development expertise.                 |

### Featured case study

**Heading:** Featured case study

**Description:** A closer look at the problem, my design process and the decisions behind the final experience.

**Project title:** Digital Identity Verification App

**Category:** Product Design · UX/UI Design

**Project description:** A digital identity verification experience designed to help users verify their identity and access regulated services.

**CTA:** Read case study

**Editorial check:** The live feature now uses matching handheld identity-verification imagery. Confirm whether the project name is SQR before publishing the brand name. Ensure the actual project title, description and Read case study link remain visible after animation and link to /work/identity-verification.

### Design process

**Heading:** From concept to delivery

**Description:** My approach adapts to each project's needs, from understanding the problem to preparing the final design for development or building a website.

| Step     | Description                                                                            |
| -------- | -------------------------------------------------------------------------------------- |
| Discover | Understand the problem, project requirements and business objectives.                  |
| Research | Explore user needs, market references and existing product experiences.                |
| Plan     | Define requirements, organise content and map out key user flows.                      |
| Design   | Create wireframes, prototypes and detailed interfaces, refining them through feedback. |
| Develop  | Collaborate with developers or build responsive websites, depending on the project.    |
| Deliver  | Finalise the work, review the details and prepare everything for handover or launch.   |

### Closing CTA

**Heading:** Let's work together.

**Description:** Whether you need design support for a project or are looking for a designer to join your team, I'd love to hear from you.

**Buttons:** Request my résumé / Start a project

### Project enquiry wizard — current four-step flow

The existing wizard supports selecting multiple services, choosing a timeline, entering an optional message, and reviewing a prefilled email. It does not submit to a server. Keep the current 4-step structure unless Randy approves changes.

| Step | Heading | Supporting copy |
| --- | --- | --- |
| 1 of 4 | What do you need help with? | Select one or more services. |
| 2 of 4 | When would you like to start? | Choose the timeline that best fits your project. |
| 3 of 4 | Tell me about your project | Share what you're working on and what you need help with. You can skip this for now. |
| 4 of 4 | Review your enquiry | Check your details before opening an email draft addressed to me. You'll need to send it from your email app. |

**Step 1:** Product Design / UX/UI Design / Graphic Design / Front-end Development. Require at least one selection. If none, say “Select at least one service to continue.” Button: Continue.

**Step 2:** As soon as possible / 1–3 weeks / 1–3 months / Just exploring. Require one option. Buttons: Back / Continue.

**Step 3:** Field label: Project details (optional). Placeholder: Describe your project, goals or the design support you need. Buttons: Back / Continue. Do not require a previously optional message without approval.

**Step 4:** Summary labels: Services / Preferred start / Project details. Empty message: No project details added. Buttons: Back / Open email draft. Helper: Your email app will open with your enquiry. You can review or edit it before sending. Email subject: New project enquiry — [selected services].

**Email fallback:** If your email app doesn't open, email me directly at randy23nene@gmail.com.

No “Enquiry sent”, “I've received your enquiry”, or “Sending…” state while using a mailto link. The website cannot verify whether the email was actually sent. Don't send test enquiries without approval.

**Proposed later improvement:** If a real backend form is approved, collect name, email and project details; add budget/timeline as optional appropriate fields, explain how the submitted data is used and add verified success/error states. The actual backend and privacy details must be confirmed first.

## 4. Work

### Hero

**Headline:** The work behind the design.

**Description:** Explore my work across digital products, websites and graphic design, including how I approach design problems.

### Project filters and classification

Because this site currently presents categories/collections of work as well as one specific project, use **All work** as the default filter. Proposed other filters: Product & UX/UI Design / Graphic Design / Front-end Development (only if a verified development example is available). Dynamically calculate counts from actual entries. A project may appear in more than one relevant category, but don't inflate counts or tag unverified development work.

Design systems belong under Product & UX/UI Design; graphic design and brand identity belong under Graphic Design. A Website collection should not automatically imply front-end development. RN Creative may be a separate front-end example if Randy confirms his implementation contribution.

### Current live cards and routes — final recommended copy

| Current route / entry | Recommended title | Type | One-line description | CTA |
| --- | --- | --- | --- | --- |
| /work/identity-verification | Digital Identity Verification App | Handheld app | A handheld app for scanning digital passes, capturing a face photo and guiding users through identity verification. | Read case study (only when completed); otherwise View project |
| /work/mobile-apps | Mobile app designs | Collection | Mobile interfaces for account management, verification, events and everyday tasks. | Explore collection |
| /work/web-based-systems | Web application designs | Collection | Dashboards and web interfaces for managing users, bookings, visitor activity and daily operations. | Explore collection |
| /work/website | Website designs | Collection | Website interfaces for businesses and services, from information pages to ticketing experiences. | Explore collection |
| /work/design-system | Design systems | Collection or project (confirm) | Design foundations and reusable UI components for consistent digital products. | View work |
| /work/information-architecture | Information architecture | Design artefact | User flows and product structures that map how people navigate between key tasks and features. | View work |
| Graphics (Home only) | Graphic design | Collection | Posters, flyers, guides and marketing materials for digital and print. | Explore collection |
| Logos (Home only) | Brand identity | Collection | Logo designs and visual identity explorations for businesses and personal brands. | Explore collection |

**Routing:** The last two currently go to /work without a dedicated matching card. Add approved collections/routes or a clearly filtered gallery; don't publish dead links. Keep existing six routes intact. Treat these new destinations as proposed functionality, not existing pages.

### Detail page structure — audit correction

A single project case study and a collection are different. Retain the existing case-study template for genuine individual projects, but do not use one fictional problem, research process, launch outcome or numeric metric for a collection of unrelated screens. For collections, use **Overview**, **What you'll see**, **Selected work**, and optionally **My contribution** (verified). Keep the shared next-project and contact sections.

For every page, remove visible “[Add …]”, “Screen needed”, empty result cards and decorative dash placeholders. Render metadata only if confirmed. Use real images with descriptive captions and alt text. Where the layout requires more evidence, hold the section back until Randy supplies it; do not invent a story. Maintain a private to-do list instead.

### Digital Identity Verification App — /work/identity-verification

**Eyebrow:** Case study · Handheld app

**Title:** Digital Identity Verification App

**Intro:** A handheld app designed to guide users through scanning a digital pass, capturing a face photo and checking their verification status.

**Metadata:** Platform: Handheld scanners. Confirm Randy's exact role, year, tools, project name and permitted assets; omit unconfirmed fields from public view.

**At a glance**

- **Challenge:** Guide users and on-site operators through identity checks with clear next steps.
- **Design approach:** A step-by-step flow for pass scanning, photo capture and verification status.
- **Design deliverables:** Handheld interface designs for key steps in the verification journey.

**The challenge:** Identity checks can involve several steps. The design aims to make the sequence easy to follow and help users understand what to do next.

**The solution:** The screens organise the process into a clear sequence: scan the digital pass, capture a face photo and display verification status. Each screen focuses on the current task.

**Gallery captions (use only with matching approved images):** Scan a digital pass / Capture a face photo / View verification status.

**Outcome:** The design illustrates the core verification flow on a handheld device. Do not imply launch, security effectiveness or measured improvement. Add actual verified user feedback or results when available.

**Process:** Ask Randy for real discovery activities, requirements, feedback, iterations, constraints and handover details. Do not publish the generic six-step process as a claim about this project until confirmed.

### Mobile app designs — /work/mobile-apps

**Eyebrow:** Portfolio collection · Mobile app design

**Title:** Mobile app designs

**Overview:** A selection of mobile interfaces covering identity verification, user profiles, progress tracking, events and reporting.

**What you'll see:** Screen designs for everyday tasks, such as viewing a profile, submitting a photo, checking progress and exploring events.

**Selected work captions:** Profile and account screens / Photo capture and upload / Progress and activity / Event and reporting screens.

**CTA:** Explore next collection

Only identify individual products, users or client roles when confirmed. Replace generic and invented outcome blocks with actual examples.

### Web application designs — /work/web-based-systems

**Eyebrow:** Portfolio collection · Web app design

**Title:** Web application designs

**Overview:** A selection of dashboard and web application interfaces for managing information, bookings, visitors and operational tasks.

**What you'll see:** Examples of data tables, dashboards, calendars, user profiles and management interfaces.

**Selected work captions:** User details / Visitor activity dashboard / Booking calendar / Employee management.

The collection is not one single web app. Add named products and exact contributions where available. Do not claim that these systems were launched or that operational results improved without evidence.

### Website designs — /work/website

**Eyebrow:** Portfolio collection · Web design

**Title:** Website designs

**Overview:** A selection of website interfaces for businesses and services, including compliance information, football events, ticketing and self-service experiences.

**What you'll see:** Landing pages and product or service pages that organise information and guide visitors toward the next action.

**Selected work captions:** Compliance website / Football events website / Self-service experience / Ticketing page.

Do not label these as websites Randy developed unless the implementation work is verified. If including development, identify the actual built site and provide a working link only when available.

### Design systems — /work/design-system

**Eyebrow:** Portfolio work · Design systems

**Title:** Design systems

**Overview:** Design foundations and reusable interface components that support consistent visual design across digital products.

**What you'll see:** Colour scales, typography, icons, avatars, buttons, date pickers, charts and other interface components.

**Design approach:** The examples show how visual foundations and common UI elements can be organised into a shared library.

**Selected work captions:** Colour and typography foundations / Icons and avatars / Interactive components / Data visualisation components.

Confirm whether this is one named design system, multiple systems or a concept. Do not claim adoption, implementation or development-efficiency gains without evidence.

### Information architecture — /work/information-architecture

**Eyebrow:** Portfolio work · UX design

**Title:** Information architecture

**Overview:** A flow diagram showing how core product areas are connected, from sign-in to employee features, bookings and food ordering.

**What you'll see:** A visual map of product areas, navigation paths and key tasks.

**Design approach:** Information architecture helps make the relationship between features visible before detailed interface design begins.

**Gallery captions:** Product structure and navigation / Key task flows (if an additional diagram exists).

Confirm the individual project, purpose and exact scope. Do not present all mapped routes as implemented or tested.

### Graphic design and Brand identity — proposed collection pages

**Graphic design overview:** A selection of graphic materials created for marketing, communication and product support, including posters, flyers and user guides.

**Brand identity overview:** A selection of logos and visual identity work, showing different approaches to wordmarks, symbols and brand presentation.

Use only approved original work. Classify individual pieces and identify actual project names when possible. Don't claim a complete brand strategy if only a logo was designed.

### Case study evidence and content requirements

For a complete named case study, obtain and verify:

1. Project name, status (client, employment, concept or personal), year and platform.
2. Actual individual role and collaborators.
3. Audience, business objective and problem.
4. Real research or discovery activities and evidence.
5. Key design decisions, options considered, feedback and iterations.
6. Approved final screens, prototypes, illustrations and captions.
7. Outcome or deliverables; measured impact only if documented.
8. Reflection or next steps if useful.

Possible named projects for future additions: SQR, MatchFit Pass, V-Entry, Tritally, Recova and RN Creative. These are prior candidate projects, not a confirmed replacement for the current collections. Verify permission, scope, relationship and current assets before publishing.

**Next navigation:** Keep next project/collection links in the actual order. Label “Next project” for a specific project and “Next collection” for a collection. Use “All work” for returning to the listing.

## 5. About

### Hero — split portrait

**Left headline:** Designer first,

**Left description:** I'm Randy Nene, a multidisciplinary designer based in the Philippines, with 7 years of experience in UX/UI design. I've worked with startups and international teams across different industries.

**Right description:** I'm also developing my front-end skills to better understand how digital products are built and to turn my own website designs into working experiences.

**Right headline:** building what I design.

### My expertise

**Heading:** My expertise

**Description:** My experience brings together product thinking, visual design and hands-on design delivery.

| Card title            | Description                                                                                                               |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Product Design        | I work with stakeholders and product teams to turn business requirements and user needs into digital product experiences. |
| UX/UI Design          | I design user flows, wireframes, prototypes, interfaces and design systems for web and mobile products.                   |
| Graphic Design        | I support businesses and marketing teams with brand assets, campaign materials and visual communications.                 |
| Front-end Development | I'm expanding my skills in responsive web development to bring my designs into functional websites.                       |

### How I work

**Heading:** How I work

**Description:** I collaborate with stakeholders, product teams and developers throughout the design process, from early concepts to final delivery.

| Step     | Description                                                                                                |
| -------- | ---------------------------------------------------------------------------------------------------------- |
| Discover | Work with stakeholders to understand the problem, requirements and expected outcomes.                      |
| Research | Review existing experiences, user needs and relevant industry patterns to inform design decisions.         |
| Plan     | Organise requirements, define user journeys and establish the direction of the design.                     |
| Design   | Develop concepts, wireframes, prototypes and high-fidelity designs, refining them through feedback.        |
| Develop  | Work with developers during implementation or build the website when it falls within my development scope. |
| Deliver  | Review the final details, prepare design documentation and support handover or launch.                     |

### Work experience

**Heading:** Work experience

**Optional description:** My professional journey across full-time roles and contract projects.

Each timeline entry needs company name, actual role, employment type and accurate start/end dates. The current site shows the entries below. This table records observations, not verified career facts.

| Existing entry | Current site dates | Required review |
| --- | --- | --- |
| Financial Training Australia | Contract, 2023 – now | Confirm title and whether ongoing. |
| Diversified Robotics | Contract, 2023 | Confirm title and dates. |
| Cloud Employee | Full-time, 2021 – now | Confirm title and end date/current status. |
| Cloud Development Resources | Contract, 2019 – 2021 | Confirm title and dates. |
| Vipeso, Inc. | Full-time, 2018 – 2019 | Confirm title and dates. |

Remove all public “[Add role]” placeholders immediately. Do not fill titles by guessing. If work was through an agency, distinguish employer from client where useful. Verify the 7 years of UX/UI experience separately from earlier non-design roles.

**CTA:** Request my résumé

### Recognition (proposed new section)

Add only after confirming the award title and whether Randy was an individual recipient or team contributor.

| Year | Recognition                   | Detail                                               |
| ---- | ----------------------------- | ---------------------------------------------------- |
| 2022 | Special Recognition Award     | Outstanding Employee                                 |
| 2023 | FinTech Innovation Challenge  | Winner                                               |
| 2025 | Interceltic Startup Challenge | France — confirm nature of participation/recognition |

### Tools & technologies

**Heading:** Tools & technologies

**Description:** The tools I use for design, development and day-to-day collaboration.

| Group                | Description                                                                                        | Tools                                                     |
| -------------------- | -------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| Design               | Interface design, prototyping, design systems and visual communications.                           | Figma, Adobe XD, Photoshop, Illustrator, Balsamiq, Canva  |
| Development          | Tools and technologies I use while building responsive websites and expanding my front-end skills. | HTML, CSS, Next.js, TypeScript, Tailwind CSS, Git, GitHub |
| AI-assisted workflow | Supporting research, design exploration, prototyping and development.                              | ChatGPT, Claude, Claude Code, Codex, Impeccable AI        |
| Other platforms      | Additional tools for project collaboration and development.                                        | Jira, OutSystems, WordPress                               |

Confirm which tools should be publicly listed. Avoid presenting AI-assisted coding as equivalent to advanced software engineering expertise.

## 6. Contact

### Hero

**Headline:** Good work starts with a conversation.

Replace the live headline “Let's build something that works” with this more inclusive headline.

**Description:** I'm open to freelance projects, creative collaborations and full-time design opportunities. Let's talk about how we can work together.

### Contact cards

| Card title        | Description                                                                                                                      | CTA               |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| For employers     | I'm open to full-time Product Design and UX/UI Design roles. Get in touch to discuss an opportunity or request my latest résumé. | Request my résumé |
| For clients       | Need help with a digital product, website or visual design project? Tell me what you're working on.                              | Start a project   |
| Email me directly | For general enquiries or anything else you'd like to discuss.                                                                    | Send an email     |

**Email:** randy23nene@gmail.com

**Employer action:** The existing Request my résumé link opens an email draft with the subject “Résumé request”. Keep that behaviour unless a verified résumé PDF is supplied and approved for public download; don't label it Download résumé until an actual download exists.

**Client action:** The existing Start a project link opens a mailto draft with subject “New project”. Prefer “Email me about a project” on this card if retaining direct email. If approved, make Start a project open the shared four-step enquiry wizard directly from navigation and contact cards. Ensure header and footer CTAs lead to the intended action, not a dead end.

**Direct email action:** Send an email. If no email application is configured, the address remains selectable/copyable. 

### Location

**Heading:** Based in Metro Manila, Philippines

**Description:** Available to work remotely with local and international teams.

| Detail     | Value                            |
| ---------- | -------------------------------- |
| Location   | Metro Manila, Philippines        |
| Local time | Dynamic local time (Asia/Manila) |
| Time zone  | Philippine Time (UTC+8)          |
| Work setup | Remote                           |

Remove coordinates as unnecessary. Retain the map if desired; keep existing map controls functional and accessible.

## 7. Global navigation and footer

### Navigation

Home / Work / About / Contact

**Primary CTA:** Start a project

### Footer

**Brand:** RN Creative

**Tagline:** Design. Build. Deliver.

**Description:** The personal design practice of Randy Nene, specialising in digital products, UX/UI design and visual communications.

| Pages   | Services              | Get in touch                                           |
| ------- | --------------------- | ------------------------------------------------------ |
| Home    | Product Design        | [randy23nene@gmail.com](mailto\:randy23nene@gmail.com) |
| Work    | UX/UI Design          | Dribbble                                               |
| About   | Graphic Design        | Behance                                                |
| Contact | Front-end Development | LinkedIn                                               |

**CTA:** Start a project

Only show active social profile links with verified URLs. Currently Dribbble, Behance and LinkedIn are disabled/coming soon. Hide placeholders from production until supplied. If the theme switch remains disabled, remove it from the public navigation until implemented. Accessible labels for a working switch: Switch to light mode / Switch to dark mode.

**Copyright:** © 2026 RN Creative. All rights reserved. (Use the current year dynamically if appropriate.)

**Location:** Metro Manila, Philippines · UTC+8

## 8. Global UX writing, metadata and form actions

| Action | Standard label |
| --- | --- |
| Browse portfolio | View all work |
| Open project | View project |
| Open detailed case study | Read case study |
| Open category | Explore collection |
| Return to listing | All work |
| Employment enquiry | Request my résumé |
| Client enquiry | Start a project |
| Next form step | Continue |
| Previous form step | Back |
| Open prefilled email | Open email draft |
| Send direct email | Send an email |
| Close modal, if implemented | Close |

### Error, empty and fallback states

| State | Copy |
| --- | --- |
| Empty filter | No work in this category yet. |
| Empty filter CTA | View all work |
| Required service | Select at least one service to continue. |
| Required timeline | Choose a preferred timeline. |
| Email app fallback | If your email app doesn't open, email me directly at randy23nene@gmail.com. |
| Discard confirmation (if implemented) | Leave this enquiry? Your unsaved information will be lost. |
| Discard actions | Keep editing / Discard enquiry |
| Missing project / 404 | This project isn't available. |
| 404 CTA | Back to work |

Only if a real server submission is implemented and verified: Required field — This field is required. Invalid email — Enter a valid email address. Loading — Sending your enquiry… Success — Thanks for getting in touch. I've received your enquiry and will reply by email. Error — Your enquiry couldn't be sent. Please try again. Never present these submission states for a mailto-only flow.

### Proposed search and sharing metadata

Metadata is proposed copy, not verified current SEO settings. Use distinct page titles and descriptions. Do not add unverified keywords or claims.

| Route | Page title | Meta description |
| --- | --- | --- |
| / | Randy Nene — Product & UX/UI Designer · RN Creative | Explore Randy Nene's work in digital product design, UX/UI, websites and graphic design. |
| /work | Design portfolio · RN Creative | Browse selected digital products, web interfaces, design systems and graphic design work by Randy Nene. |
| /about | About Randy Nene · RN Creative | Learn about Randy Nene's design experience, expertise, design process and growing front-end skills. |
| /contact | Contact Randy Nene · RN Creative | Get in touch to discuss a design project, freelance collaboration or full-time design opportunity. |
| /work/identity-verification | Digital Identity Verification App · RN Creative | A handheld interface design for digital pass scanning, photo capture and identity verification. |
| /work/mobile-apps | Mobile app designs · RN Creative | A collection of mobile app interface designs by Randy Nene. |
| /work/web-based-systems | Web application designs · RN Creative | A collection of dashboard, booking and management interface designs. |
| /work/website | Website designs · RN Creative | Selected website interfaces for businesses and services. |
| /work/design-system | Design systems · RN Creative | Examples of design foundations and reusable interface components. |
| /work/information-architecture | Information architecture · RN Creative | A product structure and user-flow design example. |

Use the verified production URL for canonical and share links when deploying, not localhost. Provide matching approved sharing imagery, accessible image descriptions, and privacy information if collecting personal data or using analytics. Do not invent policy statements about collection, storage, retention or third parties.

## 9. Final review checklist

- [ ] Remove all public “[Add …]” and “Screen needed” placeholders across the six detail pages.
- [ ] Replace the five missing Work card descriptions and treat category pages as collections.
- [ ] Reconcile the eight Home gallery entries with the six Work cards; add approved graphic and brand collections or remove broken promises.
- [ ] Make the four-step wizard's email-draft behaviour clear and check mailto fallback without sending a real email.
- [ ] Keep the four pages consistent with the personal brand positioning.
- [ ] Use real project titles, correct assets, categories and verified descriptions.
- [ ] Confirm every employment date and title.
- [ ] Confirm recognition details and publication permission.
- [ ] Verify current availability and the public email address.
- [ ] Verify all tool names and skill claims.
- [ ] Ensure CTA labels match actual actions.
- [ ] Verify all four enquiry steps, required selections, optional project details and review screen.
- [ ] Review responsive layouts, outlined text readability and contrast.
- [ ] Check spelling: Front-end Development, GitHub, Work experience, Tools & technologies.
- [ ] Confirm active social links, CTA destinations and theme control; hide disabled placeholders.
- [ ] Check page titles, descriptions, image alt text and mobile layouts.
- [ ] Check existing links, forms and themes still work.

## 10. Research references

These references informed the content strategy, not claims about Randy's individual work.

- Nielsen Norman Group — [5 Steps to Creating a UX-Design Portfolio](https://www.nngroup.com/articles/ux-design-portfolios/)
- Nielsen Norman Group — [UX Portfolios: What Hiring Managers Look For](https://www.nngroup.com/videos/ux-portfolios-hiring/)
- GOV.UK — [Understand content design](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/plan-manage-content/understand-content-design/)
- GOV.UK — [Use clear language](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/tone-of-voice/clear-language/)
- [Design by Shaneka](https://designbyshaneka.com/) — independent portfolio reference for communicating experience and selected work.

---

**Editorial status:** Version 2.0 — live audit and copy ready for implementation after Randy's review. The final project list, images, career timeline, recognition and capabilities are subject to confirmation before publication.

