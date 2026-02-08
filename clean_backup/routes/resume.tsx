import { Link, useParams } from "react-router";
import { useState, useEffect } from "react";
import ScoreGauge from "~/components/ScoreGauge";
import ScoreBadge from "~/components/ScoreBadge";

export function meta() {
  return [
    { title: "Resume Analysis - AI Resume Analyzer" },
    { name: "description", content: "Detailed analysis of your resume with ATS scores and improvement suggestions" },
  ];
}

interface Tip {
  type: "good" | "improve";
  tip: string;
  explanation?: string;
}

interface Category {
  score: number;
  tips: Tip[];
}

interface Feedback {
  overallScore: number;
  ATS: Category;
  toneAndStyle: Category;
  content: Category;
  structure: Category;
  skills: Category;
}

const CategorySection = ({ title, category, categoryKey }: { title: string, category: Category, categoryKey: string }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-6">
      <div
        className="flex justify-between items-center cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-4">
          <h3 className="text-2xl font-bold text-gray-900">{title}</h3>
          <ScoreBadge score={category.score} />
        </div>
        <button className="text-gray-500 hover:text-gray-700">
          {isExpanded ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          )}
        </button>
      </div>

      {isExpanded && (
        <div className="mt-6 space-y-4 animate-fade-in">
          <div className="flex items-center justify-between">
            <div className="w-3/4">
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full ${
                    category.score >= 70 ? 'bg-green-500' :
                    category.score >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${category.score}%` }}
                />
              </div>
            </div>
            <span className="text-xl font-bold text-gray-900">{category.score}/100</span>
          </div>

          <div className="space-y-3">
            {category.tips.map((tip, index) => (
              <div
                key={`${categoryKey}-tip-${index}`}
                className={`p-4 rounded-lg ${
                  tip.type === "good"
                    ? "bg-green-50 border border-green-200"
                    : "bg-yellow-50 border border-yellow-200"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-1 rounded-full ${
                    tip.type === "good" ? "bg-green-100" : "bg-yellow-100"
                  }`}>
                    {tip.type === "good" ? (
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.218 16.5c-.77.833.192 2.5 1.732 2.5z" />
                      </svg>
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{tip.tip}</p>
                    {tip.explanation && (
                      <p className="text-gray-600 mt-1 text-sm">{tip.explanation}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const ResumeAnalysis = () => {
  const { id } = useParams();
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [loading, setLoading] = useState(true);

  // Sample data - in a real app, this would come from an API
  const sampleFeedback: Feedback = {
    overallScore: 78,
    ATS: {
      score: 72,
      tips: [
        { type: "good", tip: "Clear section headers help ATS parsing" },
        { type: "improve", tip: "Add more keywords from the job description" },
        { type: "improve", tip: "Include skills section with relevant keywords" }
      ]
    },
    toneAndStyle: {
      score: 85,
      tips: [
        { type: "good", tip: "Professional tone maintained throughout", explanation: "Your resume uses appropriate language for a professional setting." },
        { type: "good", tip: "Consistent formatting and font usage", explanation: "The visual consistency makes your resume easy to read." },
        { type: "improve", tip: "Use more action verbs", explanation: "Start bullet points with strong action verbs like 'Led', 'Developed', 'Implemented' to show impact." }
      ]
    },
    content: {
      score: 70,
      tips: [
        { type: "good", tip: "Quantifiable achievements included", explanation: "Good use of numbers to show impact and results." },
        { type: "improve", tip: "Add more metrics and results", explanation: "Include more percentages, dollar amounts, and numbers to quantify your achievements." },
        { type: "improve", tip: "Tailor content to specific job", explanation: "Customize your resume for each job application by including relevant keywords." }
      ]
    },
    structure: {
      score: 82,
      tips: [
        { type: "good", tip: "Clean layout with clear sections", explanation: "Easy to navigate and find information quickly." },
        { type: "improve", tip: "Better spacing between sections", explanation: "Add more white space to improve readability." },
        { type: "good", tip: "Logical flow from top to bottom", explanation: "Information is presented in a logical order." }
      ]
    },
    skills: {
      score: 68,
      tips: [
        { type: "good", tip: "Technical skills clearly listed", explanation: "Good coverage of required technologies and tools." },
        { type: "improve", tip: "Add soft skills", explanation: "Include leadership, communication, and teamwork skills." },
        { type: "improve", tip: "Highlight transferable skills", explanation: "Emphasize skills that apply across different industries or roles." }
      ]
    }
  };

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setFeedback(sampleFeedback);
      setLoading(false);
    }, 1000);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow-sm border-b">
          <div className="container mx-auto px-6 py-4">
            <Link to="/" className="inline-flex items-center text-gray-700 hover:text-blue-600">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Homepage
            </Link>
          </div>
        </nav>

        <div className="container mx-auto px-6 py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Analyzing your resume...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <Link to="/" className="inline-flex items-center text-gray-700 hover:text-blue-600">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Homepage
            </Link>
            <Link
              to="/upload"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition font-medium"
            >
              Upload Another Resume
            </Link>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-6 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Resume Analysis Results
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Detailed feedback on your resume performance with actionable suggestions for improvement
            </p>
          </div>

          {/* Overall Score Card */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="lg:w-2/3">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Overall Resume Score</h2>
                <p className="text-gray-600 mb-6">
                  This score represents how well your resume performs overall. It's calculated based on multiple factors including ATS compatibility, content quality, structure, and skills presentation.
                </p>

                <div className="flex items-center gap-4 mb-6">
                  <div className="flex-1">
                    <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${
                          feedback!.overallScore >= 70 ? 'bg-green-500' :
                          feedback!.overallScore >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${feedback!.overallScore}%` }}
                      />
                    </div>
                  </div>
                  <span className="text-2xl font-bold text-gray-900">{feedback!.overallScore}/100</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  <div className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                    ATS Compatibility
                  </div>
                  <div className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                    Content Quality
                  </div>
                  <div className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">
                    Structure & Format
                  </div>
                  <div className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm">
                    Skills Presentation
                  </div>
                </div>
              </div>

              <div className="lg:w-1/3 flex justify-center">
                <ScoreGauge score={feedback!.overallScore} />
              </div>
            </div>
          </div>

          {/* Categories */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Detailed Analysis by Category</h2>

            <CategorySection
              title="ATS Compatibility"
              category={feedback!.ATS}
              categoryKey="ats"
            />

            <CategorySection
              title="Tone & Style"
              category={feedback!.toneAndStyle}
              categoryKey="tone"
            />

            <CategorySection
              title="Content Quality"
              category={feedback!.content}
              categoryKey="content"
            />

            <CategorySection
              title="Structure & Format"
              category={feedback!.structure}
              categoryKey="structure"
            />

            <CategorySection
              title="Skills Presentation"
              category={feedback!.skills}
              categoryKey="skills"
            />
          </div>

          {/* Recommendations */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Top Recommendations</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Immediate Improvements
                </h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">✓</span>
                    <span>Add more keywords from the target job description</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">✓</span>
                    <span>Include quantifiable achievements with numbers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">✓</span>
                    <span>Add a dedicated skills section with relevant keywords</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Long-term Strategies
                </h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>Customize resume for each job application</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>Develop measurable achievements for each role</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>Regularly update skills based on industry trends</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/upload"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition shadow-lg hover:shadow-xl text-center"
            >
              Upload Another Resume
            </Link>
            <button className="bg-white text-blue-600 px-8 py-4 rounded-xl text-lg font-semibold border-2 border-blue-600 hover:bg-blue-50 transition shadow-md">
              Download Full Report
            </button>
            <button className="bg-gray-100 text-gray-700 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-gray-200 transition">
              Share Results
            </button>
          </div>

          {/* Tips */}
          <div className="mt-12 text-center text-gray-500 text-sm">
            <p>Tip: Update your resume regularly and tailor it for each job application to increase your chances of getting noticed by recruiters.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ResumeAnalysis;