import React, { useState } from 'react';
import { FiFileText, FiGrid, FiHome, FiRepeat, FiDollarSign, FiLink, FiChevronUp, FiChevronDown, FiUser, FiLock, FiCode, FiCheckSquare, FiLogOut, FiZap, FiSettings } from 'react-icons/fi';
import { MdAccountBalance, MdWebhook } from 'react-icons/md';

const Sidebar = () => {
  const [isConfigOpen, setIsConfigOpen] = useState(true);
  const [isSettingsOpen, setIsSettingsOpen] = useState(true);

  const mainMenuItems = [
    { icon: FiGrid, label: 'Dashboard' },
    { icon: FiFileText, label: 'Transactions' },
    { icon: MdAccountBalance, label: 'Accounts' },
    { icon: FiLink, label: 'Payment Link' },
  ];

  const settingsMenuItems = [
    { icon: FiUser, label: 'General' },
    { icon: FiUser, label: 'Profile & Team' },
    { icon: FiDollarSign, label: 'Settlement Accounts', active: true },
    { icon: FiLock, label: 'Security' },
  ];

  const configMenuItems = [
    { icon: MdWebhook, label: 'Webhooks' },
    { icon: FiCheckSquare, label: 'Due Diligence' },
    { icon: FiCode, label: 'API Docs' },
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col h-screen">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md">
            <FiZap size={24} />
          </div>
          <span className="font-bold text-xl text-gray-900">VitalSwap</span>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Main Menu */}
        <div className="px-4 py-6">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4 px-3">Main Menu</p>
          <nav className="space-y-2">
            {mainMenuItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={idx}
                  className="w-full flex items-center gap-4 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition duration-200 group"
                >
                  <Icon size={22} className="flex-shrink-0 text-gray-600 group-hover:text-gray-900" />
                  <span className="text-base font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Configuration Menu */}
        <div className="px-4 py-4 border-t border-gray-200">
          <button
            onClick={() => setIsConfigOpen(!isConfigOpen)}
            className="w-full flex items-center justify-between px-3 py-2.5 text-gray-500 hover:text-gray-700 rounded-lg transition duration-200"
          >
            <p className="text-xs font-semibold uppercase tracking-wider">Configuration</p>
            <FiChevronUp
              size={20}
              className={`transition-transform duration-300 flex-shrink-0 ${!isConfigOpen ? 'rotate-180' : ''}`}
            />
          </button>

          {isConfigOpen && (
            <nav className="mt-3 space-y-1">
              {/* Settings Submenu */}
              <div>
                <button
                  onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                  className="w-full flex items-center justify-between gap-4 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition duration-200"
                >
                  <div className="flex items-center gap-4">
                    <FiSettings size={20} className="flex-shrink-0" />
                    <span className="text-base font-medium">Settings</span>
                  </div>
                  <FiChevronDown
                    size={18}
                    className={`transition-transform duration-300 flex-shrink-0 ${isSettingsOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {/* Settings Sub-items */}
                {isSettingsOpen && (
                  <div className="ml-4 mt-1 space-y-1 border-l border-gray-200">
                    {settingsMenuItems.map((item, idx) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={idx}
                          className={`w-full flex items-center gap-4 px-4 py-2.5 rounded-lg transition duration-200 ${
                            item.active
                              ? 'bg-blue-50 text-blue-600 border-l-2 border-blue-600 font-semibold'
                              : 'text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          <span className="text-sm">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Webhooks */}
              <button className="w-full flex items-center gap-4 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition duration-200 group">
                <MdWebhook size={20} className="flex-shrink-0" />
                <span className="text-base font-medium">Webhooks</span>
              </button>

              {/* Due Diligence */}
              <button className="w-full flex items-center gap-4 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition duration-200 group">
                <FiCheckSquare size={20} className="flex-shrink-0" />
                <span className="text-base font-medium">Due Diligence</span>
              </button>

              {/* API Docs */}
              <button className="w-full flex items-center gap-4 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition duration-200 group">
                <FiCode size={20} className="flex-shrink-0" />
                <span className="text-base font-medium">API Docs</span>
              </button>
            </nav>
          )}
        </div>
      </div>

      {/* Logout Button */}
      <div className="px-4 py-6 border-t border-gray-200">
        <button className="w-full flex items-center justify-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition duration-200 font-semibold text-base">
          <FiLogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;