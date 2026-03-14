# InternPilot

InternPilot is an AI-powered internship discovery and application assistant designed for students.

## Features
- **AI Job Matching**: Compare your skills against job descriptions.
- **Resume Generator**: Auto-generate custom resumes and cover letters using OpenAI.
- **Application Tracker**: Manage the status of your applications via a Kanban-like dashboard.
- **Career Insights**: Identify skill gaps and recommended learning paths based on your real applications.

## Prerequisites
- Node.js v18+
- MongoDB installed locally, or a MongoDB Atlas URI
- An OpenAI API Key (optional, defaults to mock data if not set)

## Environment Variables
Create a `.env` file in the `backend/` directory with the following variables:
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/internpilot
JWT_SECRET=your_super_secret_jwt_key
OPENAI_API_KEY=your_openai_api_key_here
```

## Running the Application
From the root `internpilot` directory:

1. **Install dependencies**:
   `npm run install:all`

2. **Seed the database** (Make sure MongoDB is running):
   `npm run seed`

3. **Start the development servers** (Frontend on port 3000, Backend on port 5000):
   `npm run dev`

Open [http://localhost:3000](http://localhost:3000) to view the application in the browser.
