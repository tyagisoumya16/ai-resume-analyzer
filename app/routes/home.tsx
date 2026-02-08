
import { Link } from "react-router";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg"></div>
            <Link to="/" className="text-xl font-bold text-gray-800">ResumeAI</Link>
          </div>
          <div className="flex items-center space-x-6">
            <Link to="/upload" className="text-gray-600 hover:text-blue-600 font-medium">Upload</Link>
            <Link to="/resume" className="text-gray-600 hover:text-blue-600 font-medium">Analyze</Link>
            <Link to="/auth" className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">Get Started</Link>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-6 py-16 md:py-24">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            AI-Powered <span className="text-blue-600">Resume Analysis</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Get instant feedback on your resume, improve ATS compatibility, and discover opportunities to stand out to recruiters.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/upload" className="btn-primary px-8 py-4 text-lg">
              Upload Resume & Analyze Free
            </Link>
            <Link to="/auth" className="btn-secondary px-8 py-4 text-lg">
              Sign In for More Features
            </Link>
          </div>

          <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6 mx-auto">
                <span className="text-blue-600 text-2xl">✓</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">ATS Score</h3>
              <p className="text-gray-600">Check compatibility with applicant tracking systems.</p>
            </div>

            <div className="card">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-6 mx-auto">
                <span className="text-purple-600 text-2xl">✨</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">AI Suggestions</h3>
              <p className="text-gray-600">Get personalized recommendations.</p>
            </div>

            <div className="card">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6 mx-auto">
                <span className="text-green-600 text-2xl">📊</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Skill Analysis</h3>
              <p className="text-gray-600">Identify missing skills and keywords.</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-gray-900 text-white py-12 mt-20">
        <div className="container mx-auto px-6 text-center">
          <p className="text-gray-400">© 2024 AI Resume Analyzer. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
