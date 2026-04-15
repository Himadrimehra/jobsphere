import { Link } from "react-router-dom";
import { memo } from "react";

const JobCard = memo(function JobCard({ job, onApply, isEligible = true }) {
  return (
    <div className="group bg-white p-6 rounded-2xl shadow-md border border-gray-100 flex flex-col hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:border-blue-200 relative overflow-hidden">
      {/* Gradient border effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-500 opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl pointer-events-none"></div>
      
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center">
            {/* Placeholder for company logo */}
            <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mr-3 text-white font-bold text-xl shadow-lg group-hover:shadow-xl transition-all group-hover:scale-110">
              {job.title?.charAt(0) || 'J'}
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{job.title}</h3>
              <p className="text-gray-600 text-sm font-medium">{job.company?.company_name || 'N/A'}</p>
            </div>
          </div>
          {job.applied ? (
            <span className="bg-gradient-to-r from-green-400 to-emerald-500 text-white text-xs font-semibold px-4 py-2 rounded-full shadow-sm">✓ Applied</span>
          ) : (
            <button
              onClick={() => onApply(job._id)}
              disabled={!isEligible}
              title={!isEligible ? 'You do not meet the eligibility criteria for this job' : 'Apply'}
              className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 shadow-lg ${!isEligible ? 'opacity-50 cursor-not-allowed bg-gray-400 text-white' : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 transform hover:scale-105 hover:shadow-xl'}`}
            >
              Apply Now
            </button>
          )}
        </div>

        <p className="text-gray-700 mb-5 flex-grow line-clamp-3 leading-relaxed">{job.description}</p>

        <div className="grid grid-cols-2 gap-3 text-sm text-gray-600 mb-5 bg-gradient-to-br from-gray-50 to-blue-50 p-4 rounded-xl border border-gray-100">
          <p className="flex items-center">
            <span className="mr-2 text-lg">📍</span>
            <span className="font-semibold text-gray-800">{job.location}</span>
          </p>
          <p className="flex items-center">
            <span className="mr-2 text-lg">💰</span>
            <span className="font-semibold text-gray-800">{job.salary}</span>
          </p>
          <p className="flex items-center">
            <span className="mr-2 text-lg">🎓</span>
            <span className="font-semibold text-gray-800">CGPA {job.criteria_cgpa}+</span>
          </p>
          <p className="flex items-center">
            <span className="mr-2 text-lg">📜</span>
            <span className="font-semibold text-gray-800">{job.criteria_branch}</span>
          </p>
        </div>

        <div className="mt-auto flex justify-between items-center pt-4 border-t border-gray-100">
          <Link
            to={`/job/${job._id}`}
            className="flex items-center text-blue-600 hover:text-blue-700 font-semibold text-sm transition-colors group/link"
          >
            View Details
            <svg className="w-4 h-4 ml-1 transform group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
          {job.applied && (
            <span className="text-gray-500 text-xs bg-gray-100 px-3 py-1.5 rounded-full">
              Applied {new Date(job.appliedAt).toLocaleDateString()}
            </span>
          )}
        </div>
      </div>
    </div>
  );
});

export default JobCard;
