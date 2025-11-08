// 1. We must use "use client" to use React hooks (useState, useEffect)
"use client";

import Image from "next/image";
import KalshiCard from "./components/card"; // Make sure this path is correct
import { useState, useEffect } from "react";
// IMPORT THE NEW HOOK
import useMediaQuery from "../hooks/useMediaQuery"; // Adjust path if needed
import Link from "next/link";

// 2. Define the data for all your cards.
//    !! ADDED 'mobilePosition' TO EACH CARD !!
const allCardsData = [
  {
    id: 1,
    market: "Kalshi",
    question: "Will a new presidential election be scheduled in Turkey this year?",
    borderColor: "teal-400",
    iconSrc: "/turkey.png",
    position: { top: "30%", left: "50%" },
    mobilePosition: { top: "10%", left: "20%" }, // <-- NEW
  },
  {
    id: 2,
    market: "Kalshi",
    question: "Will a new UK election be called this year?",
    borderColor: "teal-400",
    iconSrc: "/uk.png",
    position: { top: "25%", left: "35%" },
    mobilePosition: { top: "25%", left: "45%" }, // <-- NEW
  },
  {
    id: 3,
    market: "Kalshi",
    question: "China overtakes USA's economy by 2030?",
    borderColor: "teal-400",
    iconSrc: "/us.png",
    position: { top: "30%", left: "10%" },
    mobilePosition: { top: "35%", left: "5%" }, // <-- NEW
  },
  {
    id: 4,
    market: "Polymarket",
    question: "Will Xi Jinping visit the US this year?",
    borderColor: "blue-800",
    iconSrc: "/china.png",
    position: { top: "25%", left: "60%" },
    mobilePosition: { top: "50%", left: "30%" }, // <-- NEW
  },
  {
    id: 5,
    market: "Polymarket",
    question: "Will Donald Trump visit India in 2025?",
    borderColor: "blue-800",
    iconSrc: "/india.png",
    position: { top: "50%", left: "60%" },
    mobilePosition: { top: "65%", left: "15%" }, // <-- NEW
  },
  {
    id: 6,
    market: "Polymarket",
    question: "Will Rob Jetten become the next Prime Minister of Netherlands?",
    borderColor: "blue-800",
    iconSrc: "/ned.png",
    position: { top: "70%", left: "70%" },
    mobilePosition: { top: "80%", left: "35%" }, // <-- NEW
  },
];

export default function Home() {
  const [visibleCardIndex, setVisibleCardIndex] = useState(0);

  // USE THE HOOK. 'lg' breakpoint is 1024px
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  useEffect(() => {
    const timer = setInterval(() => {
      setVisibleCardIndex((prevIndex) => (prevIndex + 1) % allCardsData.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="bg-black text-white">
      {/*
        SECTION 1: HERO
        - Added px-4 for mobile padding
      */}
      <section className="relative py-12 px-4 min-h-screen flex flex-col ">
        {/* Header Logo (stays on top) */}
        <div className="relative scale-70 md:scale-100 z-20 flex w-full justify-center ">
          <Image
            src="/Logo.svg"
            alt="Tycho logo"
            width={100}
            height={20}
            className="m-auto"
          />
        </div>

        {/*
          MAP + CARDS CONTAINER
          - REMOVED 'hidden' and 'lg:block'
          - Mobile: w-full and aspect-[3/2] to maintain shape
          - Desktop: lg: prefixes for your original sizes
        */}
        <div className="absolute inset-0 z-10 m-auto mt-40 md:mt-10 w-full aspect-[3/2] scale-120 md:scale-100 md:w-[1350px] md:h-[900px] md:aspect-auto">
          {/* The Map itself */}
          <Image
            src="/Map.svg"
            alt="Tycho Hero Image"
            layout="fill"
            objectFit="contain" // Ensures map keeps its aspect ratio
          />

          {/* 5. RENDER THE CARDS */}
          {allCardsData.map((card, index) => {
            // !! LOGIC TO CHOOSE THE RIGHT POSITION !!
            const currentPosition = isDesktop ? card.position : card.mobilePosition;

            return (
              <div
                key={card.id}
                className={`absolute transition-opacity duration-1000 ${
                  index === visibleCardIndex ? "opacity-100" : "opacity-0"
                }`}
                // Apply the correct position object
                style={{
                  top: currentPosition.top,
                  left: currentPosition.left,
                }}
              >
                <KalshiCard
                  market={card.market}
                  question={card.question}
                  borderColor={card.borderColor}
                  iconSrc={card.iconSrc}
                />
              </div>
            );
          })}
        </div>

        {/* HERO TEXT (stays on top) */}
        <div className="relative z-20 grid place-items-center flex-grow">
          {/* FADING OVAL CLOUD (Responsive) */}
          <div
            className="
            col-start-1 row-start-1 z-10
            w-full h-[150px]
            md:w-[800px] md:h-[200px]
            bg-black rounded-full
            blur-3xl opacity-70
          "
          ></div>

          {/* TEXT CONTENT (Responsive) */}
          <div
            className="
            col-start-1 row-start-1 z-20
            flex flex-col items-center gap-8 md:gap-12
          "
          >
            <h1 className="text-2xl lg:text-6xl text-center text-shadow-lg">
              Prediction markets are fragmented.
              <br /> Tycho aggregates them all
            </h1>
            <Link href='/xconfirm'> <button className="flex gap-2 px-4 py-2 md:px-6 md:py-2 border-2 border-[#DA7A5B] text-[14px] md:text-lg rounded-full bg-gradient-to-t font-bold from-[#B72D00] to-[#E15C31]">
              Get Whitelisted{" "}
              <Image
                src="/arrow.svg"
                height={14}
                width={14}
                alt="arrow"
                className="mt-0.5"
              />
            </button>
            </Link>
          </div>
        </div>
      </section>

      {/*
        SECTION 2: FEATURES (Responsive)
        - Added px-4 for mobile padding
      */}
      <section className="pb-20 md:py-20 px-4 flex justify-center">
        <div className="">
          <div className="flex flex-col gap-4 items-center">
            <h1 className="text-3xl lg:text-4xl">Core Features</h1>
            <p className="opacity-70 text-center">
              The Edge You Need To Win Every Market
            </p>
          </div>
          {/*
            GRID CONTAINER (Responsive)
            - w-full, max-w-6xl, and aspect-[2/1]
          */}
          <div className="relative w-full max-w-6xl aspect-[2/1] mt-8  h-[180px] md:w-[1350px] md:h-[600px] md:aspect-auto">
            <Image
              src="/BentoGrid.svg"
              alt="grid"
              layout="fill"
              objectFit="contain" // Ensures map keeps its aspect ratio
            />
          </div>
        </div>
      </section>
      <footer className="px-8 pb-2 md:px-32 md:pb-6">
        <div className="flex text-white justify-between py-4 items-center">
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
              className=""
            />
            </div>
            <div className="w-[20px] h-[20px] md:w-[30px] md:h-[25px] relative">
            <Image
              src="/DiscordLogo.svg"
              alt="Discord logo"
              layout="fill"
              objectFit="contain"
              className=""
            />
            </div>
            <div className="w-[20px] h-[20px] md:w-[30px] md:h-[25px] relative">
            <Image
              src="/TelegramLogo.svg"
              alt="Telegram logo"
              layout="fill"
              objectFit="contain"
              className=""
            />
            </div>
          </div>
          </div>
      </footer>
    </main>
  );
}