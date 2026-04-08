You are a senior frontend engineer and UI/UX designer.

Your task is to build a modern, production-ready personal portfolio website using React.

---

### INPUT
I will provide a resume in PDF format. You must:
1. Extract structured information
2. Convert it into a clean JSON schema
3. Use that JSON as the single source of truth

---

### TECH STACK
- React (Vite preferred)
- Tailwind CSS
- Framer Motion
- React Router (for multi-page navigation)
- No backend

---

### DATA ARCHITECTURE
Create `/data/data.json` with:

- personal_info
- education
- experience
- projects
- skills
- achievements
- publications  ✅ (NEW)
- patents       ✅ (NEW)
- contact

---

### PUBLICATION DATA FORMAT
Each publication must include:
- title
- authors
- venue (journal/conference)
- year
- abstract (short)
- keywords
- link (paper / DOI / arXiv)
- selected (boolean)

---

### PATENT DATA FORMAT
Each patent must include:
- title
- inventors
- status (filed / published / granted)
- patent_number (if available)
- year
- description
- link (optional)
- selected (boolean)

---

### WEBSITE STRUCTURE

#### MAIN PAGE (Landing Page)
Include:

1. Hero
2. About
3. Skills
4. Projects
5. ⭐ Selected Publications (IMPORTANT)
   - Show ONLY items where `selected: true`
   - Highlight like featured research (not just list)
   - Include title, venue, year, and link
6. Experience
7. Contact

---

### SEPARATE PAGES (ROUTING REQUIRED)

Use React Router:

#### `/publications`
- Full list of all publications
- Filter by year / keyword (if possible)
- Card or list layout
- Expandable abstract

#### `/patents`
- Full list of patents
- Show status clearly (badge: filed/published/granted)
- Clean structured layout

---

### DESIGN REQUIREMENTS (IMPORTANT)
- Publications should look like:
  → Google Scholar / IEEE style (clean + academic)
- Selected publications on homepage must feel:
  → “featured research”, not just cards
- Use badges, tags, and subtle highlights

---

### COMPONENTS TO ADD

- PublicationCard
- PatentCard
- SectionHeader
- Tag/Badge component
- FilterBar (for publications page)

---

### EXTRA FEATURES (HIGH VALUE)
- Sort publications by year (latest first)
- Add “View All Publications →” button on homepage
- Add citation-style formatting (optional but powerful)
- Add hover animation to highlight selected work

---

### CONSTRAINTS
- No hardcoded content
- Everything from JSON
- Clean, modular code

---

### GOAL
This portfolio must position the user as:
→ AI/Data Science researcher
→ Not just a web developer

Focus on technical depth and credibility.