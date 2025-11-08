'use client'
import React from "react";
import Image from "next/image";
import Link from "next/link";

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
    // 1. THE FIX: Added 'items-center' here.
    <main className="relative min-h-screen bg-black text-white flex flex-col items-center p-4 pt-12">
      
      <Image
        src="/Patternbg.svg" // <-- CHANGE THIS to your image path
        alt="Background"
        layout="fill"
        objectFit="cover"
        className="opacity-80"
      />
      
      {/* 3. CONTENT STACK:
           - 'flex-grow' pushes the footer to the bottom.
           - This will now be centered by the 'items-center' on <main>
      */}
      <div className="relative z-10 flex flex-col items-center gap-32 flex-grow">
        
        {/* 3. LOGO */}
        <div>
          <Link href='/'><Image
            src="Logo.svg"
            alt="Site logo"
            width={100}
            height={20}
          /></Link>
        </div>

        {/* 4. CONTENT CARD: */}
        <div className="flex flex-col items-center text-center gap-6 px-4">
          <h1 className="text-2xl font-medium">Is this you?</h1>
          
          <div className="mt-12">
              <Image src="/profilephoto.png" width={200} height={200} alt=''/>
          </div>

          <p className="text-4xl font-semibold max-w-2xl">
            @janedoe
          </p>
        </div>
        <div>
            <div className="w-full max-w-md">
                <form onSubmit={handleSubmit} className="flex flex-col items-center gap-3 w-full">
                    <label className="text-[#838383] text-sm">Confirm the email you want us to notify when your invite is ready</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email"
                        required
                        className="w-full px-4 py-2 rounded-xl bg-[#0F0F0F] text-white border border-[#383838] placeholder-[#838383] "
                        aria-label="Email"
                    />
                    <Link href='/referral'> <button className="flex mt-4 gap-2 px-4 py-2 md:px-6 md:py-2 border-2 border-[#DA7A5B] text-[14px] md:text-md rounded-full bg-gradient-to-t font-bold from-[#B72D00] to-[#E15C31]">
              {loading ? "Processing..." : "Yes, continue"}{" "}
              <Image
                src="/arrow.svg"
                height={14}
                width={14}
                alt="arrow"
                className="mt-0.5"
              />
            </button>
            </Link>
            <button className="text-[#5F5F5F] text-sm">
                No, reconnect
            </button>
                </form>
            </div>
        </div>
      </div>
      
      {/* 4. FOOTER
           - This will now be centered by the 'items-center' on <main>
      */}
      <footer className="relative z-10 w-full max-w-6xl px-8 py-6 mt-24">
        <div className="flex text-white justify-between items-center">
          <div className="flex flex-col gap-2">
            <div className="w-[80px] h-[20px] md:w-[100px] md:h-[25px] relative">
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