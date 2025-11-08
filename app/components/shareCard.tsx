'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Share2, ArrowRight } from 'lucide-react'; // Assuming you have lucide-react installed

interface ShareCardProps {
  profileImageUrl: string;
  username: string;
  tag: string; // e.g., #fnbn
  referralLink: string; // The URL to be encoded in the QR code and displayed
  qrCodeImageUrl?: string; // Optional: If you pre-generate QR codes
}

export default function ShareCard({
  profileImageUrl,
  username,
  tag,
  referralLink,
  qrCodeImageUrl,
}: ShareCardProps) {
  // Function to generate QR code URL (using a public API like QR Server)
  const generateQrCodeUrl = (text: string) =>
    `https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(text)}`;

  const finalQrCodeUrl = qrCodeImageUrl || generateQrCodeUrl(referralLink);

  return (
    <div className="flex flex-col gap-4">
      {/* 1. This outer container is the positioning anchor.
           'relative' is correct.
      */}
      <div className="relative rounded-3xl p-4 border border-[#C84115]">
        
        {/* 2. MOVED & FIXED LOGO:
             - Now positioned absolutely to the top-center.
             - 'top-0' brings it to the top edge.
             - 'left-1/2 -translate-x-1/2' centers it horizontally.
             - '-translate-y-1/2' pulls it up by 50% of its own height.
        */}
        <div className="absolute z-20 top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black px-6 py-3 rounded-2xl">
          {/* 3. Removed the giant 'h-72 w-72' class.
               Let's use 48x48 for a cleaner look.
          */}
          <Image
            src="/Logo.svg"
            alt="Tycho Logo"
            width={80}
            height={80}
          />
        </div>

        {/* 4. Inner card now has 'pt-10' (padding-top) to make
             space for the logo overlapping it.
        */}
        <div className="relative bg-black rounded-[calc(1.5rem-2px)] flex flex-col items-center ">
          {/* Profile Image (with colorful border effect) */}
          <div className="relative w-full aspect-square rounded-2xl overflow-hidden  bg-gradient-to-br from-purple-500 via-pink-500 to-yellow-500">
            <Image
              src={profileImageUrl}
              alt={`${username}'s profile`}
              layout="fill"
              objectFit="cover"
              className="rounded-xl" // Apply inner border radius
            />
          </div>

          {/* User Info & QR Code */}
          <div className="flex justify-between items-end w-full mt-6">
            <div className="flex flex-col items-start text-white">
              <p className="text-xl font-medium">{username}</p>
              <p className="text-base text-[#DA7A5B] font-semibold">{tag}</p>
              <p className="text-xs text-gray-400 mt-1">
                {referralLink.replace(/https?:\/\//, '')}
              </p>
            </div>

            {/* QR Code */}
            <div className="p-2 rounded-lg bg-white">
              <Image
                src={finalQrCodeUrl}
                alt="QR Code"
                width={60}
                height={60}
                className="rounded-md"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 px-2 pb-2">
        <button className="flex-1 flex items-center justify-center gap-2 px-4 rounded-full bg-gradient-to-t from-[#B72D00] to-[#E15C31] text-white font-bold text-sm hover:from-[#E15C31] hover:to-[#B72D00] transition-all">
          Share and flex
          <ArrowRight size={18} />
        </button>

        {/* 5. FIXED LINK/BUTTON:
             - Wrapping a <button> in a <Link> is invalid HTML.
             - The <Link> component itself should be styled as the button.
        */}
        <Link
          href="/dashboard" // Update href as needed
          className=" flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-black border border-[#B72D00] text-white font-bold text-sm text-nowrap hover:bg-gray-900 transition-all"
        >
          Go to Dashboard
          <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
}