import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Landing.css";

function Landing() {
    const navigate = useNavigate();

    return (
        <div className="landing-page">

            {/* NAVBAR */}
            <nav className="landing-navbar">

                <div className="landing-logo">
                    <div className="logo-icon">✦</div>

                    <div>
                        <h2>RAG AI</h2>
                        <span>Document Intelligence</span>
                    </div>
                </div>

                <div className="landing-nav-links">
                    <a href="#features">Features</a>
                    <a href="#how-it-works">How it works</a>
                    <a href="#about">About</a>

                    <button
                        className="login-nav-btn"
                        onClick={() => navigate("/login")}
                    >
                        Log in
                    </button>

                    <button
                        className="get-started-nav-btn"
                        onClick={() => navigate("/register")}
                    >
                        Get Started
                    </button>
                </div>

            </nav>


            {/* HERO SECTION */}
            <section className="hero-section">

                <div className="hero-content">

                    <div className="hero-badge">
                        ✨ AI-Powered Document Intelligence
                    </div>

                    <h1>
                        Your Documents.
                        <br />

                        <span>Intelligently Answered.</span>
                    </h1>

                    <p>
                        Upload your documents, ask questions in natural language,
                        and get accurate answers powered by Retrieval-Augmented
                        Generation.
                    </p>

                    <div className="hero-buttons">

                        <button
                            className="hero-primary-btn"
                            onClick={() => navigate("/register")}
                        >
                            Get Started
                            <span>→</span>
                        </button>

                        <button
                            className="hero-secondary-btn"
                            onClick={() => navigate("/login")}
                        >
                            Sign In
                        </button>

                    </div>

                    <div className="hero-note">
                        🔒 Secure document processing &nbsp; • &nbsp;
                        ⚡ AI-powered answers &nbsp; • &nbsp;
                        📄 Multiple document formats
                    </div>

                </div>


                {/* AI VISUAL */}
                <div className="hero-visual">

                    <div className="glow-circle"></div>

                    <div className="ai-card">

                        <div className="ai-card-header">
                            <div className="ai-status">
                                <span></span>
                                AI Document Assistant
                            </div>

                            <div className="ai-dots">
                                •••
                            </div>
                        </div>

                        <div className="document-preview">

                            <div className="document-icon">
                                📄
                            </div>

                            <div>
                                <strong>Research_Paper.pdf</strong>
                                <small>2.4 MB • 18 pages</small>
                            </div>

                            <div className="check-icon">
                                ✓
                            </div>

                        </div>

                        <div className="question-box">

                            <div className="question-label">
                                You
                            </div>

                            <p>
                                What are the main findings of this document?
                            </p>

                        </div>

                        <div className="answer-box">

                            <div className="answer-label">
                                ✦ RAG AI
                            </div>

                            <p>
                                Based on the uploaded document, the main findings
                                indicate significant improvements in...
                            </p>

                            <div className="typing">
                                ● ● ●
                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* FEATURES */}
            <section
                className="features-section"
                id="features"
            >

                <div className="section-heading">

                    <span>POWERFUL FEATURES</span>

                    <h2>
                        Everything you need to
                        <br />
                        understand your documents.
                    </h2>

                    <p>
                        Turn your documents into an intelligent knowledge base.
                    </p>

                </div>


                <div className="features-grid">

                    <div className="feature-card">
                        <div className="feature-icon purple">✦</div>
                        <h3>AI-Powered Answers</h3>
                        <p>
                            Ask questions naturally and receive contextual answers
                            from your uploaded documents.
                        </p>
                    </div>


                    <div className="feature-card">
                        <div className="feature-icon blue">↗</div>
                        <h3>Smart Retrieval</h3>
                        <p>
                            RAG technology retrieves the most relevant information
                            before generating an answer.
                        </p>
                    </div>


                    <div className="feature-card">
                        <div className="feature-icon green">▣</div>
                        <h3>Multiple Documents</h3>
                        <p>
                            Upload and manage your documents from one centralized
                            workspace.
                        </p>
                    </div>


                    <div className="feature-card">
                        <div className="feature-icon orange">⚡</div>
                        <h3>Fast & Efficient</h3>
                        <p>
                            Quickly search through document content and get
                            meaningful responses.
                        </p>
                    </div>

                </div>

            </section>


            {/* HOW IT WORKS */}
            <section
                className="how-section"
                id="how-it-works"
            >

                <div className="section-heading">

                    <span>HOW IT WORKS</span>

                    <h2>
                        From document to answer
                        <br />
                        in three simple steps.
                    </h2>

                </div>


                <div className="steps">

                    <div className="step">
                        <div className="step-number">01</div>
                        <h3>Upload</h3>
                        <p>
                            Upload your PDF or text documents into the system.
                        </p>
                    </div>

                    <div className="step">
                        <div className="step-number">02</div>
                        <h3>Ask</h3>
                        <p>
                            Ask questions about the information inside your
                            documents.
                        </p>
                    </div>

                    <div className="step">
                        <div className="step-number">03</div>
                        <h3>Get Answers</h3>
                        <p>
                            Our RAG pipeline retrieves relevant content and
                            generates an intelligent response.
                        </p>
                    </div>

                </div>

            </section>


            {/* CTA */}
            <section className="cta-section" id="about">

                <div className="cta-card">

                    <div className="cta-glow"></div>

                    <h2>
                        Ready to make your
                        <br />
                        documents smarter?
                    </h2>

                    <p>
                        Create your account and start exploring your documents
                        with AI.
                    </p>

                    <button
                        className="cta-button"
                        onClick={() => navigate("/register")}
                    >
                        Get Started Free →
                    </button>

                </div>

            </section>


            {/* FOOTER */}
            <footer className="landing-footer">

                <div>
                    <strong>✦ RAG AI</strong>
                    <span>Document Intelligence</span>
                </div>

                <p>
                    © 2026 RAG AI Document Intelligence. All rights reserved.
                </p>

            </footer>

        </div>
    );
}

export default Landing;