# CareerConnect – Smart Job Board Platform

## Project Overview

**Project Name:** CareerConnect  
**Type:** Full Stack Web Application (Job Board)  
**Core Functionality:** A smart job board platform connecting employers with candidates, featuring job posting, application tracking, and user authentication.  
**Target Users:** Employers seeking candidates, Job seekers looking for employment opportunities

---

## Technology Stack

### Frontend
- **Framework:** React (Vite)
- **Styling:** Tailwind CSS
- **Routing:** React Router DOM v6
- **HTTP Client:** Axios
- **Animations:** Framer Motion
- **Icons:** Lucide React

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (JSON Web Tokens)
- **File Upload:** Multer
- **Password Hashing:** bcryptjs

### Deployment
- **Frontend:** Netlify
- **Backend:** Render
- **Database:** MongoDB Atlas

---

## UI/UX Specification

### Design Theme: Glassmorphism + Dark Gradient

### Color Palette
```
css
--primary: #1e3a8a (Dark Blue)
--primary-light: #3b82f6 (Blue)
--secondary: #7c3aed (Violet)
--accent: #06b6d4 (Cyan)
--background-dark: #0f172a (Slate 900)
--background-card: rgba(30, 41, 59, 0.7) (Glassmorphism)
--text-primary: #f8fafc (Slate 50)
--text-secondary: #94a3b8 (Slate 400)
--success: #22c55e (Green)
--warning: #f59e0b (Amber)
--error: #ef4444 (Red)
```

### Typography
- **Headings:** "Outfit" (Google Fonts) - Modern geometric sans-serif
- **Body:** "Plus Jakarta Sans" (Google Fonts) - Clean and readable

### Layout Structure
- Max container width: 1280px
- Grid system: 12-column grid
- Spacing scale: 4px base (0.25rem increments)

### Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

---

## Page Specifications

### 1. Home Page (`/`)

**Hero Section:**
- Full-width gradient background (dark blue → violet → cyan)
- Animated headline text using Framer Motion
- Subtitle with typing effect
- Two CTA buttons: "Find Jobs" (primary), "Post a Job" (secondary)
- Floating job cards animation

**Featured Jobs Section:**
- Section title: "Featured Opportunities"
- 3-column grid of job cards
- "View All Jobs" link
- Horizontal scroll on mobile

**Why Choose Us Section:**
- 4 feature cards in a row
- Icons with animated hover effects
- Features: "Smart Matching", "Instant Notifications", "Easy Apply", "Resume Builder"

**Footer:**
- Company info, Quick links, Contact info
- Social media icons
- Copyright notice

### 2. Job Listings Page (`/jobs`)

**Search & Filter Bar:**
- Search input with icon
- Location dropdown
- Job Type dropdown (Full-time, Part-time, Contract, Internship)
- Salary Range slider (0 - 200k+)
- Clear filters button

**Job Cards Grid:**
- 2-column grid on desktop, 1-column on mobile
- Each card shows:
  - Job title (clickable)
  - Company name + logo placeholder
  - Location
  - Salary range
  - Job type badge
  - Posted date
  - Apply button

**Pagination:**
- Page numbers with prev/next arrows
- Items per page: 10

### 3. Job Details Page (`/jobs/:id`)

**Layout:**
- Left column (70%): Job description
- Right column (30%): Company info + Apply card

**Job Description Content:**
- Job title (h1)
- Company + Location
- Salary + Job type
- Full description (rendered markdown)
- Requirements list
- Benefits list
- Posted date

**Apply Card:**
- Company logo placeholder
- "Apply Now" button (opens modal)
- Share job button
- Save job button

**Application Modal:**
- Cover letter textarea
- Resume upload (PDF)
- Submit button

### 4. Authentication Pages

**Login Page (`/login`):**
- Glassmorphism card
- Email input
- Password input
- "Remember me" checkbox
- Login button
- "Forgot password?" link
- "Don't have an account? Register" link
- Role selector (Employer/Candidate)

**Register Page (`/register`):**
- Glassmorphism card
- Role selection tabs (Employer / Candidate)
- Name input
- Email input
- Password input
- Confirm password input
- Register button
- "Already have an account? Login" link

### 5. Employer Dashboard (`/employer/dashboard`)

**Layout:**
- Sidebar navigation
- Main content area

**Sections:**
- **Overview:** Stats cards (Total Jobs, Active Jobs, Total Applications, Pending)
- **My Jobs:** Table/list of posted jobs with Edit/Delete actions
- **Post Job:** Form to create new job
- **Applicants:** View all applicants for employer's jobs

