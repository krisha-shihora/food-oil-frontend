You are a senior frontend engineer.

TASK:
Add an Admin Panel to the existing React frontend.

REQUIREMENTS:
- Admin panel must live under `/admin`
- Separate layout from public site
- Protected routes (auth required)
- Reuse existing Tailwind setup

CREATE STRUCTURE:

src/admin/
├── layout/
│   └── AdminLayout.jsx
├── pages/
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   ├── Products.jsx
│   ├── Blogs.jsx
│   ├── Certifications.jsx
│   ├── Testimonials.jsx
│   ├── Inquiries.jsx
│   └── Settings.jsx
├── components/
│   ├── Sidebar.jsx
│   ├── Topbar.jsx
│   └── StatCard.jsx
├── routes/
│   └── AdminRoutes.jsx

RULES:
- No backend logic here
- Clean, professional admin UI
