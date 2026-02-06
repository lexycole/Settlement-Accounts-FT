import React from 'react';
import { FiInfo } from 'react-icons/fi';

const InfoBox = ({ title, content, buttonText, onButtonClick, type = 'info' }) => {
  if (type === 'help') {
    return (
      <div className="w-80 h-60 bg-gradient-to-br from-blue-600 to-blue-800 text-white p-6 flex flex-col justify-between shadow-2xl overflow-hidden rounded-xl">
        {/* Wave pattern background */}
        <div className="absolute top-0 right-0 w-full h-40 opacity-10 pointer-events-none">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-full">
            <path
              d="M0,40 Q300,80 600,40 T1200,40 L1200,0 L0,0 Z"
              fill="white"
              opacity="0.2"
            ></path>
            <path
              d="M0,60 Q300,100 600,60 T1200,60 L1200,0 L0,0 Z"
              fill="white"
              opacity="0.1"
            ></path>
          </svg>
        </div>

        <div className="relative z-10">
          <h3 className="text-xl font-bold mb-3 text-white">{title}</h3>
          <p className="text-blue-100 text-xs leading-relaxed font-medium">{content}</p>
        </div>

        <button
          onClick={onButtonClick}
          className="relative z-10 w-full bg-white text-blue-700 font-bold py-2.5 px-4 rounded-lg hover:bg-gray-50 transition duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 text-sm"
        >
          {buttonText}
        </button>
      </div>
    );
  }

  // Default info box style (for about section)
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 flex items-start gap-4 shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 shadow-md">
        <FiInfo size={18} className="text-white font-bold" />
      </div>
      <div className="flex-1">
        <h4 className="font-bold text-blue-900 mb-2 text-sm uppercase tracking-wide">{title}</h4>
        <p className="text-blue-800 text-sm leading-relaxed font-medium">{content}</p>
        {buttonText && (
          <button
            onClick={onButtonClick}
            className="mt-3 text-blue-700 hover:text-blue-900 font-semibold text-sm transition duration-200 hover:underline"
          >
            {buttonText}
          </button>
        )}
      </div>
    </div>
  );
};

export default InfoBox;