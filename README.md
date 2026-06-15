# AI & Robotics Summer Workshop

A modern, responsive landing page for an **AI & Robotics Summer Workshop** built with **React, TypeScript, Tailwind CSS, and Express.js**. The project showcases a clean user interface, reusable component architecture, client-side form validation, and backend API integration for workshop registrations.

## Live Demo

* **Frontend:** https://ai-robotics-workshop-mocha.vercel.app/
* **Backend API:** https://ai-robotics-workshop-wj4l.onrender.com

## Features

*  Responsive design for mobile, tablet, and desktop
*  Attractive AI & Robotics themed hero section
*  Workshop details with key information
*  Learning outcomes section
*  Interactive FAQ section
*  Registration form with client-side validation
*  Loading states during form submission
*  Success and error feedback messages
*  Express.js REST API for enquiry handling
*  Backend validation for incoming requests
*  Built using reusable React components and TypeScript

##  Tech Stack

### Frontend

* React
* TypeScript
* Vite
* Tailwind CSS
* Framer Motion
* Lucide React Icons

### Backend

* Node.js
* Express.js
* TypeScript
* CORS
* Dotenv

##  Project Structure

```text
AI---Robotics-Workshop/
│
├── ai-robotics-workshop/   # Frontend (React + TypeScript)
│
└── server/                 # Backend (Express + TypeScript)
```

##  Getting Started

### Clone the repository

```bash
git clone https://github.com/Ravikumar1810/AI-Robotics-Workshop.git
cd AI-Robotics-Workshop
```

### Frontend Setup

```bash
cd ai-robotics-workshop
npm install
npm run dev
```

Runs on:

```
http://localhost:5173
```

### Backend Setup

```bash
cd server
npm install
npm run dev
```

Runs on:

```
http://localhost:5000
```

##  API Endpoint

### Submit Registration

```
POST /api/enquiry
```

Example request body:

```json
{
  "name": "ravi",
  "email": "ravi@example.com",
  "phone": "9876543210"
}
```

Example response:

```json
{
  "success": true,
  "message": "Registration submitted successfully!"
}
```

##  Responsiveness

The application is optimized for:

* Mobile Devices
* Tablets
* Laptops
* Desktop Screens

##  Future Improvements

* MongoDB integration for persistent enquiry storage
* Authentication and admin dashboard
* Email notifications after registration
* Automated testing
* Enhanced accessibility features
* Analytics and reporting

##  Author

**Ravikumar N K**

Built as part of a Full Stack Developer assessment to demonstrate modern frontend development practices, backend API integration, responsive UI design, and clean project architecture.
