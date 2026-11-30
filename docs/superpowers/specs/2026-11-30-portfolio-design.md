# Portfolio Website: Ahmad Faiz (Design)

Date: 2026-11-30
Status: Draft, waiting for approval

## Intent and the why

A personal portfolio website for Ahmad Faiz Ghazali bin Amran, a Software Engineering student at Universiti Malaysia Sabah (UMS) and a Yayasan Telekom Malaysia (YTM) scholar.

**Why:** he is applying for industrial training (internship). Training starts 22 Feb 2027 and runs 24 weeks. The site gives him a public link to put on his resume and LinkedIn.

**Reader:** recruiters and HR at companies offering internships.

**What the reader should do:** see who he is and what he can do, then **email him**.

**Reference:** a short video (`C:\Users\Asus ROG\Videos\Contoh.mp4`, 19 s) of another designer's portfolio, "Rishi". We take its **flow and interactions**. Its **visual design** must not be copied: the user said "jgn sebijik", and copying a viral design would hurt an internship applicant.

## Content source

Resume: `C:\Users\Asus ROG\Downloads\Resume_Ahmad_Faiz_1.pdf`. All facts come from it.

## Goals

1. **One page, four sections**, following the reference flow:
   1. **Hero**
      - "Hello, I'm Ahmad Faiz." in a large serif face
      - A rotating role line ("I am a ___") cycling through Software Tester, Web Developer, Flutter Developer and Software Engineer
      - A photo slot. Placeholder for now; he will supply the image later.
      - A light/dark toggle
      - A primary button that emails him
   2. **"Behind the doors"**: four tall arched doors, one per area. Clicking a door plays an open-and-zoom-in transition into that area's room, which lists its projects. A back control returns to the doors.

      | Door | Area | Evidence from resume |
      |---|---|---|
      | Green | Software Testing | Malaysia Testing Cup (MSTB) pre-qualifier, 14 Nov 2026; Software Testing concept |
      | Orange | Web Development | JavaScript, HTML |
      | Blue | Application Development | **Flutter** (user added this; not in resume), Python, C++, Final Year Project |
      | Gold | Leadership & Innovation | EMOVE Gold Award, KKTPAR Secretariat EXCO, YTM scholar, JAKMAS secretariat |

   3. **"Let's go back in time"**: a timeline with large serif year numbers, newest first.
      - **2026**: Malaysia Testing Cup pre-qualifier (14 Nov)
      - **2025**: EMOVE Gold Award (ECOLOGXPRESS team, Jun 2024 to Oct 2025); ICDL Spreadsheets certificate (Mar)
      - **2024**: KKTPAR Secretariat EXCO, Academic and Career
        - Speaker Corner, 6 Jun
        - Open Day, 17 to 20 Oct
        - Visionary Intellectual, 25 to 27 Oct
      - **2023**: started BCS (Software Engineering) at UMS, CGPA 3.27; Foundation in IT finished, CGPA 3.75
      - **2022**: SPM 7A 2B 1C+ (SMKA Tengku Ampuan Hajjah Afzan, Tahap, Pahang); YTM scholarship and Future Leaders Onboarding Program
   4. **CTA**: "Looking for an intern? Let's talk." It shows his availability (22 Feb to 6 Aug 2027) and an email button.
   **Skills visible without a click** *(Claude's call)*:
   - Each door shows its area name and 2 to 4 skill tags beneath it, for example "Flutter · Python · C++".
   - A recruiter skimming can therefore read his skills without opening anything.

   **What each room holds** *(Claude's call)*:
   - A short intro.
   - The resume evidence for that area as a list. Example for Testing: "Malaysia Testing Cup pre-qualifier, 14 Nov 2026".
   - Then the project cards.
   - **The Leadership & Innovation room is different.** It shows achievement and role entries (award, EXCO, scholar) in place of project cards.

2. **Projects are placeholders.** Each room shows "Coming soon" cards for now; he will add his own later.

   **Project card fields** *(Claude's call)*. Every field except `title` is optional. A card shows only the fields that are filled in, so adding a project never needs HTML or CSS changes.
   - `title`
   - `description` (1 to 2 sentences)
   - `tags` (technologies used)
   - `image` (path to a screenshot)
   - `links` (a list of `{label, url}`, for example GitHub or a live demo)
   - `date`
   - `role`
3. **Easy to update without touching the design.** All text lives in one file, `data.js`: roles, doors and their projects, timeline entries and contact details.
4. **Works on phones**, because recruiters often open links from email on mobile.

## Full interaction list

This list is closed. Claude watched the reference video, and nothing beyond these is expected.

1. **Rotating role line in the hero.** The role word swaps on a timer, styled like a tag or card.
2. **Light/dark toggle.** The choice is remembered in `localStorage`. The first visit defaults to light.
3. **Doors.** Hovering slightly lifts or opens a door. Clicking opens it, then zooms into the room. A back control returns to the doors.
4. **Timeline.** The large year number stays pinned while the entries scroll past it, and it changes to match the year in view (2026 → 2022). This is the "back in time" effect from the video.
5. **Gentle reveal.** Sections fade in once as they scroll into view.

All motion is turned off or reduced under `prefers-reduced-motion`.

**Not included:** page-load intro sequences, custom cursors, parallax.

## Non-goals

- No backend, contact form, CMS, analytics or blog.
- No downloadable resume PDF in this version.
- No real project content now; he will add it.

## Anti-goals (fails even if it works)

- **It looks like a copy of the reference video.** The look, colours, typography and door art must be our own.
- **It exposes private data.** These are **not** published:
  - phone number
  - NRIC
  - matric number
  - referees' emails

  Contact is his email only: faiz37492@gmail.com.
- **It is hard for him to update.** If adding a project means editing HTML or CSS, it has failed.
- **The animation hides the content.** A recruiter skimming for 20 seconds must still see name, role, skills and email. Every interaction must stay keyboard-accessible and respect `prefers-reduced-motion`.

## Constraints

- **Stack:** plain HTML, CSS and JavaScript. No framework, no build step, no npm dependencies.
- **Hosting:** GitHub Pages, free. The URL will look like `<username>.github.io`.
- **He must be able to explain every line in an interview.** Keep the code small and readable.

## Approaches

| # | Approach | Trade-off | Outcome |
|---|---|---|---|
| 1 | Plain HTML/CSS/JS on GitHub Pages | Simplest to update, free, no build step; the repo shows clean code | **Chosen by the user** |
| 2 | React + Vite on Vercel/Netlify | Looks modern, but too much for one page: it needs Node, npm and a build | User briefly picked it, then switched to 1 |
| 3 | No-code builder (Framer/Webflow) | Fastest, but loses the evidence of coding skill, and the custom door animation is hard on free tiers | Rejected |

## Decided visual direction: "B · Editorial", light by default

Mockup: `portfolio/.superpowers/brainstorm/*/content/editorial-light-vs-dark.html`, left card.

- **Light mode (default)**
  - Background: cream `#f4efe6`
  - Ink: `#1c1a17`
  - Muted text: `#5e574c`
- **Typography**
  - Serif display face for name, headings and years (mockup used Georgia; a web serif is fine)
  - Clean sans for body text and navigation
- **Doors**
  - Tall rounded arches (top radius about half the width)
  - Earth tones: green `#3f6b4f`, burnt orange `#c2410c`, navy `#2f4a7a`, ochre `#b8963e`
- **Photo slot:** the same arch shape as the doors
- **Accent:** burnt orange underline on key words, for example "I build & break **software**"
- **Dark mode (toggle):** the warm, dark version from the right card of the same mockup
  - Background: radial gradient from `#3a2a18` to `#16120e`
  - Text: `#f1e8da`
  - Doors in slightly brighter tones
- **Navigation:** small top bar with the "AF." monogram and the links About, Work and Journey

## Left to the builder

- File and folder layout, CSS architecture and naming
- The exact door open/zoom technique: CSS transforms or the View Transitions API, with a fallback
- The exact web fonts, as long as they keep the serif + sans editorial feel and stay legible (body at least 16px, WCAG AA contrast)
- Whether a room shows as an overlay or a separate in-page view, and the URL hash for deep links
- Photo placeholder style
- Exact copy for section intros, kept short and in English (the resume is in English)
