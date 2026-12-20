# LLM-JobAnalyzer-Portfolio 🚀

### AI-Powered Developer Portfolio with Intelligent Job Suitability Analysis

An AI-powered full-stack developer portfolio built using **React, Spring Boot, MySQL, and Google's Gemini LLM**. The platform showcases technical skills, projects, education, experience, and certifications while providing an intelligent job analysis feature that evaluates how well a candidate's portfolio matches a given job description.

---

## 🌟 Key Features

### 🤖 LLM-Powered Job Analyzer
- Analyze job descriptions using Google's Gemini AI.
- Generate an estimated job suitability score (0–100).
- Identify matching and missing skills.
- Highlight candidate strengths.
- Provide personalized improvement recommendations.
- Present evidence from the candidate's portfolio.

### 👩‍💻 Developer Portfolio
- Professional portfolio interface.
- Technical skills and technology showcase.
- Project portfolio.
- Education and experience sections.
- Certifications and achievements.

### 🔐 Authentication and Security
- User registration and login functionality.
- JWT-based authentication.
- Configurable JWT expiration.
- Environment-based secret management.

### ⚙️ Full-Stack Architecture
- React frontend with Vite.
- Spring Boot REST API backend.
- MySQL database integration.
- Gemini LLM integration for intelligent analysis.

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, Vite, CSS |
| Backend | Java 21, Spring Boot |
| Database | MySQL |
| AI / LLM | Google Gemini API, Gemini Java SDK |
| Authentication | Spring Security, JWT |
| Build Tool | Maven |
| API Communication | REST APIs, Axios |
| Version Control | Git, GitHub |

---

## 🏗️ Project Architecture

```text
LLM-JobAnalyzer-Portfolio/
│
├── portfolio-frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   └── styles/
│   └── package.json
│
├── portfolio-backend/
│   ├── src/main/java/
│   │   └── com/example/myportfolio/
│   │       ├── controller/
│   │       ├── dto/
│   │       ├── entity/
│   │       ├── repository/
│   │       ├── security/
│   │       └── service/
│   │
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
│
└── README.md
```

---

## 🧠 How the AI Job Analyzer Works

1. The user enters a job title and job description.
2. The React frontend sends the information to the Spring Boot backend.
3. The backend combines the job requirements with the candidate's portfolio information.
4. The Gemini LLM evaluates the candidate's suitability.
5. The backend processes the AI-generated response.
6. The frontend displays the suitability score, matching skills, missing skills, strengths, and recommendations.

### Example Analysis Output

| Evaluation | Result |
|---|---|
| Suitability Score | 85/100 |
| Matching Skills | Java, Spring Boot, MySQL |
| Missing Skills | JUnit, Docker |
| Strengths | Backend development foundation |
| Recommendations | Improve testing and deployment skills |

*Example output for illustration only.*

---

## ⚙️ Installation and Setup

### Prerequisites

Install the following:

- Java 21 or later
- Node.js and npm
- MySQL 8 or later
- Git
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/nathrajeswaree26-netizen/LLM-JobAnalyzer-Portfolio.git

cd LLM-JobAnalyzer-Portfolio
```

### 2. Configure the Database

Create a MySQL database:

```sql
CREATE DATABASE myportfolio;
```

Configure your database credentials through environment variables.

### 3. Configure Environment Variables

Set the following environment variables before starting the backend:

```text
DB_HOST=localhost
DB_PORT=3306
DB_NAME=myportfolio
DB_USERNAME=root
DB_PASSWORD=your_mysql_password

GEMINI_API_KEY=your_gemini_api_key

JWT_SECRET=your_base64_encoded_secret
```

**Important:** Never commit API keys, database passwords, JWT secrets, or `.env` files to GitHub.

### 4. Start the Backend

Open a terminal:

```bash
cd portfolio-backend
```

For Windows:

```cmd
set DB_PASSWORD=your_mysql_password
set GEMINI_API_KEY=your_gemini_api_key
set JWT_SECRET=your_base64_encoded_secret

mvnw.cmd spring-boot:run
```

Backend runs at:

```text
http://localhost:8080
```

### 5. Start the Frontend

Open another terminal:

```bash
cd portfolio-frontend
npm install
npm run dev
```

Frontend runs at the Vite development URL displayed in the terminal, usually:

```text
http://localhost:5173
```

---

## 🔑 API Integration

The project includes a backend job analysis endpoint:

```text
POST /api/job-analysis/analyze
```

The Spring Boot backend communicates with Google's Gemini API and returns structured job suitability analysis to the React frontend.

---

## 🔒 Security Notes

- API keys are managed through environment variables.
- JWT signing secrets are externally configured.
- Database credentials are not hardcoded.
- Sensitive environment files are excluded through `.gitignore`.

---

## 🎯 Project Objectives

- Demonstrate full-stack application development.
- Integrate Large Language Models into a practical application.
- Explore AI-assisted career and job suitability analysis.
- Apply REST API development and database integration.
- Demonstrate authentication and application security.

---

## 👩‍💻 Author

**Rajeswaree Nath**

B.Tech – Computer Science and Technology

Nalanda Institute of Technology, Bhubaneswar

GitHub: [@nathrajeswaree26-netizen](https://github.com/nathrajeswaree26-netizen)

---

## ⭐ Support

If you find this project interesting, consider giving the repository a star!

**Built with ❤️ using React, Spring Boot, MySQL, and Gemini AI.**
