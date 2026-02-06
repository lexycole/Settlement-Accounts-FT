import React, { useState } from 'react';
import { FiMoon, FiSun, FiChevronRight } from 'react-icons/fi';

const Header = () => {
  const [isDark, setIsDark] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center sticky top-0 z-10 shadow-sm">
      <div className="flex items-center gap-4">
        <nav className="flex items-center gap-2 text-sm text-gray-600">
          <span className="hover:text-gray-900 transition cursor-pointer">Settings</span>
          <FiChevronRight size={16} className="text-gray-400" />
          <span className="text-gray-900 font-semibold">Settlement Accounts</span>
        </nav>
      </div>

      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2 bg-green-50 px-3 py-1.5 rounded-full border border-green-200">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          <span className="text-xs font-semibold text-green-700 uppercase tracking-wide">Active</span>
        </div>

        <button
          onClick={() => setIsDark(!isDark)}
          className="p-2.5 hover:bg-gray-100 rounded-lg transition duration-200 text-gray-600 hover:text-gray-900"
          title="Toggle dark mode"
        >
          {isDark ? <FiSun size={20} /> : <FiMoon size={20} />}
        </button>

        <div className="flex items-center gap-4 pl-8 border-l border-gray-200">
          <div className="text-right">
            <p className="text-sm font-semibold text-gray-900">Akinsola Jegede</p>
            <p className="text-xs text-gray-500">Admin</p>
          </div>
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-sm font-bold text-white shadow-sm">
            AJ
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;