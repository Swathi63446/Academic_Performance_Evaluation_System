Academic Performance Management System
This is a college mini-project designed to manage and display student academic performance. The web application, built with React, Vite, and Supabase, allows students to log in using their roll number to view exam results, including subject-wise marks, percentages, and a performance graph comparing multiple exams. Chart.js is used for visualizations, and the interface is styled with a colorful, modern design.
Instructions to Run the Project

Clone the Repository: Clone or download the project to your local machine.
Install Dependencies: Navigate to the project directory (cd academic-performance) and run npm install to install required packages (React, Supabase, Chart.js, etc.).
Set Up Supabase:
Create a Supabase project at supabase.com.
Run the provided SQL schema and sample data in the Supabase SQL Editor to set up tables (schools, classes, students, subjects, exams, marks).
Create a .env file in the project root with your Supabase credentials:VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key




Run the Application: Execute npm run dev to start the Vite development server. Open http://localhost:5173 in your browser.
Test the App: Log in with a roll number (e.g., S001, S002, or S003 from the sample data) to view exam results and performance graphs.
