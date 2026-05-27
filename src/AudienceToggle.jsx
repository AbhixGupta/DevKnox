import React, { useState } from 'react';
import { GraduationCap, Briefcase } from 'lucide-react';

/**
 * AudienceToggle Component
 *
 * Interactive toggle switch to flip between School Students and College/Job Seekers
 * Features smooth sliding pill animation and dynamic color states
 */
const AudienceToggle = ({ activeAudience, onToggle }) => {
  return (
    <div className="flex justify-center items-center mb-8">
      <div className="inline-flex items-center bg-[#0B0F19] border border-[#1E2447] rounded-full p-1.5 relative">
        {/* Sliding Background Pill */}
        <div
          className={`absolute top-1.5 bottom-1.5 w-[calc(50%-0.375rem)] rounded-full transition-all duration-300 ease-out ${
            activeAudience === 'school'
              ? 'left-1.5 bg-gradient-to-r from-[#00D9FF] to-[#00B4D8]'
              : 'left-[calc(50%+0.375rem)] bg-gradient-to-r from-[#10B981] to-[#059669]'
          }`}
          style={{ boxShadow: activeAudience === 'school' ? '0 0 20px rgba(0, 217, 255, 0.4)' : '0 0 20px rgba(16, 185, 129, 0.4)' }}
        />

        {/* School Button */}
        <button
          onClick={() => onToggle('school')}
          className={`relative z-10 flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300 ${
            activeAudience === 'school'
              ? 'text-[#0B0F19] font-bold'
              : 'text-[#8B92A8] hover:text-white'
          }`}
          aria-pressed={activeAudience === 'school'}
          aria-label="Switch to School Students audience"
        >
          <GraduationCap className={`w-5 h-5 transition-all duration-300 ${
            activeAudience === 'school' ? 'scale-110' : 'scale-100'
          }`} />
          <span className="text-sm sm:text-base whitespace-nowrap">School Students</span>
          <span className="hidden sm:inline text-xs opacity-75">Class 8-12</span>
        </button>

        {/* College Button */}
        <button
          onClick={() => onToggle('college')}
          className={`relative z-10 flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300 ${
            activeAudience === 'college'
              ? 'text-[#0B0F19] font-bold'
              : 'text-[#8B92A8] hover:text-white'
          }`}
          aria-pressed={activeAudience === 'college'}
          aria-label="Switch to College Students & Job Seekers audience"
        >
          <Briefcase className={`w-5 h-5 transition-all duration-300 ${
            activeAudience === 'college' ? 'scale-110' : 'scale-100'
          }`} />
          <span className="text-sm sm:text-base whitespace-nowrap">College & Career</span>
          <span className="hidden sm:inline text-xs opacity-75">Job Seekers</span>
        </button>
      </div>
    </div>
  );
};

export default AudienceToggle;
