'use client';

import React, { useState } from 'react';
import { ClipboardCopy } from 'lucide-react'; // Icon library

// Define the props
interface ReferralLinkBoxProps {
  title: string;
  link: string;
}

export default function ReferralLinkBox({ title, link }: ReferralLinkBoxProps) {
  const [isCopied, setIsCopied] = useState(false);

  // Copy-to-clipboard function
  const handleCopy = () => {
    navigator.clipboard.writeText(link).then(
      () => {
        setIsCopied(true);
        // Reset the button text after 2 seconds
        setTimeout(() => {
          setIsCopied(false);
        }, 2000);
      },
      (err) => {
        console.error('Failed to copy text: ', err);
      }
    );
  };

  return (
    <div className="w-full max-w-lg">
      <h2 className="text-2xl font-medium text-white mb-3">{title}</h2>
      
      {/* Main container box */}
      <div className=" flex items-center justify-between gap-4 rounded-xl border border-[#383838] bg-[#0F0F0F] p-2">
        
        {/* Link Text (truncated) */}
        <p className="flex-1 truncate px-4 text-gray-400 ">
          {link}
        </p>

        {/* Copy Button */}
        <button
          onClick={handleCopy}
          disabled={isCopied}
          className={`
            flex items-center gap-2 rounded-lg bg-white px-4 py-2 
            text-sm font-semibold text-black transition-all
            hover:bg-gray-200
            disabled:bg-gray-300
          `}
        >
          <ClipboardCopy size={16} />
          {isCopied ? 'Copied!' : 'Copy'}
        </button>
      </div>
    </div>
  );
}