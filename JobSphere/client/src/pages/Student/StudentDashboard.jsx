import React, { useEffect, useState, useContext } from "react";
import { getJobs } from "../../api/jobApi";
import { applyJob } from "../../api/applicationApi";
import { AuthContext } from "../../context/AuthContext";
import { useToast } from "../../hooks/useToast";
import { useNavigate, Link } from "react-router-dom";
import Loader from "../../components/Loader";
import JobCard from "../../components/JobCard";

function StudentDashboard() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [branch, setBranch] = useState("");
  const [cgpa, setCgpa] = useState("");
  const [keyword, setKeyword] = useState("");
  const [isFiltersExpanded, setIsFiltersExpanded] = useState(false);
  const { user } = useContext(AuthContext);
  const { showToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== "student") {
      navigate("/login");
      return;
    }
    fetchJobs();
  }, [user, navigate, currentPage, branch, cgpa, keyword]);

  const fetchJobs = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await getJobs({
        page: currentPage,
        limit: 10,
        branch,
        cgpa,
        keyword,
      });
      setJobs(data.jobs);
      setPages(data.pages);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch jobs");
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async (id) => {
    try {
      await applyJob(id);
      showToast('Application submitted successfully!', 'success');
      fetchJobs();
    } catch (err) {
      const errorMessage = err.response?.data?.message || "Already applied or error";
      showToast(errorMessage, 'error');
      setError(errorMessage);
    }
  };

  const handleFilter = () => {
    setCurrentPage(1);
    fetchJobs();
  };

  const clearFilters = () => {
    setBranch("");
    setCgpa("");
    setKeyword("");
    setCurrentPage(1);
  };

  const hasActiveFilters = branch || cgpa || keyword;

  if (loading) return <Loader />;
  if (error) return <p className="text-red-500 text-center mt-4">{error}</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Enhanced Header */}
        <div className="mb-10 pt-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-2 leading-tight">
                Welcome back,{' '}
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  {user?.name || 'Student'}
                </span>
                ! 
              </h2>
              <p className="text-gray-600 text-lg md:text-xl">Track your placement journey and discover new opportunities</p>
            </div>
          </div>
        </div>


        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Enhanced Available Opportunities */}
          <div className="lg:col-span-3 bg-white rounded-2xl shadow-xl border border-blue-100">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-extrabold text-gray-900">Available Opportunities</h2>
                <span className="text-gray-600 text-sm bg-blue-50 px-3 py-1 rounded-full border border-blue-100 font-medium">
                  {jobs.length} jobs found
                </span>
              </div>

              {/* Enhanced Filters */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-200 p-5 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                    </svg>
                    <h3 className="font-bold text-gray-900">Filter Opportunities</h3>
                  </div>
                  <button
                    onClick={() => setIsFiltersExpanded(!isFiltersExpanded)}
                    className="text-blue-600 text-sm hover:text-blue-800 transition-colors font-semibold flex items-center"
                  >
                    {isFiltersExpanded ? (
                      <>
                        <span>Collapse</span>
                        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                        </svg>
                      </>
                    ) : (
                      <>
                        <span>Expand</span>
                        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </>
                    )}
                  </button>
                </div>
                
                <div className={`space-y-4 ${isFiltersExpanded ? 'block' : 'hidden sm:block'}`}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Branch</label>
                      <select
                        value={branch}
                        onChange={(e) => setBranch(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:border-transparent text-gray-700 bg-white hover:border-gray-400 transition-all"
                      >
                        <option value="">All Branches</option>
                        <option value="CSE">Computer Science</option>
                        <option value="IT">Information Technology</option>
                        <option value="ECE">Electronics & Communication</option>
                        <option value="MECH">Mechanical Engineering</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Min CGPA</label>
                      <input
                        type="number"
                        placeholder="e.g., 7.5"
                        value={cgpa}
                        onChange={(e) => setCgpa(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:border-transparent text-gray-700 hover:border-gray-400 transition-all"
                        step="0.1"
                        min="0"
                        max="10"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Keywords</label>
                      <input
                        type="text"
                        placeholder="e.g., Software Engineer"
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:border-transparent text-gray-700 hover:border-gray-400 transition-all"
                      />
                    </div>
                    
                    <div className="flex flex-col justify-end space-y-2">
                      <button
                        onClick={handleFilter}
                        className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 py-3 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center"
                      >
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        Apply Filters
                      </button>
                      {hasActiveFilters && (
                        <button
                          onClick={clearFilters}
                          className="text-gray-600 text-sm hover:text-gray-900 transition-colors font-medium hover:bg-white rounded-lg py-1"
                        >
                          ✕ Clear All
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Job Listings */}
            <div className="p-6">
              {jobs.length === 0 ? (
                <div className="text-center py-16 px-4">
                  <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 mb-6">
                    <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">No jobs found</h3>
                  <p className="text-gray-600 mb-6 max-w-md mx-auto">
                    {hasActiveFilters 
                      ? "Try adjusting your filters to see more opportunities" 
                      : "New opportunities will appear here when available"}
                  </p>
                  {hasActiveFilters && (
                    <button
                      onClick={clearFilters}
                      className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold"
                    >
                      Clear Filters
                    </button>
                  )}
                </div>
              ) : (
                <div className="space-y-6">
                  {jobs.map((job) => (
                    <JobCard key={job._id} job={job} onApply={handleApply} />
                  ))}
                </div>
              )}

              {/* Enhanced Pagination */}
              {pages > 1 && (
                <div className="flex justify-center mt-8">
                  <div className="flex items-center space-x-1 bg-blue-50 rounded-lg p-1 border border-blue-100">
                    <button
                      onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                      className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                        currentPage === 1 
                          ? 'text-gray-400 cursor-not-allowed' 
                          : 'text-blue-700 hover:bg-white hover:shadow-sm'
                      }`}
                    >
                      ← Previous
                    </button>
                    {[...Array(pages).keys()].map((x) => (
                      <button
                        key={x + 1}
                        onClick={() => setCurrentPage(x + 1)}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                          x + 1 === currentPage
                            ? "bg-blue-600 text-white shadow-md"
                            : "text-blue-700 hover:bg-white hover:shadow-sm"
                        }`}
                      >
                        {x + 1}
                      </button>
                    ))}
                    <button
                      onClick={() => setCurrentPage(Math.min(pages, currentPage + 1))}
                      disabled={currentPage === pages}
                      className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                        currentPage === pages 
                          ? 'text-gray-400 cursor-not-allowed' 
                          : 'text-blue-700 hover:bg-white hover:shadow-sm'
                      }`}
                    >
                      Next →
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Enhanced Upcoming Deadlines */}
          <div className="bg-white rounded-2xl shadow-xl border border-blue-100">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-extrabold text-gray-900 flex items-center">
                ⏰ Upcoming Deadlines
              </h2>
            </div>
            <div className="p-6 space-y-4">
              <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-r-xl">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-semibold text-gray-900">ConsultPro Services</p>
                  <span className="text-red-700 text-xs bg-red-100 px-2 py-1 rounded-full font-medium">URGENT</span>
                </div>
                <p className="text-gray-600 text-sm">
                  Application deadline: <span className="font-bold text-red-600">2 days (Dec 20)</span>
                </p>
              </div>
              
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-xl">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-semibold text-gray-900">FinanceFlow Ltd</p>
                  <span className="text-yellow-700 text-xs bg-yellow-100 px-2 py-1 rounded-full font-medium">SOON</span>
                </div>
                <p className="text-gray-600 text-sm">
                  Interview prep: <span className="font-bold text-yellow-700">1 day (Dec 18)</span>
                </p>
              </div>
              
              <div className="bg-green-50 border-l-4 border-green-400 p-4 rounded-r-xl">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-semibold text-gray-900">GlobalTech Innovations</p>
                  <span className="text-green-700 text-xs bg-green-100 px-2 py-1 rounded-full font-medium">AHEAD</span>
                </div>
                <p className="text-gray-600 text-sm">
                  Assessment due: <span className="font-bold text-green-700">5 days (Dec 23)</span>
                </p>
              </div>
            </div>
            
            {/* Quick Actions */}
            <div className="p-6 bg-blue-50 rounded-b-2xl border-t border-blue-100">
              <h3 className="font-bold text-gray-800 mb-3">⚡ Quick Actions</h3>
              <div className="space-y-2">
                <Link 
                  to="/profile" 
                  className="block w-full text-left p-3 text-base text-blue-700 hover:bg-white hover:shadow-md rounded-lg transition-colors duration-200 font-medium border border-blue-100 hover:border-blue-200"
                >
                  📝 Update Profile
                </Link>
                <Link 
                  to="/feedback" 
                  className="block w-full text-left p-3 text-base text-blue-700 hover:bg-white hover:shadow-md rounded-lg transition-colors duration-200 font-medium border border-blue-100 hover:border-blue-200"
                >
                  💬 Give Feedback
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;