**Post Job Form:**
- Job Title input
- Company Name input
- Location input
- Salary Range (min/max)
- Job Type dropdown
- Description textarea (rich text)
- Requirements textarea
- Benefits textarea
- Submit button

### 6. Candidate Dashboard (`/candidate/dashboard`)

**Layout:**
- Sidebar navigation
- Main content area

**Sections:**
- **Overview:** Stats (Applications, Interviewing, Hired, Saved Jobs)
- **Profile:** Edit profile form
- **My Applications:** List of applied jobs with status
- **Saved Jobs:** Bookmarked jobs

**Profile Form:**
- Full Name input
- Email input (read-only)
- Phone input
- Location input
- Skills tags input
- Resume upload (PDF)
- Bio textarea
- Save button

---

## Backend API Specification

### Base URL: `/api`

### Authentication Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/auth/register` | Register new user | No |
| POST | `/auth/login` | Login user | No |
| GET | `/auth/me` | Get current user | Yes |
| PUT | `/auth/profile` | Update profile | Yes |

### Job Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/jobs` | Get all jobs (with filters) | No |
| GET | `/jobs/:id` | Get single job | No |
| POST | `/jobs` | Create job | Employer |
| PUT | `/jobs/:id` | Update job | Employer |
| DELETE | `/jobs/:id` | Delete job | Employer |
| GET | `/jobs/employer/my-jobs` | Get employer's jobs | Employer |

### Application Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/applications` | Apply for job | Candidate |
| GET | `/applications/my` | Get my applications | Candidate |
| GET | `/applications/job/:jobId` | Get applicants for job | Employer |
| PUT | `/applications/:id/status` | Update application status | Employer |

### Models

**User Model:**
```
javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  role: String (enum: ['employer', 'candidate']),
  phone: String,
  location: String,
  skills: [String],
  resume: String (file path),
  bio: String,
  createdAt: Date
}
```

**Job Model:**
```
javascript
{
  title: String (required),
  company: String (required),
  location: String (required),
  salaryMin: Number,
  salaryMax: Number,
  jobType: String (enum: ['full-time', 'part-time', 'contract', 'internship']),
  description: String (required),
  requirements: String,
  benefits: String,
  employer: ObjectId (ref: User),
  applicants: [{ type: ObjectId, ref: 'Application' }],
  createdAt: Date
}
```

**Application Model:**
```
javascript
{
  candidate: ObjectId (ref: User),
  job: ObjectId (ref: Job),
  resume: String (file path),
  coverLetter: String,
  status: String (enum: ['pending', 'accepted', 'rejected']),
  createdAt: Date
}
```

---

## Features Implementation

### Authentication
- JWT stored in localStorage
- Axios interceptor for adding auth header
- Protected route wrapper component
- Role-based route protection

### File Upload
- Multer configured for resume uploads
- Files stored in `/uploads` directory
- Only PDF files allowed
- Max file size: 5MB

### Search & Filter
- Server-side filtering via MongoDB queries
- Debounced search input
- Filter state managed in URL params

### Notifications
- Toast notifications using React Hot Toast
- Success/Error/Info variants
- Auto-dismiss after 3 seconds

### Animations
- Page transitions with Framer Motion
- Card hover animations
- Staggered list animations
- Loading skeleton animations

---

## Acceptance Criteria

### Functional Requirements
- [ ] Users can register as Employer or Candidate
- [ ] Users can login and logout
- [ ] Employers can post, edit, and delete jobs
- [ ] Candidates can browse and search jobs
- [ ] Candidates can apply for jobs with resume upload
- [ ] Employers can view and manage applicants
- [ ] Candidates can track their application status
- [ ] Search and filter functionality works correctly
- [ ] Pagination works correctly

### UI/UX Requirements
- [ ] Glassmorphism theme applied consistently
- [ ] Responsive design works on all breakpoints
- [ ] Animations are smooth and performant
- [ ] Loading states show skeleton UI
- [ ] Error states show appropriate messages
- [ ] Toast notifications appear for actions

### Technical Requirements
- [ ] JWT authentication working
- [ ] API endpoints properly protected
- [ ] File upload working for resumes
- [ ] MongoDB queries optimized
- [ ] No console errors in production

---

## Folder Structure

```
CareerConnect/
├── frontend/                 # React Vite frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   ├── layout/
│   │   │   └── ui/
│   │   ├── pages/
│   │   │   ├── Home/
│   │   │   ├── Jobs/
│   │   │   ├── Auth/
│   │   │   └── Dashboard/
│   │   ├── context/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── vite.config.js
│
├── backend/                  # Node.js Express backend
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── .env
│   ├── package.json
│   └── server.js
│
└── README.md
