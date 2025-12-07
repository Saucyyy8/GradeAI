# Paper Grader System

An AI-powered application designed to streamline the grading process for student papers. This system enables teachers to create exams, students to take them online, and leverages Artificial Intelligence to assist in grading both text and image-based answers.

## Tech Stack

### Backend
- **Framework**: Spring Boot 3.3.5
- **Language**: Java 21
- **AI Integration**: Spring AI (1.0.0-M1), Fireworks AI (Vision)
- **Database**: MySQL / H2 (for testing)
- **Security**: Spring Security 6 with JWT
- **Build Tool**: Maven

### Frontend
- **Framework**: React 19
- **Build Tool**: Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4, Framer Motion
- **Routing**: React Router DOM 7
- **Icons**: Lucide React

## Features

- **Role-Based Access Control**: specialized dashboards for Teachers and Students.
- **Exam Management**: Create, edit, and manage exams with various question types.
- **AI-Assisted Grading**:
  - Automated grading for objective questions.
  - AI analysis and scoring suggestions for subjective answers.
  - OCR capabilities using Google Cloud Vision / Fireworks AI for handwritten answer sheets.
- **Student Portal**: Secure environment for students to take exams and view results.
- **Analytics**: Performance insights and grading statistics.

## Gallery

### General
| Landing Page | Login |
| :---: | :---: |
| ![Landing Page](screenshots/home.jpeg) | ![Login Screen](screenshots/login.jpeg) |

### Teacher Portal
| Dashboard | Create Exam |
| :---: | :---: |
| ![Teacher Dashboard](screenshots/teacher_dashboard.jpeg) | ![Create Exam](screenshots/create_exam.jpeg) |

| Exam Editor | AI Grading Analysis |
| :---: | :---: |
| ![Questions](screenshots/exam_questions.jpeg) | ![Grading Result](screenshots/grading_result.jpeg) |

### Student Portal
| Student Dashboard |
| :---: |
| ![Student Dashboard](screenshots/student_dashboard.jpeg) |

## Setup & Installation

### Prerequisites
- Java 21 SDK
- Node.js (v18+ recommended)
- MySQL Server

### Backend Setup
1. Navigate to the project root:
   ```bash
   cd PaperGraderSystem
   ```
2. Configure your database settings in `src/main/resources/application.properties` (or `application.yml`).
3. Build the application:
   ```bash
   ./mvnw clean install
   ```
4. Run the application:
   ```bash
   ./mvnw spring-boot:run
   ```
   The backend server will start on port `8080`.

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   The frontend will be available at `http://localhost:5173`.

## Usage
1. Register a new account as a Teacher.
2. Create an exam and add questions.
3. Students can register and take the available exams.
4. Teachers can view submissions and use AI tools to assist in grading.
