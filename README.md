# AI Resume & ATS Optimizer

An AI-powered web application that analyzes resumes against job descriptions, calculates an ATS (Applicant Tracking System) score, identifies missing skills, rewrites resume bullet points using Generative AI, and generates a professional PDF report.

Built with **Flask**, **Python**, **HTML/CSS/JavaScript**, and **Google Gemini AI**.

---

## Features

 Upload Resume (PDF/DOCX)

 Extract Resume Text

 ATS Score Calculation

 Resume vs Job Description Matching

 Matching Skills Detection

 Missing Skills Identification

 Resume Strengths & Weaknesses

 AI-Powered Resume Summary

 AI Resume Bullet Point Rewriter

 Professional PDF Report Generator

 Responsive Modern UI

 Dark Mode

---

# Screenshots

## Home Page

![Home](screenshots/home.png)

---

## Resume Analyzer

![Analyzer](screenshots/analyzer.png)

---

## AI Analysis Report

![Report](screenshots/report.png)

---

## Generated PDF Report

![PDF](screenshots/pdf.png)

---

# Tech Stack

### Frontend

- HTML5
- CSS3
- Bootstrap 5
- JavaScript

### Backend

- Flask
- Python

### AI

- Google Gemini API

### Libraries

- python-docx
- PyPDF2
- ReportLab
- python-dotenv

---

# Project Structure

```
AI-Resume-ATS-Optimizer/
│
├── app.py
├── README.md
├── requirements.txt
├── .env
├── .gitignore
│
├── static/
│   ├── style.css
│   └── script.js
│
├── templates/
│   └── index.html
│
├── uploads/
├── reports/
├── screenshots/
│
├── utils/
│   ├── ai.py
│   ├── prompt.py
│   ├── pdf_reader.py
│   ├── docx_reader.py
│   └── pdf_generator.py
│
└── tests/
```

---

# Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/AI-Resume-ATS-Optimizer.git
```

```bash
cd AI-Resume-ATS-Optimizer
```

---

## Create Virtual Environment

Windows

```bash
python -m venv venv
```

Activate

```bash
venv\Scripts\activate
```

---

## Install Dependencies

```bash
pip install -r requirements.txt
```

---

## Configure Environment Variables

Create a `.env` file in the project root.

```
GEMINI_API_KEY=YOUR_API_KEY
```

---

## Run the Application

```bash
python app.py
```

Open your browser:

```
http://127.0.0.1:5000
```

---

# Workflow

```
Upload Resume
        │
        ▼
Extract Resume Text
        │
        ▼
Paste Job Description
        │
        ▼
Gemini AI Analysis
        │
        ▼
ATS Score
Matching Skills
Missing Skills
Strengths
Weaknesses
Suggestions
Resume Rewrite
        │
        ▼
Professional PDF Report
```

---

# AI Features

The application uses Google Gemini to:

- Analyze resume relevance
- Compare against job descriptions
- Calculate ATS compatibility
- Detect missing keywords
- Rewrite resume bullet points
- Generate personalized suggestions

---

# PDF Report Includes

- ATS Score
- Resume Summary
- Matching Skills
- Missing Skills
- Strengths
- Weaknesses
- AI Suggestions
- AI-Rewritten Resume

---

# Future Improvements

- User Authentication
- Resume History Dashboard
- Multiple Resume Comparison
- Resume Templates
- AI Cover Letter Generator
- Interview Question Generator
- Resume Keyword Heatmap
- Job Recommendation System
- One-click Resume Export
- Deployment on Render

---

# Learning Outcomes

Through this project, I gained practical experience in:

- Flask Development
- REST APIs
- Google Gemini API Integration
- Prompt Engineering
- Resume Parsing
- PDF Generation
- File Handling
- Responsive UI Design
- DOM Manipulation
- Frontend & Backend Integration

---

# Contributing

Contributions are welcome.

1. Fork the repository

2. Create your feature branch

```
git checkout -b feature-name
```

3. Commit changes

```
git commit -m "Added new feature"
```

4. Push

```
git push origin feature-name
```

5. Create a Pull Request

---

# License

This project is licensed under the MIT License.

---

#  Author

**Bhakti Balwadkar**

Computer Engineering Student

Interested in AI, Web Development and Generative AI

GitHub: https://github.com/Bhakti7784

LinkedIn: https://linkedin.com/in/yourprofile/bhakti-balwadkar

---

## If you found this project useful, don't forget to star the repository!