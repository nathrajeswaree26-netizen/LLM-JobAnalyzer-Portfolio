
package com.example.myportfolio.service;

import com.google.genai.Client;
import com.google.genai.types.GenerateContentResponse;
import org.springframework.stereotype.Service;

@Service
public class GeminiService {

    private final Client client;

    public GeminiService() {
        this.client = new Client();
    }

    public String analyzeJob(
            String jobTitle,
            String jobDescription,
            String portfolioDetails) {

        String prompt = """
                You are an expert AI career and job suitability analyzer.

                Analyze the candidate's portfolio against the job requirements.

                JOB TITLE:
                %s

                JOB DESCRIPTION:
                %s

                CANDIDATE PORTFOLIO:
                %s

                EVALUATION RULES:
                - Give a realistic suitability score from 0 to 100.
                - Match only skills supported by portfolio evidence.
                - Never assume undocumented skills or experience.
                - Put missing or undocumented requirements in missingSkills.
                - Evaluate required skills more heavily than preferred skills.
                - Explain the score using actual portfolio evidence.
                - The score is an estimate, not a hiring decision.

                RETURN ONLY VALID JSON.
                Do not use Markdown code fences.
                Do not include text outside the JSON object.

                Use exactly this JSON structure:

                {
                  "score": 85,
                  "summary": "Short explanation of the candidate's suitability.",
                  "matchingSkills": [
                    "Java",
                    "Spring Boot",
                    "MySQL"
                  ],
                  "missingSkills": [
                    "Git",
                    "JUnit"
                  ],
                  "strengths": [
                    "Strong backend development foundation."
                  ],
                  "recommendations": [
                    "Build a Java Spring Boot project with testing."
                  ],
                  "evidence": [
                    "Spring Boot and REST APIs are listed in the portfolio."
                  ]
                }
                """.formatted(
                    jobTitle,
                    jobDescription,
                    portfolioDetails
                );

        GenerateContentResponse response =
                client.models.generateContent(
                        "gemini-3.5-flash-lite",
                        prompt,
                        null
                );

        String result = response.text();

        if (result == null || result.isBlank()) {
            throw new IllegalStateException(
                    "Gemini returned an empty analysis."
            );
        }

        return result;
    }
}
