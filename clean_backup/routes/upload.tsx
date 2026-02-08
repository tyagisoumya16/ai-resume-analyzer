import { useState } from 'react'
import { Link, useNavigate } from "react-router";

const Upload = () => {
  const navigate = useNavigate();
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileSelect = (selectedFile: File | null) => {
    setFile(selectedFile);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      navigate('/resume');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <nav className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold text-gray-900">
            Resume<span className="text-blue-600">AI</span>
          </Link>
          <Link
            to="/upload"
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2.5 rounded-lg hover:from-blue-700 hover:to-purple-700 transition font-medium"
          >
            Upload Resume
          </Link>
        </div>
      </nav>

      <main className="container mx-auto px-6 py-12 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Smart feedback for your <span className="text-blue-600">dream job</span>
          </h1>
          {isProcessing ? (
            <>
              <p className="text-xl text-gray-600 mb-8">Analyzing your resume...</p>
              <div className="w-64 h-64 mx-auto">
                <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
              </div>
            </>
          ) : (
            <>
              <p className="text-xl text-gray-600 mb-8">
                Drop your resume for an ATS score and improvement tips
              </p>

              <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="form-div">
                    <label className="block text-gray-700 mb-2 font-medium">Company Name</label>
                    <input
                      type="text"
                      placeholder="e.g., Google, Amazon"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div className="form-div">
                    <label className="block text-gray-700 mb-2 font-medium">Job Title</label>
                    <input
                      type="text"
                      placeholder="e.g., Software Engineer, Product Manager"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="form-div mb-6">
                  <label className="block text-gray-700 mb-2 font-medium">Job Description</label>
                  <textarea
                    rows={4}
                    placeholder="Paste the job description here..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="form-div mb-8">
                  <label className="block text-gray-700 mb-2 font-medium">Upload Resume</label>
                  <div className="border-3 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-blue-400 transition cursor-pointer">
                    <input
                      type="file"
                      className="hidden"
                      id="resume-upload"
                      accept=".pdf"
                      onChange={(e) => handleFileSelect(e.target.files?.[0] || null)}
                    />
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

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl text-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition shadow-lg hover:shadow-xl"
                  disabled={!file}
                >
                  {file ? 'Analyze Resume' : 'Select a resume first'}
                </button>
              </form>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default Upload;
