
package com.example.myportfolio.controller;

import com.example.myportfolio.dto.JobAnalysisRequest;
import com.example.myportfolio.service.GeminiService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/job-analysis")
@CrossOrigin(origins = {
    "http://localhost:5173",
    "http://localhost:5174"
})
public class JobAnalysisController {

    private final GeminiService geminiService;

    public JobAnalysisController(GeminiService geminiService) {
        this.geminiService = geminiService;
    }

    @PostMapping("/analyze")
    public String analyzeJob(@RequestBody JobAnalysisRequest request) {

        String jobTitle = request.getJobTitle();
        String jobDescription = request.getJobDescription();

        if (jobTitle == null || jobTitle.isBlank()
                || jobDescription == null || jobDescription.isBlank()) {
            throw new IllegalArgumentException(
                "Job title and job description are required."
            );
        }

        String portfolioDetails = """
            CANDIDATE PROFILE

            Education:
            - B.Tech in Computer Science and Technology.
            - Nalanda Institute of Technology, Bhubaneswar.
            - BPUT, 2023-2027.

            Technical Skills:
            - Programming: Java, Python, JavaScript, SQL.
            - Backend: Spring Boot, FastAPI, REST APIs.
            - Frontend: React.js.
            - Databases: MySQL, PostgreSQL.
            - Build Tools: Maven.
            - API Testing: Postman.
            - Core Computer Science: OOP, DBMS,
              Data Structures and Algorithms (DSA).
            - Software Engineering: Debugging,
              problem-solving, Git and version control.
            - Security: Authentication and application security.
            - Cloud: Cloud platforms and deployment.
            - AI/ML: Machine Learning, Deep Learning,
              NLP and Generative AI.

            Projects:
            1. Rumor Detection System:
               React, FastAPI, Python, Machine Learning,
               MySQL and JWT.

            2. BERT-Based Odia Fake News Detection:
               BERT, Sentence-BERT, SVM and NLP.

            Experience:
            - Web/Software Development Intern at
              MindBrain Innovations, Bhubaneswar.
            - June 2026 to July 2026.

            Research:
            - IEEE ETAACT 2026 research publication.

            Important:
            Evaluate only the skills and experience documented above.
            Do not invent professional experience, certifications,
            achievements or technical expertise.
            Consider the listed skills as candidate knowledge.
            Distinguish between theoretical knowledge and
            demonstrated hands-on project or professional experience.
            Do not mark a listed skill as missing merely because
            it is not mentioned in a project.
            """;

        return geminiService.analyzeJob(
            jobTitle,
            jobDescription,
            portfolioDetails
        );
    }
}
