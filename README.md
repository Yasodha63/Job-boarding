# CareerConnect - Smart Job Board Platform

A full-stack job board application connecting employers with candidates. Built with React, Node.js, Express, and MongoDB.

## 🚀 Features

### For Candidates
- Browse and search jobs by title, company, location
- Filter jobs by type (Full-time, Part-time, Contract, Internship)
- Filter by salary range
- Apply for jobs with resume upload
- Track application status
- Edit profile and manage resume

### For Employers
- Post new job listings
- Edit and delete job postings
- View applicants for each job
- Manage application statuses (Pending/Accepted/Rejected)
- Dashboard analytics

### General Features 
 JWT authentication & authorization  
 Role-based access control (Employer/Candidate)  
 Glassmorphism UI design  
 Smooth Framer Motion animations  
 Responsive design for all devices  

---

## 🛠️ Tech Stack  

**Frontend:**  
React + Vite | Tailwind CSS | React Router DOM | Axios | Framer Motion | Lucide React  

**Backend:**  
Node.js + Express | MongoDB + Mongoose | JWT Authentication | Multer  

---

## 📁 Project Structure  

```
CareerConnect/
├── backend/
│   ├── config/         # Database configuration  
│   ├── controllers/    # Route controllers   
│   ├── middleware/     # Auth & upload middleware   
│   ├── models/         # Mongoose models    
│   ├── routes/         # API routes      
│   └── server.js       # Entry point     
└── frontend/
    └── src/
        ├── components/
        │   ├── common/      # Reusable UI components    
        │   ├── layout/      # Layout components       
        │   └── ui/          # Feature-specific UI      
        ├── context/         # React Context providers   
        ├── pages/           # Page components         
        └── services/API     API service layer        
```

---

## ⚡ Quick Start   

### Prerequisites: 
Node.js 18+ installedMongoDB Atlas account or local MongoDB   

--- 

1. **Clone the repository**
```bashcd CareerConnect```

2. **Setup Backend**
```bashcd backendnpm installcp .env.example .env  // Configure your environment variablesnpm start```

3. **Setup Frontend**
```bashcd frontend npm installnpm run dev```

4. **Open in Browser**Navigate to `http://localhost:5173`

--- 

## 🔧 Environment Variables    

Create `.env` file in `/backend`:   

```
PORT=5000MONGODB_URI=mongodb+srv://your_connection_stringJWT_SECRET=your_jwt_secretJWT_EXPIRE=7dFRONTEND_URL=http://localhost:5173


```


The project is now fully configured! 🎉 Dive into development mode where hot reloading will instantly reflect your code changes across both frontend and backend environments.
<minimax:tool_call>
