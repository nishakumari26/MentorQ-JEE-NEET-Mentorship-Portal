# MentorQ | JEE & NEET Mentorship Portal

> Frontend web app for elite JEE & NEET mentorship — student signup, mentor onboarding, CBT-style test portal, and a student dashboard with profile, tests, and mentorship views.

**Author:** Nisha Kumari  
**Stack:** HTML · CSS · JavaScript  
**Focus:** Product UI · Auth flows (mock) · Dashboard · Test portal

---

## Product Problem

JEE / NEET aspirants need more than random tests: they need a place to take mocks, see progress, and connect with IIT/NIT mentors. MentorQ is a **product-style portal** that brings those journeys into one UI.

### What students can do
- Land on a marketing homepage (features, stats, plans)
- Register as a student or apply to **become a mentor**
- Log in and open a **dashboard** (tests, mentorship, profile)
- Use the **test portal** for CBT-style practice
- Contact the team via a form

---

## Pages

| Page | Purpose |
|------|---------|
| `index.html` | Hero, features, stats, testimonials, pricing |
| `register.html` | Student / role signup |
| `login.html` | Login (mock auth → dashboard) |
| `become-mentor.html` | Mentor application form |
| `test-portal.html` | Mock test experience |
| `about.html` / `contact.html` | Brand + contact |
| `dashboard/` | Home, tests, mentorship, profile |

---

## Tech Stack

| Layer | Tools |
|------|--------|
| Markup | HTML5 |
| Styling | CSS3 (responsive, dashboard layout) |
| Behavior | Vanilla JavaScript |
| Icons / fonts | Font Awesome, Google Fonts |
| Auth (demo) | Mock API + `localStorage` token |

---

## Project Structure

```text
MentorQ-JEE-NEET-Mentorship-Portal/
├── README.md
├── index.html
├── login.html
├── register.html
├── test-portal.html
├── become-mentor.html
├── about.html
├── contact.html
├── css/
│   ├── style.css
│   └── dashboard.css
├── js/
│   ├── main.js
│   ├── auth.js
│   ├── dashboard.js
│   └── test-portal.js
└── dashboard/
    ├── index.html
    ├── tests.html
    ├── mentorship.html
    └── profile.html
```

---

## How to Run

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

Then visit the local URL (usually `http://localhost:3000`).

Demo login uses the mock auth in `js/main.js` / `js/auth.js` and stores a token in `localStorage`.

---

## Skills Demonstrated

- Multi-page product UI for education / mentorship  
- Responsive CSS (navbar, cards, dashboard sidebar)  
- Form handling (register, login, mentor application, contact)  
- Mock authentication and dashboard personalization  
- Test-portal interaction logic in JavaScript  

---

## Author

**Nisha Kumari**  
Aspiring Data / Product Analyst · SQL · Power BI · Python · Frontend  

GitHub: [nishakumari26](https://github.com/nishakumari26)  
Email: nishubarnwal300@gmail.com

---

⭐ If this portal helps you learn product UI for edtech, feel free to star the repo.
