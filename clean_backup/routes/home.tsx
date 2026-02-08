import { Link } from "react-router";

export function meta() {
  return [
    { title: "AI Resume Analyzer - Smart Resume Analysis" },
    { name: "description", content: "AI-powered resume analysis, ATS compatibility checker, and career improvement suggestions" },
  ];
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Navigation */}
      <nav className="bg-white shadow-lg border-b">
        <div className="container mx-auto px-4 md:px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">AI</span>
              </div>
              <Link to="/" className="text-2xl font-bold text-gray-900 hover:text-blue-600 transition">
                Resume<span className="text-blue-600">AI</span>
              </Link>
            </div>
            <div className="flex items-center space-x-4 md:space-x-6">
              <Link
                to="/upload"
                className="text-gray-700 hover:text-blue-600 font-medium transition text-sm md:text-base"
              >
                Upload
              </Link>
              <Link
                to="/resume"
                className="text-gray-700 hover:text-blue-600 font-medium transition text-sm md:text-base"
              >
                Analyze
              </Link>
              <Link
                to="/auth"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition font-medium text-sm md:text-base"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4 md:mb-6 leading-tight">
            AI-Powered <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Resume Analysis</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8 md:mb-10 max-w-2xl mx-auto">
            Get instant feedback on your resume, improve ATS compatibility, and discover opportunities to stand out to recruiters.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 md:mb-16">
            <Link
              to="/upload"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-4 rounded-xl text-base md:text-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              Upload Resume & Analyze Free
            </Link>
            <Link
              to="/auth"
              className="bg-white text-blue-600 px-6 py-4 rounded-xl text-base md:text-lg font-semibold border-2 border-blue-600 hover:bg-blue-50 transition flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              Sign In for More Features
            </Link>
          </div>

          {/* Features Grid */}
          <div className="mt-12 md:mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-4 md:mb-6 mx-auto">
                <span className="text-blue-600 text-2xl md:text-3xl">✓</span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-3 md:mb-4 text-center">ATS Score</h3>
              <p className="text-gray-600 text-center text-sm md:text-base">
                Check compatibility with applicant tracking systems used by 99% of Fortune 500 companies.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-purple-100 rounded-xl flex items-center justify-center mb-4 md:mb-6 mx-auto">
                <span className="text-purple-600 text-2xl md:text-3xl">✨</span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-3 md:mb-4 text-center">AI Suggestions</h3>
              <p className="text-gray-600 text-center text-sm md:text-base">
                Get personalized recommendations to improve content, keywords, and formatting.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-green-100 rounded-xl flex items-center justify-center mb-4 md:mb-6 mx-auto">
                <span className="text-green-600 text-2xl md:text-3xl">📊</span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-3 md:mb-4 text-center">Skill Analysis</h3>
              <p className="text-gray-600 text-center text-sm md:text-base">
                Identify missing skills and keywords for your target job roles and industries.
              </p>
            </div>
          </div>

          {/* How It Works */}
          <div className="mt-16 md:mt-24">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 md:mb-12 text-center">How It Works</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-blue-600 font-bold">1</span>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Upload Resume</h3>
                <p className="text-gray-600 text-sm">Upload your resume in PDF format</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-blue-600 font-bold">2</span>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">AI Analysis</h3>
                <p className="text-gray-600 text-sm">Our AI analyzes ATS compatibility</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-blue-600 font-bold">3</span>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Get Results</h3>
                <p className="text-gray-600 text-sm">Receive detailed feedback & tips</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16 md:mt-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center">
            <p className="text-gray-400 mb-4">© {new Date().getFullYear()} AI Resume Analyzer. All rights reserved.</p>
            <p className="text-gray-500 text-sm">Built with React Router v7 + AI</p>
            <div className="mt-6 flex justify-center space-x-6">
              <a href="#" className="text-gray-400 hover:text-white transition">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white transition">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-white transition">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}