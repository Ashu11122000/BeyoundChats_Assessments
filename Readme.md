This project pulls the 5 oldest blog articles from the BeyondChats website, stores them in a MySQL database, updates content using a comparison flow inspired by top external articles, and displays both original and updated versions in a clean, responsive React interface.

The backend is built using Node.js (Express) and exposes full CRUD APIs. A separate Node automation script reads stored articles, finds reference content from Google search results, reshapes the article, and republishes it. The frontend reads all versions and presents them in a simple, user-friendly layout.

Website Scraper  →  MySQL Database  →  Express CRUD API  →  Content Update Script  →  Published API  →  React Frontend UI

1. Clone the Repository
   git clone https://github.com/Ashu11122000/BeyoundChats_Assessments.git
   cd beyondchats-assignment

2. Backend Setup
   cd beyondchats-assignment
   npm install
   npx nodemon server.js

   Backend will run on: http://localhost:5000/articles

3. Database Setup (MySQL)
   CREATE DATABASE beyondchats;
   USE beyondchats;

   CREATE TABLE articles (
     id INT AUTO_INCREMENT PRIMARY KEY,
     title VARCHAR(255),
     link TEXT,
     content LONGTEXT,
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );

Insert sample data for UI testing if needed:
INSERT INTO articles (title, link, content) VALUES
("Getting Started with Customer Support Automation", "local", "This article explains how automation helps customer support teams respond faster without replacing the human touch."),
("Why Real-Time Communication Matters in 2025", "local", "Real-time communication improves engagement, reduces response delay, and creates smoother interactions."),
("How to Structure Scalable React Projects", "local", "A clean React structure improves maintainability. Splitting UI, hooks, and services keeps things readable."),
("Understanding API Design for Beginners", "local", "APIs connect frontend and backend. REST is the most common style. CRUD means Create, Read, Update, Delete."),
("Database Basics Every Developer Should Know", "local", "Databases store structured data. MySQL is relational. Tables contain rows and columns. Primary keys identify records.");

Verify Data: SELECT id, title FROM articles;

4. node scraper.js

5. node phase2.js

6. Frontend Setup (React + Vite + Tailwind)
   cd frontend
   npm install
   npm run dev

Frontend will run on:
http://localhost:5173

Features Covered
1. Scrapes 5 oldest articles from BeyondChats blog
2. Stores article title, link & content in MySQL
3. Backend CRUD REST APIs using Express
4. Node automation script to reshape & republish articles
5. Updated articles include citation links at the bottom
6. Responsive frontend grid + modal view
7. Search support for filtering article titles
8. Lazy-loaded modal for better performance



