
import { useState } from 'react'
import { Link, useNavigate } from "react-router";

export default function Upload() {
  const navigate = useNavigate();
  const [file, setFile] = useState<File | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/resume');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <nav className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold text-gray-900">ResumeAI</Link>
          <Link to="/upload" className="bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700">
            Upload Resume
          </Link>
        </div>
      </nav>

      <main className="container mx-auto px-6 py-12 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Smart feedback for your dream job</h1>
          <p className="text-xl text-gray-600 mb-8">Drop your resume for an ATS score and improvement tips</p>

          <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-gray-700 mb-2 font-medium">Company Name</label>
                <input type="text" placeholder="Google, Amazon" className="input-field" />
              </div>

              <div>
                <label className="block text-gray-700 mb-2 font-medium">Job Title</label>
                <input type="text" placeholder="Software Engineer" className="input-field" />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 mb-2 font-medium">Job Description</label>
              <textarea rows={4} placeholder="Paste job description" className="input-field" />
            </div>

            <div className="mb-8">
              <label className="block text-gray-700 mb-2 font-medium">Upload Resume</label>
              <div className="border-3 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-blue-400 cursor-pointer">
                <input type="file" className="hidden" id="resume-upload" accept=".pdf"
                  onChange={(e) => setFile(e.target.files?.[0] || null)} />
                <label htmlFor="resume-upload" className="cursor-pointer">
                  <div className="mx-auto w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                    <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                  </div>
                  <p className="text-lg text-gray-700 mb-2">
                    <span className="font-semibold text-blue-600">Click to upload</span> or drag and drop
                  </p>
                  <p className="text-gray-500">PDF files only (max 20MB)</p>
                  {file && (
                    <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
                      <p className="text-green-700 font-medium">✓ {file.name}</p>
                    </div>
                  )}
                </label>
              </div>
            </div>

            <button type="submit" className="w-full btn-primary py-4 text-lg" disabled={!file}>
              {file ? 'Analyze Resume' : 'Select a resume first'}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
