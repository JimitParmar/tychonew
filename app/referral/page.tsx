'use client'
import React from "react";
import Image from "next/image";
import Link from "next/link";
import ReferralLinkBox from "../components/referralBox";
import ShareCard from "../components/shareCard";

export default function XConfirmPage() {
    const [email, setEmail] = React.useState("");
            const [loading, setLoading] = React.useState(false);

            const handleSubmit = async (e: React.FormEvent) => {
                e.preventDefault();
                if (!email) return;
                setLoading(true);
                try {
                    // replace with real submit logic (API call, navigation, etc.)
                    await new Promise((r) => setTimeout(r, 600));
                    console.log("Submitted email:", email);
                } catch (err) {
                    console.error(err);
                } finally {
                    setLoading(false);
                }
            };

  return (
    // 1. Changed h-screen to min-h-screen
    // 2. Removed gap-48 and px-48 for more explicit control
    <main className="relative min-h-screen bg-black items-center text-white flex flex-col p-4 pt-12">
        <Image
                src="/Patternbg.svg" // <-- CHANGE THIS to your image path
                alt="Background"
                layout="fill"
                objectFit="cover"
                className="opacity-80"
              />
      
      {/* 3. New wrapper for ALL content *except* the footer.
           - 'flex-grow' pushes the footer down.
           - 'gap-24' provides spacing between logo and cards.
      */}
      <div className="relative z-10 flex flex-col flex-grow items-center gap-12 w-full px-4 md:px-24">

        <div className="flex justify-center">
           <Link href='/'>
           <Image
              src="Logo.svg"
              alt="Site logo"
              width={80}
              height={20}
            />
            </Link>
        </div>

        {/* 4. Your main content (made responsive) */}
       <div className="relative flex lg:flex-row gap-12 z-30 items-center ">
          <div className="flex flex-col gap-32">
              <div className="flex flex-col gap-4">
                  {/* Made text responsive */}
                  <h1 className="text-5xl md:text-6xl font-bold">You're in!</h1>
                  <p className="text-[#838383]">You're officially in line. Keep an eye on the notifications and invite people to move up.</p>
              </div>
              <div>
                  <ReferralLinkBox title="Referral Link" link="your_referral_link"/>
              </div>
          </div>
          <div className="mt-12">
              <ShareCard profileImageUrl="/profilephoto.png" username='username' tag = '#abcde' referralLink="your_referral_link" qrCodeImageUrl="/qr.png"/>
          </div>
       </div>
      </div>
      
      {/* 5. NEW FOOTER
           - Sits outside the 'flex-grow' div, so it's at the bottom.
      */}
      <footer className="relative z-10 w-full max-w-6xl px-8">
        <div className="flex text-white justify-between items-center">
          <div className="flex flex-col gap-2">
            <div className="w-[80px] h-[20px] md:w-[80px] md:h-[25px] relative">
            <Image
              src="/Logo.svg"
              alt="Tycho logo"
              layout="fill"
              objectFit="contain"
            />
            </div>
            <p className="opacity-70 text-[10px] md:text-[14px]">Tycho 2025. All rights reserved.</p>
          </div>
          <div className="flex gap-8">
            <div className="w-[18px] h-[20px] md:w-[30px] md:h-[25px] relative">
            <Image
              src="/XLogo.svg"
              alt="Twitter logo"
              layout="fill"
              objectFit="contain"
            />
            </div>
            <div className="w-[20px] h-[20px] md:w-[30px] md:h-[25px] relative">
            <Image
              src="/DiscordLogo.svg"
              alt="Discord logo"
              layout="fill"
              objectFit="contain"
            />
            </div>
            <div className="w-[20px] h-[20px] md:w-[30px] md:h-[25px] relative">
            <Image
              src="/TelegramLogo.svg"
              alt="Telegram logo"
              layout="fill"
              objectFit="contain"
            />
            </div>
          </div>
          </div>
      </footer>
             
    </main>
  );
}