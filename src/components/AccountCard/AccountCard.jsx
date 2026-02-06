import React, { useState } from 'react';
import { FiCopy, FiEdit2, FiTrash2, FiCheck, FiGlobe } from 'react-icons/fi';
import { FaUniversity } from "react-icons/fa";
import { MdOutlineAccountBalance } from 'react-icons/md';

const AccountCard = ({ account, onEdit, onDelete, onSetPrimary }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(account.number);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getBankIcon = (bankName) => {
    const iconProps = { size: 32, className: 'text-gray-600' };
    if (bankName.toLowerCase().includes('gtbank')) {
      return (
        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
          <FaUniversity {...iconProps} />
        </div>
      );
    }
    if (bankName.toLowerCase().includes('zenith')) {
      return (
        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
          <FaUniversity {...iconProps} />
        </div>
      );
    }
    if (bankName.toLowerCase().includes('mercury')) {
      return (
        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
          <FiGlobe {...iconProps} />
        </div>
      );
    }
    return (
      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
        <MdOutlineAccountBalance {...iconProps} />
      </div>
    );
  };

  const isPrimary = account.primary === true;
  const isNGN = account.currency === 'NGN';

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow duration-300">
      {/* Top Section */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-4">
          {getBankIcon(account.bank)}
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-bold text-gray-900 text-lg">{account.bank}</h3>
              {isPrimary && (
                <span className="bg-green-100 text-green-700 text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wide">
                  Primary
                </span>
              )}
            </div>
            <p className="text-gray-500 text-sm">{account.name}</p>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          {!isPrimary && isNGN && (
            <button
              onClick={() => onSetPrimary && onSetPrimary(account.id)}
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition"
            >
              Set as Primary
            </button>
          )}
          
          <button
            onClick={() => onEdit && onEdit(account)}
            className="p-2 text-gray-400 hover:text-blue-600 transition"
            title="Edit account"
          >
            <FiEdit2 size={18} />
          </button>
          <button
            onClick={() => onDelete && onDelete(account.id)}
            className="p-2 text-gray-400 hover:text-red-600 transition"
            title="Delete account"
          >
            <FiTrash2 size={18} />
          </button>
        </div>
      </div>

      {/* Account Number & Copy */}
      <div className="flex items-center gap-2 mb-3 pl-16">
        <span className="font-semibold text-gray-900 text-sm">{account.number}</span>
        <button
          onClick={handleCopy}
          className="p-1 text-gray-400 hover:text-gray-700 transition"
          title="Copy account number"
        >
          {copied ? (
            <FiCheck size={16} className="text-green-500" />
          ) : (
            <FiCopy size={16} />
          )}
        </button>
      </div>

      {/* Status & Type */}
      <div className="flex items-center gap-2 pl-16">
        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
        <span className="text-xs text-gray-600">Verified</span>
        <span className="text-gray-400">•</span>
        <span className="text-xs text-gray-600">{account.type}</span>
      </div>
    </div>
  );
};

export default AccountCard;