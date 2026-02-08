
import { Link } from "react-router";

export default function Resume() {
  const feedback = {
    overallScore: 75,
    ATS: { score: 70, tips: [{ type: "good", tip: "Clear headers" }, { type: "improve", tip: "Add more keywords" }] },
    toneAndStyle: { score: 80, tips: [{ type: "good", tip: "Professional", explanation: "Good tone" }] },
    content: { score: 70, tips: [{ type: "good", tip: "Quantifiable", explanation: "Good metrics" }] },
    structure: { score: 75, tips: [{ type: "improve", tip: "Better spacing", explanation: "Add white space" }] },
    skills: { score: 72, tips: [{ type: "improve", tip: "Add soft skills", explanation: "Include teamwork" }] },
  };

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

      <main className="container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Resume Analysis Results</h1>
            <p className="text-xl text-gray-600">Detailed feedback on your resume performance</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Your Resume Score: {feedback.overallScore}/100</h2>
                <p className="text-gray-600">This score is calculated based on multiple factors</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {Object.entries(feedback).map(([key, value]) => {
              if (key === 'overallScore') return null;
              const category = value as any;
              return (
                <div key={key} className="bg-white rounded-2xl shadow-lg p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-2xl font-bold text-gray-900">{key.charAt(0).toUpperCase() + key.slice(1)}</h3>
                    <div className="px-4 py-1 rounded-full bg-green-100 text-green-800">
                      {category.score}/100
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/upload" className="btn-primary px-8 py-4 text-lg text-center">
              Upload Another Resume
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
