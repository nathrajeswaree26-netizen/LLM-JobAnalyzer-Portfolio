
import { useState } from "react";
import {
  BriefcaseBusiness,
  Sparkles,
  BrainCircuit,
  Target,
  FileText,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  LoaderCircle,
  TrendingUp,
  Lightbulb,
  Award,
  XCircle,
} from "lucide-react";

import api from "../api/api";
import "../styles/JobAnalyzer.css";

function JobAnalyzer() {
  const [jobTitle, setJobTitle] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!jobTitle.trim() || !jobDescription.trim()) {
      setErrorMessage("Please enter both the job title and job description.");
      setAnalysis(null);
      return;
    }

    try {
      setLoading(true);
      setErrorMessage("");
      setAnalysis(null);

      const response = await api.analyzeJob({
        jobTitle,
        jobDescription,
      });

      let result = response.data;

      // Handle JSON returned either as an object or a string.
      if (typeof result === "string") {
        result = result.trim().replace(/^```json\s*/i, "").replace(/^```\s*/, "").replace(/\s*```$/, "");
        result = JSON.parse(result);
      }

      if (
        !result ||
        typeof result !== "object" ||
        Array.isArray(result)
      ) {
        throw new Error("The AI returned an invalid analysis format.");
      }

      const requiredFields = [
        "score",
        "summary",
        "matchingSkills",
        "missingSkills",
        "strengths",
        "recommendations",
        "evidence",
      ];

      const missingFields = requiredFields.filter(
        (field) => !(field in result)
      );

      if (missingFields.length > 0) {
        throw new Error(
          `The AI response is missing: ${missingFields.join(", ")}`
        );
      }

      const score = Number(result.score);

      if (!Number.isFinite(score) || score < 0 || score > 100) {
        throw new Error("The AI returned an invalid suitability score.");
      }

      setAnalysis({
        ...result,
        score,
        matchingSkills: Array.isArray(result.matchingSkills)
          ? result.matchingSkills : [],
        missingSkills: Array.isArray(result.missingSkills)
          ? result.missingSkills : [],
        strengths: Array.isArray(result.strengths)
          ? result.strengths : [],
        recommendations: Array.isArray(result.recommendations)
          ? result.recommendations : [],
        evidence: Array.isArray(result.evidence)
          ? result.evidence : [],
      });

    } catch (err) {
      console.error("Job analysis error:", err);

      setErrorMessage(
        err.response?.data?.message ||
        err.message ||
        "Unable to analyze this job. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="job-analyzer-page">

      {/* Hero Section */}
      <section className="analyzer-hero">
        <div className="hero-badge">
          <Sparkles size={16} />
          AI POWERED CAREER INSIGHTS
        </div>

        <h1>
          Discover Your <span>Career Match</span>
        </h1>

        <p>
          Compare your portfolio with job requirements and discover
          how your skills align with your dream opportunity.
        </p>

        <div className="hero-features">
          <div><BrainCircuit size={18} /> Intelligent Analysis</div>
          <div><Target size={18} /> Skill Matching</div>
          <div><FileText size={18} /> Career Insights</div>
        </div>
      </section>

      {/* Main Content */}
      <section className="analyzer-content">

        <div className="analyzer-card">

          <div className="card-heading">
            <div className="card-icon">
              <BriefcaseBusiness size={25} />
            </div>

            <div>
              <h2>Analyze a Job Opportunity</h2>
              <p>Provide the job details to begin your analysis.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="form-group">
              <label htmlFor="jobTitle">
                Job Title <span>*</span>
              </label>

              <input
                id="jobTitle"
                type="text"
                placeholder="e.g. Java Full Stack Developer"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="jobDescription">
                Job Description <span>*</span>
              </label>

              <textarea
                id="jobDescription"
                placeholder="Paste the complete job description here..."
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                rows={8}
              />
            </div>

            <div className="form-note">
              <AlertCircle size={16} />
              Your job details will be submitted to the analysis service.
            </div>

            <button
              type="submit"
              className="analyze-button"
              disabled={loading}
            >
              {loading ? (
                <>
                  <LoaderCircle className="spin-icon" size={20} />
                  Analyzing Your Profile...
                </>
              ) : (
                <>
                  <Sparkles size={19} />
                  Analyze Job Suitability
                  <ArrowRight size={19} />
                </>
              )}
            </button>

          </form>

          {/* Error Message */}
          {errorMessage && (
            <div className="analysis-response response-error">
              <AlertCircle size={22} />
              <div>
                <h3>Analysis Failed</h3>
                <p>{errorMessage}</p>
              </div>
            </div>
          )}

        </div>

        {/* AI Analysis Dashboard */}
        {analysis && (
          <div className="analysis-dashboard">

            <div className="dashboard-heading">
              <div>
                <span className="result-label">
                  <Sparkles size={16} /> AI ANALYSIS RESULT
                </span>
                <h2>Job Suitability Report</h2>
                <p>Position: {jobTitle}</p>
              </div>

              <div className="success-indicator">
                <CheckCircle2 size={17} />
                Analysis Complete
              </div>
            </div>

            {/* Score */}
            <div className="score-card">
              <div className="score-content">
                <span>YOUR SUITABILITY SCORE</span>
                <div className="score-number">
                  {analysis.score}<small>/100</small>
                </div>
                <p>{analysis.summary}</p>
              </div>

              <div
                className="score-circle"
                style={{
                  "--score": `${analysis.score * 3.6}deg`,
                }}
              >
                <div className="score-circle-inner">
                  <TrendingUp size={27} />
                  <strong>{analysis.score}%</strong>
                  <span>Match</span>
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className="result-grid">

              <div className="result-card">
                <div className="result-card-heading">
                  <CheckCircle2 color="#16a34a" size={22} />
                  <h3>Matching Skills</h3>
                </div>

                {analysis.matchingSkills.length > 0 ? (
                  <div className="skill-tags">
                    {analysis.matchingSkills.map((skill, index) => (
                      <span className="skill-tag matched" key={index}>
                        <CheckCircle2 size={14} />
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p>No matching skills identified.</p>
                )}
              </div>

              <div className="result-card">
                <div className="result-card-heading">
                  <XCircle color="#dc2626" size={22} />
                  <h3>Missing / Unverified Skills</h3>
                </div>

                {analysis.missingSkills.length > 0 ? (
                  <div className="skill-tags">
                    {analysis.missingSkills.map((skill, index) => (
                      <span className="skill-tag missing" key={index}>
                        <AlertCircle size={14} />
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p>No missing skills identified.</p>
                )}
              </div>

            </div>

            {/* Strengths */}
            <div className="result-card full-result-card">
              <div className="result-card-heading">
                <Award color="#d97706" size={23} />
                <h3>Candidate Strengths</h3>
              </div>

              <ul className="analysis-list">
                {analysis.strengths.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Recommendations */}
            <div className="result-card full-result-card">
              <div className="result-card-heading">
                <Lightbulb color="#7c3aed" size={23} />
                <h3>Recommendations for Improvement</h3>
              </div>

              <ul className="analysis-list">
                {analysis.recommendations.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Evidence */}
            <div className="result-card full-result-card">
              <div className="result-card-heading">
                <FileText color="#2563eb" size={23} />
                <h3>Portfolio Evidence</h3>
              </div>

              <ul className="analysis-list">
                {analysis.evidence.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            <p className="analysis-disclaimer">
              Note: This AI-generated score is an estimate based on the
              available portfolio information. It is not a hiring decision.
            </p>

          </div>
        )}

        {/* Information Cards */}
        <div className="analyzer-info">

          <div className="info-card">
            <div className="info-icon purple">
              <BrainCircuit size={23} />
            </div>
            <h3>AI-Powered Insights</h3>
            <p>Understand how your profile aligns with job requirements.</p>
          </div>

          <div className="info-card">
            <div className="info-icon blue">
              <Target size={23} />
            </div>
            <h3>Skill Assessment</h3>
            <p>Identify relevant skills and areas that need improvement.</p>
          </div>

          <div className="info-card">
            <div className="info-icon pink">
              <Sparkles size={23} />
            </div>
            <h3>Career Growth</h3>
            <p>Discover opportunities to strengthen your professional profile.</p>
          </div>

        </div>

      </section>
    </div>
  );
}

export default JobAnalyzer;
